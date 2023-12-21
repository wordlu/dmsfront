<template>
  <div id="scriptList">
    <div class="header-area">
      <!-- <el-steps :active="active" finish-status="wait" process-status="finish" class="step-area">
        <el-step 
          v-for="(item, index) in steplist"
          :key="item.id"
          :title="item.name"
          :description="currentHoverStepId === item.id ? stepDescription : ''"
          icon="el-icon-share" 
          @mouseover.native="handleMouseOver(index,item)"
          @click.native="next(index, item)">
        </el-step>
      </el-steps> -->

      <div class="ld-steps">
        <div v-for="(item, index) in steplist" :key="item.id" :class="active == index?'step-item-active':'step-item'"
          @click="next(index, item)"
          @mouseover="handleMouseOver(index,item)">
          <el-tooltip :content="currentHoverStepId === item.id ? stepDescription : ''" placement="bottom" effect="light">
            <span class="step-item-span">
              <div class="step-item-index">
                {{ index + 1 }}
              </div>
              {{ item.name }}
              </span>
          </el-tooltip>
          
          <div class="line" v-if="steplist.length > 1 && index !== steplist.length-1"></div>
        </div>
      </div>
    </div>
    <iframe
      ref="iframe"
      id="frames"
      frameborder="0"
      class="iframe-area"
      :src="url">
    </iframe>
  </div>
</template>
<script>
import jsCookie from 'js-cookie'
import { findAllJsonapiData } from '@/api/datasetStep';
import qtwebMsg from '@/utils/pyQt/main'
import { Message } from 'element-ui';

export default {
  components:{
  },
  data(){
    return{
      active: 0,
      steplist: [],
      iframeSrc: '/project/stepShowList/',
      projectId: '',
      currentStep: {},
      url: '',
      dialogVisible: false,
      currentStepData: {},
      datasetPrefix: '',
      skipStep: '',
      stepDescription: '',
      currentHoverStepId: '',
      sourceuri:null
    }
  },
  watch:{
    '$i18n.locale'(newValue) {
      this.setUrl(newValue)
    }
  },
  created() {
    qtwebMsg.init()
    this.getSteps()
  },
  mounted(){
    document.domain = window.server.domain.substr(1)
    window.addEventListener('message', this.handleMessage);
    this.iframeWin = this.$refs.iframe.contentWindow;
    this.skipStep = this.getUrlKey('step')
  },
  methods:{
    async handleMouseOver(i, data) {
      this.currentHoverStepId = data.id
      const sourceuri = `${data.sourceuri}/api/ca_dms/models/flows`
      const params = {
        'filter[project]': data['res-id']
      }
      const flowData = await findAllJsonapiData(sourceuri, params)
      const flowId = flowData['data'][0] ? flowData['data'][0]['id'] : ''
      flowId && this.getStepDescription(flowId, data)
    },
    getStepDescription(flowId, data) {
      const sourceuri = `${data.sourceuri}/api/ca_dms/models/executions`
      const params = {
        'filter[flow]': flowId,
        'filter[status]': 'running'
      }
      findAllJsonapiData(sourceuri, params).then((res) => {
        this.stepDescription = res.meta.count ? this.$t(`taskManage['当前有 {count} 个任务正在处理中，请耐心等待。']`, { "count": res.meta.count }) : this.$t(`taskManage['当前暂无任务正在处理。']`)
      })
    },
    getUrlKey: function (name) {
        return decodeURIComponent((new RegExp('[?|&]' + name + '=' + '([^&;]+?)(&|#|;|$)').exec(location.href) || [, ""])[1].replace(/\+/g, '%20')) || null
    },
    handleMessage (event) {
     const cmd = event.data.cmd ? event.data.cmd : ''
     const data = event.data.result ? event.data.result : {}
     this.currentStepData = data
     cmd === '请求QT' && this.submitTask(this.currentStepData)
    },
    submitTask(data) {
      let cat = ''
      let methods = 'ctx_upload' // 提交、打回
      const rowData = data['row'] ? data['row']['attributes'] : null
      if (rowData) {
        cat = rowData['current']['cat']
      }
      let params = {
        "path": data.targetPath,
        "category": cat,
        "action": data.type
      }
      if (data.type === '开始' || data.type === '复制路径') {
        methods = 'ctx_start' //开始
        params = {
          "path": rowData['current']['dataset']['prefix'],
          "only_copy": data.type === '复制路径'
        }
      }
      qtwebMsg.sendMsg(methods, JSON.stringify(params), (qtData) => this.submitTaskStep(this.currentStepData, qtData))
    },
    submitTaskStep(data, qtData) {
      console.error(qtData)
      const qtd = JSON.parse(qtData)
      if (qtd.error) {
        this.$message({
          type: 'error',
          message: qtd.error
        });
        return;
      }
      if (data.type === '复制路径' || data.type === '开始') {
        this.$message({
          type: 'success',
          message: this.$t(`common['路径已复制到剪贴板']`)
        });
      }
      if(data.type === '复制路径') return;
      this.iframeWin.postMessage({
        cmd: '请求QT回调',
        result: {
          ...data, 
          qtData: qtd
        }
      }, '*')
    },
    next(i, data, urlParam) {
      this.active = i;
      this.projectId = data['res-id']
      this.getUrl(data, urlParam)
    },
    setUrl(lang){
      this.url = this.sourceuri + this.iframeSrc + this.projectId + '?urlType=iframeUrl'+`&lang=${lang}`
    },
    getUrl(data, urlParam) {
      this.currentStep = data
      this.url = data.sourceuri + this.iframeSrc + this.projectId + '?urlType=iframeUrl'+`&lang=${jsCookie.get('language')}`
      if (urlParam) this.url = this.url + urlParam
    },
    getSteps() {
      this.$labelApi['findAll']('steps', {"sort": "index"})
      .then(res=>{
        this.steplist = res.data
        if (this.steplist[0]) {
          this.projectId = this.steplist[0]['res-id']
          this.sourceuri = this.steplist[0].sourceuri
          this.getUrl(this.steplist[0])
        }
        this.skipStep && this.skipToStep()
      })
    },
    skipToStep() {
      const step = this.steplist.filter(it => it.name === this.skipStep)[0]
      if (step) {
        this.active = step.index
        this.next(this.active, step, '&chart=true')
      }
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    }
  }
}
</script>

