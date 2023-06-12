<template>
  <div id="collectionTrip">
    <el-card class="box-card">
        <div slot="header" class="clearfix">
            <!-- <span>查询采集Trip</span> -->
            <span>{{$t('new.serachTrip')}}</span>

        </div>
        <div>
          <el-form :inline="true" :model="formInline" class="demo-form-inline"  size="mini">
              <el-form-item label="Trip ID:">
                  <el-input v-model.trim="formInline.trip_id"  @change="watchformInline('trip_id')"></el-input>
              </el-form-item>
              <!-- 区域 -->
              <el-form-item  :label="$t('new.area')" v-if="isShow">
                  <el-select v-model="formInline.area"  :clearable="true" @clear="delete formInline.area_id">
                    <el-option v-for="(item,index) in Area" :key="index" :label="item.area_name" :value="item.area_id"></el-option>
                  </el-select>
              </el-form-item>
              <!-- 司机 -->
              <el-form-item  :label="$t('new.driver_id')" v-if="isShow">
                  <el-select v-model="formInline.driver"  :clearable="true" @clear="delete formInline.participant_id">
                    <el-option v-for="(item,index) in Participant" :key="index" :label="item.participant_name" :value="item.participant_id"></el-option>
                  </el-select>
              </el-form-item>
              <br/>
              <!-- 车辆 -->
              <el-form-item  :label="$t('new.vehicle_id')" v-if="isShow">
                  <el-select v-model="formInline.vehicle_id" p :clearable="true" @clear="delete formInline.vehicle_id">
                    <el-option v-for="(item,index) in Vehicle" :key="index" :label="item.vehicle_model" :value="item.vehicle_id"></el-option>
                  </el-select>
              </el-form-item>
              <!-- 传感器组合 -->
              <el-form-item  :label="$t('new.device_combination_id')" v-if="isShow">
                  <el-select v-model="formInline.device_combination_id"  :clearable="true" @clear="delete formInline.device_combination_id">
                    <el-option v-for="(item,index) in DeviceCombinationList" :key="index" :label="item.name_user_def" :value="item.device_combination_id"></el-option>
                  </el-select>
              </el-form-item>
              <!-- 计划或任务名称 -->
              <el-form-item :label="$t('new.planOrTask')" v-if="isShow">
                  <el-input v-model.trim="formInline.plan_task_name"  @change="watchformInline('plan_task_name')"></el-input>
              </el-form-item>
              <!--  -->
              <el-form-item>
                  <el-button type="primary" @click="onSubmit">
                    <!-- 搜索 -->
                    {{$t('new.search')}}
                  </el-button>
              </el-form-item>
          </el-form>
        </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px">
        <div slot="header" class="clearfix">
            <!-- <span>采集Trip列表</span> -->
            <span>{{$t('new.tripList')}}</span>
        </div>
        <div>
          <div style="margin-bottom:5px">
            <el-button size="mini" type="success" @click="addTrip">{{$t('new.add')}}</el-button>
            <el-button size="mini" type="danger" plain @click="removeTrip">{{$t('new.delete')}}</el-button>
          </div>
          <el-table
            ref="multipleTable"
            :data="tableData"
            tooltip-effect="dark"
            style="width: 100%"
            :height="tableHeight"
            @selection-change="handleSelectionChange">
            <el-table-column
              type="selection"
              fixed="left"
              header-align="center"
              align="center"
              width="55">
            </el-table-column>
            <el-table-column
              label="Trip ID"
              fixed="left"
              header-align="center"
              align="center"
              show-overflow-tooltip
              width="120">
              <template slot-scope="scope">{{ scope.row.trip_id }}</template>
            </el-table-column>
            <el-table-column
              prop="trip_name"
              header-align="center"
              align="center"
              show-overflow-tooltip
               :label="$t('new.tripname')"
              width="150">
            </el-table-column>
            <el-table-column
              prop="plan_desc"
              header-align="center"
              align="center"
              show-overflow-tooltip
               :label="$t('route.collectionPlan')"
              v-if="isShow"
              width="150">
            </el-table-column>
            <el-table-column
              prop="task_desc"
              header-align="center"
              align="center"
              show-overflow-tooltip
               :label="$t('route.collectionTask')"
              v-if="isShow"
              width="150">
            </el-table-column>
            <el-table-column
              prop="area_name"
              header-align="center"
              align="center"
               :label="$t('new.area')"
              show-overflow-tooltip
              v-if="isShow"
              width="150">
            </el-table-column>
            <el-table-column
              prop="driver_name"
              header-align="center"
              align="center"
               :label="$t('new.driver_id')"
              show-overflow-tooltip
              v-if="isShow"
              width="120">
            </el-table-column>
            <el-table-column
              prop="vehicle_model"
              header-align="center"
              align="center"
               :label="$t('new.vehicle_id')"
              v-if="isShow"
              show-overflow-tooltip
              width="120">
            </el-table-column>
            <el-table-column
              prop="name_user_def"
              header-align="center"
              align="center"
              show-overflow-tooltip
               :label="$t('new.device_combination_id')"
              v-if="isShow"
              width="200">
            </el-table-column>
            <el-table-column
              prop="file_count"
               :label="$t('new.fileNum')"
              align="center"
              header-align="center"
              show-overflow-tooltip
              width="120">
            </el-table-column>
            <el-table-column
              prop="create_time"
               :label="$t('new.createDate')"
              header-align="center"
              align="center"
              width="200">
            </el-table-column>
            <el-table-column
              prop="creator"
               :label="$t('new.caretePerson')"
              header-align="center"
              align="center"
              show-overflow-tooltip>
            </el-table-column>
            <el-table-column  :label="$t('Resourcemanagement.operation')"
              header-align="center"
              width="200"
              fixed="right"
              align="center">
              <template slot-scope="scope">
                <el-button @click="seeInfo(scope.row)" type="text" size="mini">
                  <!-- 查看详情 -->
                  {{$t('new.detail')}}
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :page-sizes="[10, 20, 30, 40]"
            :page-size="pageSize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total">
          </el-pagination>
        </div>
    </el-card>
    <addTripVue :addTripProp="addTripProp" @Destroyframe="Destroyframe" v-if="addTripProp.dialogVisible"></addTripVue>
  </div>
