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
              <div class="md-content" style="height: 200px;" v-html="descriptionMData"></div>
            </div>
          </div>
          <div class="bottom">
            <div class="title">算法参数</div>
            <div class="main">
              <el-form :model="ruleForm" ref="ruleForm" size="mini" label-width="200px" class="script-params-form">
                <div v-for="(item, index) in formData" :key="item.key+index">
                  <el-form-item label="数据集名称" prop="name">
                    <el-input
                      type="input"
                      :rows="2"
                      placeholder="请输入内容"
                      v-model="item.key">
                    </el-input>
                  </el-form-item>
                </div>
              </el-form> 
              <!-- <div class="algo-name">{{ algoInfo.title }}</div> -->
              <!-- <div class="algo-content">{{ algoInfo.info }}</div> -->
              <!-- <json-viewer :value="scriptInfoParams" :expanded="true" :expand-depth="5" ></json-viewer> -->
            </div>
          </div>
          <div class="save-btn">
            <el-button size="mini" type="primary">保存</el-button>
          </div>
        </div>
        
        <div class="bot-r">
          <div class="title">算法介绍</div>
          <div class="main">
            <!-- <div v-html="richText"></div> -->
            <div class="md-content" v-html="introductionMData"></div>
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
import { getMdData } from '@/api/script';
// import * as readme from '../../../README.md'

export default {
  components: { tags, JsonViewer },
  props:{
  },
  data() {
    return {
      ruleForm: {},
      mdHtml: '',
      introductionMData: '',
      descriptionMData: '',
      scriptInfo: {}, 
      iconsall: [],
      scriptInfoParams: {},
      formData: [
        {
          type: "Input",
          label: "资产名称(代码):",
          key: "assetName",
        },{
          type: "Input",
          label: "资产名称(代码):",
          key: "assetName",
        },
        {
          type: "Input",
          label: "资产名称(代码):",
          key: "assetName",
        },{
          type: "Input",
          label: "资产名称(代码):",
          key: "assetName",
        },
        {
          type: "Input",
          label: "资产名称(代码):",
          key: "assetName",
        },{
          type: "Input",
          label: "资产名称(代码):",
          key: "assetName",
        },
        {
          type: "Input",
          label: "资产名称(代码):",
          key: "assetName",
        },{
          type: "Input",
          label: "资产名称(代码):",
          key: "assetName",
        },
        {
          type: "Input",
          label: "资产名称(代码):",
          key: "assetName",
        },{
          type: "Input",
          label: "资产名称(代码):",
          key: "assetName",
        }
      ]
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
      if (!tags) return;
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

        if (this.scriptInfo.description && this.scriptInfo.description.indexOf('.md') > 0) {
          getMdData({ path: this.scriptInfo.description}).then(data => {
            this.descriptionMData = this.mdToHtml(data)
          })
        }

        if (this.scriptInfo.introduction && this.scriptInfo.introduction.indexOf('.md') > 0) {
          getMdData({ path: this.scriptInfo.introduction}).then(data => {
            this.introductionMData = this.mdToHtml(data)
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

    .bottom {
      flex: 1;
      height: 0;
    }

    .bot {
      height: calc(100% - 24px);
      display: flex;

      .save-btn{
        text-align: right;
        height: 80px;
        line-height: 80px;
        .el-button--primary{
          background: #FF7900;
          border-color: #FF7900;
          border-radius: 8px;
        }
      }
      .main {
        height: calc(100% - 60px);
        overflow: auto;
        padding: 12px 0;
        .script-params-form {
          .el-input--mini {
            width: 60%;
          }
        }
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
        display: flex;
        flex-direction: column;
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
    // height: 200px;
    line-height: 22px;
    padding: 12px 24px;
    h1, h2, h3, h4 {
      color: #2D2F39;
      line-height: 28px;
    }
    * {
      white-space: pre-wrap;
    }
  }
</style>