<style lang="scss">
#scriptList{
  height: 100%;
  overflow: auto;
  padding: 0 24px;
  // display: flex;
  padding: 20px;
  .ld-steps{
    display: flex;
    width: 100%;
    justify-content: center;
    .line{
      width: 80px;
      height: 2px;
      flex-shrink: 0;
      border-radius: 99px;
      background: var(--01-netural-n-040, #1b1c1d);
      position: absolute;
      right: -90px;
    }

    .step-item{
      display: inline-flex;
      padding: 12px 24px;
      justify-content: center;
      align-items: center;
      gap: 8px;

      border-radius: 8px;
      background: var(--01-netural-n-020, #F9F9FB);
      position: relative;

      margin-left: 100px;
      cursor: pointer;
      color: #5A5E72;

      .step-item-index{
        width: 24px;
        height: 24px;
        background: #5A5E72;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #F9F9FB;
        font-weight: 500;
        margin-right: 8px;
      }
    }

    .step-item-span{
      display: flex;
      align-items: center;
    }

    .step-item-active{
      display: inline-flex;
      padding: 12px 24px;
      justify-content: center;
      align-items: center;
      gap: 8px;

      border-radius: 8px;
      background: var(--02-brand-p-50, #FFF1E5);
      position: relative;
      margin-left: 100px;
      cursor: pointer;
      color: #FF7900;
      .step-item-index{
        width: 24px;
        height: 24px;
        background: #FF7900;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #F9F9FB;
        font-weight: 500;
        margin-right: 8px;
      }
    }
  }

  .btn-area {
    display: flex;
    justify-content: flex-end;
    padding: 24px;
  }

  .header-area {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

    .step-area {

      width: 100%;

      .el-step {
        cursor: pointer;

        .el-step__head.is-finish, .el-step__title.is-finish {
          color: #ff7900;
        }

        .el-step__description {
          display: none;
        }
      }

      .el-step:hover {
        .el-step__description {
          display:block;
        }
      }
      
      .el-step__description  {
          width: auto;
          position: absolute;
          top: -10px;
          transform-origin: center top;
          z-index: 2074;
          // background: #fff;
          // border-radius: 4px;
          // border: 1px solid #666;
          padding: 12px;
          z-index: 2000;
          // color: #666;
          line-height: 1.4;
          text-align: justify;
          font-size: 14px;
          // box-shadow: 0 2px 12px 0 rgba(0,0,0,.1);
          word-break: break-all;
          border-radius: 12px;
          background: var(--n-900-transparency-n-90075, rgba(11, 12, 14, 0.75));
          color: #fff;
      }
    }
  }
  .iframe-area{
    width: 100%;
    height: calc(100vh - 250px);
  }

  

}

</style>