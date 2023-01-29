<template>
  <div id="collectionPlan">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <!-- <span>查询采集计划</span> -->
        <span>{{$t('new.CollectionPlan')}}</span>
      </div>
      <div>
        <!-- <button @click="historyPath('/user/home')">
      跳转到shouye
    </button> -->
        <!-- 计划ID -->
        <el-form :inline="true" :model="formInline" size="mini" class="demo-form-inline">
          <el-form-item :label="$t('new.planId')">
            <el-input v-model.trim="formInline.plan_id" ></el-input>
          </el-form-item>
          <!-- 计划名称 -->
          <el-form-item :label="$t('new.name')">
            <el-input v-model.trim="formInline.plan_desc">{{$t('new.name')}}</el-input>
          </el-form-item>
          <!-- 查询 -->
          <el-form-item>
            <el-button type="primary" @click="onSubmit">{{$t('new.search')}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <!-- <span>采集计划列表</span> -->
        <span>{{$t('new.planlist')}}</span>
        <span style="margin-left:20px">
          <el-button type="success" @click="addNewPlan" size="mini">{{$t('new.add')}}</el-button>
          <el-button type="danger" @click="deletePlans" size="mini">{{$t('new.delete')}}</el-button>
        </span>
      </div>
      <div>
        <el-table
          ref="multipleTable"
          :data="tableData"
          tooltip-effect="dark"
          style="width: 100%"
          :height="tableHeight"
          @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <!-- 计划ID -->
          <el-table-column
            :label="$t('new.planId')"
            width="120">
            <template slot-scope="scope">{{ scope.row.plan_id }}</template>
          </el-table-column>
          <!-- 计划名称 -->
          <el-table-column
            prop="plan_desc"
            :label="$t('new.name')">
          </el-table-column>
          <!-- 创建日期 -->
          <el-table-column
            prop="create_datetime"
            :label="$t('new.createDate')"
            >
          </el-table-column>
          <!-- 创建人 -->
          <el-table-column
            prop="creator"
            :label="$t('new.planId')"
            show-overflow-tooltip>
          </el-table-column>
          <!-- 操作 -->
          <el-table-column
            fixed="right"
            :label="$t('new.operation')"
            width="100">
            <template slot-scope="scope">
              <!-- 查看详情 -->
              <el-button @click="seePlanInfo(scope.row)" type="text" size="small">{{$t('new.detail')}}</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[15, 30, 45, 60]"
          :page-size="formInline.limit"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>
    <addPlan :addPlanProps="addPlanProps" @addsucceeded="addsucceeded" v-if="addPlanProps.dialogVisible" />
  </div>
</template>

<script>
import { collection_plan , collection_plan_delete } from '@/api/collection.js'
import addPlan from './addPlan.vue'
export default {
  components:{ addPlan },
  data(){
    return{
      formInline: {
        limit: 15,
        offset: 0
      },
      total:0,
      tableData: [],
      multipleSelection: [],
      currentPage: 0,
      tableHeight:44.1 * 16,
      addPlanProps:{
        dialogVisible:false
      }
    }
  },
  created(){
    this.getPlanList()
  },
  methods: {
    historyPath(url){
      window.history.pushState(null,'',url)
    },
    getPlanList(){
      collection_plan(this.formInline).then(res=>{
        this.tableData = res.results
        this.total = res.total
      }).catch(err=>{
        if(err.error_message.indexOf('Enter a number.') == -1){
          this.$message({
            message: this.$t('new.Search_Error'),
            type: 'warning'
          });
        }else{
          this.$message({
            message: this.$t('new.Plan_ID_input_format_error'),
            type: 'warning'
          });
        }
      })
    },
    addsucceeded(){
      this.getPlanList()
    },
    addNewPlan(){
      this.addPlanProps.dialogVisible = true
    },
    deletePlans(){
      if(this.multipleSelection.length > 0){
        this.$confirm(this.$t('new.deletePlanMessage'), this.$t('new.Tips'), {
          confirmButtonText: this.$t('new.confirm'),
          cancelButtonText: this.$t('new.Cancel'),
          type: 'warning'
        }).then(() => {
          collection_plan_delete({ids:this.multipleSelection}).then(res=>{
            this.$notify({
              title: this.$t('sceanrioBank.success'),
              message: this.$t('new.Deletionsucceeded'),
              type: 'success'
            });
            this.getPlanList()
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: this.$t('new.undelete')
          });
        });
      }else{
        this.$notify({
          title: this.$t('cutIn.warning'),
          message: this.$t('new.No_plan_selected_to_delete'),
          type: 'warning'
        });
      }
    },
    onSubmit() {
      this.formInline.offset = 0
      console.log('submit!');
      this.getPlanList()
    },
    handleSelectionChange(val) {
      let plan_ids = []
      val.forEach(item => {
        plan_ids.push(item.plan_id)
      });
      this.multipleSelection = plan_ids;
      console.log(this.multipleSelection)
    },
    handleSizeChange(val) {
      this.formInline.limit = val
      this.tableHeight = 45 * (val+1)
      this.getPlanList()
    },
    handleCurrentChange(val) {
      this.formInline.offset = (val - 1) * this.formInline.limit
      this.getPlanList()
    },
    seePlanInfo(row){
      // window.history.pushState(null,'','/dataCollectionManage/collectionPlan/info/')
      this.$router.push({name:'collectionPlaninfo',params:{id:this.$Base64.encode(JSON.stringify(row))}})
    }
  }
}
</script>

<style lang="scss">
#collectionPlan{
  width: 100%;
  max-height: calc(100vh - 84px);
  overflow: auto;
  padding: 10px;
  .el-form-item{
    margin-bottom: 0;
  }
}
</style>
