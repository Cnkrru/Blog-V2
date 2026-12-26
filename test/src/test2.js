import path from 'node:path'
import fs from 'node:fs'
import url from 'node:url'
import MarkdownIt from 'markdown-it'

/**
 * test2：把 static/test.md 渲染成 HTML，输出到 dist/test.html。
 */
export function test2() {
    console.log('//==============================//')
    const testDir = path.dirname(url.fileURLToPath(import.meta.url))
    const testMdPath = path.join(testDir, '..', 'static', 'test.md')
    const testOutPath = path.join(testDir, '..', 'dist', 'test.html')

    const md = new MarkdownIt()
    const testMd = String(fs.readFileSync(testMdPath))
    const result = md.render(testMd)

    fs.mkdirSync(path.dirname(testOutPath), { recursive: true })
    fs.writeFileSync(testOutPath, result)

    console.log(`已输出：${testOutPath}`)
}
