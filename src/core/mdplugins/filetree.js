/*
 * fn:目录树组件插件
 * des:filetree 容器，块内复用 Markdown 无序列表写法，层级由缩进表达，行尾 / 表示目录；
 *      产物为嵌套 ul/li，树线由 CSS 绘制
 * type:public
 */

// 目录与文件图标（feather 风格，随 currentColor 变色）
let ICON_DIR =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>'
let ICON_FILE =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M13 2v7h7"/></svg>'

// 树结构由编译期逐层拼装，标签本身就是控制流，单独抽成常量保持可读
let TREE_OPEN = '<ul>'
let TREE_SUB_OPEN = '<ul>'
let TREE_NODE_CLOSE = '</li></ul>'
let TREE_SIBLING_CLOSE = '</li>'

/*
 * fn:节点开标签
 * des:图标 + 名称 + 可选注释，目录名已经由调用方剥掉尾部斜杠
 * type:private
 * param:isDir 是否目录
 * param:label 转义后的名称
 * param:note 转义后的注释
 * return：未闭合的 li 开标签
 */
function treeNodeTem(isDir, label, note) {
    return `<li class="${isDir ? 'is-dir' : 'is-file'}"><span class="filetree-icon">${
        isDir ? ICON_DIR : ICON_FILE
    }</span><span class="filetree-name">${label}</span>${
        note ? `<span class="filetree-note">${note}</span>` : ''
    }`
}

export const filetreeBlock = {
    name: 'filetree',
    containers: ['filetree'],
    render(ctx, content) {
        let lines = content.split('\n').filter((line) => line.trim().length > 0)
        if (!lines.length) {
            return ''
        }

        let stack = [] // 各层级的缩进宽度栈
        let html = ''
        let depth = 0
        for (let i = 0; i < lines.length; i++) {
            let raw = lines[i].replace(/\t/g, '  ')
            let indent = raw.length - raw.trimStart().length
            // 剥掉行首列表标记，其余按缩进判层
            let [name = '', note = ''] = ctx.splitRow(raw.trim().replace(/^[-*+]\s+/, ''))
            let isDir = name.endsWith('/')
            let label = ctx.escapeHtml(isDir ? name.slice(0, -1) : name)

            if (depth === 0) {
                stack.push(indent)
                html += TREE_OPEN
                depth = 1
            } else if (indent > stack[depth - 1]) {
                // 进入子级：上一个 li 保持未闭合，ul 嵌进其内部
                stack.push(indent)
                html += TREE_SUB_OPEN
                depth++
            } else {
                // 回退到首个不浅于当前缩进的层级，逐层收尾
                while (depth > 1 && indent < stack[depth - 1]) {
                    html += TREE_NODE_CLOSE
                    stack.pop()
                    depth--
                }
                html += TREE_SIBLING_CLOSE
            }
            html += treeNodeTem(isDir, label, note ? ctx.escapeHtml(note) : '')
        }

        while (depth > 0) {
            html += TREE_NODE_CLOSE
            depth--
        }
        return `\n<div class="filetree-box">${html}\n</div>`
    },
}
