import { createHighlighter } from 'shiki'

const langs = ['javascript', 'python', 'C', 'Cpp']

export const highlighter = await createHighlighter({
    themes: {
        light: 'light-plus',
        dark: 'dark-plus',
    },
    langs: langs,
})
