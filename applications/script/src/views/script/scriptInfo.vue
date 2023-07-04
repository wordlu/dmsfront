<template>
  <div class="algo-detail">
    <!-- 侧边栏基础信息 -->
    <div class="side">
      <div class="title">{{ scriptInfo.title }}</div>
      <div class="time">{{ formatter(scriptInfo.updated,"yyyy-MM-dd hh:mm:ss") }}</div>
      <!-- <div class="label">
        <span>{{ detail.label }}</span>
        <span>{{ detail.size }}</span>
      </div> -->
      <div class="tags-wrap">
        <!-- <tags :icons="detail.tags" /> -->
        <tags :icons="filterTags(scriptInfo.tags)" :hasClear="false"/>
      </div>
    </div>
    <!-- 算法详情 -->
    <div class="content">
      <div class="bot">
        
        <div class="bot-l">
          <div class="top">
            <div class="title">算法MD</div>
            <div class="top-l">
              <div class="md-content" v-html="mdHtml"></div>
            </div>
          </div>
          <div class="bottom">
            <div class="title">参数展示</div>
            <div class="main">
              <!-- <div class="algo-name">{{ algoInfo.title }}</div> -->
              <json-viewer :value="scriptInfoParams" :expanded="true" :expand-depth="5" ></json-viewer>
              <!-- <div class="algo-content">{{ algoInfo.info }}</div> -->
            </div>
          </div>
        </div>
        
        <div class="bot-r">
          <div class="title">算法介绍</div>
          <div class="main">
            <div v-html="richText"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import tags from '@/components/tags/tags.vue'
import showdown from 'showdown'
import JsonViewer from 'vue-json-viewer'
// import * as readme from '../../../README.md'

