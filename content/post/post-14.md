---
order: 14
title: Frontend-1-用前端技术写一个简单的音乐播放器
date: '2026-12-27'
updated: '2026-12-28'
history:
    - '2026-12-28 更新音乐列表的实现方法'
category: 前端
tags: [前端, HTML, CSS, Javascript]
description: 记录如何写一个简单的音乐播放器
keywords: 前端web音乐播放器
---

## 简介

一直想写一个基于web API的音乐播放器，今天实现一下

## 详细

### 1. 搭建框架
#### 1.1 创建文件结构
文件结构:
:::filetree
- music.html
- music.css
- music.js
- static/
    - svg/
    - music/
    - cover/
:::

#### 1.2 写基础样式
1. music.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="music.css">
    <title>music</title>
</head>
<body>
    <div class="player">
        <!-- 封面 -->
        <img class="cover">
        <!-- 音乐 -->
        <audio class="audio"></audio>
        <!-- 艺术家 -->
        <span class="artist"></span>
        <!-- 进度条 -->
        <div class="progress-area">
            <input type="range" class="progress" min="0">
            <span class="progress-num"></span>
        </div>
        <!-- 音量 -->
        <div class="vol-area">
            <input type="range" class="vol" min="0" max="100">
            <span class="vol-num"></span>
        </div>
        <!-- 上一首 -->
        <button class="prevMusic">
            <img src="static/svg/pre.svg" alt="">
        </button>
        <!-- 暂停/开始播放 -->
        <button class="playPause">
            <img src="static/svg/play.svg" class="play-icon">
            <img src="static/svg/pause.svg" class="pause-icon">
        </button>
        <!-- 下一首 -->
        <button class="nextMusic">
            <img src="static/svg/next.svg" alt="">
        </button>
    </div>
    <script src="music.js"></script>
</body>
</html>
```

2. music.css
```css
.player {
    width: 280px;
    margin: 40px auto;
    padding: 20px;
    border-radius: 16px;
    background: #fff;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    text-align: center;
}

.cover {
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
    margin-bottom: 18px;
    border-radius: 12px;
    background: #ececec;
    object-fit: cover;
}

.audio {
    display: none;
}

.artist {
    display: block;
    margin: 0 0 14px;
    font-size: 14px;
    color: #666;
}

.progress-area,
.vol-area {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 12px;
}

.vol-area {
    width: 78%;
    margin: 0 auto 16px;
}

.progress,
.vol {
    flex: 1;
    min-width: 0;
    accent-color: #333;
    cursor: pointer;
}

.progress-num,
.vol-num {
    width: 60px;
    font-size: 12px;
    color: #888;
    text-align: right;
}

.prevMusic,
.playPause,
.nextMusic {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    margin: 0 5px;
    padding: 0;
    border: 1px solid #e0e0e0;
    border-radius: 50%;
    background: #fff;
    vertical-align: middle;
    cursor: pointer;
}

.playPause {
    width: 56px;
    height: 56px;
}

.pause-icon {
    display: none;
}

```

#### 1.3 准备资源
:::filetree
- static/
    - svg/
        - pre.svg
        - play.svg
        - pause.svg
        - next.svg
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

:::info
HTML和css也不是一次性全写好的，这里只展示最终结果，因为这个音乐播放器的HTML和CSS不重要
:::

- 音乐数据
```js
const musicList = [
    {
        music: 'static/music/半点心 - 草蜢.mp3',
        cover: 'static/cover/半点心 - 草蜢.jpg',
        artist: '草蜢',
        duration: '03:52',
    },
    {
        music: 'static/music/打上花火 - Daoko、米津玄師.mp3',
        cover: 'static/cover/打上花火 - Daoko、米津玄師.jpg',
        artist: 'Daoko、米津玄師',
        duration: '04:49',
    },
    {
        music: 'static/music/敢爱敢做 - 林子祥.mp3',
        cover: 'static/cover/敢爱敢做 - 林子祥.jpg',
        artist: '林子祥',
        duration: '04:59',
    },
    {
        music: 'static/music/晚风心里吹 - 阿梨粤.mp3',
        cover: 'static/cover/晚风心里吹 - 阿梨粤.jpg',
        artist: '阿梨粤',
        duration: '03:06',
    },
]
```

### 2. 最小播放器(单首歌曲播放控制)

1. 全局状态
```js
let index = 0
let isPlay = false

