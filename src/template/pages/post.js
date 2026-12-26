import fs from 'node:fs'
import path from 'node:path'
import { header } from '../common/header.js'
import { footer } from '../common/footer.js'
import { backToTop } from '../common/bttBtn.js'
import { logo } from '../../config/site.js'
import { IconCalendar } from '../icons/calendar.icon.js'
import { IconRefresh } from '../icons/refresh.icon.js'
import { IconFile } from '../icons/file.icon.js'
import { IconClock } from '../icons/clock.icon.js'
import { IconToc } from '../icons/toc.icon.js'
import { readPostList } from '../../core/pkgplugins/mdParse.js'
import { getHeadings } from '../../core/pkgplugins/mdToHtml.js'
import { postOutPath } from '../../config/path.js'

// 文章列表缓存：首次读盘后记住，worker 里只解析一次，不必每篇都重新读 markdown
let list = null

/*
 * fn:文章标签
 * des:把 tags 数组拼成一串小标签
 * type:private
 * param:tags 标签数组
 * return：标签的 HTML 文本
 */
function tagList(tags) {
    let list = tags ?? []
    let html = ''
    for (let tag of list) {
        html += `<span class="post-tag">${tag}</span>`
    }
    return html
}

/*
 * fn:正文统计
 * des:去掉代码块与图片后，中文按字、英文按词计数，阅读时长按每分钟 400 折算
 * type:private
 * param:text 正文 markdown 原文
 * return：含 wordCount 与 readTime 的对象
 */
function postStat(text) {
    let plain = (text ?? '')
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
        .replace(/<[^>]+>/g, ' ')
    let cn = plain.match(/[\u4e00-\u9fa5]/g) ?? []
    let en = plain.match(/[a-zA-Z0-9]+/g) ?? []
    let count = cn.length + en.length
    return { wordCount: count, readTime: Math.max(1, Math.round(count / 400)) }
}

/*
 * fn:状态条
 * des:左侧总字数，右侧预计阅读时长，数值加粗、单位用弱色
 * type:private
 * param:stat 含 wordCount 与 readTime 的统计对象
 * return：状态条的 HTML 文本
 */
function statBar(stat) {
    return `
            <div class="post-stat">
                <span class="post-stat-item">
                    ${IconFile}<b class="post-stat-value">${stat.wordCount}</b>总字数
                </span>
                <span class="post-stat-item">
                    ${IconClock}<b class="post-stat-value">${stat.readTime}</b>分钟阅读
                </span>
            </div>`
}

/*
 * fn:文章头部
 * des:标题一行，下面接日期、分类、标签与状态条
 * type:private
 * param:post 单篇文章数据
 * param:stat 正文统计
 * return：文章头部的 HTML 文本
 */
function postHead(post, stat) {
    return `
        <header class="post-head">
            <h1 class="post-title">${post.title}</h1>
            <div class="post-meta">
                <time class="post-date">${post.date}</time>
                <span class="post-category">${post.category}</span>
                ${tagList(post.tags)}
            </div>${statBar(stat)}
        </header>`
}

/*
 * fn:发布更新日期条
 * des:左侧发布日期，有 updated 时右侧补一条更新时间；没有 updated 只显示发布
 * type:private
 * param:post 单篇文章数据
 * return：日期条的 HTML 文本
 */
function editBar(post) {
    let update = ''
    if (post.updated) {
        update = `
            <span class="post-edit-item">
                ${IconRefresh}<span class="post-edit-label">更新于</span>
                <b class="post-edit-value">${post.updated}</b>
            </span>`
    }

    return `
        <div class="post-edit">
            <span class="post-edit-item">
                ${IconCalendar}<span class="post-edit-label">发布</span>
                <b class="post-edit-value">${post.date}</b>
            </span>${update}
        </div>`
}

/*
 * fn:更新记录
 * des:front matter 的 history 每项是「日期 说明」或纯说明，日期单独成列；没有记录时不输出
 * type:private
 * param:history 更新记录数组
 * return：更新记录的 HTML 文本，没有记录时为空串
 */
function historyArea(history) {
    let items = Array.isArray(history) ? history : []
    let rows = ''

    for (let item of items) {
        let text = String(item).trim()
        if (!text) {
            continue
        }
        let match = text.match(/^(\d{4}[-/]\d{1,2}[-/]\d{1,2})\s+([\s\S]*)$/)
        rows += `
                <li class="post-history-item">
                    <time>${match ? match[1] : ''}</time><span>${match ? match[2] : text}</span>
                </li>`
    }

    if (!rows) {
        return ''
    }

    return `
        <div class="post-history">
            <div class="post-history-head">${IconClock}<span>更新记录</span></div>
            <ul class="post-history-list">${rows}
            </ul>
        </div>`
}

