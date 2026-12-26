import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'
import matter from 'gray-matter'

/**
 * test4：用 gray-matter 解析 static/test.md 的头部与正文。
 */
export function test4() {
    console.log('//==============================//')
    // fileURLToPath 把 file:// 的 URL 换成普通路径，再取所在目录，才能往下拼文件名
    const testDir = path.dirname(url.fileURLToPath(import.meta.url))
    const testMdPath = path.join(testDir, '..', 'static', 'test.md')

    const testMd = fs.readFileSync(testMdPath, 'utf8')
    console.log(matter(testMd))
}
