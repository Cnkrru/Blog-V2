import MiniSearch from './minisearch.js'

// 搜索按钮、居中弹层，以及弹层里的输入框与结果区
let searchBtn = document.querySelector('.search-btn')
let dialog = document.querySelector('.search-dialog')
let inputEl = dialog.querySelector('.search-input')
let resultEl = dialog.querySelector('.search-results')

// 文章页在 posts 目录下，结果链接要带上按钮记下的相对前缀
let prefix = searchBtn.dataset.prefix

// 索引实例只建一次，拉取失败后不再重试
let miniSearch = null
let loading = false
let failed = false

// 当前关键词与输入防抖计时器
let keyword = ''
let timer = null

/*
 * fn:分词
 * des:英数字整体保留，中文按二字切分补进词表，索引与检索共用同一套分词
 * type:private
 * param:text 待分词文本
 * return：词数组
 */
function slicer(text) {
    let words = String(text)
        .toLowerCase()
        .split(/[^\p{L}\p{N}]+/u)
        .filter(Boolean)
    let tokens = new Set(words)
    for (let i = 0; i < words.length; i++) {
        let word = words[i]
        if (/[\u4e00-\u9fff]/.test(word) && word.length > 1) {
            for (let j = 0; j < word.length; j++) {
                tokens.add(word.slice(j, j + 2))
            }
        }
    }
    return [...tokens]
}

/*
 * fn:建立索引
 * des:拉取构建期生成的 search.json，按标题、分类、标签、日期建 MiniSearch，标题权重最高
 * type:private
 * return：Promise，索引就绪或失败后结束
 */
async function buildIndex() {
    if (miniSearch || loading) {
        return
    }
    loading = true
    try {
        let res = await fetch(`${prefix}search.json`)
        if (!res.ok) {
            throw new Error('search.json')
        }
        let docs = await res.json()
        miniSearch = new MiniSearch({
            fields: ['title', 'category', 'tags', 'date'],
            storeFields: ['url', 'title', 'category', 'tags', 'date'],
            tokenize: slicer,
            searchOptions: {
                boost: { title: 3, tags: 2, category: 1, date: 1 },
                fuzzy: 0.2,
                prefix: true,
                combineWith: 'OR',
            },
        })
        miniSearch.addAll(docs)
    } catch {
        failed = true
    }
    loading = false
}

/*
 * fn:检索
 * des:按关键词取前十条结果，只带回结果里要显示的字段
 * type:private
 * param:text 关键词
 * return：结果数组
 */
function search(text) {
    if (!miniSearch) {
        return []
    }
    return miniSearch
        .search(text)
        .slice(0, 10)
        .map((item) => ({
            url: item.url,
            title: item.title,
            category: item.category,
            tags: item.tags,
            date: item.date,
        }))
}

// 转义表，拼结果 HTML 前统一过一遍
let escMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

/*
 * fn:转义
 * des:把文本里的特殊字符换成实体，避免结果里的尖括号被当成标签
 * type:private
 * param:text 待转义文本
 * return：转义后的文本
 */
