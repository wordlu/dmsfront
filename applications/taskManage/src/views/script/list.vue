<template>
  <div id="scriptList">
    <!-- <el-button>创建任务</el-button> -->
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
    <!-- <div class="btn-area">
      <el-button size="mini" @click="dialogVisible = true">创建任务</el-button>
    </div> -->
    <iframe 
      id="frames"
      frameborder="0"
      sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
      class="iframe-area"
      :src="url">
    </iframe>
  </div>
</template>

<script>
import jsCookie from 'js-cookie'
// import datasetList from '@/components/datasetList/list.vue'
import { func_create_label_task } from '@/api/datasetStep';
 
export default {
  components:{
    // datasetList,
  },
  data(){
    return{
      activeName: 'first',
      active: 0,
      steplist: [],
      iframeSrc: 'http://localhost:1025/project/stepShowList/',
      // iframeSrc: 'http://cx.dms.ld-base.10.86.14.200.nip.io/project/dataSetList/',
      projectId: '',
      currentStep: {},
      url: '',
      dialogVisible: false
    }
  },
  created() {
    this.getSteps()

  },
  methods:{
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
        "include":"hierarchies",
        'filter[project]': jsCookie.get('projectId')
      })
      .then(res=>{
        this.steplist = res.data.map(step => {
          const hierarchiesIds = step.relationships.hierarchies.data.map(it => it.id)
          const hierarchiesDatas = res.included.filter(it => hierarchiesIds.includes(it.id))
          step.hierarchies = hierarchiesDatas
          return step
        })
        console.log(this.steplist)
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