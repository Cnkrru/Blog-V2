// 标签云按钮与标签面板
let cloudTags = document.querySelectorAll('.tag-chip')
let tagPanels = document.querySelectorAll('.tag-panel')

/*
 * fn:切换标签
 * des:点亮点中的标签，只显示它的面板，其余面板隐藏
 * type:private
 * param:index 标签序号
 * return：无
 */
function turnTag(index) {
    for (let i = 0; i < cloudTags.length; i++) {
        cloudTags[i].classList.toggle('is-active', Number(cloudTags[i].dataset.tag) === index)
    }
    for (let i = 0; i < tagPanels.length; i++) {
        tagPanels[i].classList.toggle('is-hidden', Number(tagPanels[i].dataset.tag) !== index)
    }
}

/*
 * fn:绑定事件
 * des:标签云用事件委托，点哪个标签就切到哪个面板
 * type:private
 * return：无
 */
function tagEvent() {
    document.addEventListener('click', (event) => {
        let chip = event.target.closest('.tag-chip')
        if (!chip) {
            return
        }
        turnTag(Number(chip.dataset.tag))
    })
}

tagEvent()