/*
 * fn:目录弹层
 * des:常驻按钮浮在回到顶部上方，点开用原生 dialog 居中展示目录；正文没有二三级标题时整块不输出
 * type:private
 * param:headings 正文标题数组
 * return：目录按钮与弹层的 HTML 文本，没有标题时为空串
 */
function tocArea(headings) {
    let list = ''
    for (let item of headings) {
        if (item.level !== 2 && item.level !== 3) {
            continue
        }
        list += `
                <a class="post-toc-item post-toc-item-l${item.level}" href="#${item.id}">${item.text}</a>`
    }

    if (!list) {
        return ''
    }

    return `
    <button class="post-toc-btn" type="button">${IconToc}</button>
    <dialog class="post-toc-dialog">
        <div class="post-toc-head">
            <span class="post-toc-title">目录</span>
            <button class="post-toc-close" type="button">×</button>
        </div>
        <nav class="post-toc-list">${list}
        </nav>
    </dialog>`
}

/*
 * fn:上下篇条目
 * des:有相邻文章时按相邻文章的 url 取同目录文件名给链接，没有时占位提示
 * type:private
 * param:post 相邻文章数据，可能为空
 * param:label 上一篇或下一篇
 * param:emptyText 没有相邻文章时的提示
 * return：一条上下篇的 HTML 文本
 */
function navItem(post, label, emptyText) {
    if (!post) {
        return `
                <span class="post-nav-item is-empty">
                    <span class="post-nav-label">${label}</span>
                    <span class="post-nav-title">${emptyText}</span>
                </span>`
    }

    return `
                <a class="post-nav-item" href="./${path.basename(post.url)}">
                    <span class="post-nav-label">${label}</span>
                    <span class="post-nav-title">${post.title}</span>
                </a>`
}

/*
 * fn:文章页
 * des:文章页在 posts 目录下，头部与页脚传 ../ 前缀；正文由 markdown 渲染结果传进来，
 *      正文开头的一级标题去掉，标题统一由页头渲染；目录按正文二三级标题生成
 * type:private
 * param:post 单篇文章数据
 * param:prevPost 上一篇，没有时传 null
 * param:nextPost 下一篇，没有时传 null
 * param:content 正文 HTML 文本
 * return：整页 HTML 文本
 */
function postPage(post, prevPost, nextPost, content) {
    let body = content.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/, '')
    let headings = getHeadings(body)

    return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${post.title} - ${logo}</title>
    <link rel="stylesheet" href="../css/theme.css">
    <link rel="stylesheet" href="../css/init.css">
    <link rel="stylesheet" href="../css/header.css">
    <link rel="stylesheet" href="../css/footer.css">
    <link rel="stylesheet" href="../css/content.css">
    <link rel="stylesheet" href="../css/toast.css">
    <link rel="stylesheet" href="../css/pages/post.css">
</head>
<body>
${header('../')}
    <main class="main">
        <div class="post-main">
            <article class="post">
                ${postHead(post, postStat(post.content))}${editBar(post)}${historyArea(post.history)}
                <div class="content">${body}
                </div>
            </article>
            <nav class="post-nav">
                ${navItem(prevPost, '上一篇', '已经是第一篇了')}
                ${navItem(nextPost, '下一篇', '已经是最后一篇了')}
            </nav>
        </div>
    </main>${tocArea(headings)}
${footer()}
${backToTop()}
    <script type="module" src="../js/theme.js"></script>
    <script type="module" src="../js/search.js"></script>
    <script type="module" src="../js/common.js"></script>
    <script type="module" src="../js/pages/post.js"></script>
</body>
</html>
`
}

/*
 * fn:文章列表
 * des:没有缓存时读一次 content/post 并解析，之后直接返回同一份数组
 * type:private
 * return：文章数组
 */
function postList() {
    if (!list) {
        list = readPostList()
    }

    return list
}

/*
 * fn:生成第 index 篇文章页
 * des:只渲染并写出指定序号的文章，相邻文章按同一份列表取前后各一篇
 * type:public
 * param:index 文章序号，从 0 开始
 * return：无
 */
export function createPostPageAt(index) {
    let posts = postList()
    let item = posts[index]
    if (!item) {
        return
    }

    if (!fs.existsSync(postOutPath)) {
        fs.mkdirSync(postOutPath, { recursive: true })
    }

    let outPath = path.join(postOutPath, path.basename(item.url))
    let html = postPage(item, posts[index - 1] ?? null, posts[index + 1] ?? null, item.html)
    fs.writeFileSync(outPath, html)
}

/*
 * fn:生成文章页
 * des:读 content/post 下的 markdown，逐个渲染写到 dist/posts，文件名后直接加 .html；
 *      相邻文章按 order 升序取前后各一篇，交给模板拼上下篇
 * type:public
 * return：无
 */
export function createPostPage() {
    let posts = postList()
    for (let i = 0; i < posts.length; i++) {
        createPostPageAt(i)
    }
}
