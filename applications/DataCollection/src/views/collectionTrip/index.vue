<template>
  <div id="collectionTrip">
    <el-card class="box-card">
        <div slot="header" class="clearfix">
          <!-- 查询采集Trip -->
          <span>{{$t('new.serachTrip')}}</span>
        </div>
        <div>
          <el-form :inline="true" :model="formInline" class="demo-form-inline"  size="mini">
              <!-- trip_id -->
              <el-form-item label="Trip ID:">
                  <el-input v-model.trim="formInline.trip_id"  @change="watchformInline('trip_id')"></el-input>
              </el-form-item>
              <!-- 区域 -->
              <el-form-item  :label="$t('new.area')">
                  <el-select v-model="formInline.area"  :clearable="true" @clear="delete formInline.area_id">
                    <el-option v-for="(item,index) in Area" :key="index" :label="item.area_name" :value="item.area_id"></el-option>
                  </el-select>
              </el-form-item>
              <!-- 司机 -->
              <el-form-item  :label="$t('new.driver_id')" v-if="isShow">
                  <el-select v-model="formInline.driver"  :clearable="true" @clear="delete formInline.participant_id">
                    <el-option v-for="(item,index) in Participant" :key="index" :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name" :value="item.participant_id"></el-option>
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
              <br>
              <!-- 场景类型 -->
              <el-form-item  :label="$t('new.Scenario_type')">
                <el-input v-model.trim="formInline.names" disabled  style="width:420px">
                  <el-button slot="append" @click.native="selectScene()" icon="el-icon-search">{{$t('new.choose')}}</el-button>
                </el-input>
              </el-form-item>
              <!-- 搜索 -->
              <el-form-item>
                <el-button type="primary" @click="onSubmit">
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
            <el-button size="mini" type="primary" plain @click="openTripStorageStatusVue">{{$t('new.Edit_trip_storage_status')}}</el-button>
          </div>
          <el-table
            ref="multipleTable"
            :data="tableData"
            tooltip-effect="dark"
            style="width: 100%"
            :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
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

            <!-- <el-table-column
              prop="task_desc"
              header-align="center"
              align="center"
              show-overflow-tooltip
               :label="$t('route.collectionTask')"
              width="150">
            </el-table-column> -->
            <el-table-column
              prop="environment_scene_tree_ids"
              header-align="center"
              align="center"
              show-overflow-tooltip
               :label="$t('new.Scenario_type')"
              width="150">
              <template slot-scope="scope">
                <span v-for="(item,index) in scope.row.environment_scene_tree_ids" :key="index">
                  {{ lang == 'zh'?item.name:item.code_name }}
                  <span v-if="index !== scope.row.environment_scene_tree_ids.length-1">,</span>
                </span>
              </template>
            </el-table-column>
            <el-table-column
              header-align="center"
              align="center"
              :label="$t('new.Storage_status')"
              show-overflow-tooltip
              width="180">
              <template slot-scope="scope">
                <!-- {{ scope.row.trip_id }} -->
                <svg-icon class-name="size-icon nextIcon" icon-class="on-line" style="width:30px;height:30px;" v-if="scope.row.storage_status_online"/>
                <svg-icon class-name="size-icon nextIcon" icon-class="Semi-online" style="width:30px;height:30px" v-if="scope.row.storage_status_half_online"/>
                <svg-icon class-name="size-icon nextIcon" icon-class="Local-storage" style="width:30px;height:30px;" v-if="scope.row.storage_status_offline"/>
                <!-- <svg-icon class-name="size-icon nextIcon" icon-class="off-line" style="width:30px;height:30px" v-if="scope.row.storage_status_online"/> -->
              </template>
            </el-table-column>
            <el-table-column
              prop="area_name"
              header-align="center"
              align="center"
               :label="$t('new.area')"
              show-overflow-tooltip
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
            :page-sizes="[50]"
            :page-size="pageSize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total">
          </el-pagination>
          <statusInfoVue />
        </div>
    </el-card>
    <addTripVue :addTripProp="addTripProp" @Destroyframe="Destroyframe" v-if="addTripProp.dialogVisible"></addTripVue>
    <sceneTree :sceneTreeProps="sceneTreeProps" @setSceneIds="setSceneIds" v-if="sceneTreeProps.dialogVisible"/>
    <setTripStorageStatusVue
      @editTripStorageStatus="editTripStorageStatus"
      :setTripStorageStatusProps="setTripStorageStatusProps"
      v-if="setTripStorageStatusProps.dialogVisible"
    />
  </div>
