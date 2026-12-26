import fs from 'node:fs'
import { header } from '../common/header.js'
import { footer } from '../common/footer.js'
import { logo } from '../../config/site.js'
import { nfOutPath } from '../../config/path.js'

/*
 * fn:404 页
 * des:一个大号 404 加一句说明，下面给回首页的入口
 * type:private
 * return：整页 HTML 文本
 */
function nfPage() {
    return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>页面不存在 - ${logo}</title>
    <link rel="stylesheet" href="css/theme.css">
    <link rel="stylesheet" href="css/init.css">
    <link rel="stylesheet" href="css/header.css">
    <link rel="stylesheet" href="css/footer.css">
    <link rel="stylesheet" href="css/pages/notFound.css">
</head>
<body>
${header()}
    <main class="main">
        <div class="notfound">
            <p class="notfound-code">404</p>
            <p class="notfound-desc">这个页面不存在，可能已经被删掉了</p>
            <a class="notfound-link" href="index.html">回首页</a>
        </div>
    </main>
${footer()}
    <script type="module" src="js/theme.js"></script>
    <script type="module" src="js/search.js"></script>
</body>
</html>
`
}

/*
 * fn:生成 404 页
 * des:固定内容，写到 dist/notfound.html
 * type:public
 * return：无
 */
export function createNotFoundPage() {
    fs.writeFileSync(nfOutPath, nfPage())
}
