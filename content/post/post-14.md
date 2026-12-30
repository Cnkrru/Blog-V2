---
order: 14
title: Frontend-1-用前端技术写一个简单的音乐播放器
date: '2026-12-27'
updated: '2026-12-29'
history:
    - '2026-12-28 更新音乐列表的实现方法'
    - '2026-12-29 更新键盘事件绑定的实现方法，补充一些没考虑到的小功能'
    - '2026-12-30 更新三种播放模式切换的实现方法'
category: 前端
tags: [前端, HTML, CSS, Javascript]
description: 记录如何写一个简单的音乐播放器
keywords: 前端web音乐播放器
---

## 简介

一直想写一个基于web API的音乐播放器，这些天实现一下

## 详细

### 1. 搭建框架
#### 1.1 创建文件结构
文件结构:
:::filetree
- index.html
- style.css
- main.js
- static/
    - music/
    - cover/
:::
> 文件结构想怎么弄都行，这个无所谓，后面大概率也会改

#### 1.2 准备资源
1. 文件资源
:::filetree
- static/
    - music/
        - 半点心 - 草蜢.mp3
        - 打上花火 - Daoko、米津玄師.mp3
        - 敢爱敢做 - 林子祥.mp3
        - 晚风心里吹 - 阿梨粤.mp3
    - cover/
        - 半点心 - 草蜢.jpg
        - 打上花火 - Daoko、米津玄師.jpg
        - 敢爱敢做 - 林子祥.jpg
        - 晚风心里吹 - 阿梨粤.jpg
:::

2. 音乐数据
> 这里展示的是最后决定用的数据格式，一开始可能字段不是这样的
```js
let musicList = [
    {
        id: 'Lemon',
        album: 'レモン',
        path: '../../music/Lemon - 米津玄師.mp3',
        cover: '../../cover/Lemon - 米津玄師.jpg',
        artist: '米津玄師',
        duration: '04:16',
    },
    {
        id: 'MY ALL',
        album: 'GUILTY',
        path: '../../music/MY ALL - 浜崎あゆみ.mp3',
        cover: '../../cover/MY ALL - 浜崎あゆみ.png',
        artist: '浜崎あゆみ',
        duration: '05:27',
    },
]
```

### 2. 最小播放器(单首歌曲播放控制)

1. 全局状态
```js
let index = 0
let isPlaying = false

cover.src = musicList[index].cover
music.src = musicList[index].music
artist.innerHTML = `作者:${musicList[index].artist}`
progressNum.innerHTML = `${music.currentTime}/${musicList[index].duration}`
volNum.innerHTML = `${music.volume}/1`
```
:::info
index:歌曲索引(索引一开始设计的是准备用数组嵌套对象，`数组[i]`直接对应索引)

isPlaying:歌曲暂停/播放(主要是用来配合display更换显示的svg)

其他五个步骤是把数据和资源都初始化一下，后续在做歌曲轮换时封装成了函数，这里只是单首歌控制，当时写的时候没封装
- 封面路径
- 音乐路径
- 歌手名称
- 进度展示
- 音量展示

