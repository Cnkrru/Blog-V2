import path from 'node:path'
import url from 'node:url'

/**
 * test1：node:path、node:url 基础用法。
 */
export function test1() {
    console.log('//==============================//')
    const fileUrl = import.meta.url
    const parseRes = path.parse(fileUrl)
    console.log(fileUrl)
    console.log(url.fileURLToPath(fileUrl))
    console.log(parseRes)
}
