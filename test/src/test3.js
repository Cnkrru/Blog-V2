import { Log } from '../../src/core/log.js'

/**
 * test3：验证 src/core/log.js 的四个日志方法。
 */
export function test3() {
    console.log('//==============================//')
    Log.debug('debug测试')
    Log.info('info测试')
    Log.warn('warn测试')
    Log.error('error测试')
}
