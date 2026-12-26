// 回到顶部按钮与窄屏导航面板，各页面共用
let backTop = document.querySelector('.back-top')
let navMenu = document.querySelector('.nav-menu')

/*
 * fn:回到顶部
 * des:页面往下滚一段后显示按钮，点击平滑回到顶部
 * type:private
 * return：无
 */
function backTopInit() {
    if (!backTop) {
        return
    }

    window.addEventListener(
        'scroll',
        () => {
            backTop.classList.toggle('is-show', window.scrollY > 320)
        },
        { passive: true },
    )

    backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })
}

/*
 * fn:窄屏导航面板
 * des:details 展开收起时同步 is-open 类，样式只按类判断
 * type:private
 * return：无
 */
function navMenuInit() {
    if (!navMenu) {
        return
    }

    navMenu.addEventListener('toggle', () => {
        navMenu.classList.toggle('is-open', navMenu.open)
    })
}

backTopInit()
navMenuInit()
