import path from 'node:path'
import fs from 'node:fs'
import url from 'node:url'
import { IconDark } from '../../src/template/icons/dark.icon.js'

/**
 * test6：把暗色图标拼进一个最小 HTML，输出到 dist/test6.html。
 */
export function test6() {
    console.log('//==============================//')
    const testDir = path.dirname(url.fileURLToPath(import.meta.url))
    const outFile = path.join(testDir, '..', 'dist', 'test6.html')

    let out = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    ${IconDark}
</body>
</html>
    `

    fs.mkdirSync(path.dirname(outFile), { recursive: true })
    fs.writeFileSync(outFile, out)

    console.log(`已输出：${outFile}`)
}