</template>

<script>
import { getParticipant , getVehicle , getArea } from '@/api/tagging'
import { getDeviceCombinationList } from '@/api/resources'
import { trip_list , trip_delete } from '@/api/trip'
import sceneTree from './senceTree.vue'
import addTripVue from './addTrip.vue'
import setTripStorageStatusVue from './setTripStorageStatus.vue'
import statusInfoVue from './statusInfo.vue'
import Cookies from 'js-cookie'
export default {
    components:{ addTripVue , setTripStorageStatusVue , statusInfoVue , sceneTree },
    data(){
      return{
        sceneTreeProps:{
          dialogVisible:false,
          names:[],
          ids:[]
        },
        setTripStorageStatusProps:{
          dialogVisible:false,
          trip_ids:[]
        },
        addTripProp:{
          dialogVisible:false
        },
        pageSize:50,
        total:null,
        formInline: {
          limit: 50,
          offset: 0
        },
        tableData: [],
        multipleSelection: [],
        currentPage: 1,
        tableHeight:49 * 13,
        Participant:[],
        Vehicle:[],
        Area:[],
        DeviceCombinationList:[],
        isShow:false
      }
    },
    computed: {
      webConfigure() {
        return this.$store.getters.webConfigure
      },
      lang() {
        return this.$store.getters.language
      },
    },
    watch:{
      formInline:{
        handler:function(val){

        },
        deep:true
      }
    },
    created(){
      // let WEB_CONFIGURE = JSON.parse(Cookies.get('WEB_CONFIGURE'))
      // this.isShow = WEB_CONFIGURE.configurePermissions.functions[0].visible?WEB_CONFIGURE.configurePermissions.functions[0].visible:false
      let WEB_CONFIGURE = this.$CommandInfoIsVisible
      WEB_CONFIGURE.forEach(item=>{
          if(item.component==='dataCollection'&& item.visible == 1){
            this.isShow = true
          }
      })
      //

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
      setSceneIds(ids,names){
        this.formInline.env_scene_ids = ids
        this.formInline.names = names
      },
      selectScene(){
        this.sceneTreeProps.ids = this.formInline.env_scene_ids
        this.sceneTreeProps.dialogVisible = true
      },
      openTripStorageStatusVue(){
        if(this.setTripStorageStatusProps.trip_ids.length > 0){

          let storage_status={
            storage_status_online:false,
            storage_status_half_online:false,
            storage_status_offline:false
          }
          let storage_path={
            path_prefix_online:null,
            path_prefix_half_online:null,
            path_prefix_offline:null
          }

          let Statistics = []
          this.multipleSelection.forEach((item,index)=>{
            Statistics.push((item.storage_status_online == null?false:item.storage_status_online) +''+ (item.storage_status_offline == null?false:item.storage_status_offline) +''+(item.storage_status_half_online == null?false:item.storage_status_half_online))
          })

          if(Statistics.every( (val, i, arr) => val === arr[0] )){
            //在线存储状态查看重复
            let online = this.isRepeat(this.multipleSelection,'storage_status_online')
            let half_online = this.isRepeat(this.multipleSelection,'storage_status_half_online')
            let offline = this.isRepeat(this.multipleSelection,'storage_status_offline')

            if(online[0] >= 1 && half_online[0]>=1){
              if(online[0]<half_online[0]){
                storage_status.storage_status_online = null
                this.setTripStorageStatusProps.online_Indeterminate = true;

                if(half_online[0] == this.multipleSelection.length){
                  this.setTripStorageStatusProps.half_online_Indeterminate = false;
                  storage_status.storage_status_half_online = true
                  if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                    storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                  }
                }else{
                  this.setTripStorageStatusProps.half_online_Indeterminate = true;
                  storage_status.storage_status_half_online = null
                  if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                    storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                  }
                }

                if(online[0] == 1){
                  if(this.isAllEqual(online[1],'path_prefix_online')){
                    storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                  }
                }

              }else if(online[0]>half_online[0]){
                storage_status.storage_status_half_online = null
                this.setTripStorageStatusProps.half_online_Indeterminate = true;

                if(online[0] == this.multipleSelection.length){
                  this.setTripStorageStatusProps.online_Indeterminate = false;
                  storage_status.storage_status_online = true
                  if(this.isAllEqual(online[1],'path_prefix_online')){
                    storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                  }
                }else{
                  this.setTripStorageStatusProps.online_Indeterminate = true;
                  storage_status.storage_status_online = null
                  if(this.isAllEqual(online[1],'path_prefix_online')){
                    storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                  }
                }

                if(half_online[0] == 1){
                  if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                    storage_path.path_prefix_half_online = online[1][0].row.path_prefix_half_online
                  }
                }
              }else{
                if(online[0] == half_online[0]){
                  if(this.multipleSelection.length == 1){
                    this.setTripStorageStatusProps.online_Indeterminate = false;
                    storage_status.storage_status_online = true
                    if(this.isAllEqual(online[1],'path_prefix_online')){
                      storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                    }

                    this.setTripStorageStatusProps.half_online_Indeterminate = false;
                    storage_status.storage_status_half_online = true
                    if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                      storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                    }
                  }else{
                    if(online[0] < this.multipleSelection &&  half_online[0] < this.multipleSelection){
                      this.setTripStorageStatusProps.online_Indeterminate = true;
                      storage_status.storage_status_online = null
                      if(this.isAllEqual(online[1],'path_prefix_online')){
                        storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                      }

                      this.setTripStorageStatusProps.half_online_Indeterminate = true;
                      storage_status.storage_status_half_online = null
                      if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                        storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                      }
                    }else{
                      if(online[0] < this.multipleSelection.length && half_online[0] == this.multipleSelection.length){
                        this.setTripStorageStatusProps.online_Indeterminate = true;
                        storage_status.storage_status_online = null
                        if(this.isAllEqual(online[1],'path_prefix_online')){
                          storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                        }

                        this.setTripStorageStatusProps.half_online_Indeterminate = false;
                        storage_status.storage_status_half_online = true
                        if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                          storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                        }
                      }else if(online[0] == this.multipleSelection.length && half_online[0] < this.multipleSelection.length){
                        this.setTripStorageStatusProps.online_Indeterminate = false;
                        storage_status.storage_status_online = true
                        if(this.isAllEqual(online[1],'path_prefix_online')){
                          storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                        }

                        this.setTripStorageStatusProps.half_online_Indeterminate = true;
                        storage_status.storage_status_half_online = null
                        if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                          storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                        }
                      }else if(online[0] < this.multipleSelection.length && half_online[0] < this.multipleSelection.length){
                        this.setTripStorageStatusProps.online_Indeterminate = true;
                        storage_status.storage_status_online = null
                        if(this.isAllEqual(online[1],'path_prefix_online')){
                          storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                        }

                        this.setTripStorageStatusProps.half_online_Indeterminate = true;
                        storage_status.storage_status_half_online = null
                        if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                          storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                        }
                      }else{
                        this.setTripStorageStatusProps.online_Indeterminate = false;
                        storage_status.storage_status_online = true
                        if(this.isAllEqual(online[1],'path_prefix_online')){
                          storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                        }

                        this.setTripStorageStatusProps.half_online_Indeterminate = false;
                        storage_status.storage_status_half_online = true
                        if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                          storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                        }
                      }
                    }
                  }
                }
              }
            }
            //离线 在线
            if(online[0] >= 1 && offline[0]>=1){
              if(online[0]<offline[0]){
                storage_status.storage_status_online = null
                this.setTripStorageStatusProps.online_Indeterminate = true;

                if(offline[0] == this.multipleSelection){
                  this.setTripStorageStatusProps.offline_Indeterminate = false;
                  storage_status.storage_status_offline = true
                  if(this.isAllEqual(offline[1],'path_prefix_offline')){
                    storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                  }
                }else{
                  this.setTripStorageStatusProps.offline_Indeterminate = true;
                  storage_status.storage_status_offline = null
                  if(this.isAllEqual(offline[1],'path_prefix_offline')){
                    storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                  }
                }

                if(online[0] == 1){
                  if(this.isAllEqual(online[1],'path_prefix_online')){
                    storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                  }
                }

              }else if(online[0]>offline[0]){
                storage_status.storage_status_offline = null
                this.setTripStorageStatusProps.offline_Indeterminate = true;
                if(online[0] == this.multipleSelection.length){
                  this.setTripStorageStatusProps.online_Indeterminate = false;
                  storage_status.storage_status_online = true
                  if(this.isAllEqual(online[1],'path_prefix_online')){
                    storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                  }
                }else{
                  this.setTripStorageStatusProps.online_Indeterminate = true;
                  storage_status.storage_status_online = null
                  if(this.isAllEqual(online[1],'path_prefix_online')){
                    storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                  }
                }

                if(offline[0] == 1){
                  if(this.isAllEqual(offline[1],'path_prefix_offline')){
                    storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                  }
                }
              }else{
                if(online[0] == offline[0]){

                  if(this.multipleSelection == 1){
                    this.setTripStorageStatusProps.online_Indeterminate = false;
                    storage_status.storage_status_online = true
                    if(this.isAllEqual(online[1],'path_prefix_online')){
                      storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                    }

                    this.setTripStorageStatusProps.offline_Indeterminate = false;
                    storage_status.storage_status_offline = true
                    if(this.isAllEqual(offline[1],'path_prefix_offline')){
                      storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                    }
                  }else{
                    if(online[0] < this.multipleSelection.length && offline[0] == this.multipleSelection.length){
                      this.setTripStorageStatusProps.online_Indeterminate = true;
                      storage_status.storage_status_online = null
                      if(this.isAllEqual(online[1],'path_prefix_online')){
                        storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                      }

                      this.setTripStorageStatusProps.offline_Indeterminate = false;
                      storage_status.storage_status_offline = true
                      if(this.isAllEqual(offline[1],'path_prefix_offline')){
                        storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                      }
                    }else if(online[0] == this.multipleSelection.length && offline[0] < this.multipleSelection.length){
                      this.setTripStorageStatusProps.online_Indeterminate = false;
                      storage_status.storage_status_online = true
                      if(this.isAllEqual(online[1],'path_prefix_online')){
                        storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                      }

                      this.setTripStorageStatusProps.offline_Indeterminate = true;
                      storage_status.storage_status_offline = null
                      if(this.isAllEqual(offline[1],'path_prefix_offline')){
                        storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                      }
                    }else if(online[0] < this.multipleSelection.length && offline[0] < this.multipleSelection.length){
                      this.setTripStorageStatusProps.online_Indeterminate = true;
                      storage_status.storage_status_online = null
                      if(this.isAllEqual(online[1],'path_prefix_online')){
                        storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                      }

                      this.setTripStorageStatusProps.offline_Indeterminate = true;
                      storage_status.storage_status_offline = null
                      if(this.isAllEqual(offline[1],'path_prefix_offline')){
                        console.log(offline[1][0].row.path_prefix_offline,'23')
                        storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                      }
                    }else{
                      this.setTripStorageStatusProps.online_Indeterminate = false;
                      storage_status.storage_status_online = true
                      if(this.isAllEqual(online[1],'path_prefix_online')){
                        storage_path.path_prefix_online = online[1][0].row.path_prefix_online
                      }

                      this.setTripStorageStatusProps.offline_Indeterminate = false;
                      storage_status.storage_status_offline = true
                      if(this.isAllEqual(offline[1],'path_prefix_offline')){
                        storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                      }
                    }
                  }
                }
              }
            }

            if(half_online[0] >= 1 && offline[0]>=1){
              if(half_online[0]<offline[0]){
                storage_status.storage_status_half_online = null
                this.setTripStorageStatusProps.half_online_Indeterminate = true;


                if(offline[0] == this.multipleSelection.length){
                  this.setTripStorageStatusProps.offline_Indeterminate = false;
                  storage_status.storage_status_offline = true
                  if(this.isAllEqual(offline[1],'path_prefix_offline')){
                    storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                  }
                }else{
                  this.setTripStorageStatusProps.offline_Indeterminate = true;
                  storage_status.storage_status_offline = null
                  if(this.isAllEqual(offline[1],'path_prefix_offline')){
                    storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                  }
                }

                if(half_online[0] == 1){
                  if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                    storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                  }
                }
              }else if(half_online[0]>offline[0]){
                storage_status.storage_status_offline = null
                this.setTripStorageStatusProps.offline_Indeterminate = true;

                if(half_online[0] == this.multipleSelection.length){
                  this.setTripStorageStatusProps.half_online_Indeterminate = false;
                  storage_status.storage_status_half_online = true
                  if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                    storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                  }
                }else{
                  this.setTripStorageStatusProps.half_online_Indeterminate = true;
                  storage_status.storage_status_half_online = null
                  if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                    storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                  }
                }

                if(offline[0] == 1){
                  if(this.isAllEqual(offline[1],'path_prefix_offline')){
                    storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                  }
                }
              }else{

                if(half_online[0] == offline[0]){
                  if(this.multipleSelection == 1){
                    this.setTripStorageStatusProps.offline_Indeterminate = false;
                    storage_status.storage_status_offline = true
                    if(this.isAllEqual(offline[1],'path_prefix_offline')){
                      storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                    }

                    this.setTripStorageStatusProps.half_online_Indeterminate = false;
                    storage_status.storage_status_half_online = true
                    if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                      storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                    }
                  }else{

                    if(half_online[0] < this.multipleSelection.length && offline[0] == this.multipleSelection.length){
                      this.setTripStorageStatusProps.storage_status_offline = true;
                      storage_status.storage_status_offline = null
                      if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                        storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                      }

                      this.setTripStorageStatusProps.half_online_Indeterminate = false;
                      storage_status.storage_status_half_online = true
                      if(this.isAllEqual(offline[1],'path_prefix_offline')){
                        storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                      }
                    }else if(half_online[0] < this.multipleSelection.length && offline[0] == this.multipleSelection.length){

                      this.setTripStorageStatusProps.offline_Indeterminate = false;
                      storage_status.storage_status_offline = true
                      if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                        storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                      }

                      this.setTripStorageStatusProps.half_online_Indeterminate = true;
                      storage_status.storage_status_half_online = null
                      if(this.isAllEqual(offline[1],'path_prefix_offline')){
                        storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                      }
                    }else if(half_online[0] < this.multipleSelection.length && offline[0] < this.multipleSelection.length){
                      console.log('123')
                      this.setTripStorageStatusProps.offline_Indeterminate = true;
                      storage_status.storage_status_offline = null
                      if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                        storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                      }

                      this.setTripStorageStatusProps.half_online_Indeterminate = true;
                      storage_status.storage_status_half_online = null
                      if(this.isAllEqual(offline[1],'path_prefix_offline')){
                        storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                      }
                    }else{
                      console.log(half_online[0],offline[0],this.multipleSelection,'到这了 2')
                      this.setTripStorageStatusProps.offline_Indeterminate = false;
                      storage_status.storage_status_offline = true
                      if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                        storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
                      }

                      this.setTripStorageStatusProps.half_online_Indeterminate = false;
                      storage_status.storage_status_half_online = true
                      if(this.isAllEqual(offline[1],'path_prefix_offline')){
                        storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
                      }
                    }
                  }
                }
              }
            }

            //单个校验
            if(online[0] >= 1 && half_online[0] == 0 && offline[0] == 0){
              this.setTripStorageStatusProps.online_Indeterminate = false;
              this.setTripStorageStatusProps.half_online_Indeterminate = false;
              this.setTripStorageStatusProps.offline_Indeterminate = false;

              storage_status.storage_status_online = true
              if(this.isAllEqual(online[1],'path_prefix_online')){
                storage_path.path_prefix_online = online[1][0].row.path_prefix_online
              }
            }else if(online[0] == 0 && half_online[0] >= 1 && offline[0] == 0){
              this.setTripStorageStatusProps.half_online_Indeterminate = false;
              storage_status.storage_status_half_online = true

              this.setTripStorageStatusProps.online_Indeterminate = false;
              this.setTripStorageStatusProps.offline_Indeterminate = false;

              if(this.isAllEqual(half_online[1],'path_prefix_half_online')){
                storage_path.path_prefix_half_online = half_online[1][0].row.path_prefix_half_online
              }
            }else if(online[0] == 0 && half_online[0] == 0 && offline[0] >= 1){

              this.setTripStorageStatusProps.offline_Indeterminate = false;
              storage_status.storage_status_offline = true

              this.setTripStorageStatusProps.half_online_Indeterminate = false;
              this.setTripStorageStatusProps.online_Indeterminate = false;

              if(this.isAllEqual(offline[1],'path_prefix_offline')){
                storage_path.path_prefix_offline = offline[1][0].row.path_prefix_offline
              }
            }

            if(online[0] == 0){
              if(this.isAllEqual2(this.multipleSelection,'path_prefix_online')){
                storage_path.path_prefix_online = this.multipleSelection[0].path_prefix_online
              }else{
                storage_path.path_prefix_online = null
              }
            }
            if(half_online[0] == 0){
              if(this.isAllEqual2(this.multipleSelection,'path_prefix_half_online')){
                storage_path.path_prefix_half_online = this.multipleSelection[0].path_prefix_half_online
              }else{
                storage_path.path_prefix_half_online = null
              }
            }
            if(offline[0] == 0){
              if(this.isAllEqual2(this.multipleSelection,'path_prefix_offline')){
                storage_path.path_prefix_offline = this.multipleSelection[0].path_prefix_offline
              }else{
                storage_path.path_prefix_offline = null
              }
            }


            this.setTripStorageStatusProps.storage_status = storage_status
            this.setTripStorageStatusProps.storage_path = storage_path
            this.setTripStorageStatusProps.dialogVisible = true
          }else{
            this.$alert(this.$t('new.Trip_status_modification_rules'), this.$t('new.Tips'), {
              confirmButtonText: this.$t('new.confirm')
            });
          }
        }else{
          this.$confirm(this.$t('new.Tripnotselected'), this.$t('new.Tips'), {
            confirmButtonText: this.$t('new.confirm'),
            showCancelButton:false,
            type: 'info'
          })
        }
      },
      isRepeat(arr, key) {
        let newArr = []
        for (let i = 0; i < arr.length; i ++) {
          if(arr[i][key] !== null && arr[i][key] !== false){
            newArr.push({
              count:arr[i][key],
              row:arr[i]
            })
          }else{
            newArr.push(null)
          }
        }
        newArr = this.trimSpace(newArr)
        return [newArr.length,newArr];
      },
      trimSpace(array){
        for(var i = 0 ;i<array.length;i++){
          if(array[i] == " " || array[i] == null || typeof(array[i]) == "undefined"){
            array.splice(i,1);
            i= i-1;
          }
        }
        return array;
      },
      isAllEqual(array,attr) {
        if (array.length > 0) {
            return !array.some(function (value, index) {
              return value.row[attr] !== array[0].row[attr];
            });
        } else {
            return true;
        }
      },
      isAllEqual2(array,attr) {
        if (array.length > 0) {
            return !array.some(function (value, index) {
              return value[attr] !== array[0][attr];
            });
        } else {
            return true;
        }
      },
      editTripStorageStatus(){
        this.getTripList()
      },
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

          this.formInline.offset = 0;
        }else{
          this.formInline.offset = (this.currentPage - 1) * this.pageSize;
        }
         this.formInline.limit = this.pageSize;
         console.log(this.pageSize);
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
            //   message: this.$store.getters.language === 'zh'?'删除成功!':'Delete successfully'
            // });
          }).catch(() => {
            // this.$message({
            //   type: 'info',
            //    message: this.$store.getters.language === 'zh'?'已取消删除!':'Delete Cancelled'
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
        let trip_ids = []
        this.multipleSelection = val;
        val.forEach(item => {
          trip_ids.push(item.trip_id)
        });
        this.setTripStorageStatusProps.trip_ids = trip_ids
      },
      handleSizeChange(val) {
        this.tableHeight = 49 * (val+3)
        this.pageSize = val
        console.log(val,'handleSizeChange');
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
  .el-input-group__append{
    cursor:pointer;
  }
}
</style>
