import { styleText } from 'node:util'

// 各级别前缀，构建期打印时带颜色
let DEBUG = styleText('blue', '[DEBUG]')
let INFO = styleText('green', '[INFO]')
let WARN = styleText('yellow', '[WARN]')
let ERROR = styleText('red', '[ERROR]')

/*
 * fn:日志
 * des:按级别给控制台输出加上带色的前缀，构建入口统一走这里打印
 * type:public
 */
export const Log = {
    debug(mes) {
        console.debug(DEBUG, mes)
    },
    info(mes) {
        console.info(INFO, mes)
    },
    warn(mes) {
        console.warn(WARN, mes)
    },
    error(mes) {
        console.error(ERROR, mes)
    },
}
