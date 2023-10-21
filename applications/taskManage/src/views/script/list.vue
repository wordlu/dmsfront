<template>
  <div id="scriptList">
    <div class="header-area">
      <el-steps :active="active" finish-status="wait" process-status="finish" class="step-area">
        <el-step 
          v-for="(item, index) in steplist"
          :key="item.id"
          :title="item.name"
          :description="currentHoverStepId === item.id ? stepDescription : ''"
          icon="el-icon-share" 
          @mouseover.native="handleMouseOver(index,item)"
          @click.native="next(index, item)">
        </el-step>
      </el-steps>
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
import { getStepFlow } from '@/api/datasetStep';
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
      currentHoverStepId: ''
    }
  },
  created() {
    qtwebMsg.init()
    this.getSteps()
  },
  mounted(){
    document.domain='10.86.14.200.nip.io'
    // document.domain='192.168.2.30.nip.io'
    // document.domain='localhost'
    window.addEventListener('message', this.handleMessage);
    this.iframeWin = this.$refs.iframe.contentWindow;
    this.skipStep = this.getUrlKey('step')
  },
  methods:{
    async handleMouseOver(i, data) {
      this.currentHoverStepId = data.id
      const url = 'http://sso.10.86.14.200.nip.io/api/ld_front/micro_frontend/client/micro_frontend_conf'
      // ?filter[project]=LD2bd41146&sort=-created
      const par = {
        'roles': 'manager',
        'client': 'label_base'
      }
      const aaa = await getStepFlow(url, par)

      // @wodelu: TODO
      const sourceuri = `${data.sourceuri}/api/ca_dms/models/flows`
      const params = {
        'filter[project]': data['res-id']
      }
      const flowData = await getStepFlow(sourceuri, params)
      // const flowData = await this.$api['findAll']('flows', {
      //   // "include":"hierarchies",
      //   'filter[project]': data['res-id']
      // })
      const flowId = flowData['data'][0] ? flowData['data'][0]['id'] : ''
      flowId && this.getStepDescription(flowId)
    },
    getStepDescription(flowId) {
      this.$api['findAll']('executions', {
        'filter[flow]': flowId,
        'filter[status]': 'running'
      }).then((res) => {
        this.stepDescription = res.count ? `当前有${res.count}个任务正在处理中，请耐心等待。` : '当前暂无任务正在处理。'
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
          message: '路径已复制到剪贴板'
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
    getUrl(data, urlParam) {
      this.currentStep = data
      this.url = data.sourceuri + this.iframeSrc + this.projectId
      if (urlParam) this.url = this.url + urlParam
    },
    getSteps() {
      this.$labelApi['findAll']('steps', {
        // "include":"hierarchies",
        'filter[project]': jsCookie.get('projectId')
      })
      .then(res=>{
        this.steplist = res.data
        if (this.steplist[0]) {
          this.projectId = this.steplist[0]['res-id']
          this.getUrl(this.steplist[0])
        }
        this.skipStep && this.skipToStep()
      })
    },
    skipToStep() {
      const step = this.steplist.filter(it => it.name === this.skipStep)[0]
      if (step) {
        this.active = step.index
        this.next(this.active, step, '?chart=true')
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

  .btn-area {
    display: flex;
    justify-content: flex-end;
    padding: 24px;
  }

  .header-area {
    width: 100%;
    display: flex;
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