/*
 * fn:提示块组件插件
 * des:tip / info / warning / danger 四个容器共用一套外壳，正文按 markdown 渲染
 * type:public
 */

// 等级 → 类名、默认标题与图标（图标 path 取自 Lucide，stroke 风格，随 currentColor 变色）
let LEVELS = {
    tip: {
        type: 'tip',
        label: 'Tip',
        icon: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    },
    info: {
        type: 'info',
        label: 'Info',
        icon: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    },
    warning: {
        type: 'warn',
        label: 'Warning',
        icon: '<path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>',
    },
    danger: {
        type: 'error',
        label: 'Error',
        icon: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    },
}

/*
 * fn:提示块外壳
 * des:图标 + 标题 + 正文三层结构，等级换成类名控制配色
 * type:private
 * param:type 内部等级类名
 * param:icon 图标的 svg path
 * param:title 转义后的标题
 * param:body 渲染好的正文 HTML
 * return：提示块的 HTML 文本
 */
function admonitionTem(type, icon, title, body) {
    return `
<div class="admonition admonition-${type}">
    <div class="admonition-head">
        <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
        >${icon}</svg>
        <span class="admonition-title">${title}</span>
    </div>
    <div class="admonition-body">${body}</div>
</div>`
}

export const admonitionBlock = {
    name: 'admonition',
    containers: ['tip', 'info', 'warning', 'danger'],
    render(ctx, content, info, container) {
        let level = LEVELS[container]
        if (!level) {
            return ctx.render(content)
        }
        // 容器名之后的参数作标题，省略时回落到各等级的默认文案
        let title = (info ?? '').trim() || level.label
        return admonitionTem(level.type, level.icon, ctx.escapeHtml(title), ctx.render(content))
    },
}
