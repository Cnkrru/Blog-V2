// 每页显示的文章数
let PAGE_SIZE = 6

// 页面上全部文章卡片与分页容器
let postList = document.querySelectorAll('.index-item')
let pager = document.querySelector('.index-pager')

// 总页数，卡片不够一页时也是 1 页
let pageCount = Math.ceil(postList.length / PAGE_SIZE)

// 当前页
let pageNow = 1

/*
 * fn:翻页
 * des:按页码算出区间，区间外的卡片隐藏，区间内的显示，然后重画分页条
 * type:private
 * param:page 目标页码，从 1 开始
 * return：无
 */
function showPage(page) {
    pageNow = page
    let start = (page - 1) * PAGE_SIZE
    for (let i = 0; i < postList.length; i++) {
        postList[i].classList.toggle('is-hidden', i < start || i >= start + PAGE_SIZE)
    }
    pagerRender()
}

/*
 * fn:分页按钮
 * des:生成一个按钮，当前页加高亮类，禁用时带上 disabled
 * type:private
 * param:page 目标页码
 * param:text 按钮文本
 * param:active 是否当前页
 * param:disabled 是否禁用
 * return：按钮的 HTML 文本
 */
function pagerBtnTem(page, text, active, disabled) {
    let className = active ? 'index-pager-btn is-active' : 'index-pager-btn'
    let disabledAttr = disabled ? ' disabled' : ''
    return `
        <button
            class="${className}"
            type="button"
            data-page="${page}"${disabledAttr}
        >${text}</button>`
}

/*
 * fn:渲染分页条
 * des:只有一页时整条不显示，多页时输出上一页、全部页码、下一页
 * type:private
 * return：无
 */
function pagerRender() {
    if (pageCount <= 1) {
        pager.classList.add('is-hidden')
        return
    }

    let html = pagerBtnTem(pageNow - 1, '上一页', false, pageNow === 1)
    for (let i = 1; i <= pageCount; i++) {
        html += pagerBtnTem(i, i, i === pageNow, false)
    }
    html += pagerBtnTem(pageNow + 1, '下一页', false, pageNow === pageCount)

    pager.classList.remove('is-hidden')
    pager.innerHTML = html
}

/*
 * fn:绑定翻页事件
 * des:分页条用事件委托，点按钮取 data-page 翻页，并回到页面顶部
 * type:private
 * return：无
 */
function pagerEvent() {
    pager.addEventListener('click', (event) => {
        let button = event.target.closest('.index-pager-btn')
        if (!button || button.disabled) {
            return
        }
        showPage(Number(button.dataset.page))
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })
}

showPage(1)
pagerEvent()
