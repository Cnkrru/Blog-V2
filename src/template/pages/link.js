import fs from 'node:fs'
import { header } from '../common/header.js'
import { footer } from '../common/footer.js'
import { backToTop } from '../common/bttBtn.js'
import { logo } from '../../config/site.js'
import { linkList } from '../../config/config.link.js'
import { linkOutPath } from '../../config/path.js'

/*
 * fn:友链卡片
 * des:站点名在上、简介在下，带上分类供脚本分页，新窗口打开
 * type:private
 * param:item 友链数据
 * return：一张友链卡片的 HTML 文本
 */
function linkCard(item) {
    return `
<a
    class="link-card"
    href="${item.url}"
    data-category="${item.category ?? '其他'}"
    target="_blank"
    rel="noopener noreferrer"
>
    <span class="link-name">${item.name}</span>
    <span class="link-des">${item.description ?? ''}</span>
</a>`
}

/*
 * fn:友链页
 * des:头部 + 友链列表 + 分页区 + 页脚 + 回到顶部，所有链接一次铺进列表，
 *      脚本按分类分页，页码就是分类名
 * type:private
 * param:links 友链数组
 * return：整页 HTML 文本
 */
function linkPage(links) {
    let cards = ''
    for (let item of links) {
        cards += linkCard(item)
    }

    return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>友链 - ${logo}</title>
    <link rel="stylesheet" href="css/theme.css">
    <link rel="stylesheet" href="css/init.css">
    <link rel="stylesheet" href="css/header.css">
    <link rel="stylesheet" href="css/footer.css">
    <link rel="stylesheet" href="css/pages/link.css">
</head>
<body>
${header()}
    <main class="main">
        <div class="link-list">${cards}
        </div>
        <div class="link-pager-area">
            <div class="link-pager-nav">
                <button class="link-page-side" type="button" data-move="-1" disabled>上一页</button>
                <span class="link-page-numbers"></span>
                <button class="link-page-side" type="button" data-move="1">下一页</button>
                <div class="link-category-wrap">
                    <button class="link-page-side link-category-btn" type="button">分类 ▾</button>
                    <div class="link-dropdown is-hidden"></div>
                </div>
            </div>
            <div class="link-pager-info"></div>
        </div>
    </main>
${footer()}
${backToTop()}
    <script type="module" src="js/theme.js"></script>
    <script type="module" src="js/search.js"></script>
    <script type="module" src="js/common.js"></script>
    <script type="module" src="js/pages/link.js"></script>
</body>
</html>
`
}

/*
 * fn:生成友链页
 * des:读 config.link.js 的链接清单，写到 dist/link.html
 * type:public
 * return：无
 */
export function createLinkPage() {
    fs.writeFileSync(linkOutPath, linkPage(linkList))
}