function escTem(text) {
    return String(text ?? '').replace(/[&<>"']/g, (char) => escMap[char])
}

/*
 * fn:高亮命中
 * des:找到关键词在文本里的位置，前后转义后用 b 标签包住命中片段
 * type:private
 * param:text 原始文本
 * param:key 当前关键词
 * return：带高亮标签的 HTML 文本
 */
function hlTem(text, key) {
    let source = String(text ?? '')
    let target = key.trim()
    if (!target) {
        return escTem(source)
    }
    let index = source.toLowerCase().indexOf(target.toLowerCase())
    if (index === -1) {
        return escTem(source)
    }
    return (
        escTem(source.slice(0, index)) +
        `<b class="search-hit">${escTem(source.slice(index, index + target.length))}</b>` +
        escTem(source.slice(index + target.length))
    )
}

/*
 * fn:结果标签
 * des:一条结果的标签拼成小胶囊，没有标签时不输出
 * type:private
 * param:tags 标签数组
 * return：标签区的 HTML 文本
 */
function tagTem(tags) {
    let list = tags ?? []
    let html = ''
    for (let i = 0; i < list.length; i++) {
        html += `<span class="search-tag">${escTem(list[i])}</span>`
    }
    return html ? `<span class="search-item-tags">${html}</span>` : ''
}

/*
 * fn:单条结果
 * des:整条结果本身就是链接，标题、分类日期与标签依次排下来
 * type:private
 * param:doc 结果文档
 * return：一条结果的 HTML 文本
 */
function itemTem(doc) {
    return `
                <a class="search-item" href="${prefix}${escTem(doc.url)}">
                    <span class="search-item-title">${hlTem(doc.title, keyword)}</span>
                    <span class="search-item-meta">
                        分类: ${hlTem(doc.category, keyword)}
                        <span class="search-item-date">${hlTem(doc.date, keyword)}</span>
                    </span>${tagTem(doc.tags)}
                </a>`
}

/*
 * fn:渲染结果
 * des:没输入时给使用提示，其余按建索引中、加载失败、空结果与结果列表四种情况输出
 * type:private
 * return：无
 */
function render() {
    if (!keyword) {
        resultEl.innerHTML =
            '<div class="search-empty">输入关键词搜索文章标题、分类或标签，回车打开第一条</div>'
        return
    }

    let list = search(keyword)
    if (loading && !miniSearch) {
        resultEl.innerHTML = '<div class="search-empty">正在建立索引…</div>'
        return
    }
    if (failed) {
        resultEl.innerHTML = '<div class="search-empty">索引加载失败，请刷新页面</div>'
        return
    }
    if (!list.length) {
        resultEl.innerHTML = `<div class="search-empty">搜索 "${escTem(keyword)}"：未找到结果</div>`
        return
    }

    let items = ''
    for (let i = 0; i < list.length; i++) {
        items += itemTem(list[i])
    }
    resultEl.innerHTML = `<div class="search-counter">${list.length} 个结果</div>${items}`
}

/*
 * fn:打开搜索
 * des:清空上次输入后展开居中弹层，焦点交给输入框
 * type:private
 * return：无
 */
function open() {
    if (dialog.open) {
        return
    }
    keyword = ''
    inputEl.value = ''
    render()
    dialog.showModal()
    dialog.classList.add('is-open')
    inputEl.focus()
}

/*
 * fn:输入处理
 * des:做 160ms 防抖再检索，连打时不会每个键都同步检索
 * type:private
 * return：无
 */
function onInput() {
    keyword = inputEl.value.trim()
    if (timer) {
        clearTimeout(timer)
    }
    timer = setTimeout(render, 160)
}

/*
 * fn:移动结果焦点
 * des:在结果链接之间循环移动，从输入框按下来时落到第一条
 * type:private
 * param:step 移动方向，1 向下，-1 向上
 * return：无
 */
function moveItem(step) {
    let items = resultEl.querySelectorAll('.search-item')
    if (!items.length) {
        return
    }
    let list = [...items]
    let current = list.indexOf(document.activeElement)
    let next = (current + step + list.length) % list.length
    list[next].focus()
}

// 点按钮打开弹层
searchBtn.addEventListener('click', open)

// 关闭按钮与点遮罩关闭，Esc 由 dialog 原生处理
dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('.search-close')) {
        dialog.close()
    }
})

// 弹层关闭后复位输入与计时器
dialog.addEventListener('close', () => {
    dialog.classList.remove('is-open')
    if (timer) {
        clearTimeout(timer)
        timer = null
    }
    keyword = ''
    inputEl.value = ''
})

inputEl.addEventListener('input', onInput)

// 输入框里回车直接打开第一条，下方向键进结果
inputEl.addEventListener('keydown', (event) => {
    if (event.isComposing) {
        return
    }
    if (event.key === 'Enter') {
        let first = resultEl.querySelector('.search-item')
        if (first) {
            window.location.href = first.getAttribute('href')
        }
        return
    }
    if (event.key === 'ArrowDown') {
        event.preventDefault()
        moveItem(1)
    }
})

// 结果区里的方向键循环移动
resultEl.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
        event.preventDefault()
        moveItem(1)
    }
    if (event.key === 'ArrowUp') {
        event.preventDefault()
        moveItem(-1)
    }
})

// 按 / 快速开搜索，正在输入时不管
document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) {
        return
    }
    let tag = event.target.tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA' || event.target.isContentEditable) {
        return
    }
    event.preventDefault()
    open()
})

buildIndex()
