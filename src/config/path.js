import path from 'node:path'

const configDir = import.meta.url

export const srcDir = path.join(configDir, '..')
export const outDir = path.join(srcDir, '..', 'dist')

export const cssSrcDir = path.join(srcDir, 'assets', 'css')
export const cssOutDir = path.join(outDir, 'css')

export const jsSrcDir = path.join(srcDir, 'assets', 'js')
export const jsOutDir = path.join(outDir, 'js')

export const postSrcDir = path.join(srcDir, '..', 'posts')
export const postOutDir = path.join(outDir, 'posts')

export const indexOutPath = path.join(outDir, 'index.html')
export const aboutOutPath = path.join(outDir, 'about.html')
export const categoryOutPath = path.join(outDir, 'category.html')
export const tagOutPath = path.join(outDir, 'tag.html')
export const linkOutPath = path.join(outDir, 'link.html')
export const photoOutPath = path.join(outDir, 'photo.html')
export const nfOutPath = path.join(outDir, 'notfound.html')

export const sitemapOutPath = path.join(outDir, 'sitemap.xml')
export const rssOutPath = path.join(outDir, 'rss.xml')
export const robotSrcPath = path.join(srcDir, 'assets', 'robots.txt')
export const robotOutPath = path.join(outDir, 'robots.txt')
