import path from 'node:path'
import fs from 'node:fs'
import url from 'node:url'
import MarkdownIt from 'markdown-it'

// test1
console.log('//==============================//')
const fileUrl = import.meta.url
const parseRes = path.parse(fileUrl)
console.log(fileUrl)
console.log(url.fileURLToPath(fileUrl))
console.log(parseRes)

// test2
console.log('//==============================//')
const filePath = url.fileURLToPath(fileUrl)
const testMdPath = path.join(filePath, '..', 'test.md')
const testOutPath = path.join(filePath, '..', 'dist', 'test.html')
const md = new MarkdownIt()
// console.log(testMdPath)
let testMd = String(fs.readFileSync(testMdPath))
// console.log(testMd)
const result = md.render(testMd)
// console.log(result)
fs.writeFileSync(testOutPath, result)
