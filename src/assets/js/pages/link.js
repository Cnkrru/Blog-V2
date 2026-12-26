// 全部分页区元素
let linkCards = document.querySelectorAll('.link-card')
let pagerNav = document.querySelector('.link-pager-nav')
let pageNumbers = document.querySelector('.link-page-numbers')
let pagerInfo = document.querySelector('.link-pager-info')
let dropdownBtn = document.querySelector('.link-category-btn')
let dropdownCard = document.querySelector('.link-dropdown')

/*
 * fn:分类清单
 * des:顺着卡片出现顺序去重，每个分类对应一页
 * type:private
 * return：分类名数组
 */
function categoryList() {
    let list = []
    for (let i = 0; i < linkCards.length; i++) {
        let name = linkCards[i].dataset.category
        if (!list.includes(name)) {
            list.push(name)
        }
    }
    return list
}

let categoryNames = categoryList()

// 当前页，等于分类序号
let pageNow = 1

/*
 * fn:渲染页码
 * des:页码直接用分类名，当前分类高亮
 * type:private
 * return：无
 */
function numberRender() {
    let html = ''
    for (let i = 0; i < categoryNames.length; i++) {
        let className = i + 1 === pageNow ? 'link-page-num is-active' : 'link-page-num'
        html += `
            <button
                class="${className}"
                type="button"
                data-page="${i + 1}"
            >${categoryNames[i]}</button>`
    }
    pageNumbers.innerHTML = html
}

/*
 * fn:渲染分类下拉
 * des:每个分类一项，当前分类高亮
 * type:private
 * return：无
 */
function dropdownRender() {
    let html = ''
    for (let i = 0; i < categoryNames.length; i++) {
        let className = i + 1 === pageNow ? 'link-dropdown-item is-active' : 'link-dropdown-item'
        html += `
            <button
                class="${className}"
                type="button"
                data-page="${i + 1}"
            >${categoryNames[i]}</button>`
    }
    dropdownCard.innerHTML = html
}

/*
 * fn:翻页
 * des:只显示当前分类的卡片，刷新页码、下拉与第几页提示，并更新首末页禁用
 * type:private
 * param:page 目标页码
 * return：无
 */
function showPage(page) {
    pageNow = page
    let name = categoryNames[page - 1]

    for (let i = 0; i < linkCards.length; i++) {
        linkCards[i].classList.toggle('is-hidden', linkCards[i].dataset.category !== name)
    }

    numberRender()
    dropdownRender()
    pagerInfo.textContent = `第 ${pageNow} / ${categoryNames.length} 页 · 当前分类：${name}`

    let prev = pagerNav.querySelector('[data-move="-1"]')
    let next = pagerNav.querySelector('[data-move="1"]')
    prev.disabled = pageNow === 1
    next.disabled = pageNow === categoryNames.length
}

/*
 * fn:绑定事件
 * des:页码、上一页下一页走分页区委托，分类按钮开合下拉，点其它地方收起
 * type:private
 * return：无
 */
function pageEvent() {
    pagerNav.addEventListener('click', (event) => {
        let moveBtn = event.target.closest('[data-move]')
        if (moveBtn) {
            showPage(pageNow + Number(moveBtn.dataset.move))
            return
        }

        let pageBtn = event.target.closest('[data-page]')
        if (pageBtn) {
            showPage(Number(pageBtn.dataset.page))
            dropdownCard.classList.add('is-hidden')
        }
    })

    dropdownBtn.addEventListener('click', (event) => {
        event.stopPropagation()
        dropdownCard.classList.toggle('is-hidden')
    })

    document.addEventListener('click', () => {
        dropdownCard.classList.add('is-hidden')
    })
}

if (categoryNames.length) {
    showPage(1)
    pageEvent()
}
