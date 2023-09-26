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
    <div class="btn-area">
      <el-button size="mini" class="create-task" @click="dialogVisible = true">创建任务</el-button>
    </div>
    <iframe 
      id="frames"
      frameborder="0"
      class="iframe-area"
      :src="url">
    </iframe>
    <el-dialog
      title="创建任务"
      :visible.sync="dialogVisible"
      width="80%"
      :before-close="handleClose">
      <datasetList :projectId="projectId" ref="datasetList"/>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="createTask">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import jsCookie from 'js-cookie'
import datasetList from '@/components/datasetList/list.vue'
import { func_create_label_task } from '@/api/datasetStep';
 
export default {
  components:{
    datasetList,
  },
  data(){
    return{
      activeName: 'first',
      active: 0,
      steplist: [],
      // iframeSrc: 'http://localhost:1025/project/dataSetList/',
      // iframeSrc: 'http://cx.dms.ld-base.10.86.14.200.nip.io/project/dataSetList/',
      iframeSrc: 'http://cx.dms.ld-base.192.168.2.30.nip.io/project/dataSetList/',
      projectId: '',
      currentStep: {},
      url: '',
      dialogVisible: false
    }
  },
  created() {
    this.getSteps()
  },
  mounted(){
    // document.domain='10.86.14.200.nip.io'
    document.domain='192.168.2.30.nip.io'
    
  },
  methods:{
    createTask() {
      const multipleSelection = this.$refs.datasetList.$refs.dataSetTable.multipleSelection
      if (multipleSelection.length < 1) {
        this.$message({
          type: 'warning',
          message: '请至少选择一条数据'
        });
        return
      }
      this.createTaskSubmit(multipleSelection)
    },
    createTaskSubmit(data) {
      func_create_label_task({ 
        "step_id": this.currentStep.id,
        "owner": jsCookie.get('account'),
        "input_dataset": data.map(it => it.id)
      }).then(data => {
        this.$message({
          type: 'success',
          message: '创建任务成功'
        });
        this.dialogVisible = false
      }).catch(err => {
        const {errors: [{detail}]} = err
        const str = detail ? detail : '创建任务失败'
        this.$message({
          type: 'error',
          message: str
        });
      })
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
        "include":"hierarchies",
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

    .create-task {
      background: #FF7900;
      border-color: #FF7900;
      border-radius: 8px;
      height: 40px;
      color: #FFF;
    }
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