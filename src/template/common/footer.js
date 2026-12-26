import { copyright, startTime } from '../../config/site.js'

/*
 * fn:公共页脚
 * des:一行版权文本，年份在构建时取当前年
 * type:public
 * return：footer 的 HTML 文本
 */
export function footer() {
    return `
    <footer class="footer">
        <p class="copyright">&copy; ${startTime} - ${new Date().getFullYear()} ${copyright}</p>
    </footer>
    `
}
