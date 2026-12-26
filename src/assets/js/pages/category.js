// 视图按钮与视图容器
let viewTabs = document.querySelectorAll('.category-tab')
let viewList = document.querySelectorAll('.category-view')

/*
 * fn:切换视图
 * des:点亮对应按钮，只显示该视图，其余隐藏
 * type:private
 * param:mode 视图序号，0 分类、1 年份、2 月份
 * return：无
 */
function turnView(mode) {
    for (let i = 0; i < viewTabs.length; i++) {
        viewTabs[i].classList.toggle('is-active', Number(viewTabs[i].dataset.view) === mode)
    }
    for (let i = 0; i < viewList.length; i++) {
        viewList[i].classList.toggle('is-hidden', Number(viewList[i].dataset.view) !== mode)
    }
}

/*
 * fn:展开收起分组
 * des:同一视图里只留一组展开，点已经展开的那组则收起
 * type:private
 * param:header 被点击的组头
 * return：无
 */
function turnGroup(header) {
    let view = header.closest('.category-view')
    let isOpen = header.classList.contains('is-active')
    let headers = view.querySelectorAll('.category-group-head')
    let bodies = view.querySelectorAll('.category-group-body')

    for (let i = 0; i < headers.length; i++) {
        headers[i].classList.remove('is-active')
        headers[i].querySelector('.category-group-arrow').classList.remove('is-open')
        bodies[i].classList.remove('is-open')
    }

    if (isOpen) {
        return
    }

    header.classList.add('is-active')
    header.querySelector('.category-group-arrow').classList.add('is-open')
    header.nextElementSibling.classList.add('is-open')
}

/*
 * fn:绑定事件
 * des:工具栏与组头都用事件委托，一次绑定管整页
 * type:private
 * return：无
 */
function pageEvent() {
    document.addEventListener('click', (event) => {
        let tab = event.target.closest('.category-tab')
        if (tab) {
            turnView(Number(tab.dataset.view))
            return
        }

        let header = event.target.closest('.category-group-head')
        if (header) {
            turnGroup(header)
        }
    })
}

pageEvent()
