import { createHighlighter } from 'shiki'

// 文章里会用到的语言，id 必须用 shiki 的小写写法
let langs = [
    'javascript',
    'typescript',
    'python',
    'c',
    'cpp',
    'html',
    'css',
    'json',
    'bash',
    'diff',
    'vue',
    'go',
]

// 写文章时的简写，统一换成 shiki 认的语言 id
let alias = {
    js: 'javascript',
    ts: 'typescript',
    py: 'python',
    sh: 'bash',
    zsh: 'bash',
    shell: 'bash',
    console: 'bash',
}

// 构建期共用的高亮器，亮暗两套主题一起加载
let highlighter = await createHighlighter({
    themes: ['light-plus', 'dark-plus'],
    langs: langs,
})

/*
 * fn:高亮代码块
 * des:先按别名换成真正的语言 id，不认识的语言返回空串，让 markdown-it 自己转义输出
 * type:public
 * param:code 代码原文
 * param:lang 代码块上标明的语言
 * return：亮暗双主题的 pre 片段，语言不认识时为空串
 */
export function highlightCode(code, lang) {
    let name = alias[lang] ?? lang
    if (!name || !highlighter.getLoadedLanguages().includes(name)) {
        return ''
    }

    // 围栏原文末尾自带换行，直接交给 shiki 会多渲染一行空行
    let source = code.replace(/\r?\n$/, '')
    return highlighter.codeToHtml(source, {
        lang: name,
        themes: { light: 'light-plus', dark: 'dark-plus' },
    })
}