cover.src = musicList[index].cover
music.src = musicList[index].music
artist.innerHTML = `作者:${musicList[index].artist}`
progressNum.innerHTML = `${music.currentTime}/${musicList[index].duration}`
volNum.innerHTML = `${music.volume}/1`
```
:::info
index:歌曲索引

isPlay:歌曲暂停/播放

其他五个步骤是把数据和资源都初始化一下，后续在做歌曲轮换时封装成了函数，这里只是单首歌控制，当时写的时候没封装
:::


2. 选择器组
```js
const cover = document.querySelector('.cover')
const music = document.querySelector('.audio')
const artist = document.querySelector('.artist')
const progress = document.querySelector('.progress')
const progressNum = document.querySelector('.progress-num')
const vol = document.querySelector('.vol')
const volNum = document.querySelector('.vol-num')
const preBtn = document.querySelector('.prevMusic')
const nextBtn = document.querySelector('.nextMusic')
const papBtn = document.querySelector('.playPause')
```
:::info
也不是一开始就全写上了，用到了再写上去
:::

3. 歌曲播放暂停
```js
function playOrPause() {
    if(isPlay) {
        music.pause()
        isPlay = !isPlay
    }
    else {
        music.play()
        isPlay = !isPlay
    }
}

papBtn.addEventListener('click',()=> {
    playOrPause()
})
```

4. 进度控制
```js
function changeProgress(_progress) {
    music.currentTime = Number(_progress)
    progressNum.innerHTML = `${music.currentTime}/${musicList[index].duration}`
}

music.addEventListener('loadedmetadata',()=> {
    progress.max = music.duration
})

music.addEventListener('timeupdate',()=> {
    progress.value = music.currentTime
    progressNum.innerHTML = `${music.currentTime}/${musicList[index].duration}`
})

progress.addEventListener('input',()=> {
    changeProgress(progress.value)
})

progress.addEventListener('change',()=> {
    changeProgress(progress.value)
})
```

:::info
这里歌曲的总时长其实用'duration'属性可以拿到，但是不方便初始化时渲染(歌曲元数据未加载)，所以直接在musicList写死
1. loadedmetadata:加载元数据获取总时长，放到进度条的max属性里，进度条的value和max均由js控制，min为默认值0
2. timeupdate:播放时的时间，播放时让它更新渲染就行，更改数据->UI跟着改
3. input和change:分别是人点击/拖动进度条，更改UI->数据跟着改
:::

5. 音量控制
```js
function changeVol(_vol) {
    music.volume = _vol / 100
    volNum.innerHTML = `${music.volume}/1`
}

vol.addEventListener('input',()=> {
    changeVol(vol.value)
})

vol.addEventListener('change',()=> {
    changeVol(vol.value)
})
```

:::info
音量控制只需要管UI变更->数据变更即可
:::

### 3. 进行简单的美化
#### 3.1 播放/暂停按钮显示变更
1. 给图标加选择器
```html
<img src="static/svg/play.svg" class="play-icon">
<img src="static/svg/pause.svg" class="pause-svg">
```

```js
const playIcon = document.querySelector('.play-icon')
const pauseIcon = document.querySelector('.pause-icon')
```

2. 通过js修改css来控制显隐
- 在music.js里的`playOrPause`函数加一下更改display这个css属性的步骤
```js
function playOrPause() {
    if(isPlay) {
        music.pause()
        playIcon.style.display = 'flex'
        pauseIcon.style.display = 'none'
        isPlay = !isPlay
    }
    else {
        music.play()
        playIcon.style.display = 'none'
        pauseIcon.style.display = 'flex'
        isPlay = !isPlay
    }
}
```
:::tip
也可以通过其他方式控制svg显隐藏，个人偏爱display属性来控制  
这里的icon变更最好抽出来封装成函数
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
原本的currentTime属性，小数点前为s，小数点后还有六位
:::

#### 3.3 input初始化样式
- 这个问题主要是input标签没给属性'max','min','value'时，默认值分别为100，0，50
- 解决办法
```js
progress.value = 0
vol.value = music.volume * 100
```
:::info
到目前位置，已经实现了单首歌的控制
:::

### 4. 歌曲轮换
```js
function musicInit() {
    cover.src = musicList[index].cover
    music.src = musicList[index].music
    artist.innerHTML = `作者:${musicList[index].artist}`
    progress.value = 0
    vol.value = music.volume * 100
    progressNum.innerHTML = `${formatTime(music.currentTime)}/${musicList[index].duration}`
    volNum.innerHTML = `${music.volume}/1`
}

