import { logo, navList } from '../../config/site.js'
import { IconLight } from '../icons/light.icon.js'
import { IconDark } from '../icons/dark.icon.js'
import { IconSearch } from '../icons/search.icon.js'
import { IconMenu } from '../icons/menu.icon.js'

/*
 * fn:导航链接
 * des:按 navList 拼成一串链接，文章页由 prefix 补上 ../
 * type:private
 * param:prefix 相对前缀，根目录页面为空串
 * return：导航链接的 HTML 文本
 */
function navTem(prefix) {
    let nav = ''
    for (let item of navList) {
        nav += `<a class="nav-item" href="${prefix}${item.src}">${item.page}</a>`
    }
    return nav
}

/*
 * fn:公共头部
 * des:左侧站点标识与导航，右侧亮暗切换、搜索按钮与窄屏菜单按钮；搜索按钮用 data-prefix 记住相对前缀，
 *      前端拼结果链接时要用；窄屏导航收进 details 展开的竖排面板
 * type:public
 * param:prefix 相对前缀，根目录页面为空串，posts 下的文章页为 ../
 * return：header 与搜索弹层的 HTML 文本
 */
export function header(prefix = '') {
    let nav = navTem(prefix)

    return `
    <header class="header">
        <div class="header-inner">
            <a class="logo" href="${prefix}index.html">${logo}</a>
            <nav class="nav">${nav}</nav>
            <div class="header-actions">
                <button class="btn-ld" type="button">
                    ${IconLight}${IconDark}
                </button>
                <button
                    class="search-btn"
                    type="button"
                    data-prefix="${prefix}"
                >
                    ${IconSearch}<span class="search-btn-text">搜索</span>
                </button>
                <details class="nav-menu">
                    <summary class="nav-menu-btn">${IconMenu}</summary>
                    <nav class="nav-menu-list">${nav}</nav>
                </details>
            </div>
        </div>
    </header>
    <dialog class="search-dialog">
        <div class="search-dialog-head">
            ${IconSearch}<input
                class="search-input"
                type="text"
                placeholder="搜索文章标题、分类或标签"
                autocomplete="off"
            >
            <button class="search-close" type="button">×</button>
        </div>
        <div class="search-results"></div>
    </dialog>
    `
}