</template>

<script>
import { getParticipant , getVehicle , getArea } from '@/api/tagging'
import { getDeviceCombinationList } from '@/api/resources'
import { trip_list , trip_delete } from '@/api/trip'
import addTripVue from './addTrip.vue'
import Cookies from 'js-cookie'
export default {
    components:{ addTripVue },
    data(){
      return{
        addTripProp:{
          dialogVisible:false
        },
        pageSize:10,
        total:null,
        formInline: {
          limit: 0,
          offset: 0
        },
        tableData: [],
        multipleSelection: [],
        currentPage: 1,
        tableHeight:44 * 13,
        Participant:[],
        Vehicle:[],
        Area:[],
        DeviceCombinationList:[],
        isShow:true
      }
    },
    computed: {
      webConfigure() {
        return this.$store.getters.webConfigure
      }
    },
    watch:{
      formInline:{
        handler:function(val){

        },
        deep:true
      }
    },
    created(){
      let WEB_CONFIGURE = JSON.parse(sessionStorage.getItem('WEB_CONFIGURE'))
      this.isShow = WEB_CONFIGURE.configurePermissions.functions[0].visible?WEB_CONFIGURE.configurePermissions.functions[0].visible:false
      this.getTripList()
      getParticipant().then(res=>{
        this.Participant = res.message
      })
      getVehicle().then(res=>{
        this.Vehicle = res.message
      })
      getArea().then(res=>{
        this.Area = res.message
      })
      getDeviceCombinationList().then(res=>{
        this.DeviceCombinationList = res.message
      })
    },
    mounted(){

    },
    methods: {
      watchformInline(v){
        if(this.formInline[v].length == 0){
          delete this.formInline[v]
        }
      },
      Destroyframe(Boolean){
        this.addTripProp.dialogVisible = false
        if(Boolean){
          this.getTripList()
        }
      },
      getTripList(arg){
        if(arg == 'search'){
          this.formInline.limit = this.pageSize;
          this.formInline.offset = 0;
        }else{
          this.formInline.limit = this.pageSize;
          this.formInline.offset = (this.currentPage - 1) * this.pageSize;
        }

        trip_list(this.formInline).then(res=>{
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
              message: this.$t('new.Trip_ID_input_format_error'),
              type: 'warning'
            });
          }
        })
      },
      removeTrip(){
        if(this.multipleSelection.length !==0){
          let params={
            ids:[]
          }
          this.multipleSelection.forEach((item,index)=>{
            params.ids.push(item.trip_id)
          })
          this.$confirm(this.$t('new.deleteTirpMessage'), this.$t('new.Tips'), {
            confirmButtonText: this.$t('new.confirm'),
            cancelButtonText: this.$t('new.Cancel'),
            type: 'warning'
          }).then(() => {
            trip_delete(params).then(res=>{
              this.$message({
                type: 'success',
                message: this.$t('new.successfulDelete')
              });
              this.getTripList()
            })
          }).catch(() => {
            this.$message({
              type: 'info',
              message: this.$t('new.undelete')
            });
          });
        }else{
          this.$confirm(this.$t('new.No_trip_is_selected_to_delete'), this.$t('new.Tips'), {
            confirmButtonText: this.$t('new.confirm'),
            // cancelButtonText: '取消',
            showCancelButton:false,
            type: 'info'
          }).then(() => {
            // this.$message({
            //   type: 'info',
            //   message: '删除成功!'
            // });
          }).catch(() => {
            // this.$message({
            //   type: 'info',
            //   message: '已取消删除'
            // });
          });
        }

      },
      addTrip(){
        this.addTripProp.dialogVisible = true
      },
      seeInfo(row){
        this.$router.push({name:'collectionTrip_info',params:{id:row.trip_id}})
      },
      onSubmit() {
        this.getTripList('search')
      },
      toggleSelection(rows) {
        if (rows) {
          rows.forEach(row => {
            this.$refs.multipleTable.toggleRowSelection(row);
          });
        } else {
          this.$refs.multipleTable.clearSelection();
        }
      },
      handleSelectionChange(val) {
        this.multipleSelection = val;
      },
      handleSizeChange(val) {
        this.tableHeight = 44 * (val+3)
        this.pageSize = val
        this.getTripList()
      },
      handleCurrentChange(val) {
        this.currentPage = val
        this.getTripList()
      }
    }
}
</script>

<style lang="scss">
#collectionTrip{
    width: 100%;
    max-height: calc(100vh - 84px);
    overflow: auto;
    padding: 10px;
    .el-form-item{
      margin-right: 25px!important;
    }
}
</style>
