import path from 'node:path'

// 源码目录和输出目录
export const srcDir = path.dirname(import.meta.dirname)
export const outDir = path.join(import.meta.dirname, '..', '..', 'dist')

// 文章目录：markdown 源放在仓库根目录的 content 下，与 src 平级
export const contentDir = path.join(srcDir, '..', 'content')
export const postSrcDir = path.join(contentDir, 'post')
export const aboutSrcPath = path.join(contentDir, 'about', 'index.md')

// 各个页面输出位置
export const indexOutPath = path.join(outDir, 'index.html')
export const aboutOutPath = path.join(outDir, 'about.html')
export const categoryOutPath = path.join(outDir, 'category.html')
export const tagOutPath = path.join(outDir, 'tag.html')
export const linkOutPath = path.join(outDir, 'link.html')
export const photoOutPath = path.join(outDir, 'photos.html')
export const nfOutPath = path.join(outDir, 'notfound.html')
export const postOutPath = path.join(outDir, 'posts')

// seo相关资源目录
export const sitemapOutPath = path.join(outDir, 'sitemap.xml')
export const rssOutPath = path.join(outDir, 'rss.xml')
export const searchOutPath = path.join(outDir, 'search.json')
export const robotSrcPath = path.join(srcDir, 'assets', 'robots.txt')
export const robotOutPath = path.join(outDir, 'robots.txt')

// css资源目录
export const cssSrcDir = path.join(srcDir, 'assets', 'css')
export const cssOutDir = path.join(outDir, 'css')

// js资源目录
export const jsSrcDir = path.join(srcDir, 'assets', 'js')
export const jsOutDir = path.join(outDir, 'js')

// minisearch 的浏览器端 ESM 产物，构建时原样拷进 dist/js，页面直接 import
export const miniSrcPath = path.join(
    srcDir,
    '..',
    'node_modules',
    'minisearch',
    'dist',
    'es',
    'index.js',
)
export const miniOutPath = path.join(jsOutDir, 'minisearch.js')
