// 相册列表、相册详情与灯箱
let albumList = document.querySelector('.photo-list')
let albumDetails = document.querySelectorAll('.photo-detail')
let viewer = document.querySelector('.photo-viewer')
let viewerImg = document.querySelector('.photo-viewer-img')
let viewerCaption = document.querySelector('.photo-viewer-caption')
let viewerSub = document.querySelector('.photo-viewer-sub')
let viewerCount = document.querySelector('.photo-viewer-count')

// 灯箱当前所在相册的照片按钮与序号
let photoItems = []
let photoIndex = 0

/*
 * fn:打开相册
 * des:收起相册列表，只显示被点中的那册详情
 * type:private
 * param:index 相册序号
 * return：无
 */
function openAlbum(index) {
    albumList.classList.add('is-hidden')
    for (let i = 0; i < albumDetails.length; i++) {
        albumDetails[i].classList.toggle(
            'is-hidden',
            Number(albumDetails[i].dataset.album) !== index,
        )
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
}

/*
 * fn:返回列表
 * des:藏起所有相册详情，把列表放回来
 * type:private
 * return：无
 */
function closeAlbum() {
    for (let i = 0; i < albumDetails.length; i++) {
        albumDetails[i].classList.add('is-hidden')
    }
    albumList.classList.remove('is-hidden')
}

/*
 * fn:刷新灯箱内容
 * des:按当前序号取照片，换图、图注、拍摄日期与第几张
 * type:private
 * return：无
 */
function viewerInfo() {
    let item = photoItems[photoIndex]
    let image = item.querySelector('img')
    viewerImg.src = image.src
    viewerImg.alt = image.alt
    viewerCaption.textContent = item.dataset.caption
    viewerSub.textContent = item.dataset.date
    viewerCount.textContent = `${photoIndex + 1} / ${photoItems.length}`
}

/*
 * fn:打开灯箱
 * des:记下当前相册的照片与序号，锁住页面滚动
 * type:private
 * param:items 当前相册的照片按钮
 * param:index 点中的序号
 * return：无
 */
function openViewer(items, index) {
    photoItems = items
    photoIndex = index
    viewerInfo()
    viewer.classList.remove('is-hidden')
    document.body.style.overflow = 'hidden'
}

/*
 * fn:关闭灯箱
 * des:藏起灯箱，把页面滚动放回来
 * type:private
 * return：无
 */
function closeViewer() {
    viewer.classList.add('is-hidden')
    document.body.style.overflow = ''
}

/*
 * fn:灯箱翻页
 * des:首尾循环，越界时绕到另一头
 * type:private
 * param:step -1 上一张，1 下一张
 * return：无
 */
function moveViewer(step) {
    photoIndex = (photoIndex + step + photoItems.length) % photoItems.length
    viewerInfo()
}

/*
 * fn:绑定点击
 * des:相册卡片、返回、照片、灯箱按钮与遮罩全在一次委托里处理
 * type:private
 * return：无
 */
function clickEvent() {
    document.addEventListener('click', (event) => {
        let card = event.target.closest('.photo-card')
        if (card) {
            openAlbum(Number(card.dataset.album))
            return
        }

        if (event.target.closest('.photo-back')) {
            closeAlbum()
            return
        }

        let photo = event.target.closest('.photo-item')
        if (photo) {
            let detail = photo.closest('.photo-detail')
            openViewer(detail.querySelectorAll('.photo-item'), Number(photo.dataset.index))
            return
        }

        if (event.target.closest('.photo-viewer-close')) {
            closeViewer()
            return
        }

        if (event.target.closest('.photo-viewer-prev')) {
            moveViewer(-1)
            return
        }

        if (event.target.closest('.photo-viewer-next')) {
            moveViewer(1)
            return
        }

        if (event.target === viewer) {
            closeViewer()
        }
    })
}

/*
 * fn:绑定键盘
 * des:灯箱打开时 ESC 关闭、左右方向键翻页
 * type:private
 * return：无
 */
function keyEvent() {
    document.addEventListener('keydown', (event) => {
        if (viewer.classList.contains('is-hidden')) {
            return
        }
        if (event.key === 'Escape') {
            closeViewer()
        }
        if (event.key === 'ArrowLeft') {
            moveViewer(-1)
        }
        if (event.key === 'ArrowRight') {
            moveViewer(1)
        }
    })
}

clickEvent()
keyEvent()
