import fs from 'node:fs'
import {
    cssSrcDir,
    cssOutDir,
    jsSrcDir,
    jsOutDir,
    robotSrcPath,
    robotOutPath,
} from '../config/path'

export function fileCopy() {
    fs.cp(cssSrcDir, cssOutDir)
    fs.cp(jsSrcDir, jsOutDir)
    fs.cp(robotSrcPath, robotOutPath)
}
