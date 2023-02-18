<template>
  <div id="taggingPlan">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <planTopSearch :porpsCreated_plan="created_plan" @planSearchClick="planSearchClick" />
      </div>
      <div>
        <el-table
          :data="tableData.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
          border
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          :height="tableHeight"
          style="width: 100%">
          <!-- <el-table-column
            fixed
            label="state"
            width="70">
            <template slot-scope="scope">
              <svg-icon icon-class="no" style="font-size:28px" v-if="scope.row.plan_status == 0" />
              <svg-icon icon-class="ok" style="font-size:28px" v-if="scope.row.plan_status == 1" />
            </template>
          </el-table-column> -->
          <el-table-column
            fixed
            prop="plan_id"
            :label="$t('TableListName.Plan_id')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="area_name"
            :label="$t('TableListName.Area')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="distance_km"
            :label="$t('TableListName.Distance_km')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="duration_h"
            :label="$t('TableListName.Duration_h')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="start_date"
            :label="$t('TableListName.StartDate')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="end_date"
            :label="$t('TableListName.EndDate')"
            width="120">
          </el-table-column>
          <!-- <el-table-column
            prop="vehicle_model"
            :label="$t('TableListName.Vehicle_model')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="vehicle_identity"
            :label="$t('TableListName.Vehicle_identity')"
            width="120">
          </el-table-column> -->
          <el-table-column
            prop="create_datetime"
            :label="$t('TableListName.CreateDate')"
            width="200">
          </el-table-column>
          <el-table-column
            prop="plan_desc"
            :label="$t('TableListName.Plan_desc')">
          </el-table-column>
          <el-table-column
            fixed="right"
            :label="$t('TableListName.Edit')"
            width="160">
            <template slot-scope="scope">
              <el-button @click="openUpdatePlanModel(scope.row)" type="text" size="small">{{$t('TableListName.Revise')}}</el-button>
              <el-button @click="openCreatedTaskModel(scope.row)" type="text" size="small">{{$t('TableListName.AddTask')}}</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          background
          layout="prev, pager, next"
          page-size: pagesize
          current-page:currentPage
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :total="total">
        </el-pagination>
      </div>
    </el-card>
    <createdPlan :porpsCreated_plan="created_plan" @getCreated_planData="getCreated_planData" v-if="created_plan.dialogVisible"/>
    <createdTask :porpsCreated_task="created_task" @getCreated_TaskData="getCreated_TaskData" v-if="created_task.dialogVisible"/>
    <updatePlan :porpsUpdate_plan="update_plan" @getUpdate_planData="getUpdate_planData" v-if="update_plan.dialogVisible" />
  </div>
</template>

<script>
import { collection_plan } from '@/api/tagging'
import planTopSearch from './components/planTopSearch'
import createdPlan from './components/createdPlan'
import createdTask from './components/createdTask'
import updatePlan from './components/updatePlan'
export default {
  components:{ planTopSearch , createdPlan , createdTask , updatePlan },
  data(){
    return{
      tableData: [],
      pagesize:50,
      total:0,
      tableHeight: window.innerHeight * 0.78,
      currentPage:1,
      created_plan:{
        dialogVisible: false,
        id:''
      },
      created_task:{
        data:{},
        dialogVisible: false
      },
      update_plan:{
        data:{},
        dialogVisible: false
      }
    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    }
  },
  created(){
    if(this.$route.query.id != undefined){
      this.created_plan.dialogVisible = true
      this.created_plan.id = this.$route.query.id
    }
  },
  mounted(){
    this.getList()
  },
  methods:{
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
    openUpdatePlanModel(row) {
      this.update_plan.data = row
      this.update_plan.dialogVisible = true
    },
    getList(){
      collection_plan().then(res=>{
        this.tableData = res.message
        this.tableData.forEach((item,index)=>{
          item.create_datetime = this.formatter(item.create_datetime,"yyyy-MM-dd hh:mm:ss")
        })
        this.total = res.message.length
      }).catch(err=>{
        console.log(err)
      })
    },
    formatter(thistime, fmt) {
      let $this = new Date(thistime)
      let o = {
        'M+': $this.getMonth() + 1,
        'd+': $this.getDate(),
        'h+': $this.getHours(),
        'm+': $this.getMinutes(),
        's+': $this.getSeconds(),
        'q+': Math.floor(($this.getMonth() + 3) / 3),
        'S': $this.getMilliseconds()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this.getFullYear() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    },
    planSearchClick(){

    },
    openPlanCreatedModel(){
      let self= this
      self.created_plan.dialogVisible = true
    },
    getCreated_planData(v){
      let self = this;
      if(v == 1){
        collection_plan().then(res=>{
          self.tableData = res.message
          self.tableData.forEach(item=>{
            item.create_datetime = self.formatter(item.create_datetime,"yyyy-MM-dd hh:mm:ss")
          })
          self.total = res.message.length
          self.$set(self.tableData)
          self.$set(self.total)
        }).catch(err=>{
          console.log(err)
        })
      }
    },
    openCreatedTaskModel(r){
      let self = this;
      self.created_task.data = r
      self.created_task.dialogVisible = true
    },
    getCreated_TaskData(r){
      if(r == 'ok'){
        const h = this.$createElement;
        this.$message({
          message: h('p', null, [
            h('span', null, '点击 '),
            h('span', {
              on:{
                click:this.toPath
              },
              style: 'color: #409EFF;cursor:pointer'
            }, '查看新建任务')
          ])
        });
      }
    },
    toPath(){
      this.$router.push('/taskManage/collectionTask')
    },
    getUpdate_planData(v){
      let self = this
      if(v=='ok'){
        collection_plan().then(res=>{
          self.tableData = res.message
          self.tableData.forEach(item=>{
            item.create_datetime = self.formatter(item.create_datetime,"yyyy-MM-dd hh:mm:ss")
          })
          self.total = res.message.length
          self.$set(self.tableData)
          self.$set(self.total)
        }).catch(err=>{
          console.log(err)
        })
      }
    }
  }
}
</script>

<style lang="scss">
#taggingPlan{
  padding: 10px;
  .cell{
    font-size: 13px;
  }
  .el-table th, .el-table td{
    padding: 9px 0;
  }
  .el-card__header{
    padding: 10px 20px;
  }
  body .el-table th.gutter{
    display: table-cell!important;
  }
}
</style>
