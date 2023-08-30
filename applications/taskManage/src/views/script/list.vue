<template>
  <div id="scriptList">
    <div class="header-area">
      <el-steps :active="active" finish-status="wait" process-status="finish" class="step-area">
        <el-step 
          v-for="(item, index) in steplist"
          :key="item.id"
          :title="item.name" 
          icon="el-icon-share" 
          @click.native="next(index, item)"></el-step>
      </el-steps>
    </div>
    <iframe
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

export default {
  components:{
  },
  data(){
    return{
      activeName: 'first',
      active: 0,
      steplist: [],
      iframeSrc: 'http://localhost:1025/project/stepShowList/',
      // iframeSrc: 'http://cx.dms.ld-base.10.86.14.200.nip.io/project/stepShowList/',
      projectId: '',
      currentStep: {},
      url: '',
      dialogVisible: false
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

  },
  methods:{
    handleMessage (event) {
     const name = event.data.data ? event.data.data.name : ''
     name && this.submitTask()
    },
    submitTask() {
      qtwebMsg.sendMsg('ctx_alfred_test',"{path: 'abc/'}", (data) => this.test(data))
    },
    test(data) {
      console.error("wdeawsdead")
      alert(data)
    },
    next(i, data) {
      this.active = i;
      this.projectId = data['res-id']
      this.getUrl(data)
    },
    getUrl(data) {
      this.currentStep = data
      this.url = this.iframeSrc + this.projectId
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
      })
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
    }
  }
  .iframe-area{
    width: 100%;
    height: calc(100vh - 320px);
  }

  

}

</style>