function changPapIcon() {
    if(isPlay) {
        playIcon.style.display = 'none'
        pauseIcon.style.display = 'flex'
    }
    else {
        playIcon.style.display = 'flex'
        pauseIcon.style.display = 'none'
    }    
}

function changeMusic() {
    musicInit()
    music.play()
    isPlay = true
    changPapIcon()
}

function preMusicEvent() {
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

preBtn.addEventListener('click',()=> {
    preMusicEvent()
})

nextBtn.addEventListener('click',()=> {
    nextMusicEvent()
})
```

:::info
到这里，已经把最开始单首歌的资源/数据渲染封装为函数`MusicInit()`,播放/暂停图标变更也封装为函数，方便调用

歌曲轮换只需要改索引即可，这个一开始考虑到了，所以做到这一步已经很简单了
:::

### 最终效果
![最终效果](https://cdn.jsdelivr.net/gh/cnkrru/static/blog/postImg/post-14/music-1.png)

### js部分完整代码
```js
const musicList = [
    {
        music: 'static/music/半点心 - 草蜢.mp3',
        cover: 'static/cover/半点心 - 草蜢.jpg',
        artist: '草蜢',
        duration: '03:52',
    },
    {
        music: 'static/music/打上花火 - Daoko、米津玄師.mp3',
        cover: 'static/cover/打上花火 - Daoko、米津玄師.jpg',
        artist: 'Daoko、米津玄師',
        duration: '04:49',
    },
    {
        music: 'static/music/敢爱敢做 - 林子祥.mp3',
        cover: 'static/cover/敢爱敢做 - 林子祥.jpg',
        artist: '林子祥',
        duration: '04:59',
    },
    {
        music: 'static/music/晚风心里吹 - 阿梨粤.mp3',
        cover: 'static/cover/晚风心里吹 - 阿梨粤.jpg',
        artist: '阿梨粤',
        duration: '03:06',
    },
]

// ====================选择器组==================== //

const cover = document.querySelector('.cover')
const music = document.querySelector('.audio')
const artist = document.querySelector('.artist')
const progress = document.querySelector('.progress')
const progressNum = document.querySelector('.progress-num')
const vol = document.querySelector('.vol')
const volNum = document.querySelector('.vol-num')
const preBtn = document.querySelector('.prevMusic')
const nextBtn = document.querySelector('.nextMusic')
const papBtn = document.querySelector('.playPause')

const playIcon = document.querySelector('.play-icon')
const pauseIcon = document.querySelector('.pause-icon')


// ====================全局状态==================== //

let index = 0
let isPlay = false

function musicInit() {
    cover.src = musicList[index].cover
    music.src = musicList[index].music
    artist.innerHTML = `作者:${musicList[index].artist}`
    progress.value = 0
    vol.value = music.volume * 100
    progressNum.innerHTML = `${formatTime(music.currentTime)}/${musicList[index].duration}`
    volNum.innerHTML = `${music.volume}/1`
}

// ====================歌曲播放暂停==================== //

function playOrPause() {
    if(isPlay) {
        music.pause()
        isPlay = !isPlay
        changPapIcon()
    }
    else {
        music.play()
        isPlay = !isPlay
        changPapIcon()
    }
}

function changPapIcon() {
    if(isPlay) {
        playIcon.style.display = 'none'
        pauseIcon.style.display = 'flex'
    }
    else {
        playIcon.style.display = 'flex'
        pauseIcon.style.display = 'none'
    }    
}

papBtn.addEventListener('click',()=> {
    playOrPause()
})

// ====================歌曲轮换==================== //
function changeMusic() {
    musicInit()
    music.play()
    isPlay = true
    changPapIcon()
}

function preMusicEvent() {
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

preBtn.addEventListener('click',()=> {
    preMusicEvent()
})

nextBtn.addEventListener('click',()=> {
    nextMusicEvent()
})
// ====================进度控制==================== //

function changeProgress(_progress) {
    music.currentTime = Number(_progress)
    progressNum.innerHTML = `${formatTime(music.currentTime)}/${musicList[index].duration}`
}

music.addEventListener('loadedmetadata',()=> {
    progress.max = music.duration
})

music.addEventListener('timeupdate',()=> {
    progress.value = music.currentTime
    progressNum.innerHTML = `${formatTime(music.currentTime)}/${musicList[index].duration}`
})

progress.addEventListener('input',()=> {
    changeProgress(progress.value)
})

progress.addEventListener('change',()=> {
    changeProgress(progress.value)
})

// ====================音量控制==================== //

function changeVol(_vol) {
    music.volume = _vol / 100
    volNum.innerHTML = `${music.volume}/1`
}

vol.addEventListener('input',()=> {
    changeVol(vol.value)
})

vol.addEventListener('change',()=> {
    changeVol(vol.value)
})

// ====================工具函数==================== //
function formatTime(time) {
    const minute = Math.floor(time / 60)
    const second = Math.floor(time % 60)
    return `${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`
}

musicInit()
```

### 补充:音乐列表的简单实现方法
#### 1. music.html增加一个盒子
```html
<div class="music-list"></div>
```
#### 2. 通过js渲染数据
```js
const musicListEl = document.querySelector('.music-list')

function listItemView(id,artist,index) {
    return `
    <div class='list-item' data-id='${index}'>
        <span class='item-name'>${id}</span>
        <span class='item-artist'>${artist}</span>
    </div>
    `
}

function listViewInit() {
    let listHtml = ''
    for(let i = 0; i < musicList.length; i++) {
        listHtml += listItemView(musicList[i].id,musicList[i].artist,i)
    }
    musicListEl.innerHTML = listHtml
}
```
:::tip
这里数据格式我改了一下，增加了id字段，把music字段改叫path,准备通过自定义HTML属性`data-id`来控制

```js
const musicList = [
    {
        id:'半点心',
        path: 'static/music/半点心 - 草蜢.mp3',
        cover: 'static/cover/半点心 - 草蜢.jpg',
        artist: '草蜢',
        duration: '03:52',
    },
    {
        id:'打上花火',
        path: 'static/music/打上花火 - Daoko、米津玄師.mp3',
        cover: 'static/cover/打上花火 - Daoko、米津玄師.jpg',
        artist: 'Daoko、米津玄師',
        duration: '04:49',
    },
    {
        id:'敢爱敢做',
        path: 'static/music/敢爱敢做 - 林子祥.mp3',
        cover: 'static/cover/敢爱敢做 - 林子祥.jpg',
        artist: '林子祥',
        duration: '04:59',
    },
    {
        id:'晚风心里吹',
        path: 'static/music/晚风心里吹 - 阿梨粤.mp3',
        cover: 'static/cover/晚风心里吹 - 阿梨粤.jpg',
        artist: '阿梨粤',
        duration: '03:06',
    },
]
```
:::

#### 3. 给列表每一项绑定事件
```js
function listItemEvent(event) {
    let item = event.target.closest('.list-item')
    if(!item) {
        return
    }
    index = Number(item.dataset.id)
    changeMusic()
}

musicListEl.addEventListener('click',listItemEvent)

```

#### 4. 初始化一下列表
```js
listViewInit()
```

#### 5. 最终效果
![最终效果](https://cdn.jsdelivr.net/gh/cnkrru/static/blog/postImg/post-14/music-2.png)