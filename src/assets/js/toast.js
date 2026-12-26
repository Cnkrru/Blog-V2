// 各等级图标，状态色由样式表按等级类控制
let toastIconMap = {
    success:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>',
    info: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/></svg>',
    warning:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480H40c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24V296c0 13.3 10.7 24 24 24s24-10.7 24-24V184c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',
    error: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"/></svg>',
}

// 关闭图标
let xIcon =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'

// 自动关闭计时器，连续弹提示时重新计时
let toastTimer = null

/*
 * fn:关闭提示
 * des:加收起类触发退场动画，动画结束后把提示节点从文档里移除
 * type:public
 * return：无
 */
export function toastClose() {
    let toast = document.querySelector('.toast-box')
    if (toastTimer) {
        clearTimeout(toastTimer)
        toastTimer = null
    }
    if (toast && !toast.classList.contains('is-hide')) {
        toast.classList.add('is-hide')
        setTimeout(() => {
            toast.remove()
        }, 200)
    }
}

/*
 * fn:打开提示
 * des:复用同一个提示节点，首次创建后只换图标、文案与等级类；三秒后自动关闭
 * type:public
 * param:level 提示等级，success、info、warning、error
 * param:mes 提示文案
 * return：无
 */
export function toastOpen(level, mes) {
    let toast = document.querySelector('.toast-box')
    if (toast && toast.classList.contains('is-hide')) {
        toast.remove()
        toast = null
    }

    let icon
    let message

    if (toast) {
        icon = toast.querySelector('.toast-icon')
        message = toast.querySelector('.toast-mes')
    } else {
        toast = document.createElement('div')
        toast.className = 'toast-box'

        icon = document.createElement('div')
        icon.className = 'toast-icon'

        message = document.createElement('span')
        message.className = 'toast-mes'

        let close = document.createElement('button')
        close.type = 'button'
        close.className = 'toast-close'
        close.title = '关闭提示'
        close.innerHTML = xIcon
        close.addEventListener('click', toastClose)

        toast.append(icon, message, close)
        document.body.appendChild(toast)
    }

    icon.innerHTML = toastIconMap[level] ?? ''
    message.textContent = mes
    toast.className = `toast-box toast-${level}`

    if (toastTimer) {
        clearTimeout(toastTimer)
    }
    toastTimer = setTimeout(toastClose, 3000)
}
