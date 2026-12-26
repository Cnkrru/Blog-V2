import MarkdownIt from 'markdown-it'
import { highlightCode } from './highlight.js'
import { renderPluginFence, setupMdPlugins } from '../mdplugins/index.js'

// 构建期共用的渲染器，代码块交给 shiki 上色，写作组件由 mdplugins 接管
let md = new MarkdownIt({
    html: true,
    linkify: true,
})
setupMdPlugins(md)

/*
 * fn:代码块外壳
 * des:shiki 高亮结果塞进带语言徽章与复制按钮的容器，复制交给页面脚本处理
 * type:private
 * param:lang 语言名，没写语言时显示 text
 * param:code 高亮后的代码 HTML
 * return：代码块的 HTML 文本
 */
function codeBlockTem(lang, code) {
    return `
<div class="code-block">
    <div class="code-toolbar">
        <span class="code-lang">${lang || 'text'}</span>
        <button class="code-copy" type="button">复制</button>
    </div>
    ${code}
</div>
`
}

// 围栏代码块换掉默认输出：先问写作组件（如 console 终端），未命中再套普通代码块外壳
md.renderer.rules.fence = (tokens, idx, options, env) => {
    let token = tokens[idx]
    let lang = (token.info ?? '').trim().split(/\s+/)[0]
    let component = renderPluginFence(md, env, lang, token.content)
    if (component !== null) {
        return component
    }

    // 围栏原文末尾自带换行，去掉后再高亮，避免末尾多出一行空行
    let code = token.content.replace(/\r?\n$/, '')
    let html = highlightCode(code, lang)
    if (!html) {
        html = `<pre class="shiki"><code>${md.utils.escapeHtml(code)}</code></pre>`
    }
    return codeBlockTem(lang, html)
}

/*
 * fn:标题 id
 * des:标题纯文本折成锚点：保留中文，空格与连续符号折成一个短横，去掉首尾短横；
 *      同名标题追加序号，序号记在 env 上，每次渲染都从 1 开始
 * type:private
 * param:text 标题纯文本
 * param:env 本次渲染的环境对象
 * return：标题 id
 */
function headingId(text, env) {
    let slug = text
        .trim()
        .toLowerCase()
        .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
        .replace(/^-+|-+$/g, '')
    if (!slug) {
        slug = 'section'
    }

    let used = env.headingSeq ?? (env.headingSeq = new Map())
    let count = used.get(slug) ?? 0
    used.set(slug, count + 1)
    return count === 0 ? slug : `${slug}-${count + 1}`
}

/*
 * fn:标题纯文本
 * des:去掉标题里的行内标签并还原常见实体，给目录显示用
 * type:private
 * param:html 标题内部的 HTML 文本
 * return：纯文本
 */
function headingText(html) {
    return html
        .replace(/<[^>]*>/g, '')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .trim()
}

// 标题开标签挂 id：h1–h4 都生成锚点，文章页目录靠它跳转
md.core.ruler.push('heading_id', (state) => {
    for (let i = 0; i < state.tokens.length; i++) {
        if (state.tokens[i].type !== 'heading_open') {
            continue
        }
        let inline = state.tokens[i + 1]
        let text = md.renderer.renderInlineAsText(inline.children ?? [], state.options, state.env)
        state.tokens[i].attrSet('id', headingId(text, state.env))
    }
})

/*
 * fn:渲染 Markdown
 * des:把文章正文交给 markdown-it 转成 HTML 片段
 * type:public
 * param:text Markdown 原文
 * return：渲染后的 HTML 文本
 */
export function mdToHtml(text) {
    return md.render(text)
}

/*
 * fn:提取标题
 * des:从渲染好的正文里按出现顺序扫出带 id 的 h1–h4，文章页据此生成目录
 * type:public
 * param:html 渲染后的 HTML 文本
 * return：标题数组，元素形如 { level, text, id }
 */
export function getHeadings(html) {
    let list = []
    let rule = /<h([1-4])\b([^>]*)>([\s\S]*?)<\/h\1>/g
    let match = rule.exec(html ?? '')
    while (match) {
        let id = (match[2].match(/\bid="([^"]*)"/) ?? [])[1]
        if (id) {
            list.push({
                level: Number(match[1]),
                text: headingText(match[3]),
                id: id,
            })
        }
        match = rule.exec(html ?? '')
    }
    return list
}
