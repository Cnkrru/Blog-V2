import { MarkdownIt } from 'markdown-it'

const md = new MarkdownIt()

export function mdToHtml(md) {
    let html = md.render(md)
    return html
}
