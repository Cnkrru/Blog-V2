---
order: 13
title: WindowsOS-5-C语言和C++开发环境配置
date: '2026-12-11'
category: WindowsOS
tags: [Windows, C, C++]
description: 记录Windows上配置C语言和C++开发环境的方法
keywords: Windows，C，C++
---

## 简介
### C语言与C++
C语言是偏底层的语言，大多用于IT行业的基础设施建设，比如操作系统，数据库，硬件驱动……

C++可以看作C的继承，兼容C，但是它和C是两门编译性语言，C++支持更多现代化语言的特性，比如类，类型自动推导之类的
### 工具链
C和C++的编译器不同，但是一般一套工具链里会同时配置C和C++的编译器，所以一般选一种工具链就行

C/C++在Windows，MACOS,Linux上有不同的工具链，如下

|平台|工具链|编译器|构建工具|链接器|
| --- | --- | --- | --- | --- |
|Windows|MSVC|cl.exe|MSBuild、CMake、Ninja|link.exe|
|Windows|MinGW-w64|gcc、g++|MinGW Make、CMake、Ninja|GNU ld（ld.exe）|
|Windows|LLVM|clang、clang++|CMake、Ninja|lld-link 或 link.exe|
|macOS|Apple Clang|clang、clang++（Xcode Command Line Tools）|Xcode Build、CMake、Make、Ninja|Apple ld（ld64）|
|macOS|LLVM|clang、clang++（Homebrew 安装）|CMake、Make、Ninja|lld|
|Linux|GCC|gcc、g++|Make、CMake、Ninja|GNU ld、gold|
|Linux|LLVM|clang、clang++|Make、CMake、Ninja|lld、mold|

> 在Windows上做C/C++，个人认为MSVC挺好
## 详细
### Windows上配置C++与C(MSVC)
#### 1. 下载vsBuildTool