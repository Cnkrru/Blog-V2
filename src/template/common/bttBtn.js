import { IconbackToTop } from '../icons/btt.icon.js'

/*
 * fn:回到顶部按钮
 * des:固定在右下角的圆形按钮，点击由前端脚本滚回顶部
 * type:public
 * return：按钮的 HTML 文本
 */
export function backToTop() {
    return `
    <button class="back-top" type="button">${IconbackToTop}</button>
    `
}
