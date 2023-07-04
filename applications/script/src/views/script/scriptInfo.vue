<template>
  <div class="algo-detail">
    <!-- 侧边栏基础信息 -->
    <div class="side">
      <div class="title">{{ detail.title }}</div>
      <div class="time">{{ detail.time }}</div>
      <div class="label">
        <span>{{ detail.label }}</span>
        <span>{{ detail.size }}</span>
      </div>
      <div class="tags-wrap">
        <tags :icons="detail.tags" />
      </div>
    </div>
    <!-- 算法详情 -->
    <div class="content">
      <div class="top">
        <div class="top-l">
          <div class="icon"></div>
          <div class="md-content" v-html="mdHtml"></div>
        </div>
        <div class="top-r">
          <img src="../../assets/logo.png" alt="算法图片">
        </div>
      </div>
      <div class="bot">
        
        <div class="bot-l">
          <div class="title">参数展示</div>
          <div class="main">
            <div class="algo-name">{{ algoInfo.title }}</div>
            <div class="algo-content">{{ algoInfo.info }}</div>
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
// import * as readme from '../../../README.md'

export default {
  components: { tags },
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
    // console.log(readme)
    const str = `## 算法MD
    君不见，黄河之水天上来，奔流到海不复回。君不见，高堂明镜悲白发，朝如青丝暮成雪。人生得意须尽欢，莫使金樽空对月。
### Compiles and hot-reloads for development`


    this.mdHtml = this.mdToHtml(str)
    this.getScriptInfo()
  },
  methods: {
    mdToHtml(text) {
      const converter = new showdown.Converter()
      return converter.makeHtml(text);
    },
    getScriptInfo(){
      this.$api['findItem']('scripts',this.$route.params.id).then(res=>{
        debugger
        this.scriptInfo = res.attributes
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
      height: 260px;
      border-radius: 16px;
      background: #F9F9FB;
      margin-bottom: 24px;
      display: flex;
      padding: 8px;
      &-l {
        flex: 1;
        padding: 16px;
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
      height: calc(100% - 284px);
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
          height: calc(100% - 36px);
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
    height: calc(100% - 48px);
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