import fs from 'node:fs'
import { header } from '../common/header.js'
import { footer } from '../common/footer.js'
import { backToTop } from '../common/bttBtn.js'
import { logo } from '../../config/site.js'
import { photoList } from '../../config/config.photo.js'
import { photoOutPath } from '../../config/path.js'

/*
 * fn:相册卡片
 * des:封面取相册第一张图，名称与简介压在底部，右上角挂张数
 * type:private
 * param:album 单个相册
 * param:index 相册序号，脚本按它开详情
 * return：一张相册卡片的 HTML 文本
 */
function albumCard(album, index) {
    let cover = album.images[0] ?? { src: '', alt: album.name }

    return `
<button class="photo-card" type="button" data-album="${index}">
    <img
        class="photo-cover"
        src="${cover.src}"
        alt="${cover.alt ?? album.name}"
        loading="lazy"
    >
    <span class="photo-info">
        <span class="photo-name">${album.name}</span>
        <span class="photo-desc">${album.description ?? ''}</span>
    </span>
    <span class="photo-count">${album.images.length} 张</span>
</button>`
}

/*
 * fn:照片格子
 * des:图片铺满格子，点击交给灯箱，图注与拍摄日期带到 dataset
 * type:private
 * param:image 单张照片信息
 * param:index 该相册里的序号
 * return：一个照片格子的 HTML 文本
 */
function photoItem(image, index) {
    return `
                    <button
                        class="photo-item"
                        type="button"
                        data-index="${index}"
                        data-caption="${image.caption ?? ''}"
                        data-date="${image.shotAt ?? ''}"
                    >
                        <img
                            src="${image.src}"
                            alt="${image.alt ?? image.caption ?? ''}"
                            loading="lazy"
                        >
                    </button>`
}

/*
 * fn:相册详情
 * des:返回按钮加相册标题，下面是该相册的全部照片，默认隐藏
 * type:private
 * param:album 单个相册
 * param:index 相册序号
 * return：一个相册详情的 HTML 文本
 */
function albumDetail(album, index) {
    let photos = ''
    for (let i = 0; i < album.images.length; i++) {
        photos += photoItem(album.images[i], i)
    }

    return `
        <div class="photo-detail is-hidden" data-album="${index}">
            <div class="photo-head">
                <button class="photo-back" type="button">返回</button>
                <div class="photo-title">
                    <span class="photo-name">${album.name}</span>
                    <span class="photo-desc">
                        ${album.description ?? `${album.images.length} 张照片`}
                    </span>
                </div>
            </div>
            <div class="photo-gallery">${photos}
            </div>
        </div>`
}

/*
 * fn:图集页
 * des:头部 + 相册列表 + 每个相册的详情 + 页脚 + 灯箱 + 回到顶部；
 *      点相册开详情，点照片由 photo.js 开灯箱
 * type:private
 * param:albums 相册数组
 * return：整页 HTML 文本
 */
function photosPage(albums) {
    let cards = ''
    let details = ''
    for (let i = 0; i < albums.length; i++) {
        cards += albumCard(albums[i], i)
        details += albumDetail(albums[i], i)
    }

    return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>图集 - ${logo}</title>
    <link rel="stylesheet" href="css/theme.css">
    <link rel="stylesheet" href="css/init.css">
    <link rel="stylesheet" href="css/header.css">
    <link rel="stylesheet" href="css/footer.css">
    <link rel="stylesheet" href="css/pages/photo.css">
</head>
<body>
${header()}
    <main class="main">
        <div class="photo-list">${cards}
        </div>${details}
    </main>
${footer()}
${backToTop()}
    <div class="photo-viewer is-hidden">
        <button class="photo-viewer-close" type="button">×</button>
        <button class="photo-viewer-side photo-viewer-prev" type="button">‹</button>
        <img class="photo-viewer-img" src="" alt="">
        <button class="photo-viewer-side photo-viewer-next" type="button">›</button>
        <div class="photo-viewer-meta">
            <div class="photo-viewer-caption"></div>
            <div class="photo-viewer-sub"></div>
            <div class="photo-viewer-count"></div>
        </div>
    </div>
    <script type="module" src="js/theme.js"></script>
    <script type="module" src="js/search.js"></script>
    <script type="module" src="js/common.js"></script>
    <script type="module" src="js/pages/photo.js"></script>
</body>
</html>
`
}

/*
 * fn:生成图集页
 * des:读 config.photo.js 的相册清单，相册列表与详情一并写到 dist/photos.html
 * type:public
 * return：无
 */
export function createPhotosPage() {
    fs.writeFileSync(photoOutPath, photosPage(photoList))
}
