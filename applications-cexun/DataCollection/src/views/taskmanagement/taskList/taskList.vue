<template>
  <div id="taskList">
    <div class="taskcontainer">

      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>{{$t('taskmanagementList.AcquisitionState')}}</span>
        </div>
        <div>
          <div class="taskInfoBox">
            {{$t('taskmanagementList.total_number_of_tasks')}}：{{taggingTotal}}
          </div>
          <div class="taskInfoBox">
            {{$t('taskmanagementList.number_of_current_tasks')}}：{{taggingTotal}}
          </div>
          <!-- <div class="taskInfoBox">
            {{$t('taskmanagementList.number_of_expired_tasks')}}：NULL
          </div> -->
          <div class="taskInfoBox">
            <el-button @click="toPathScenarioData('/taskManage/collectionTask')">
              <svg-icon class-name="international-icon" icon-class="look" />
              View details page
            </el-button>
          </div>
        </div>
      </el-card>

      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>{{$t('taskmanagementList.labellingTaskState')}}</span>
        </div>
        <div>
          <div class="taskInfoBox">
            {{$t('taskmanagementList.total_number_of_tasks')}}：{{labellingTotal}}
          </div>
          <div class="taskInfoBox">
            {{$t('taskmanagementList.number_of_current_tasks')}}：{{labellingTotal}}
          </div>
          <!-- <div class="taskInfoBox">
            {{$t('taskmanagementList.number_of_expired_tasks')}}：NULL
          </div> -->
          <div class="taskInfoBox">
            <el-button @click="toPathScenarioData('/taskManage/markManage')">
              <svg-icon class-name="international-icon" icon-class="look" />
              View details page
            </el-button>
          </div>
        </div>
      </el-card>
    </div>

    <div class="listBox">
      <div class="listBox-screen">
        {{$t('taskmanagementList.task_filter')}}:
        <el-select size="mini" v-model="value">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </div>
      <el-tabs type="border-card">
        <component :is="currentRole" />
      </el-tabs>
    </div>
  </div>
</template>

<script>
  import Tagginglist from './components/tagginglist'
  import Scenariolist from './components/scenariolist'
  import Labelling from './components/labelling'
  import { LabellingTaskList } from '@/api/labelling'
  import { getTaskList } from '@/api/tagging'
  import { configuration_cutin_list } from '@/api/scenario'
  import { parent_task_param , smp_sub_task , forced_stop , task_log } from '@/api/scenario'
  export default {
    components:{ Tagginglist , Scenariolist , Labelling },
    name: 'taskList',
    data() {
      return {
        currentRole: 'Tagginglist',
        value:'采集任务',
        tableData:[],
        pagesize:10,
        total:0,
        // tableHeight: window.innerHeight * 0.88,
        currentPage:1,
        activeConfig:{},
        taggingTotal:0,
        scenarioTotal:0,
        labellingTotal:0,
        options: [{
          value: '采集任务',
          label: this.$t('route.collectionTask')
        },{
          value: '标注管理',
          label: this.$t('Labelling.LabellingTask')
        }],
        tableHeight: window.innerHeight * 0.66,
      }
    },
    watch:{
      value(newVal,oldVal){
        if(newVal == '场景提取'){
          this.currentRole = 'Scenariolist'
        }else if(newVal == '采集任务'){
          this.currentRole = 'Tagginglist'
        }else if(newVal == '标注管理'){
          this.currentRole = 'Labelling'
        }
      }
    },
    created() {
      if (this.currentRole = 'Tagginglist') {
        this.value = '采集任务'
      }
    },
    mounted(){
      getTaskList().then(res=>{
        this.taggingTotal = res.message.length
      })
      parent_task_param().then(res=>{
        this.scenarioTotal = res.count
      })
      LabellingTaskList().then(res=>{
        this.labellingTotal = res.message.length
      })
    },
    methods: {
      handleClick(row) {
        this.$router.push({path:'/taskmanagement/description',query: {id:row.id}})
      },
      toPathScenarioData(el){
        this.$router.push({path:el})
      }
    }
  }
</script>

<style scoped>
#taskList{
  width: 100%;
  background-color: rgb(240, 242, 245);
  overflow: auto;
}
.taskcontainer{
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  padding-top: 15px;
}
.box-card{
  width: 370px;
  margin-right: 15px;
  margin-left: 15px;
  margin-bottom:15px ;
}
.taskInfoBox{
  font-size:13px;
  color:#303133;
  height:35px;
  line-height:35px;
}
.listBox{
  padding: 0 15px;
  position: relative;
}
.listBox-screen{
  width: 100%;
  background: #fff;
  padding: 10px;
  box-shadow: 0 2px 4px 0 rgba(0,0,0,0.12), 0 0 6px 0 rgba(0,0,0,0.04);
  border-bottom: none;
  font-size: 13px;
}

</style>
<style lang="stylus">
.cell{
  font-size: 13px;
}
.el-table th, .el-table td{
  padding: 9px 0;
}
</style>
