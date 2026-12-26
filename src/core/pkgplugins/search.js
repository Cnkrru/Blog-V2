import fs from 'node:fs'
import { searchOutPath } from '../../config/path.js'

/*
 * fn:生成搜索索引
 * des:把文章清单裁成检索需要的字段，写成 dist/search.json，页面加载后由前端建索引；
 *      文章地址直接带上，前端拼结果链接时不用再按文件名猜
 * type:public
 * param:postList 文章清单
 * return：无
 */
export function searchCreate(postList) {
    let docs = []
    for (let i = 0; i < postList.length; i++) {
        let post = postList[i]
        docs.push({
            id: post.url,
            url: post.url,
            title: post.title ?? '',
            category: post.category ?? '',
            tags: post.tags ?? [],
            date: post.date ?? '',
        })
    }

    fs.writeFileSync(searchOutPath, JSON.stringify(docs))
}
