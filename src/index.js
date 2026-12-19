import { fileCopy } from './plugins/fileCopy'
import { buildHtml } from './template'

function main() {
    buildHtml('index')
    buildHtml('about')
    buildHtml('category')
    buildHtml('tag')
    buildHtml('link')
    buildHtml('photo')
    buildHtml('nf')
    fileCopy()
}

main()