`webAPI`的对象:
- [`Element`](https://developer.mozilla.org/zh-CN/docs/Web/API/Element)
    - 属性
        - [`innerHTML`](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/innerHTML)
:::


2. 选择器组
```js
const audioEl = document.querySelector('.audio')
const progressEl = document.querySelector('.progress-el')
const volEl = document.querySelector('.vol-el')

const controlPrevEl = document.querySelector('.control-prev')
const controlNextEl = document.querySelector('.control-next')
const controlStatusEl = document.querySelector('.control-status')
const controlModeEl = document.querySelector('.control-mode')

const modeIndexEl = document.querySelector('.mode-index')
const modeLoopEl = document.querySelector('.mode-loop')
const modeRandomEl = document.querySelector('.mode-random')

const infoCoverEl = document.querySelector('.info-cover')
const infoNameEl = document.querySelector('.info-name')
const infoArtistEl = document.querySelector('.info-artist')
const infoAlbumEl = document.querySelector('.info-album')
const listAreaEl = document.querySelector('.list-area')
const progressValueEl = document.querySelector('.progress-value')

const volIconEl = document.querySelector('.vol-icon')
const volMuteEl = document.querySelector('.vol-mute')
const playIconEl = document.querySelector('.play-icon')
const pauseIconEl = document.querySelector('.pause-icon')
```
:::info
也不是一开始就全写上了，用什么写什么，我一般不过度设计，这里展示的是目前代码里写的

`webAPI`的对象:
- [`Document`](https://developer.mozilla.org/zh-CN/docs/Web/API/Document)
    - 方法
        - [`querySelector()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Document/querySelector)
- [`EventTarget`](https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget)
    - 方法
        - [`addEventListener()`](https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener)
:::

3. 歌曲播放暂停
```js
function changeStatus() {
    if(isPlaying) {
        audioEl.pause()
        isPlaying = !isPlaying
    }
    else {
        audioEl.play()
        isPlaying = !isPlaying
    }
}

controlStatusEl.addEventListener('click',()=> {
    changeStatus()
})
```
:::info
`webAPI`的对象:
- [`HTMLMediaElement`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement)
    - 方法
        - [`play()`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement/play)
        - [`pause()`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement/pause)
:::
4. 进度控制
```js
function changeProgress(_progress) {
    audioEl.currentTime = Number(_progress)
    progressValueEl.innerHTML = `${formatTime(audioEl.currentTime)}/${musicList[index].duration}`
}

function updateProgress() {
    progressEl.value = audioEl.currentTime
    progressValueEl.innerHTML = `${formatTime(audioEl.currentTime)}/${musicList[index].duration}`
}

audioEl.addEventListener('loadedmetadata',()=> {
    progressEl.max = audioEl.duration
})

audioEl.addEventListener('timeupdate',()=> {
    updateProgress()
})

progressEl.addEventListener('input',()=> {
    changeProgress(progressEl.value)
})

progressEl.addEventListener('change',()=> {
    changeProgress(progressEl.value)
})
```

:::info
`webAPI`的对象:
- [`HTMLMediaElement`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement)
    - 属性
        - [`currentTime`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement/currentTime)
        - [`duration`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement/duration)
    - 事件
        - [`loadedmetadata`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement/loadedmetadata_event)
        - [`timeupdate`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement/timeupdate_event)
:::

5. 音量控制
```js
function changeVol(_vol) {
    audioEl.volume = _vol / 100
}

volEl.addEventListener('input',()=> {
    changeVol(volEl.value)
})

volEl.addEventListener('change',()=> {
    changeVol(volEl.value)
})
```

:::info
`webAPI`的对象:
- [`HTMLMediaElement`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement)
    - 属性
        - [`volume`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement/volume)
:::

### 3. 进行简单的美化
#### 3.1 播放/暂停按钮显示变更
- 通过js修改css来控制显隐
- 在main.js里的`changeStatus`函数加一下更改display这个css属性的步骤
```js
function changeStatus() {
    if(isPlaying) {
        music.pause()
        playIcon.style.display = 'flex'
        pauseIcon.style.display = 'none'
        isPlaying = !isPlaying
    }
    else {
        music.play()
        playIcon.style.display = 'none'
        pauseIcon.style.display = 'flex'
        isPlaying = !isPlaying
    }
}
```
:::tip
也可以通过其他方式控制svg显隐藏，个人偏爱display属性来控制

这里的icon变更最好抽出来封装成函数

```js
function changeStatusIcon() {
    if(isPlaying) {
        playIconEl.style.display = 'none'
        pauseIconEl.style.display = 'flex'
    }
    else {
        playIconEl.style.display = 'flex'
        pauseIconEl.style.display = 'none'
    }    
}

```
:::

#### 3.2 进度数字格式化
```js
function formatTime(time) {
    const minute = Math.floor(time / 60)
    const second = Math.floor(time % 60)
    return `${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`
}
```

:::info
把这个函数用在原本各个'music.currentTime'属性处，替代原本的播放进度

原本的currentTime属性，单位为秒，小数点后还有六位，这里按照常规做法，把秒转成分、时后，再取整，然后padStart/end分别给分和秒补上0-9显示时缺少的0,比如1转成01
:::

#### 3.3 input初始化样式
- 这个问题主要是input标签没给属性'max','min','value'时，默认值分别为100，0，50
- 解决办法
```js
progress.value = 0
vol.value = music.volume * 100
```
:::info
到目前为止，已经实现了单首歌的控制
:::

### 4. 歌曲轮换
```js
function musicInit() {
    audioEl.src = musicList[index].path
    infoCoverEl.src = musicList[index].cover
    infoNameEl.innerHTML = `歌名:${musicList[index].id}`
    infoArtistEl.innerHTML = `作者:${musicList[index].artist}`
    infoAlbumEl.innerHTML = `专辑:${musicList[index].album}`
    progressEl.value = 0
    volEl.value = audioEl.volume * 100
    progressValueEl.innerHTML = `${formatTime(audioEl.currentTime)}/${musicList[index].duration}`
}

function changeMusic() {
    musicInit()
    audioEl.play()
    isPlaying = true
    changeStatusIcon()
    listItemActive()
}

function prevMusicEvent() {
    index -= 1
    if(index < 0) {
        index = musicList.length - 1
    }
    changeMusic()
}

function nextMusicEvent() {
    index += 1
    if(index>musicList.length-1) {
        index = 0
    }
    changeMusic()
}

controlPrevEl.addEventListener('click',()=> {
    prevMusicEvent()
})

controlNextEl.addEventListener('click',()=> {
    nextMusicEvent()
})

audioEl.addEventListener('ended',()=> {
    nextMusicEvent()
})
```

:::info
到这里，已经把最开始单首歌的资源/数据的渲染封装为函数`musicInit()`,方便调用，播放/暂停图标变更在前面提到了，已经封装过了

歌曲轮换只需要改索引即可，这个一开始考虑到了，所以做到这一步已经很简单了，这里只需要注意一下索引两个边界如何处理

`webAPI`的对象:
- [`HTMLMediaElement`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement)
    - 属性
        - [`src`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement/src)
    - 事件
        - [`ended`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement/ended_event)
:::

### 5. 音乐列表的简单实现方法
#### 5.1 index.html增加一个盒子
```html
<div class="list-area"></div>
```
#### 5.2 通过js渲染数据
```js
function listItemView(id,artist,_index) {
    return `
    <div class='list-item' data-id='${_index}'>
        <span class='list-name'>${id}</span>
        <span class='list-artist'>${artist}</span>
    </div>
    `
}

function listItemActive() {
    let items = listAreaEl.querySelectorAll('.list-item')
    for(let i = 0; i < items.length; i++) {
        items[i].classList.toggle('list-item-active',Number(items[i].dataset.id) === index)
    }
}

function listViewInit() {
    let listHtml = ''
    for(let i = 0; i < musicList.length; i++) {
        listHtml += listItemView(musicList[i].id,musicList[i].artist,i)
    }
    listAreaEl.innerHTML = listHtml
}
```
:::tip
无论是HTML里直接写死/JS渲染都行，我认为两种都可以，可能数据多的时候有差别，不过到时候再说，我这里主要是不太喜欢写HTML，偏向于用JS读配置文件插入，这样以后只需要改配置文件即可
:::

#### 5.3 给列表每一项绑定事件
```js
function listItemEvent(event) {
    let item = event.target.closest('.list-item')
    index = Number(item.dataset.id)
    changeMusic()
}

listAreaEl.addEventListener('click',(event)=>{
    listItemEvent(event)
})
```
:::info
`webAPI`的对象:
- [`Element`](https://developer.mozilla.org/zh-CN/docs/Web/API/Element)
    - 方法
        - [`querySelectorAll()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/querySelectorAll)
        - [`closest()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/closest)
- [`HTMLElement`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLElement)
    - 属性
        - [`dataset`](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLElement/dataset)
- [`DOMTokenList`](https://developer.mozilla.org/zh-CN/docs/Web/API/DOMTokenList)
    - 方法
        - [`toggle()`](https://developer.mozilla.org/zh-CN/docs/Web/API/DOMTokenList/toggle)
:::

#### 5.4 初始化一下列表
```js
listViewInit()
```

### 6. 给音乐播放器加上键盘事件
#### 1. 测试代码 
```js
let event = arguments[0]
console.log(event)
```
:::info
这一段代码可以看到我们每按一个按键，浏览器接收到的一个keyword对象

对象字段如下:

![按键事件对象](https://cdn.jsdelivr.net/gh/cnkrru/static/blog/postImg/post-14/music-3.png)

`webAPI`的对象:
- [`KeyboardEvent`](https://developer.mozilla.org/zh-CN/docs/Web/API/KeyboardEvent)
    - 属性
        - [`code`](https://developer.mozilla.org/zh-CN/docs/Web/API/KeyboardEvent/code)
- [`Event`](https://developer.mozilla.org/zh-CN/docs/Web/API/Event)
    - 方法
        - [`preventDefault()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Event/preventDefault)
:::

#### 2. 第一版代码
通过测试代码我们可以知道每次按一个键盘按键，对象的`code`字段都有对应的名称，我们可以用该字段来控制，其他一些字段也可以
```js
function keyEvent() {
    let event = arguments[0]

    switch(event.code) {
        case 'Space': 
            changeStatus()
            break
        case 'ArrowLeft':
            changeProgress(music.currentTime - 5)
            break
        case 'ArrowRight':
            changeProgress(music.currentTime + 5)
            break
        case 'ArrowUp':
            volEl.value = Number(volEl.value) + 5
            changeVol(volEl.value)
            break
        case 'ArrowDown':
            volEl.value = Number(volEl.value) - 5
            changeVol(volEl.value)
            break
        case 'KeyN':
            nextMusicEvent()
            break
        case 'KeyP':
            prevMusicEvent()
            break
    }
}

document.onkeydown = keyEvent
```
:::info
这里有几个问题:

1. 进度和音量的参数未校验

2. 事件与浏览器该按键的默认事件重复绑定
    - 空格键在浏览器里默认是下滑一段长度，这里又被绑定为控制音乐开关
    - 上下键在浏览器里默认是上滑/下滑一段长度，这里又被绑定为音量控制
:::

#### 3. 第二版代码
```js
function checkParam(num,min,max) {
    return Math.min(Math.max(num,min),max)
}

function keyEvent() {
    let event = arguments[0]
    // console.log(event)

    switch(event.code) {
        case 'Space': 
            event.preventDefault()
            changeStatus()
            break
        case 'ArrowLeft':
            changeProgress(checkParam(Number(audioEl.currentTime)-5,0,audioEl.duration))
            break
        case 'ArrowRight':
            changeProgress(checkParam(Number(audioEl.currentTime)+5,0,audioEl.duration))
            break
        case 'ArrowUp':
            event.preventDefault()
            volEl.value = checkParam(Number(volEl.value)+5,0,100)
            changeVol(volEl.value)
            break
        case 'ArrowDown':
            event.preventDefault()
            volEl.value = checkParam(Number(volEl.value)-5,0,100)
            changeVol(volEl.value)
            break
        case 'KeyN':
            nextMusicEvent()
            break
        case 'KeyP':
            prevMusicEvent()
            break
    }
}

document.onkeydown = keyEvent
```

:::info
第二版针对上面两个问题做了修正:

- 进度和音量都套了 `checkParam()`，把取值夹在合法区间内
- 空格与上下键加了 `event.preventDefault()`，阻止浏览器默认的滚动行为
:::

### 7. 给音乐播放器的移动端做一下下滑面板适配
#### 7.1 元数据配置
```js
function mediaMetadataInit() {
    navigator.mediaSession.metadata = new MediaMetadata({
        title: musicList[index].id,
        artist: musicList[index].artist,
        album: musicList[index].album,
        artwork: [
            { src: musicList[index].cover, sizes: '512x512', type: 'image/jpeg' },
        ],
    })
}
``` 
:::tip
这里要在`musicInit()`末尾添加一下`mediaMetadataInit()`
:::
#### 7.2 事件配置
```js
function mediaActionInit() {
    navigator.mediaSession.setActionHandler('play',()=>{
        audioEl.play()
        isPlaying = true
        changeStatusIcon()
    })
    navigator.mediaSession.setActionHandler('pause',()=>{
        audioEl.pause()
        isPlaying = false
        changeStatusIcon()
    })
    navigator.mediaSession.setActionHandler('previoustrack',prevMusicEvent)
    navigator.mediaSession.setActionHandler('nexttrack',nextMusicEvent)
    navigator.mediaSession.setActionHandler('seekbackward',()=>{
        changeProgress(checkParam(Number(audioEl.currentTime)-10,0,audioEl.duration))
    })
    navigator.mediaSession.setActionHandler('seekforward',()=>{
        changeProgress(checkParam(Number(audioEl.currentTime)+10,0,audioEl.duration))
    })
}
```
:::info
`webAPI`的对象:
- [`Navigator`](https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator)
    - 属性
        - [`mediaSession`](https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator/mediaSession)
- [`MediaSession`](https://developer.mozilla.org/zh-CN/docs/Web/API/MediaSession)
    - 属性
        - [`metadata`](https://developer.mozilla.org/zh-CN/docs/Web/API/MediaSession/metadata)
    - 方法
        - [`setActionHandler()`](https://developer.mozilla.org/zh-CN/docs/Web/API/MediaSession/setActionHandler)
- [`MediaMetadata`](https://developer.mozilla.org/zh-CN/docs/Web/API/MediaMetadata)
    - 构造函数
        - [`MediaMetadata()`](https://developer.mozilla.org/zh-CN/docs/Web/API/MediaMetadata/MediaMetadata)
:::

### 8. 给音乐播放器添加静音功能
#### 8.1 图标变更
```js
function changeVolIcon() {
    if(isMuted) {
        volIconEl.style.display = 'none'
        volMuteEl.style.display = 'flex'
    }
    else {
        volIconEl.style.display = 'flex'
        volMuteEl.style.display = 'none'
    }
}
```
#### 8.2 点击图标直接静音
```js
function setMuted() {
    isMuted = !isMuted
    if(audioEl.volume > 0) {
        lastVol = audioEl.volume
        audioEl.volume = 0
        volEl.value = 0
    }
    else {
        audioEl.volume = lastVol
        volEl.value = lastVol * 100
    }
    changeVolIcon()
}

volIconEl.addEventListener('click',()=> {
    setMuted()
})

volMuteEl.addEventListener('click',()=> {
    setMuted()
})
```

:::tip
这里增加了全局变量
- `isMuted`,判断是否为静音态，用于图标变更
- `lastVol`,保留静音之前的音量
:::

#### 8.3 拖动到静音导致的图标变更
```js
function changeVol(_vol) {
    audioEl.volume = _vol / 100
    if(Number(_vol) === 0) {
        isMuted = true
    }
    else {
        isMuted = false
    }
    changeVolIcon()
}
```
:::tip
这个是在原有基础上进行了补充，刚开始没注意到，实际使用后才发现，图标变更分离出来作为一个函数就是在预防老代码变更的问题
:::

### 9. 给音乐播放器添加模式变更功能
#### 9.1 全局变量
```js
let mode = 'index'
const modeList = ['index','loop','random']
```
:::info
常见的模式有顺序播放，循环播放，随机播放
:::
#### 9.2 模式及其图标变更
```js
function changeMode() {
    let next = modeList.indexOf(mode) + 1
    if(next > modeList.length - 1) {
        next = 0
    }
    mode = modeList[next]
    changeModeIcon()
}

controlModeEl.addEventListener('click',()=> {
    changeMode()
})

function changeModeIcon() {
    if(mode === 'index') {
        modeIndexEl.style.display = 'flex'
        modeLoopEl.style.display = 'none'
        modeRandomEl.style.display = 'none'
    }
    else if(mode === 'loop') {
        modeIndexEl.style.display = 'none'
        modeLoopEl.style.display = 'flex'
        modeRandomEl.style.display = 'none'
    }
    else if(mode === 'random') {
        modeIndexEl.style.display = 'none'
        modeLoopEl.style.display = 'none'
        modeRandomEl.style.display = 'flex'
    }
}
```
#### 9.3 更改原本的上/下一首按钮组功能
```js
function randomIndex() {
    let nextIndex = Math.floor(Math.random() * musicList.length)
    if(nextIndex === index) {
        nextIndex = (nextIndex + 1) % musicList.length
    }
    return nextIndex
}

function prevMusicEvent() {
    if(mode === 'index') {
        index -= 1
        if(index < 0) {
            index = musicList.length - 1
        }
    }
    else if(mode === 'random'){
        index = randomIndex()
    }
    changeMusic()
}

function nextMusicEvent() {
    if(mode==='index') {
        index += 1
        if(index>musicList.length-1) {
            index = 0
        }
    }
    else if(mode === 'random') {
        index = randomIndex()
    }
    changeMusic()
}

controlPrevEl.addEventListener('click',()=> {
    if(mode === 'loop') {
        index -= 1
        if(index < 0) {
            index = musicList.length - 1
        }
    }
    prevMusicEvent()
})

controlNextEl.addEventListener('click',()=> {
    if(mode === 'loop') {
        index += 1
        if(index>musicList.length-1) {
            index = 0
        }        
    }    
    nextMusicEvent()
})

audioEl.addEventListener('ended',()=> {
    nextMusicEvent()
})
```

:::info
1. 这里为什么`nextMusicEvent()`和`prevMusicEvent()`只增加了随机播放这一种模式:

因为常见的音乐播放器的循环播放模式会变更到下一首歌，循环播放下一首歌，如果在这里写loop

```js
if(mode === 'loop') {
    index = index
}
```

之后再点击按钮会发现切不了歌了，所以我放到事件绑定处判断，从这个函数里先抽出来，先判断是否为loop，再判断其他两种模式，

这样的话,发现是loop模式，先顺延切到下一首，再循环播放

2. ended不用变更，这里ended直接回调`nextMusicEvent()`，如果是`loop`模式，会发现index没有变化，直接`changeMusic()`
:::

## 结语
功能到这里目前就实现得差不多了，之后实际使用时遇到问题再考虑优化，总的写下来感觉其实比较简单，没有过`过度设计`的问题，个人偏爱遇到问题再想办法解决

最终效果图如下

- 桌面端
![桌面端](https://cdn.jsdelivr.net/gh/cnkrru/static/blog/postImg/post-14/music-1.png)
- 移动端
![移动端](https://cdn.jsdelivr.net/gh/cnkrru/static/blog/postImg/post-14/music-2.png)
