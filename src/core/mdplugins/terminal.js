/*
 * fn:终端组件插件
 * des:标准围栏代码块，语言名 console；以 `$ ` 开头的行按命令渲染，其余按输出渲染，
 *      产物是 Mac 风格三色圆点窗口
 * type:public
 */

/*
 * fn:终端命令行
 * des:提示符与命令拼成一行，命令先转义
 * type:private
 * param:ctx 编译期能力集
 * param:cmd 命令文本
 * return：命令行的 HTML 文本
 */
function terminalCmdTem(ctx, cmd) {
    return `
        <div class="terminal-line terminal-cmd">
            <span class="terminal-prompt">$</span> ${ctx.escapeHtml(cmd)}
        </div>`
}

/*
 * fn:终端输出行
 * des:普通输出包成一行，内容先转义
 * type:private
 * param:ctx 编译期能力集
 * param:line 输出文本
 * return：输出行的 HTML 文本
 */
function terminalOutTem(ctx, line) {
    return `\n        <div class="terminal-line">${ctx.escapeHtml(line)}</div>`
}

/*
 * fn:终端窗口
 * des:三色圆点顶栏 + 行体
 * type:private
 * param:rows 逐行拼好的 HTML
 * return：终端窗口的 HTML 文本
 */
function terminalTem(rows) {
    return `
<div class="terminal">
    <div class="terminal-bar">
        <span class="terminal-dot dot-red"></span>
        <span class="terminal-dot dot-yellow"></span>
        <span class="terminal-dot dot-green"></span>
        <span class="terminal-title">terminal</span>
    </div>
    <div class="terminal-body">${rows}
    </div>
</div>`
}

export const terminalBlock = {
    name: 'terminal',
    fenceLangs: ['console'],
    render(ctx, content) {
        let lines = content.split('\n').map((line) => line.replace(/\s+$/, ''))
        let rows = ''
        for (let i = 0; i < lines.length; i++) {
            if (!lines[i].trim()) {
                continue
            }
            rows += lines[i].startsWith('$ ')
                ? terminalCmdTem(ctx, lines[i].slice(2))
                : terminalOutTem(ctx, lines[i])
        }
        return terminalTem(rows)
    },
}
