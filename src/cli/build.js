import fs from 'node:fs'
import { outDir } from '../config/path.js'
import { copy } from '../core/copy.js'
import { create } from '../core/create.js'
import { Log } from '../core/log.js'
import { readPostList } from '../core/pkgplugins/mdParse.js'
import { searchCreate } from '../core/pkgplugins/search.js'

/*
 * fn:入口
 * des:先清空产物目录，再拷静态资源，随后生成全部页面，最后写搜索索引并输出耗时
 * type:private
 * return：无
 */
function main() {
    let startTime = Date.now()

    fs.rmSync(outDir, { recursive: true, force: true })
    fs.mkdirSync(outDir, { recursive: true })
    copy()

    create()
    searchCreate(readPostList())

    Log.info(`此次构建耗时${Date.now() - startTime}ms`)
}

main()
