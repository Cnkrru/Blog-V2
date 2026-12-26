import { toastOpen } from '../toast.js'

// 目录项、目录按钮与目录弹层
let tocItems = document.querySelectorAll('.post-toc-item')
let tocBtn = document.querySelector('.post-toc-btn')
let tocDialog = document.querySelector('.post-toc-dialog')

/*
 * fn:目录高亮
 * des:观察正文各级标题，标题进入视口上半部分时把对应目录项标为当前章节
 * type:private
 * return：无
 */
function tocInit() {
    if (!tocItems.length) {
        return
    }

    let pairs = []
    for (let i = 0; i < tocItems.length; i++) {
        let target = document.getElementById(tocItems[i].getAttribute('href').slice(1))
        if (target) {
            pairs.push({ item: tocItems[i], target: target })
        }
    }

    let observer = new IntersectionObserver(
        (entries) => {
            for (let i = 0; i < entries.length; i++) {
                if (!entries[i].isIntersecting) {
                    continue
                }
                for (let j = 0; j < pairs.length; j++) {
                    pairs[j].item.classList.toggle('is-on', pairs[j].target === entries[i].target)
                }
            }
        },
        { rootMargin: '0px 0px -75% 0px', threshold: 0 },
    )

    for (let i = 0; i < pairs.length; i++) {
        observer.observe(pairs[i].target)
    }
}

/*
 * fn:目录弹层
 * des:点按钮用 showModal 打开居中弹层，点遮罩、关闭按钮或 Esc 收起，点目录项跳转后自动关闭
 * type:private
 * return：无
 */
function tocDialogInit() {
    if (!tocBtn || !tocDialog) {
        return
    }

    tocBtn.addEventListener('click', () => {
        tocDialog.showModal()
        tocDialog.classList.add('is-open')
    })

    tocDialog.addEventListener('click', (event) => {
        if (event.target === tocDialog || event.target.closest('.post-toc-close')) {
            tocDialog.close()
            return
        }
        if (event.target.closest('.post-toc-item')) {
            tocDialog.close()
        }
    })

    tocDialog.addEventListener('close', () => {
        tocDialog.classList.remove('is-open')
        tocBtn.focus()
    })
}

/*
 * fn:图片灯箱
 * des:点正文图片把地址填进 dialog 大图并打开，点大图或遮罩关闭，Esc 交给 dialog 原生处理；
 *      包在链接里的图片保持原跳转，不拦截
 * type:private
 * return：无
 */
function lightboxInit() {
    let dialog = document.createElement('dialog')
    dialog.className = 'lightbox'

    let image = document.createElement('img')
    image.className = 'lightbox-img'
    dialog.appendChild(image)
    document.body.appendChild(dialog)

    document.addEventListener('click', (event) => {
        let target = event.target.closest('.content img')
        if (!target || target.closest('a')) {
            return
        }
        image.src = target.src
        image.alt = target.alt
        dialog.showModal()
        dialog.classList.add('is-open')
    })

    dialog.addEventListener('click', () => {
        dialog.close()
    })

    dialog.addEventListener('close', () => {
        dialog.classList.remove('is-open')
    })
}

/*
 * fn:代码复制
 * des:点顶栏的复制按钮，把该代码块的源码写入剪贴板，结果用右下角 toast 提示
 * type:private
 * return：无
 */
function copyInit() {
    let buttons = document.querySelectorAll('.code-block .code-copy')
    for (let i = 0; i < buttons.length; i++) {
        let button = buttons[i]
        button.addEventListener('click', () => {
            let code = button.closest('.code-block').querySelector('pre code')
            // 非 https 或局域网 http 下没有 clipboard，直接提示手动复制
            if (!navigator.clipboard) {
                toastOpen('error', '当前环境不支持自动复制，请手动选中复制')
                return
            }
            navigator.clipboard
                .writeText(code ? code.textContent : '')
                .then(() => {
                    toastOpen('success', '代码已复制')
                })
                .catch(() => {
                    toastOpen('error', '复制失败，请手动选中复制')
                })
        })
    }
}

copyInit()
tocInit()
tocDialogInit()
lightboxInit()
