import fs from 'node:fs'
import {
    cssSrcDir,
    cssOutDir,
    jsSrcDir,
    jsOutDir,
    miniOutPath,
    miniSrcPath,
    robotSrcPath,
    robotOutPath,
} from '../config/path.js'

/*
 * fn:拷贝静态资源
 * des:css、js 两个目录整棵复制到 dist，目录结构保持一致；minisearch 的浏览器端 ESM 产物
 *      单独拷进 dist/js，最后复制 robots.txt
 * type:public
 * return：无
 */
export function copy() {
    fs.mkdirSync(cssOutDir, { recursive: true })
    fs.cpSync(cssSrcDir, cssOutDir, { recursive: true })

    fs.mkdirSync(jsOutDir, { recursive: true })
    fs.cpSync(jsSrcDir, jsOutDir, { recursive: true })

    fs.copyFileSync(miniSrcPath, miniOutPath)
    fs.copyFileSync(robotSrcPath, robotOutPath)
}
