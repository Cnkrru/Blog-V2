import fs from 'node:fs'
import { header } from '../common/header.js'
import { footer } from '../common/footer.js'
import { backToTop } from '../common/bttBtn.js'
import { logo } from '../../config/site.js'
import { readPostList } from '../../core/pkgplugins/mdParse.js'
import { categoryOutPath } from '../../config/path.js'

/*
 * fn:视图规则
 * des:分类视图按分类名升序，年份与月份视图按时间新到旧
 * type:private
 * param:mode 视图序号，0 分类、1 年份、2 月份
 * return：分组键函数与是否倒序
 */
function viewRule(mode) {
    if (mode === 1) {
        return { key: (post) => (post.date ?? '').slice(0, 4), reverse: true }
    }
    if (mode === 2) {
        return { key: (post) => (post.date ?? '').slice(0, 7), reverse: true }
    }
    return { key: (post) => post.category ?? '未分类', reverse: false }
}

/*
 * fn:分组
 * des:按视图规则算出每篇文章的桶键，同键收进一组，组名排序后返回
 * type:private
 * param:posts 文章数组
 * param:mode 视图序号
 * return：分组数组，每项含 name 与 items
 */
function buildGroups(posts, mode) {
    let rule = viewRule(mode)
    let groupMap = new Map()

    for (let post of posts) {
        let name = rule.key(post) || '未分类'
        if (!groupMap.has(name)) {
            groupMap.set(name, [])
        }
        groupMap.get(name).push(post)
    }

    let names = Array.from(groupMap.keys()).sort()
    if (rule.reverse) {
        names.reverse()
    }

    let groups = []
    for (let name of names) {
        groups.push({ name, items: groupMap.get(name) })
    }
    return groups
}

/*
 * fn:归档条目
 * des:一行放下标题、最多两个标签与日期
 * type:private
 * param:post 单篇文章数据
 * return：一条归档记录的 HTML 文本
 */
function archItem(post) {
    let tags = post.tags ?? []
    let tagHtml = ''
    for (let i = 0; i < tags.length && i < 2; i++) {
        tagHtml += `<span class="category-item-tag">${tags[i]}</span>`
    }

    return `
                        <a class="category-item" href="${post.url}">
                            <span class="category-item-title">${post.title}</span>
                            <span class="category-item-tags">${tagHtml}</span>
                            <time class="category-item-date">${post.date}</time>
                        </a>`
}

/*
 * fn:归档分组
 * des:组头是名称、篇数与箭头，组体默认收起，靠 is-open 类展开
 * type:private
 * param:group 分组数据
 * return：一个分组区块的 HTML 文本
 */
function archGroup(group) {
    let items = ''
    for (let post of group.items) {
        items += archItem(post)
    }

    return `
                    <section class="category-group">
                        <button class="category-group-head" type="button">
                            <span class="category-group-name">${group.name}</span>
                            <span class="category-group-count">${group.items.length} 篇</span>
                            <span class="category-group-arrow"></span>
                        </button>
                        <div class="category-group-body">
                            <div class="category-group-list">${items}
                            </div>
                        </div>
                    </section>`
}

/*
 * fn:单个视图
 * des:按视图序号分组并输出，非首个视图先隐藏，等脚本切换
 * type:private
 * param:posts 文章数组
 * param:mode 视图序号
 * return：一个视图容器的 HTML 文本
 */
function viewBox(posts, mode) {
    let groups = buildGroups(posts, mode)
    let list = ''
    for (let group of groups) {
        list += archGroup(group)
    }

    let className = mode === 0 ? 'category-view' : 'category-view is-hidden'
    return `
            <div class="${className}" data-view="${mode}">${list}
            </div>`
}

/*
 * fn:分类页
 * des:头部 + 三个视图切换按钮 + 分类、年份、月份三套归档 + 页脚 + 回到顶部，
 *      脚本按按钮切换视图与展开分组
 * type:private
 * param:posts 文章数组
 * return：整页 HTML 文本
 */
function categoryPage(posts) {
    let views = ''
    for (let mode = 0; mode < 3; mode++) {
        views += viewBox(posts, mode)
    }

    return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>分类 - ${logo}</title>
    <link rel="stylesheet" href="css/theme.css">
    <link rel="stylesheet" href="css/init.css">
    <link rel="stylesheet" href="css/header.css">
    <link rel="stylesheet" href="css/footer.css">
    <link rel="stylesheet" href="css/pages/category.css">
</head>
<body>
${header()}
    <main class="main">
        <div class="category-tabs">
            <button class="category-tab is-active" type="button" data-view="0">分类</button>
            <button class="category-tab" type="button" data-view="1">年份</button>
            <button class="category-tab" type="button" data-view="2">月份</button>
        </div>${views}
    </main>
${footer()}
${backToTop()}
    <script type="module" src="js/theme.js"></script>
    <script type="module" src="js/search.js"></script>
    <script type="module" src="js/common.js"></script>
    <script type="module" src="js/pages/category.js"></script>
</body>
</html>
`
}

/*
 * fn:生成分类页
 * des:文章按分类、年份、月份三种方式分组渲染，写到 dist/category.html
 * type:public
 * return：无
 */
export function createCategoryPage() {
    fs.writeFileSync(categoryOutPath, categoryPage(readPostList()))
}
