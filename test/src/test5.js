const list = [
    { id: '1', des: 'JavaScript 项目初始化以及 typescript 配置' },
    { id: '2', des: 'typescript 代码规范工具配置' },
    { id: '3', des: '用 Node.js 写一个静态博客生成器' },
    { id: '4', des: 'markdown-it 插件与代码高亮实践' },
    { id: '5', des: 'CSS 布局：从 flex 到 grid 的取舍' },
]

/**
 * test5：遍历文章列表，逐条打印 id 与描述。
 */
export function test5() {
    console.log('//==============================//')
    for (let item of list) {
        console.log(`id:${item.id},des:${item.des}`)
    }
}
