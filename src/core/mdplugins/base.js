/*
 * fn:组件插件共享基础
 * des:所有写作组件都基于同一套契约：::: 容器原文由 base 捕获，渲染阶段交给插件直出 HTML。
 *      行内字段统一用半角竖线分隔，插件只负责把字段拼成 HTML
 * type:public
 */

// 容器开标记：三个及以上冒号 + 名称 + 可选参数
let CONTAINER_OPEN = /^(:{3,})[ \t]*([A-Za-z][\w-]*)(?:[ \t]+(.*))?$/
// 容器收标记：独占一行的冒号，长度不短于开标记，嵌套时可用更多冒号区分
let CONTAINER_CLOSE = /^(:{3,})[ \t]*$/
// 围栏开标记：容器正文里的代码块内部出现 ::: 时不当作收尾
let FENCE_OPEN = /^(`{3,}|~{3,})/

/*
 * fn:行内字段切分
 * des:组件块内每行是一个条目，字段用半角竖线分隔，转义的 \| 还原成竖线
 * type:public
 * param:line 一行原文
 * return：字段数组
 */
export function splitRow(line) {
    return line.split(/(?<!\\)\|/).map((item) => item.trim().replace(/\\\|/g, '|'))
}

/*
 * fn:容器原文捕获规则
 * des:捕获 `::: 名称 参数` 到收标记之间的原文，压成一个自定义 token，渲染阶段再交给插件。
 *      不把块内正文继续按 markdown 分词，是因为 filetree 这类组件的正文是自定义行语法，
 *      需要拿到原文自行解析
 * type:public
 * param:plugins 容器名到插件的映射
 * return：markdown-it 块级规则函数
 */
export function makeContainerRule(plugins) {
    return (state, startLine, endLine, silent) => {
        let start = state.bMarks[startLine] + state.tShift[startLine]
        let open = CONTAINER_OPEN.exec(state.src.slice(start, state.eMarks[startLine]))
        if (!open) {
            return false
        }

        let markup = open[1]
        let name = open[2].toLowerCase()
        if (!plugins.has(name)) {
            return false
        }
        if (silent) {
            return true
        }

        // 找收标记，跳过正文里的围栏代码块，避免代码中的 ::: 提前收尾
        let nextLine = startLine + 1
        let closed = false
        let fenceChar = ''
        for (; nextLine < endLine; nextLine++) {
            let raw = state.src
                .slice(state.bMarks[nextLine] + state.tShift[nextLine], state.eMarks[nextLine])
                .trim()
            if (fenceChar) {
                if (raw.startsWith(fenceChar.repeat(3))) {
                    fenceChar = ''
                }
                continue
            }
            let fence = FENCE_OPEN.exec(raw)
            if (fence) {
                fenceChar = fence[1][0]
                continue
            }
            let close = CONTAINER_CLOSE.exec(raw)
            if (close && close[1].length >= markup.length) {
                closed = true
                break
            }
        }

        // 正文保留相对缩进（目录树靠缩进判层级），只去掉容器自身的公共缩进
        let body = []
        for (let i = startLine + 1; i < nextLine; i++) {
            body.push(state.src.slice(state.bMarks[i] + state.blkIndent, state.eMarks[i]))
        }

        let token = state.push(`component_${name}`, '', 0)
        token.block = true
        token.content = body.join('\n')
        token.info = (open[3] ?? '').trim()
        token.markup = markup
        token.map = [startLine, nextLine + (closed ? 1 : 0)]
        state.line = nextLine + (closed ? 1 : 0)
        return true
    }
}
