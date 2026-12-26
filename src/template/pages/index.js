import fs from 'node:fs'
import { header } from '../common/header.js'
import { footer } from '../common/footer.js'
import { backToTop } from '../common/bttBtn.js'
import { logo } from '../../config/site.js'
import { readPostList } from '../../core/pkgplugins/mdParse.js'
import { indexOutPath } from '../../config/path.js'

/*
 * fn:文章标签
 * des:把一篇文章的 tags 拼成一串小标签
 * type:private
 * param:tags 标签数组
 * return：标签的 HTML 文本
 */
function tagList(tags) {
    let list = tags ?? []
    let html = ''
    for (let tag of list) {
        html += `<span class="index-tag">${tag}</span>`
    }
    return html
}

/*
 * fn:文章卡片
 * des:整张卡片是一个链接，标题、描述、日期、分类与标签都放在里面，点哪都能进文章
 * type:private
 * param:item 单篇文章数据
 * return：一张卡片的 HTML 文本
 */
function postItem(item) {
    return `
            <a class="index-item" href="${item.url}">
                <h2 class="index-title">${item.title}</h2>
                <p class="index-desc">${item.description}</p>
                <div class="index-meta">
                    <time class="index-date">${item.date}</time>
                    <span class="index-category">${item.category}</span>
                    ${tagList(item.tags)}
                </div>
            </a>`
}

/*
 * fn:首页
 * des:头部 + 文章卡片列表 + 分页容器 + 页脚 + 回到顶部，卡片全部输出到页面，
 *      由 index.js 按每页六条做分页
 * type:private
 * param:posts 文章数组
 * return：整页 HTML 文本
 */
function indexPage(posts) {
    let list = ''
    for (let item of posts) {
        list += postItem(item)
    }

    return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${logo}</title>
    <link rel="stylesheet" href="css/theme.css">
    <link rel="stylesheet" href="css/init.css">
    <link rel="stylesheet" href="css/header.css">
    <link rel="stylesheet" href="css/footer.css">
    <link rel="stylesheet" href="css/pages/index.css">
</head>
<body>
${header()}
    <main class="main">
        <section class="index-list">${list}
        </section>
        <nav class="index-pager is-hidden"></nav>
    </main>
${footer()}
${backToTop()}
    <script type="module" src="js/theme.js"></script>
    <script type="module" src="js/search.js"></script>
    <script type="module" src="js/common.js"></script>
    <script type="module" src="js/pages/index.js"></script>
</body>
</html>
`
}

/*
 * fn:生成首页
 * des:读 content/post 下的 markdown，按 order 排好序渲染文章卡片，写到 dist/index.html
 * type:public
 * return：无
 */
export function createIndexPage() {
    fs.writeFileSync(indexOutPath, indexPage(readPostList()))
}
