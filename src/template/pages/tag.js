import fs from 'node:fs'
import { header } from '../common/header.js'
import { footer } from '../common/footer.js'
import { backToTop } from '../common/bttBtn.js'
import { logo } from '../../config/site.js'
import { readPostList } from '../../core/pkgplugins/mdParse.js'
import { tagOutPath } from '../../config/path.js'

/*
 * fn:收集标签
 * des:扫一遍文章，把出现过的标签各收一条，并记下该标签下的文章
 * type:private
 * param:posts 文章数组
 * return：标签数组，每项含 name 与 posts
 */
function tagList(posts) {
    let tags = []
    let tagMap = new Map()

    for (let post of posts) {
        let seen = new Set()
        for (let name of post.tags ?? []) {
            if (seen.has(name)) {
                continue
            }
            seen.add(name)
            if (!tagMap.has(name)) {
                let tag = { name, posts: [] }
                tagMap.set(name, tag)
                tags.push(tag)
            }
            tagMap.get(name).posts.push(post)
        }
    }
    return tags
}

/*
 * fn:标签云按钮
 * des:一个标签一个胶囊，带篇数，首个默认选中
 * type:private
 * param:tag 单个标签
 * param:index 标签序号，脚本按它切面板
 * return：一个标签按钮的 HTML 文本
 */
function tagChip(tag, index) {
    let className = index === 0 ? 'tag-chip is-active' : 'tag-chip'
    return `
            <button
                class="${className}"
                type="button"
                data-tag="${index}"
            >${tag.name}<span class="tag-count">${tag.posts.length}</span></button>`
}

/*
 * fn:时间线条目
 * des:圆点、标题、日期一行放下
 * type:private
 * param:post 单篇文章数据
 * return：一条时间线记录的 HTML 文本
 */
function tagItem(post) {
    return `
<a class="tag-item" href="${post.url}">
    <span class="tag-dot"></span>
    <span class="tag-item-title">${post.title}</span>
    <time class="tag-item-date">${post.date}</time>
</a>`
}

/*
 * fn:标签面板
 * des:标题行加该标签下的全部文章，非选中标签的面板先隐藏
 * type:private
 * param:tag 单个标签
 * param:index 标签序号
 * return：一个标签面板的 HTML 文本
 */
function tagPanel(tag, index) {
    let items = ''
    for (let post of tag.posts) {
        items += tagItem(post)
    }

    let className = index === 0 ? 'tag-panel' : 'tag-panel is-hidden'
    return `
            <div class="${className}" data-tag="${index}">
                <div class="tag-bar">
                    <span class="tag-bar-title">「${tag.name}」下的文章</span>
                </div>
                <div class="tag-body">${items}
                </div>
            </div>`
}

/*
 * fn:标签页
 * des:头部 + 标签云 + 按标签分面板的时间线 + 页脚 + 回到顶部，脚本按点中的标签切显示
 * type:private
 * param:tags 标签数组
 * return：整页 HTML 文本
 */
function tagPage(tags) {
    let cloud = ''
    let panels = ''
    for (let i = 0; i < tags.length; i++) {
        cloud += tagChip(tags[i], i)
        panels += tagPanel(tags[i], i)
    }

    return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>标签 - ${logo}</title>
    <link rel="stylesheet" href="css/theme.css">
    <link rel="stylesheet" href="css/init.css">
    <link rel="stylesheet" href="css/header.css">
    <link rel="stylesheet" href="css/footer.css">
    <link rel="stylesheet" href="css/pages/tag.css">
</head>
<body>
${header()}
    <main class="main">
        <div class="tag-cloud">${cloud}
        </div>
        <div class="tag-timeline">${panels}
        </div>
    </main>
${footer()}
${backToTop()}
    <script type="module" src="js/theme.js"></script>
    <script type="module" src="js/search.js"></script>
    <script type="module" src="js/common.js"></script>
    <script type="module" src="js/pages/tag.js"></script>
</body>
</html>
`
}

/*
 * fn:生成标签页
 * des:从文章 front matter 统计标签，标签云与面板写到 dist/tag.html
 * type:public
 * return：无
 */
export function createTagPage() {
    fs.writeFileSync(tagOutPath, tagPage(tagList(readPostList())))
}
