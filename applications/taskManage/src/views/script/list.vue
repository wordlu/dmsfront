<template>
  <div id="scriptList">
    <div class="header-area">
      <el-steps :active="active" finish-status="wait" process-status="finish" class="step-area">
        <el-step 
          v-for="(item, index) in steplist"
          :key="item.id"
          :title="item.name" 
          icon="el-icon-share" 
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
import { func_create_label_task } from '@/api/datasetStep';
import qtwebMsg from '@/utils/pyQt/main'
import { Message } from 'element-ui';

export default {
  components:{
  },
  data(){
    return{
      active: 0,
      steplist: [],
      iframeSrc: 'http://localhost:1025/project/stepShowList/',
      // iframeSrc: 'http://cx.dms.ld-base.10.86.14.200.nip.io/project/stepShowList/',
      projectId: '',
      currentStep: {},
      url: '',
      dialogVisible: false,
      currentStepData: {},
      datasetPrefix: '',
      skipStep: '',
    }
  },
  created() {
    qtwebMsg.init()
    this.getSteps()
  },
  mounted(){
    document.domain='10.86.14.200.nip.io'
    // document.domain='localhost'
    window.addEventListener('message', this.handleMessage);
    this.iframeWin = this.$refs.iframe.contentWindow;
    this.skipStep = this.getUrlKey('step')
  },
  methods:{
    getUrlKey: function (name) {
        return decodeURIComponent((new RegExp('[?|&]' + name + '=' + '([^&;]+?)(&|#|;|$)').exec(location.href) || [, ""])[1].replace(/\+/g, '%20')) || null
    },
    handleMessage (event) {
     const cmd = event.data.cmd ? event.data.cmd : ''
     const data = event.data.result ? event.data.result : {}
     this.currentStepData = data
    //  const rowData = data['row'] ? data['row']['attributes'] : null
    //  this.datasetPrefix = ''
    //  if (rowData) {
    //   this.datasetPrefix = rowData['current']['dataset']['prefix']
    //  }
    //  const qtData ={
    //   path: this.datasetPrefix,
    //   "frames":200,
    //   "boxes": 100
    //  }
     cmd === '请求QT' && this.submitTask(this.currentStepData)
    //  cmd === '请求QT' && this.submitTaskStep(data, qtData)
    },
    submitTask(data) {
      let cat = ''
      // let datasetPrefix = ''
      let methods = 'ctx_upload'
      const rowData = data['row'] ? data['row']['attributes'] : null
      if (rowData) {
        cat = rowData['current']['cat']
        // datasetPrefix = rowData['current']['dataset']['prefix']
      }
      // if (cat === '标注') methods = 'ctx_label'
      const params = {
          "path": data.targetPath,
          "category": cat,
          "action": data.type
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
      this.url = this.iframeSrc + this.projectId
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
      }
      .el-step__head.is-finish, .el-step__title.is-finish {
        color: #ff7900;
      }
    }
  }
  .iframe-area{
    width: 100%;
    height: calc(100vh - 250px);
  }

  

}

</style>