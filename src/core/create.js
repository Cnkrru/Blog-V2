import { createIndexPage } from '../template/pages/index.js'
import { createCategoryPage } from '../template/pages/category.js'
import { createTagPage } from '../template/pages/tag.js'
import { createLinkPage } from '../template/pages/link.js'
import { createPhotosPage } from '../template/pages/photos.js'
import { createPostPage } from '../template/pages/post.js'
import { createAboutPage } from '../template/pages/about.js'
import { createNotFoundPage } from '../template/pages/notFound.js'

/*
 * fn:生成全部页面
 * des:首页、分类、标签、友链、图集、文章、关于、404 依次写出
 * type:public
 * return：无
 */
export function create() {
    createIndexPage()
    createCategoryPage()
    createTagPage()
    createLinkPage()
    createPhotosPage()
    createPostPage()
    createAboutPage()
    createNotFoundPage()
}
