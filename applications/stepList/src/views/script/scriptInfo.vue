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
              <div class="md-content" style="height: 100px;" v-html="descriptionMData"></div>
            </div>
          </div>
          <div class="bottom">
            <div class="title">算法参数</div>
            <div class="main">
              <el-form :model="scriptInfoParamsKeyValue" ref="ruleForm" size="mini" label-width="0px" v-if="scriptInfoParamsKeys.length > 0">
                <el-collapse>
                    <el-collapse-item :name="item.key"  v-for="(item, index) in scriptInfoParamsKeys" :key="item.key+index">
                      <template slot="title">
                        {{item.title}} ({{ item.key }}): 
                        <el-form-item label="">
                          <el-input
                            class="script-param-input"
                            type="input"
                            size="mini"
                            placeholder="请输入内容"
                            v-model="scriptInfoParamsKeyValue[item.key]">
                          </el-input>
                        </el-form-item>
                        
                      </template>
                      <div style="margin-left: 8px;">{{ item.comment }}</div> 
                    </el-collapse-item>
                </el-collapse>
              </el-form>
              <div class="no-param" v-else>暂无参数</div>
            </div>
          </div>
          <div class="save-btn">
            <el-button size="mini" type="primary" v-if="scriptInfoParamsKeys.length > 0" @click="saveScriptParams">保存</el-button>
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
// import { getMdData } from '@/api/script';
// import * as readme from '../../../README.md'

export default {
  components: { tags, JsonViewer },
  props:{
  },
  data() {
    return {
      mdHtml: '',
      scriptInfoParamsKeyValue: {},
      introductionMData: '',
      descriptionMData: '',
      scriptInfo: {}, 
      iconsall: [],
      scriptInfoParamsKeys: [],
      parameterId: ''
    }
  },
  created() {
    this.getIcons()
    this.getScriptInfo()
  },
  methods: {
    saveScriptParams() {
      this.scriptInfoParamsKeys.forEach(item => {
        if (this.scriptInfoParamsKeyValue[item.key]) {
          item.value = this.scriptInfoParamsKeyValue[item.key]
        }
      })
      this.scriptInfoParamsData.keys =  this.scriptInfoParamsKeys
      this.$api['updateItem']('parameter-templates',this.parameterId,this.scriptInfoParamsData).then(res=>{
        this.$message({
          message: `保存成功`,
          type: 'success'
        });

        this.$emit('closeEditDataDom');
      })
    },
    inputBlur(e) {
      console.log(e)
    },
    getIcons(){
      this.$api['findAll']('tags',{project:this.$route.params.id, category: '环境,道路,车辆,trip'}).then(res=>{
      // this.$api['findAll']('tags',{project:this.$route.query.projectId, category: '算法'}).then(res=>{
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
    initData(ary) {
      const data = {};
      ary.forEach((element) => {
        if (element.key) {
          data[element.key] = element.value || "";
        }
      });
      return data;
    },
    getScriptInfo(){
      this.$api['findItem']('scripts',this.$route.params.id).then(res=>{
        this.scriptInfo = res.attributes
        this.parameterId = this.scriptInfo.parameter
        if (this.scriptInfo.parameter) {
          this.$api['findItem']('parameter-templates', this.scriptInfo.parameter).then(data=>{
            this.scriptInfoParamsData = data.attributes
            this.scriptInfoParamsKeys = data.attributes.keys
            this.scriptInfoParamsKeyValue = this.initData(this.scriptInfoParamsKeys)
          })
        }

        // if (this.scriptInfo.description && this.scriptInfo.description.indexOf('.md') > 0) {
        //   getMdData({ path: this.scriptInfo.description}).then(data => {
        //     this.descriptionMData = this.mdToHtml(data)
        //   })
        // }

        // if (this.scriptInfo.introduction && this.scriptInfo.introduction.indexOf('.md') > 0) {
        //   getMdData({ path: this.scriptInfo.introduction}).then(data => {
        //     this.introductionMData = this.mdToHtml(data)
        //   })
        // }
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
      height: 160px;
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
        min-height: 120px;

        .no-param {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #5A5E72;
        }
        // style="width: 200px; margin-left: 10px; height: 30px;"
        .el-form-item--mini.el-form-item {
          margin-bottom: 0;
        }
        .script-param-input {
          width: 200px;
          margin-left: 20px;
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
</style>@/api/stepList