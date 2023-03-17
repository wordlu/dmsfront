<template>
  <div id="vehicle">
    <el-card class="box-card">
      <!-- Acquisition vehicle management  -->
      <div slot="header" class="clearfix">
        <span>{{$t('Resourcemanagement.Acquisition_vehicle_management')}}</span>
      </div>
      <div class="operation">
        <el-card class="box-card">
          {{$t('Resourcemanagement.Add_vehicle')}}
          <el-button type="text" style="padding:0" @click="openAddVehicleModel()">{{$t('DocumentRetrieval.Add')}}</el-button>
        </el-card>
        <el-card class="box-card">

        </el-card>
        <el-card class="box-card">

        </el-card>
      </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span>{{$t('Resourcemanagement.Vehicle_list')}}</span>
      </div>
      <div>
        <el-table
          :data="tableData"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          border
          :height="tableHeight"
          style="width: 100%">
          <el-table-column
            fixed
            prop="vehicle_id"
            :label="$t('Resourcemanagement.vehicle_id')"
            width="150">
          </el-table-column>
          <el-table-column
            prop="vehicle_model"
            :label="$t('Resourcemanagement.vehicle_model')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="vehicle_identity"
            :label="$t('Resourcemanagement.vehicle_identity')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="device_combination_desc"
            :label="$t('Resourcemanagement.Device_list')"
            width="250">
          </el-table-column>
          <el-table-column
            prop="vehicle_desc_cn"
            :label="$t('Resourcemanagement.vehicle_desc_cn')">
          </el-table-column>
          <!-- <el-table-column
            fixed="right"
            :label="$t('Resourcemanagement.operation')"
            width="200">
            <template slot-scope="scope"> -->
              <!-- <el-button @click="delectVehicleList(scope.row)" type="text" size="small">删除车辆</el-button> -->
              <!-- <el-button @click="openModifyVehicleModek(scope.row)" type="text" size="small">{{$t('TableListName.Edit')}}</el-button> -->
              <!-- <el-button @click="bindingDevice(scope.row)" type="text" size="small">真值系统绑定</el-button>
              <el-button @click="bindingDevice(scope.row)" type="text" size="small">DUT系统绑定</el-button> -->
            <!-- </template>
          </el-table-column> -->
        </el-table>
      </div>
      <!-- 分页 -->
      <el-pagination
        background
        layout="prev, pager, next"
        page-size:pagesize
        current-page:currentPage
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :total="total">
        </el-pagination>
      </el-card>
      <addVehicleModel :transmitDialogVisible="dialogVisible" @getDialogVisible="getDialogVisible" v-if="dialogVisible" />
      <modifyVehicleModel :modifytransmitDialogVisible="modifytransmit" @modifygetDialogVisible="modifygetDialogVisible" v-if="modifytransmit.dialogVisible" />
  </div>
</template>

<script>
import { getVehicleList , deleteVehicle } from '@/api/resources'
import addVehicleModel from './components/addVehicleModel'
import modifyVehicleModel from './components/modifyVehicleModel'
import actions from '@/actions/actions'
export default {
  components:{ addVehicleModel , modifyVehicleModel },
  data(){
    return{
      tableData: [],
      pagesize:50,
      total:0,
      tableHeight: window.innerHeight * 0.75,
      currentPage:1,
      dialogVisible: false,
      modifytransmit:{
        dialogVisible: false,
        data:[]
      },
      formInline:{
        limit:50,
        offset:0
      },
    }
  },
  created(){
    let self = this;
    self.getList()
  },
  mounted(){

  },
  methods:{
    delectVehicleList(row) {
      this.$confirm('此操作将永久删除该车辆, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        let params = {
          vehicle_id:row.vehicle_id
        }
        deleteVehicle(params).then(res=>{
          getVehicleList().then(res=>{
            this.tableData = res.message
            this.total = res.message.length
            this.$set(this.tableData)
            this.$set(this.total)
          }).catch(err=>{
            console.log(err)
          })
          this.$notify({
            title:  this.$store.getters.language === 'zh'?'成功':'successfully',
            message: this.$store.getters.language === 'zh'?'删除成功':'Delete successfully',
            type: 'success'
          });
        }).catch(err=>{
          console.log(err)
        })
      }).catch(() => {
        this.$message({
          type: 'info',
           message: this.$store.getters.language === 'zh'?'已取消删除!':'Delete Cancelled'
        });
      });
    },
    openModifyVehicleModek(row){
      let self = this;
      self.modifytransmit.dialogVisible = true;
      self.modifytransmit.data=row;
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function (size) {
      this.pagesize = size;
      this.formInline.limit = size
      this.getList()
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
      this.formInline.offset = (currentPage - 1) * this.formInline.limit
      this.getList()
    },
    openAddVehicleModel(){
      let self = this;
      self.dialogVisible = true;
    },
    bindingDevice(){

    },
    getList(){
      let self = this
      this.$api['findAll']('vehicle',{
        'page[limit]':self.formInline.limit,
        'page[offset]':self.formInline.offset
      }).then(res=>{
        self.tableData = res.data
        self.total = res.meta.pagination.count
      })
    },
    getDialogVisible(v){
      let self = this;
      self.dialogVisible = v;
      this.getList()
    },
    modifygetDialogVisible(v){
      let self = this;
      self.modifytransmit.dialogVisible = v;
      getVehicleList().then(res=>{
        this.tableData = res.message
        this.total = res.message.length
        this.$set(this.tableData)
        this.$set(this.total)
      }).catch(err=>{
        console.log(err)
      })
    }
  }
}
</script>

<style lang="scss">
#vehicle{
  padding:10px;
  font-size: 14px;
  .cell{
    font-size:13px
  }
  .el-table th, .el-table td{
    padding: 10px 0;
  }
  .el-card__header{
    padding: 10px 20px;
  }
  body .el-table th.gutter{
    display: table-cell!important;
  }
  .operation{
    width: 100%;
    display: flex;
    justify-content: space-around;
    .el-card{
      width: 33%;
      .el-card__body{
        display: flex;
        justify-content: space-between;
      }
    }
  }
}
</style>
