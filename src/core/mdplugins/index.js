/*
 * fn:组件插件注册表
 * des:写作组件分两类：::: 容器（由 base.js 原文捕获）与围栏语言（如 console）。
 *      新增一个组件：在 mdplugins 下加文件实现 render，然后在 pluginList 追加一行
 * type:public
 */
import { highlightCode } from '../pkgplugins/highlight.js'
import { admonitionBlock } from './admonition.js'
import { filetreeBlock } from './filetree.js'
import { makeContainerRule, splitRow } from './base.js'
import { terminalBlock } from './terminal.js'

// 全部写作组件，新增组件在这里追加
let pluginList = [admonitionBlock, filetreeBlock, terminalBlock]

/*
 * fn:插件上下文
 * des:编译期给插件的最小能力集：转义、切分、渲染内层 markdown、高亮、按页取分组序号
 * type:private
 * param:md markdown-it 实例
 * param:env 本次渲染的环境对象，分组序号记在它上面，每页都从 1 开始，产物可复现
 * return：上下文对象
 */
function createContext(md, env) {
    return {
        escapeHtml: (text) => md.utils.escapeHtml(text),
        splitRow: splitRow,
        render: (text) => md.render(text, env),
        highlight: highlightCode,
        nextGroup: (prefix) => {
            env.groupSeq = (env.groupSeq ?? 0) + 1
            return `${prefix}-${env.groupSeq}`
        },
    }
}

/*
 * fn:挂载组件插件
 * des:注册 ::: 容器块规则与每个容器名的渲染规则；围栏组件由 renderPluginFence 单独处理
 * type:public
 * param:md markdown-it 实例
 * return：无
 */
export function setupMdPlugins(md) {
    let containers = new Map()
    for (let i = 0; i < pluginList.length; i++) {
        let names = pluginList[i].containers ?? []
        for (let j = 0; j < names.length; j++) {
            containers.set(names[j], pluginList[i])
        }
    }

    if (!containers.size) {
        return
    }

    md.block.ruler.before('fence', 'component_container', makeContainerRule(containers), {
        alt: ['paragraph', 'reference', 'blockquote', 'list'],
    })

    for (let [name, plugin] of containers) {
        md.renderer.rules[`component_${name}`] = (tokens, idx, options, env) => {
            let token = tokens[idx]
            return plugin.render(createContext(md, env), token.content, token.info, name) ?? ''
        }
    }
}

/*
 * fn:围栏组件
 * des:按语言名找声明了该语言的插件直出 HTML，没命中时返回 null，交给普通代码块高亮
 * type:public
 * param:md markdown-it 实例
 * param:env 本次渲染的环境对象
 * param:lang 围栏语言名
 * param:content 代码原文
 * return：组件 HTML，未命中时为 null
 */
export function renderPluginFence(md, env, lang, content) {
    for (let i = 0; i < pluginList.length; i++) {
        if (pluginList[i].fenceLangs?.includes(lang)) {
            return pluginList[i].render(createContext(md, env), content, '')
        }
    }
    return null
}
