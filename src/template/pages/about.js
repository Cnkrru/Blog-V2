import fs from 'node:fs'
import { header } from '../common/header.js'
import { footer } from '../common/footer.js'
import { backToTop } from '../common/bttBtn.js'
import { logo } from '../../config/site.js'
import { mdToHtml } from '../../core/pkgplugins/mdToHtml.js'
import { aboutOutPath, aboutSrcPath } from '../../config/path.js'

/*
 * fn:关于页
 * des:头部 + 标题 + 正文区 + 页脚，外壳与文章页同一套结构，样式也对齐文章页
 * type:private
 * param:content 正文 HTML 文本
 * return：整页 HTML 文本
 */
function aboutPage(content) {
    return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>关于 - ${logo}</title>
    <link rel="stylesheet" href="css/theme.css">
    <link rel="stylesheet" href="css/init.css">
    <link rel="stylesheet" href="css/header.css">
    <link rel="stylesheet" href="css/footer.css">
    <link rel="stylesheet" href="css/content.css">
    <link rel="stylesheet" href="css/pages/post.css">
    <link rel="stylesheet" href="css/pages/about.css">
</head>
<body>
${header()}
    <main class="main">
        <article class="post">
            <header class="post-head">
                <h1 class="post-title">关于我</h1>
            </header>
            <div class="content">${content}
            </div>
        </article>
    </main>
${footer()}
${backToTop()}
    <script type="module" src="js/theme.js"></script>
    <script type="module" src="js/search.js"></script>
    <script type="module" src="js/common.js"></script>
</body>
</html>
`
}

/*
 * fn:生成关于页
 * des:读 content/about/index.md 渲染正文，写到 dist/about.html
 * type:public
 * return：无
 */
export function createAboutPage() {
    let content = mdToHtml(fs.readFileSync(aboutSrcPath, 'utf8'))
    let aboutHtml = aboutPage(content)
    fs.writeFileSync(aboutOutPath, aboutHtml)
}
