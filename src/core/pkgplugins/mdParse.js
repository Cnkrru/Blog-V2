import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { mdToHtml } from './mdToHtml.js'
import { postSrcDir } from '../../config/path.js'

/*
 * fn:解析 markdown 文本
 * des:拆出 front matter 与正文，再把正文交给 mdToHtml 渲染
 * type:public
 * param:text markdown 原文
 * return：{ data, content, html }，data 是 front matter，content 是未渲染的正文
 */
export function mdParse(text) {
    let { data, content } = matter(text)
    return { data, content, html: mdToHtml(content) }
}

/*
 * fn:解析 markdown 文件
 * des:读盘后按 mdParse 处理，文章页与关于页都走这里
 * type:public
 * param:filePath markdown 文件的绝对路径
 * return：{ data, content, html }；文件不存在时返回空结果，方便构建时空目录不报错
 */
export function mdParseFile(filePath) {
    if (!fs.existsSync(filePath)) {
        return { data: {}, content: '', html: '' }
    }
    return mdParse(fs.readFileSync(filePath, 'utf8'))
}

/*
 * fn:读全部文章
 * des:遍历 content/post，取 front matter 与渲染结果，按 order 升序；首页、分类、标签、文章页共用
 *      日期原样取用，不做格式处理，需要规范就写在 front matter 里
 * type:public
 * return：文章数组
 */
export function readPostList() {
    let posts = []

    for (let name of fs.readdirSync(postSrcDir)) {
        if (!name.endsWith('.md')) {
            continue
        }
        let { data, content, html } = mdParseFile(path.join(postSrcDir, name))
        posts.push({
            title: data.title ?? '',
            description: data.description ?? '',
            category: data.category ?? '',
            tags: data.tags ?? [],
            date: data.date ?? '',
            updated: data.updated ?? '',
            history: data.history ?? [],
            order: data.order ?? Number.MAX_SAFE_INTEGER,
            url: 'posts/' + name + '.html',
            content,
            html,
        })
    }

    posts.sort((a, b) => a.order - b.order)
    return posts
}