export default {
  components: { tags, JsonViewer },
  props:{
    iconsall:Array
  },
  data() {
    return {
      detail: {
        title: '算法算法',
        time: '2020-02-20 12:33:22',
        size: '3.24GB',
        label: '本地存储',
        tags: [{
          category: "环境",
          color: "blue",
          name: "晴天",
          project: "LD77e243fe",
          id: "LD4bb76c19"
        }]
      },
      mdHtml: '',
      scriptInfo: null, 
      iconsall: [],
      scriptInfoParams: {},
      algoInfo: {
        title: '识别车辆算法',
        info: `INFO -- 2023-05-28 16:45:04 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/services/oauthServiceModel.js:124 {
  title: 'Get Access Token',
  parameters: [
    {
      name: 'token',
      value: '418df752f9b64b43dca7215bb21f6b3793f64568'
    }
  ]
}
INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200
INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200
INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200
INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/services/oauthServiceModel.js:124 {
  title: 'Get Access Token',
  parameters: [
    {
      name: 'token',
      value: '418df752f9b64b43dca7215bb21f6b3793f64568'
    }
  ]
}
INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200
INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/services/oauthServiceModel.js:124 {
  title: 'Get Access Token',
  parameters: [
    {
      name: 'token',
      value: '418df752f9b64b43dca7215bb21f6b3793f64568'
    }
  ]
}
INFO -- 2023-05-28 16:45:13 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200
INFO -- 2023-05-28 16:45:13 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200
INFO -- 2023-05-28 16:45:13 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/services/oauthServiceModel.js:124 {
  title: 'Get Access Token',
  parameters: [
    {
      name: 'token',
      value: 'e1cd175304ccafb93f79d179673126daccc188c6'
    }
  ]
}
INFO -- 2023-05-28 16:45:13 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/services/oauthServiceModel.js:124 {
  title: 'Get Access Token',
  parameters: [
    {
      name: 'token',
      value: 'e1cd175304ccafb93f79d179673126daccc188c6'`
      },
      richText: `<div id="character">
<div class="title">
<h2>
<a href="/vbaike" target="_blank" class="designation">V百科</a>
<a href="/vbaike" target="_blank" class="more">更多 &gt;</a>
</h2>
</div>
<dl class="content knowledge">
<dd>
<div class="article_tit">
<span class="tip">冷知识</span>
<a href="https://baike.baidu.com/tashuo/browse/content?id=9167c87ccf15d2c2f5d1c13c&amp;fromModule=lemma_middle-info" target="_blank" class="knowledge-title">动物园里的动物都是哪来的？</a>
</div>
<div class="article_cnt">
<a href="https://baike.baidu.com/tashuo/browse/content?id=9167c87ccf15d2c2f5d1c13c&amp;fromModule=lemma_middle-info" target="_blank">
<img class="pic" src="https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b38811c28892f070828385106?x-bce-process=image/resize,m_lfit,w_150,h_100,limit_0/format,f_auto">
</a>
<div class="article_cnt_cnt">
<p class="text-con">你在动物园里看到的动物每个来历都不简单。</p>
</div>
</div>
<ul class="article_related">
<a class="cmn-btn-hover-blue cmn-btn-28" href="https://baike.baidu.com/item/%E5%8A%A8%E7%89%A9%E5%9B%AD/2943" target="_blank">动物园</a></ul>
</dd>
<dd class="simple">
<div class="article_tit">
<span class="tip">冷知识</span>
<a href="https://baike.baidu.com/tashuo/browse/content?id=ea61c9a420c30aff39ef4832&amp;fromModule=lemma_middle-info" target="_blank" class="knowledge-title">打过19份工是一种怎样的体验？</a>
</div>
<div class="article_cnt">
<a href="https://baike.baidu.com/tashuo/browse/content?id=ea61c9a420c30aff39ef4832&amp;fromModule=lemma_middle-info" target="_blank">
<img class="pic" src="https://bkimg.cdn.bcebos.com/pic/d043ad4bd11373f08202f8f897585cfbfbedab64ae07?x-bce-process=image/resize,m_lfit,w_150,h_100,limit_0/format,f_auto">
</a>
<div class="article_cnt_cnt">
<p class="text-con">假如不是置身其中，他就不会有一个独立的视角。</p>
</div>
</div>
<ul class="article_related">
<a class="cmn-btn-hover-blue cmn-btn-28" href="https://baike.baidu.com/item/%E6%88%91%E5%9C%A8%E5%8C%97%E4%BA%AC%E9%80%81%E5%BF%AB%E9%80%92" target="_blank">我在北京送快递</a></ul>
</dd>
</dl>
<dl class="content gallary">
<span class="tip">图解百科</span>
<dd>
<a href="/vbaike/detail?itemId=87380" target="_blank">
<img src="https://bkimg.cdn.bcebos.com/pic/ac4bd11373f082025aaf0b646cacecedab64034fad6b?x-bce-process=image/resize,m_lfit,w_400,h_145,limit_0/format,f_auto">
</a>
</dd>
<span class="tip">图解百科</span>
<dd>
<a href="/vbaike/detail?itemId=87335" target="_blank">
<img src="">
</a>
</dd>
<span class="tip">图解百科</span>
<dd>
<a href="/vbaike/detail?itemId=87343" target="_blank">
<img src="https://bkimg.cdn.bcebos.com/pic/023b5bb5c9ea15ce36d3fd06a1572df33a87e950143f?x-bce-process=image/resize,m_lfit,w_400,h_145,limit_0/format,f_auto">
</a>
</dd>
<span class="tip">图解百科</span>
<dd>
<a href="/vbaike/detail?itemId=87321" target="_blank">
<img src="https://bkimg.cdn.bcebos.com/pic/6a600c338744ebf81a4c7204d6aec02a6059252d09cb?x-bce-process=image/resize,m_lfit,w_400,h_145,limit_0/format,f_auto">
</a>
</dd>
<span class="tip">图解百科</span>
<dd>
<a href="/vbaike/detail?itemId=87334" target="_blank">
<img src="">
</a>
</dd>
<span class="tip">图解百科</span>
<dd>
<a href="/vbaike/detail?itemId=87319" target="_blank">
<img src="https://bkimg.cdn.bcebos.com/pic/472309f790529822720e1b7dd99d6ccb0a46f21f7e4c?x-bce-process=image/resize,m_lfit,w_400,h_145,limit_0/format,f_auto">
</a>
</dd>
</dl>
</div>`
    }
  },
  created() {
    const str = `<p align="center">
<img src="https://i.imgur.com/LnPvZvO.png" alt="ADPlayer" width="100">
</p>
<h1 align="center">APlayer</h1>

> Wow, such a lovely HTML5 music player

[![npm](https://img.shields.io/npm/v/aplayer.svg?style=flat-square)](https://www.npmjs.com/package/aplayer)
[![npm](https://img.shields.io/npm/l/aplayer.svg?style=flat-square)](https://github.com/MoePlayer/APlayer/blob/master/LICENSE)
[![npm](https://img.shields.io/npm/dt/aplayer.svg?style=flat-square)](https://www.npmjs.com/package/aplayer)
[![size](https://badge-size.herokuapp.com/MoePlayer/APlayer/master/dist/APlayer.min.js?compression=gzip&style=flat-square)](https://github.com/MoePlayer/APlayer/tree/master/dist)
[![Travis](https://img.shields.io/travis/MoePlayer/APlayer.svg?style=flat-square)](https://travis-ci.org/MoePlayer/APlayer)
[![devDependency Status](https://img.shields.io/david/dev/MoePlayer/aplayer.svg?style=flat-square)](https://david-dm.org/MoePlayer/APlayer#info=devDependencies)
[![donate](https://img.shields.io/badge/$-donate-ff69b4.svg?style=flat-square)](https://github.com/MoePlayer/APlayer#donate)

## Introduction

![image](https://i.imgur.com/JDrJXCr.png)`


    this.mdHtml = this.mdToHtml(str)
    this.getIcons()
    this.getScriptInfo()
  },
  methods: {
    getIcons(){
      this.$api['findAll']('tags',{project:this.$route.query.projectId, category: '算法'}).then(res=>{
        this.iconsall = res.data
      })
    },
    filterTags(tags){
      let tagsArr = []
      let iconsall = this.iconsall;
      for(let i=0;i<tags.length;i++){
        for(let j=0;j<iconsall.length;j++){
          if(iconsall[j].id == tags[i]){
            tagsArr.push(iconsall[j])
          }
        }
      }
      return tagsArr;
    },  
    formatter(thistime, fmt) {
      if (!thistime) return '--'
      const isUTC = thistime.indexOf('Z') > -1 ? 'UTC' : ''
      let $this = new Date(thistime)
      let o = {
        'M+': $this[`get${isUTC}Month`]() + 1,
        'd+': $this[`get${isUTC}Date`](),
        'h+': $this[`get${isUTC}Hours`](),
        'm+': $this[`get${isUTC}Minutes`](),
        's+': $this[`get${isUTC}Seconds`](),
        'q+': Math.floor(($this[`get${isUTC}Month`]() + 3) / 3),
        'S': $this[`get${isUTC}Milliseconds`]()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this[`get${isUTC}FullYear`]() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      console.log(fmt)
      return fmt
    },
    mdToHtml(text) {
      const converter = new showdown.Converter()
      return converter.makeHtml(text);
    },
    getScriptInfo(){
      this.$api['findItem']('scripts',this.$route.params.id).then(res=>{
        this.scriptInfo = res.attributes
        if (this.scriptInfo.parameter) {
          this.$api['findItem']('parameter-templates', this.scriptInfo.parameter).then(data=>{
            this.scriptInfoParams = data.attributes.params
          })
        }
      })
    },
  }


}
</script>

<style scoped lang="scss">
.algo-detail {
  display: flex;
  font-family: PingFang SC;
  padding: 0 24px;
  height: 100%;
  .side {
    width: 280px;
    font-size: 14px;
    line-height: 22px;
    color: #5A5E72;


    .title {   
      font-size: 24px;
      font-weight: 600;
      line-height: 32px;
      color: #2D2F39;
    }
    .time {
      margin-top: 4px;
      margin-bottom: 8px;
    }
    .tags-wrap {
      margin-top: 24px;
      padding-left: -4px;
      .tags {
        width: 100%;
        justify-content: space-between;
        .icon-item {
          color: red;
          &:first-child {
            margin-left: 0;
          }
        }
      }
    }

  }
  .content {
    flex: 1;
    .top {
      display: flex;
      flex-direction: column;
      height: 260px;
      border-radius: 16px;
      margin-bottom: 24px;
      display: flex;
      &-l {
        flex: 1;
        background: #F9F9FB;
        // padding: 12px;
        .icon {
          width: 40px;
          height: 40px;
          background: #E1E3EB;
          border-radius: 8px;
          margin-bottom: 12px;
        }
      }
      &-r {
       width: 444px;
       border-radius: 16px;
       background: #FFFFFF;
       padding: 2px;
       text-align: center;
       img {
        max-height: 100%;
        max-width: 100%;
       }
      }
    }
    .bot {
      height: calc(100% - 24px);
      display: flex;
      .main {
        height: calc(100% - 60px);
        overflow: auto;
        padding: 24px;
        .algo-name {
          font-size: 18px;
          font-weight: 600;
          line-height: 28px;
          color: #2D2F39;
          margin-bottom: 8px;
        }
        .algo-content {
          height: calc(100vh - 584px);
          overflow: auto;
          line-height: 32px;
        }
      }
      &-l {
        flex: 1;
      }
      &-r {
        width: 452px;
        margin-left: 24px;
        border: 1px solid #F3F4F7;
        border-radius: 12px;
        border-top: none;
        height: calc(100% - 24px);
      }
      .title {
        box-shadow: 0px 2px 4px 0px #0000000a;
        border: 1px solid #F3F4F7;
        height: 60px;
        border-radius: 12px;
        font-size: 20px;
        font-weight: 600;
        line-height: 60px;
        padding-left: 24px;
      }
    }

  }
}
</style>
<style lang="scss">
.algo-detail .tags .icon-item {
  &:first-child {
    margin-left: 0;
  }
}

.md-content {
    color: #5A5E72;
    overflow: auto;
    height: 200px;
    line-height: 22px;
    h1, h2, h3, h4 {
      color: #2D2F39;
      line-height: 28px;
    }
    * {
      white-space: pre-wrap;
    }
  }
</style>