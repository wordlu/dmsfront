<template>
  <div id="tripInfo">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <!-- <span>采集Trip详情</span> -->
        <span>{{$t('new.tripTIPS')}}</span>
      </div>
      <div>
        <el-descriptions class="margin-top" :column="3" size="mini" border v-if="isShow">
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
              Trip ID
            </template>
            {{$route.params.id}}
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- Offline_storage_status -->
              {{$t('new.Scenario_type')}}
            </template>
            <span v-if="!isEidet">
              <!-- {{labelData.environment_scene_tree_ids}} -->
              <span v-for="(item,index) in labelData.environment_scene_tree_ids" :key="index">
                {{ lang == 'zh'?item.name:item.code_name }}
                <span v-if="index !== labelData.environment_scene_tree_ids.length-1">,</span>
              </span>
            </span>
            <el-input v-model="labelData.names" disabled  style="width:420px" :clearable="true" size="mini" @clear="delete labelData.environment_scene_tree_ids;delete labelData.names" v-else>
              <el-button slot="append" @click.native="selectScene()" icon="el-icon-search">{{$t('new.choose')}}</el-button>
            </el-input>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              Trip
              <!-- 名称 -->
              {{$t('sceanrioBank.name')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.trip_name}}
            </span>
            <el-input v-model.trim="ruleForm.trip_name" size="mini" v-else></el-input>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 记录仪根目录 -->
              {{$t('new.Recorder_root_Dir')}}
            </template>
            <span>
              {{labelData.path_recorder}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 采集计划 -->
              {{$t('route.collectionPlan')}}
            </template>
            {{labelData.plan_desc}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 采集任务 -->
              {{$t('route.collectionTask')}}
            </template>
            {{labelData.task_desc}}
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 前处理根目录 -->
              {{$t('new.Preprocessing_root_Dir')}}
            </template>
            <span>
              {{labelData.path_preprocess}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 采集区域 -->
              {{$t('new.collectionArea')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.area_name}}
            </span>
            <el-select v-model="ruleForm.area" size="mini" @change="getAreaList(ruleForm.area)" :clearable="true" @clear="ruleForm.area=null;routes=[];ruleForm.route = null;" v-else>
              <el-option v-for="(item,index) in Area" :key="index" :label="item.area_name" :value="item.area_id"></el-option>
            </el-select>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
              <!-- 采集路线 -->
              {{$t('new.AcquisitionRoute')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.route_name}}
            </span>
            <el-select v-model="ruleForm.route" :clearable="true" @clear="ruleForm.route = null" @change="selectChanged" size="mini" v-else>
              <el-option v-for="(item,index) in routes" :key="index" :label="item.route_name" :value="item.route_id"></el-option>
            </el-select>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 标记根目录 -->
              {{$t('new.Tag_root_directory')}}
            </template>
            <span>
              {{labelData.path_labeling}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 数据源类型 -->
              {{$t('new.Data_source_type')}}
            </template>
            <span v-if="!isEidet">
              <span v-if="lang == 'zh'">
                {{labelData.data_source_type == 0?'':labelData.data_source_type=='VEHICLE'?'车端':labelData.data_source_type=='ROAD'?'路端':'' }}
              </span>
              <span v-else>
                {{labelData.data_source_type == 0?'':labelData.data_source_type=='VEHICLE'?'VEHICLE':labelData.data_source_type=='ROAD'?'ROAD':'' }}
              </span>
            </span>
            <el-select v-model="ruleForm.data_source_type" :clearable="true" @clear="ruleForm.data_source_type=null" size="mini" v-else>
                <el-option
                  v-for="(item,index) in data_source_type_list"
                  :key="index"
                  :label="lang == 'zh'?item.label:item.name"
                  :value="item.name">
                </el-option>
              </el-select>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
              <!-- 车辆 -->
              {{$t('taskmanagementList.vehicle')}}

            </template>
            <span v-if="!isEidet">
              {{labelData.vehicle_model}}
            </span>
            <el-select v-model="ruleForm.vehicle_id" :clearable="true" @clear="ruleForm.vehicle_id=null " size="mini" v-else>
                <el-option
                  v-for="item in Vehicle"
                  :key="item.vehicle_id"
                  :label="item.vehicle_model+' - '+item.vehicle_identity"
                  :value="item.vehicle_id">
                </el-option>
              </el-select>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 场景挖掘前根目录 -->
              {{$t('new.Scene_mining_front_root_directory')}}
            </template>
            <span>
              {{labelData.path_scene_src}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 传感器组合 -->
              {{$t('new.device_combination_id')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.name_user_def}}
            </span>
            <el-select v-model="ruleForm.device_combination_id" :clearable="true" @clear="ruleForm.device_combination_id=null" size="mini" v-else>
              <el-option
                v-for="item in DeviceCombinationList"
                :key="item.device_combination_id"
                :label="item.name_user_def"
                :value="item.device_combination_id">
              </el-option>
            </el-select>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 司机 -->
              {{$t('new.driver_id')}}
            </template>
            <span v-if="!isEidet">
              <!-- {{labelData.driver_name}} -->
              {{  $store.getters.language === 'zh'?labelData.driver_name_cn:labelData.driver_name  }}
            </span>
            <el-select v-model="ruleForm.driver"  :clearable="true" @clear="ruleForm.driver=null" size="mini" v-else>
              <el-option
                v-for="item in Participant"
                :key="item.participant_id"
                :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name"
                :value="item.participant_id">
              </el-option>
            </el-select>

          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 场景导出根目录 -->
              {{$t('new.Scenario_Export_the_root_directory')}}
            </template>
            <span>
              {{labelData.path_scene_export}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
              <!-- 打标员 -->
              {{$t('new.TaggingUser')}}
            </template>
            <span v-if="!isEidet">
              <!-- {{labelData.recorder_name}} -->
              {{  $store.getters.language === 'zh'?labelData.recorder_name_cn:labelData.recorder_name  }}
            </span>
            <el-select v-model="ruleForm.recorder" :clearable="true" @clear="ruleForm.recorder=null" size="mini" v-else>
                <el-option
                  v-for="item in Participant"
                  :key="item.participant_id"
                  :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name"
                  :value="item.participant_id">
                </el-option>
              </el-select>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 时间范围 -->
              {{$t('new.timeRange')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.starttime}} <br/>
              {{labelData.endtime}}
            </span>

            <el-date-picker
              v-model="ruleForm.date"
              type="datetimerange"
              align="right"
              size="mini"
              unlink-panels
              range-separator="-"
              :start-placeholder="$t('taskmanagementList.StartDate')"
              :end-placeholder="$t('taskmanagementList.EndDate')"
              value-format="yyyy-MM-dd HH:mm:ss"
              @change="getStartandEndTime(ruleForm.date)"
              v-else
              :picker-options="$store.getters.language === 'zh'?pickerOptions:pickerOptions_en"
              :default-time="['12:00:00', '08:00:00']">
            </el-date-picker>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 里程（KM） -->
              {{$t('new.Online_address_prefix')}}
            </template>
            {{storage_path.path_prefix_online}}
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 时长 -->
              {{$t('sceanrioBank.duration')}}
            </template>
            {{formatSeconds(labelData.trip_duration_s)}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
              <!-- 创建时间 -->
              {{$t('Labelling.createTime')}}
            </template>
            {{labelData.create_time}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>

              <!-- 里程（KM） -->
              {{$t('new.Semi_online_address_prefix')}}

            </template>
            {{storage_path.path_prefix_half_online}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 创建人 -->
              {{$t('new.caretePerson')}}
            </template>
            {{labelData.creator}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 里程（KM） -->
              {{$t('TableListName.Distance_km')}}
            </template>
            {{labelData.distance}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>

              <!-- 里程（KM） -->
              {{$t('new.Offline_address_prefix')}}

            </template>
            {{storage_path.path_prefix_offline}}
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- Online_storage_status -->
              {{$t('new.Online_storage_status')}}
            </template>
            {{storage_status.storage_status_online?$t('new.true'):$t('new.false')}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 半在线 -->
              {{$t('new.Semi_online_storage_status')}}
            </template>
            {{storage_status.storage_status_half_online?$t('new.true'):$t('new.false')}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- Offline_storage_status -->
              {{$t('new.Offline_storage_status')}}
            </template>
            {{storage_status.storage_status_offline?$t('new.true'):$t('new.false')}}
          </el-descriptions-item>
        </el-descriptions>

        <el-descriptions class="margin-top" :column="3" size="mini" border v-else>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
              Trip ID
            </template>
            {{$route.params.id}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- Offline_storage_status -->
              {{$t('new.Scenario_type')}}
            </template>
            <span v-if="!isEidet">
              <!-- {{labelData.environment_scene_tree_ids}} -->
              <span v-for="(item,index) in labelData.environment_scene_tree_ids" :key="index">
                {{ lang == 'zh'?item.name:item.code_name }}
                <span v-if="index !== labelData.environment_scene_tree_ids.length-1">,</span>
              </span>
            </span>
            <el-input v-model="labelData.names" disabled  style="width:420px" :clearable="true" size="mini" @clear="delete labelData.environment_scene_tree_ids;delete labelData.names" v-else>
              <el-button slot="append" @click.native="selectScene()" icon="el-icon-search">{{$t('new.choose')}}</el-button>
            </el-input>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              {{$t('sceanrioBank.name')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.trip_name}}
            </span>
            <el-input v-model.trim="ruleForm.trip_name" size="mini" v-else></el-input>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 记录仪根目录 -->
                <!-- 记录仪根目录 -->
                {{$t('new.Recorder_root_Dir')}}
            </template>
            <span>
              {{labelData.path_recorder}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 数据源类型 -->
              {{$t('new.Data_source_type')}}
            </template>
            <span v-if="!isEidet">
              <span v-if="lang == 'zh'">
                {{labelData.data_source_type == 0?'':labelData.data_source_type=='VEHICLE'?'车端':labelData.data_source_type=='ROAD'?'路端':'' }}
              </span>
              <span v-else>
                {{labelData.data_source_type == 0?'':labelData.data_source_type=='VEHICLE'?'VEHICLE':labelData.data_source_type=='ROAD'?'ROAD':'' }}
              </span>
            </span>
            <el-select v-model="ruleForm.data_source_type" :clearable="true" @clear="ruleForm.data_source_type=null" size="mini" v-else>
                <el-option
                  v-for="(item,index) in data_source_type_list"
                  :key="index"
                  :label="lang == 'zh'?item.label:item.name"
                  :value="item.name">
                </el-option>
              </el-select>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 时间范围 -->
              {{$t('new.timeRange')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.starttime}} <br/>
              {{labelData.endtime}}
            </span>

            <el-date-picker
              v-model="ruleForm.date"
              type="datetimerange"
              align="right"
              size="mini"
              unlink-panels
              range-separator="-"
              :start-placeholder="$t('taskmanagementList.StartDate')"
              :end-placeholder="$t('taskmanagementList.EndDate')"
              value-format="yyyy-MM-dd HH:mm:ss"
              @change="getStartandEndTime(ruleForm.date)"
              v-else
              :picker-options="$store.getters.language === 'zh'?pickerOptions:pickerOptions_en"
              :default-time="['12:00:00', '08:00:00']">
            </el-date-picker>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 场景挖掘前根目录 -->
              {{$t('new.Scene_mining_front_root_directory')}}
            </template>
            <span>
              {{labelData.path_scene_src}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 时长 -->
              <!-- 时长 -->
              {{$t('sceanrioBank.duration')}}
            </template>
            {{formatSeconds(labelData.trip_duration_s)}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-user"></i>
               <!-- 创建时间 -->
               {{$t('Labelling.createTime')}}
            </template>
            {{labelData.create_time}}
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
                <!-- 前处理根目录 -->
                {{$t('new.Preprocessing_root_Dir')}}
            </template>
            <span>
              {{labelData.path_preprocess}}
            </span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 采集区域 -->
              {{$t('new.collectionArea')}}
            </template>
            <span v-if="!isEidet">
              {{labelData.area_name}}
            </span>
            <el-select v-model="ruleForm.area" size="mini" @change="getAreaList(ruleForm.area)" :clearable="true" @clear="ruleForm.area=null;routes=[];ruleForm.route = null;" v-else>
              <el-option v-for="(item,index) in Area" :key="index" :label="item.area_name" :value="item.area_id"></el-option>
            </el-select>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 创建人 -->
              {{$t('new.caretePerson')}}
            </template>
            {{labelData.creator}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 里程（KM） -->
              <!-- 里程（KM） -->
              {{$t('TableListName.Distance_km')}}
            </template>
            {{labelData.distance}}
          </el-descriptions-item>

           <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 标记根目录 -->
              {{$t('new.Tag_root_directory')}}
            </template>
            <span>
              {{labelData.path_labeling}}
            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">

            </template>
            <span v-if="!isEidet">

            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">

            </template>
            <span v-if="!isEidet">

            </span>
          </el-descriptions-item>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              <!-- 场景导出根目录 -->
              {{$t('new.Scenario_Export_the_root_directory')}}
            </template>
            <span>
              {{labelData.path_scene_export}}
            </span>
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 里程（KM） -->
              {{$t('new.Online_address_prefix')}}
            </template>
            {{storage_path.path_prefix_online}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 里程（KM） -->
              {{$t('new.Semi_online_address_prefix')}}
            </template>
            {{storage_path.path_prefix_half_online}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 里程（KM） -->
              {{$t('new.Offline_address_prefix')}}
            </template>
            {{storage_path.path_prefix_offline}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- Online_storage_status -->
              {{$t('new.Online_storage_status')}}
            </template>
            {{storage_status.storage_status_online?$t('new.true'):$t('new.false')}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- 半在线 -->
              {{$t('new.Semi_online_storage_status')}}
            </template>
            {{storage_status.storage_status_half_online?$t('new.true'):$t('new.false')}}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- Offline_storage_status -->
              {{$t('new.Offline_storage_status')}}
            </template>
            {{storage_status.storage_status_offline?$t('new.true'):$t('new.false')}}
          </el-descriptions-item>
          <el-descriptions-item v-if="0">
            <template slot="label">
              <i class="el-icon-mobile-phone"></i>
              <!-- Offline_storage_status -->
              {{$t('new.Scenario_type')}}
            </template>
            <span v-if="!isEidet">
              <!-- {{labelData.environment_scene_tree_ids}} -->
              <span v-for="(item,index) in labelData.environment_scene_tree_ids" :key="index">
                {{ lang == 'zh'?item.name:item.code_name }}
                <span v-if="index !== labelData.environment_scene_tree_ids.length-1">,</span>
              </span>
            </span>
            <el-input v-model="labelData.names" disabled  style="width:420px" :clearable="true" size="mini" @clear="delete labelData.environment_scene_tree_ids;delete labelData.names" v-else>
              <el-button slot="append" @click.native="selectScene()" icon="el-icon-search">{{$t('new.choose')}}</el-button>
            </el-input>
          </el-descriptions-item>
        </el-descriptions>

        <div style="padding:10px 0">
          <el-button type="warning" icon="el-icon-refresh" size="mini" @click="reduction" v-if="isEidet">
          <!-- 还原 -->
          {{$t('sceanrioBank.reset')}}
          </el-button>
          <el-button type="primary" size="mini" @click.native="editTripInfo" v-if="!isEidet">
            <!-- 编辑Trip -->
            {{$t('new.Edit_trip_basic_information')}}</el-button>
          <el-button type="success" size="mini" @click.native="editTripInfoOk" v-if="isEidet">
            <!-- 保存编辑 -->
            {{$t('new.save')}}
          </el-button>
          <el-button type="primary" size="mini" @click="openTripStoragStatusVue" plain>{{$t('new.Edit_trip_storage_status')}}</el-button>
          <el-button type="danger" size="mini" @click="tripDelete">
            <!-- 删除 -->
            {{$t('new.delete')}}
            Trip</el-button>
        </div>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <el-collapse v-model="activeNames" @change="handleChange" style="margin-top:10px">
        <el-collapse-item :title="$t('new.egoTrajectory')" name="1">
          <div>
            <iframe id='mapframe' name='mapframe' width="100%" :height="500" :src='map_url' v-if="map_url"></iframe>
            <div class="map_url_is_null" v-else>
              {{$t('new.The_content_cannot_be_found_or_has_not_been_generated')}}
            </div>
          </div>
        </el-collapse-item>
        <el-collapse-item :title="$t('new.Cameravideo')" name="2">
          <div>
            <videoVue :videoProps="cameraVideoProps" v-if="cameraVideoProps.src"/>
            <div class="map_url_is_null" v-else>
              {{$t('new.The_content_cannot_be_found_or_has_not_been_generated')}}
            </div>
          </div>
        </el-collapse-item>
        <el-collapse-item :title="$t('new.Main_Lidar_video')" name="3">
          <div>
            <videoVue :videoProps="lidarVideoProps" v-if="lidarVideoProps.src"/>
            <div class="map_url_is_null" v-else>
              {{$t('new.The_content_cannot_be_found_or_has_not_been_generated')}}
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
    </el-card>

    <!-- <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span> {{$t('new.egoTrajectory')}} </span>
      </div>
      <div>
        <iframe id='mapframe' name='mapframe' width="100%" :height="500" :src='map_url' v-if="map_url"></iframe>
        <div class="map_url_is_null" v-else>
          {{$t('new.notfound')}}
        </div>
      </div>
    </el-card> -->

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <!-- <span>文件列表</span> -->
        <span> {{$t('new.fileList')}}</span>
      </div>
      <div class="pathSelect">
        <!-- 源系统: -->
        {{$t('new.Subsystem')}} :
        <el-radio-group v-model="tabPosition" size="mini">
          <span>
            <el-radio-button label="all" @click="cutsource(key)">
              {{this.$t('new.All_source_systems')}}
            </el-radio-button>
          </span>
          <span v-for="(val, key, index) in source_system_annotate" :key="index">
            <el-radio-button :label="key" v-if="val !== 0" @click="cutsource(key)">
              {{key == 'RECORDER'? $t('new.RECORDER'):
                key == 'PRE_PROCESS'? $t('new.PRE_PROCESS'):
                key == 'EDITER'? $t('new.EDITER'):
                key == 'SCENARIO'? $t('new.SCENARIO'):
                key == 'SCENARIO_EXPORT'? $t('new.SCENARIO_EXPORT'):'未知'}}:{{val}}
            </el-radio-button>
          </span>
        </el-radio-group>
      </div>
      <div>
        <div style="margin-bottom:10px">
          <el-button type="success" @click="openRegistration" size="mini">
            <!-- 重新注册文件列表 -->
            {{$t('new.refile')}}
          </el-button>
          <el-button type="primary" size="mini" @click="scan_check_file_list" plain>
            <!-- 扫描服务器上的文件列表 -->
            {{$t('new.Check_all_files_on_Server')}}
          </el-button>
          <el-button type="danger" size="mini" @click="deleteFileList" plain>
            <!-- 删除文件 -->
            {{$t('new.delete')}}
          </el-button>
          <!-- 导出文件 -->
          <el-button type="success" @click="openFileDialog" size="mini">
            {{$t('new.exportFiles')}}
          </el-button>
          <!-- 手动指定时间段切包 -->
          <el-button type="primary" @click="openCutBag" size="mini">
            {{$t('new.Manually_specify_period_to_cut_bag')}}
          </el-button>
          <!-- 编辑文件存储状态 -->
          <el-button type="primary" @click="openFileStorageStatusVue" size="mini" plain>
            {{$t('new.Edit_file_storage_status')}}
          </el-button>
        </div>
        <div class="sensor" style="padding:10px 0">
          <el-radio-group v-model="sensortabPosition" style="margin-bottom: 30px;">
            <el-radio-button label="all">{{$t('new.allSensor_Type')}}</el-radio-button>
            <el-radio-button v-for="(item,index) in sensorList" :key="index" :label="item.name">{{item.name}}</el-radio-button>
          </el-radio-group>
        </div>
        <el-table
          ref="multipleTable"
          :data="fileList"
          tooltip-effect="dark"
          :height="tableHeight"
          style="width: 100%"
          :row-class-name="tableRowClassName"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <el-table-column
            prop="data_id"
            :label="$t('new.fileId')"
            width="100">
          </el-table-column>
          <el-table-column
            prop="trip"
            label="Trip ID"
            width="100">
          </el-table-column>
          <el-table-column
            prop="plan_desc"
            :label="$t('new.plan')"
            v-if="isShow"
            width="150">
          </el-table-column>
          <el-table-column
            prop="task_desc"
            :label="$t('new.task')"
            v-if="isShow"
            width="200">
          </el-table-column>
          <el-table-column
              header-align="center"
              align="center"
              :label="$t('new.Storage_status')"
              show-overflow-tooltip
              width="180">
              <template slot-scope="scope">
                <svg-icon class-name="size-icon nextIcon" icon-class="on-line" style="width:30px;height:30px;" v-if="scope.row.storage_status_online"/>
                <svg-icon class-name="size-icon nextIcon" icon-class="Semi-online" style="width:30px;height:30px" v-if="scope.row.storage_status_half_online"/>
                <svg-icon class-name="size-icon nextIcon" icon-class="Local-storage" style="width:30px;height:30px;" v-if="scope.row.storage_status_offline"/>
                <svg-icon class-name="size-icon nextIcon" icon-class="off-line" style="width:30px;height:30px" v-if="scope.row.is_exists == 0"/>
              </template>
            </el-table-column>
          <el-table-column
            prop=""
            :label="$t('new.size')"
            width="120">
            <template slot-scope="scope">
              {{byteToTB(scope.row.filesize)}}
            </template>
          </el-table-column>
          <el-table-column
            :label="$t('new.file_path')"
            width="500">
            <template slot-scope="scope">
              {{scope.row.datauri}} <br>
              <b style="color:#ffeb00;font-size:14px" v-if="scope.row.is_exists == 0">{{$t('new.file_missing')}}</b>
            </template>
          </el-table-column>
          <el-table-column
            prop=""
            :label="$t('new.topic')"
            width="100">
            <template slot-scope="scope">
              <el-button type="text" @click="gettopicInfo(scope.row)" size="mini">{{scope.row.topic_count}}</el-button>
            </template>
          </el-table-column>
          <el-table-column
            prop="sensor_type"
            :label="$t('new.Sensor_Type')"
            width="120">
          </el-table-column>
          <el-table-column
            :label="$t('new.Subsystem')"
            width="150">
            <template slot-scope="scope">
              {{getName(scope.row.data_source_system)}}
            </template>
          </el-table-column>
          <el-table-column
            :label="$t('new.timeRange')"
            width="200">
            <template slot-scope="scope">
              {{scope.row.data_starttime_utc}}  <br/>  {{scope.row.data_endtime_utc}}
            </template>
          </el-table-column>
          <el-table-column
            :label="$t('new.Second_level_availability')"
            width="200">
            <template slot-scope="scope">
              <span @click="openQuality(scope.row.data_quality,scope.row.data_id)" :class="parseInt(scope.row.data_quality) < 90 ? 'red_class':parseInt(scope.row.data_quality) <= 95?'or_class':parseInt(scope.row.data_quality) <= 99?'blue_class':'gr_class'" v-if="scope.row.data_quality !== null">
                {{scope.row.data_quality}} %
              </span>
            </template>
          </el-table-column>
          <el-table-column
            :label="$t('new.Upload_date_and_user_name')"
            width="200">
            <template slot-scope="scope">
              {{scope.row.upload_time}}
              <br/>
              {{scope.row.creator}}
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[50]"
          :page-size="formInline.limit"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
        <statusInfoVue />
      </div>
    </el-card>
    <Registration @register_file="register_file" :RegistrationProps="RegistrationProps" v-if="RegistrationProps.dialogVisible"/>
    <el-dialog
      :title="$t('new.Tips')"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose">
      <div>
        <el-radio v-model="radio" :label="1">
          <!-- 仅删除文件注册信息 -->
          {{$t('new.Only_file_registration_information_is_deleted')}}
        </el-radio> <br>
        <el-radio v-model="radio" :label="2">
          <!-- 永久物理删除磁盘上的文件 -->
          {{$t('new.Permanently_physically_deletes')}}
        </el-radio>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">{{$t('new.Cancel')}}</el-button>
        <el-button type="primary" @click="deleteconfirm"> {{$t('new.confirm')}}</el-button>
      </span>
    </el-dialog>
    <topicInfo :topicInfoProps="topicInfoProps" v-if="topicInfoProps.dialogVisible"/>
    <importLogsVue :importLogsProps="importLogsProps" v-if="importLogsProps.dialogVisible"/>
    <dataQualit :dataQualityProps="dataQualityProps" v-if="dataQualityProps.dialogVisible"/>
    <exportFileVue :exportFileProps="exportFileProps" v-if="exportFileProps.dialogVisible"/>
    <cutBagVue :cutBagProps="cutBagProps" v-if="cutBagProps.dialogVisible"/>
    <setTripStorageStatusVue
      @editTripStorageStatus="editTripStorageStatus"
      :setTripStorageStatusProps="setTripStorageStatusProps"
      v-if="setTripStorageStatusProps.dialogVisible"
    />
    <setFileStorageStatusVue @getFIleList="getFIleList" :setFileStorageStatusProps="setFileStorageStatusProps" v-if="setFileStorageStatusProps.dialogVisible"/>
    <sceneTree :sceneTreeProps="sceneTreeProps" @setSceneIds="setSceneIds" v-if="sceneTreeProps.dialogVisible"/>
  </div>
</template>

<script>
import { getParticipant , getVehicle , getArea , inPlanSelectRoute } from '@/api/tagging'
import { getDeviceCombinationList } from '@/api/resources'
import { trip_info , trip_delete , data_source_type , trip_update } from '@/api/trip'
import { collection_file , delete_files , sensor_type } from '@/api/file'
import Registration from './Registration.vue'
import topicInfo from './topicInfo.vue'
import importLogsVue from './importLogs.vue'
import dataQualit from './dataQuality.vue'
import exportFileVue from './exportFile.vue'
import cutBagVue from './cutBag.vue'
import videoVue from './video.vue'
import setTripStorageStatusVue from './setTripStorageStatusInfo.vue'
import setFileStorageStatusVue from './setFileStorageStatus.vue'
import statusInfoVue from './statusInfo.vue'
import sceneTree from './senceTree.vue'
import Cookies from 'js-cookie'
export default {
  components:{ Registration , topicInfo , importLogsVue , dataQualit , exportFileVue , cutBagVue , videoVue , setTripStorageStatusVue , setFileStorageStatusVue , statusInfoVue , sceneTree },
  data(){
    return{
      sceneTreeProps:{
        dialogVisible:false,
        names:[],
        ids:[]
      },
      setFileStorageStatusProps:{
        dialogVisible:false,
        file_ids:[],
        checkList:[]
      },
      setTripStorageStatusProps:{
        dialogVisible:false
      },
      cameraVideoProps:{
        src:null
      },
      lidarVideoProps:{
        src:null
      },
      cutBagProps:{
        dialogVisible:false
      },
      exportFileProps:{
        dialogVisible:false,
        data_ids:[]
      },
      dataQualityProps:{
        dialogVisible:false,
        data_id:null
      },
      importLogsProps:{
        dialogVisible:false,
        row:null
      },
      topicInfoProps:{
        dialogVisible:false,
        row:null
      },
      storage_status:{},
      storage_path:{},
      activeNames: [],
      tableHeight:67 * 11,
      isShow:false,
      tabPosition: 'all',
      editName:'编辑 Trip',
      editType:'primary',
      ruleForm:{},
      currentPage:1,
      labelData:{},
      Participant:[],
      Vehicle:[],
      Area:[],
      DeviceCombinationList:[],
      routes:[],
      isEidet:false,
      data_source_type_list:[{id: 1,label: "车端",name: "VEHICLE"}],
      sensorList:[],
      sensortabPosition:'all',
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      pickerOptions_en: {
        shortcuts: [{
          text: 'Nearly a week',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: 'Nearly a month',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: 'Nearly three month',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      total:0,
      fileList:[],
      multipleSelection:[],
      formInline:{
        limit:50,
        offset:0
      },
      RegistrationProps:{
        dialogVisible:false,
        trip_id:this.$route.params.id
      },
      radio:1,
      dialogVisible:false,
      source_system_annotate:{},
      map_url:null
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    webConfigure() {
      return this.$store.getters.webConfigure
    },
    lang() {
      return this.$store.getters.language
    },
  },
  watch:{
    tabPosition(newVal,oldVal){
      this.formInline.offset = 0
      this.cutsource(newVal)
    },
    sensortabPosition(newVal,oldVal){
      this.formInline.offset = 0
      this.getFIleList()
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
    trip_info(parseInt(this.$route.params.id)).then(res=>{
      this.labelData = res
      this.map_url = res.map_url
      this.cameraVideoProps.src = res.camera_video_url
      this.lidarVideoProps.src = res.lidar_video_url
      this.storage_status={
        storage_status_online:res.storage_status_online,
        storage_status_half_online:res.storage_status_half_online,
        storage_status_offline:res.storage_status_offline
      }
      this.storage_path={
        path_prefix_online:res.path_prefix_online,
        path_prefix_half_online:res.path_prefix_half_online,
        path_prefix_offline:res.path_prefix_offline
      }
      this.ruleForm = {
        area:res.area,
        route:res.route,
        vehicle_id:res.vehicle_id,
        device_combination_id:res.device_combination_id,
        data_source_type:res.data_source_type,
        driver:res.driver,
        recorder:res.recorder,
        starttime:res.starttime,
        endtime:res.endtime,
        file_root_directory:res.file_root_directory,
        date:[res.starttime,res.endtime],
        trip_name:res.trip_name
      }
      let ids = []
      let names = []
      res.environment_scene_tree_ids.forEach((item,index)=>{
        ids.push(item.id)
        names.push(this.lang == 'zh'?item.name:item.code_name)
      })
      this.labelData.ids = ids
      this.labelData.names = names
      this.hasURL(res)
    })
    this.$nextTick(()=>{
      sensor_type().then(res=>{
        this.sensorList = res.results
      })
      getParticipant().then(res=>{
        this.Participant = res.message
      })
      getVehicle().then(res=>{
        this.Vehicle = res.message
      })
      getArea().then(res=>{
        this.Area = res.message
        this.getAreaList(null)
      })
      getDeviceCombinationList().then(res=>{
        this.DeviceCombinationList = res.message
      })
      data_source_type().then(res=>{
        res.forEach((item,index)=>{
          if(item.name == 'VEHICLE'){
            item.label = '车端'
          }else if(item.name == 'ROAD'){
            item.label = '路端'
          }
        })
        // 隐藏路端
        // this.data_source_type_list = res
      })
      this.getFIleList()
    })
  },
  methods:{
    setSceneIds(ids,names){
      this.labelData.ids = ids
      this.labelData.names = names
    },
    selectScene(){
      this.sceneTreeProps.ids = this.labelData.ids
      this.sceneTreeProps.dialogVisible = true
    },
    openFileStorageStatusVue(){
      if(this.setFileStorageStatusProps.file_ids.length > 0){
        this.setFileStorageStatusProps.dialogVisible = true
      }else{
        this.$confirm(this.$t('new.No_files_need_to_be_changed'), this.$t('new.Tips'), {
          confirmButtonText: this.$t('table.confirm'),
          showCancelButton:false,
          type: 'warning'
        })
      }
    },
    openTripStoragStatusVue(){
      this.setTripStorageStatusProps.trip_ids = [parseInt(this.$route.params.id)]
      this.setTripStorageStatusProps.storage_status = this.storage_status
      this.setTripStorageStatusProps.storage_path = this.storage_path
      this.setTripStorageStatusProps.dialogVisible = true
      this.setTripStorageStatusProps.online_Indeterminate = false;
      this.setTripStorageStatusProps.half_online_Indeterminate = false;
      this.setTripStorageStatusProps.offline_Indeterminate = false;
    },
    hasURL(res){
      if(res["map_url"] !== null){
        this.activeNames.push('1')
      }
      if(res["camera_video_url"]){
        this.activeNames.push('2')
      }
      if(res["lidar_video_url"]){
        this.activeNames.push('3')
      }
    },
    handleChange(val) {
      console.log(val);
    },
    openCutBag(){
      if(this.labelData.path_preprocess !== null && this.storage_status.storage_status_online){
        this.cutBagProps.trip_id = parseInt(this.$route.params.id)
        this.cutBagProps.dialogVisible = true
      }else{
        this.$confirm(this.$t('new.cutTripBagTips'), this.$t('new.Tips'), {
          confirmButtonText: this.$t('new.confirm'),
          type: 'warning',
          showClose:false
        })
      }
    },
    openFileDialog(){
      this.exportFileProps.dialogVisible = true
      this.exportFileProps.trip_id = parseInt(this.$route.params.id)
    },
    getName(n){
      let name = n == 'RECORDER'? this.$t('new.RECORDER'):
                n == 'PRE_PROCESS'?this.$t('new.PRE_PROCESS'):
                n == 'EDITER'?this.$t('new.EDITER'):
                n == 'SCENARIO'? this.$t('new.SCENARIO'):
                n == 'SCENARIO_EXPORT'?this.$t('new.SCENARIO_EXPORT'):''
      return name
    },
    tableRowClassName({row, rowIndex}) {
      if(row.is_exists == 0){
        return 'warning-row';
      }
      return '';
    },
    cutsource(key){
      this.tabPosition = key
      if(key == 'all'){
        delete this.formInline.data_source_system
      }else{
        this.formInline.data_source_system = key
      }
      this.currentPage = 1
      this.formInline.offset = 0
      this.getFIleList()
    },
    openQuality(data_quality,data_id){
      this.dataQualityProps.dialogVisible = true
      this.dataQualityProps.data_id = data_id
    },
    register_file(v){
      if(!v){
        this.getFIleList()
        trip_info(parseInt(this.$route.params.id)).then(res=>{
          this.labelData = res
          this.map_url = res.map_url
          this.cameraVideoProps.src = res.camera_video_url
          this.lidarVideoProps.src = res.lidar_video_url
          this.storage_status={
            storage_status_online:res.storage_status_online,
            storage_status_half_online:res.storage_status_half_online,
            storage_status_offline:res.storage_status_offline
          }
          this.storage_path={
            path_prefix_online:res.path_prefix_online,
            path_prefix_half_online:res.path_prefix_half_online,
            path_prefix_offline:res.path_prefix_offline
          }
          let ids = []
          let names = []
          res.environment_scene_tree_ids.forEach((item,index)=>{
            ids.push(item.id)
            names.push(this.lang == 'zh'?item.name:item.code_name)
          })
          this.labelData.ids = ids
          this.labelData.names = names
          this.ruleForm = {
            area:res.area,
            route:res.route,
            vehicle_id:res.vehicle_id,
            device_combination_id:res.device_combination_id,
            data_source_type:res.data_source_type,
            driver:res.driver,
            recorder:res.recorder,
            starttime:res.starttime,
            endtime:res.endtime,
            file_root_directory:res.file_root_directory,
            date:[res.starttime,res.endtime],
            trip_name:res.trip_name,
            environment_scene_tree_ids:ids
          }
          this.hasURL(res)
        })
      }
      this.importLogsProps.dialogVisible = true
      this.importLogsProps.row = v
      this.getFIleList()
      trip_info(parseInt(this.$route.params.id)).then(res=>{
        this.labelData = res
        this.map_url = res.map_url
        this.cameraVideoProps.src = res.camera_video_url
        this.lidarVideoProps.src = res.lidar_video_url
        this.storage_status={
          storage_status_online:res.storage_status_online,
          storage_status_half_online:res.storage_status_half_online,
          storage_status_offline:res.storage_status_offline
        }
        this.storage_path={
          path_prefix_online:res.path_prefix_online,
          path_prefix_half_online:res.path_prefix_half_online,
          path_prefix_offline:res.path_prefix_offline
        }

        let ids = []
        let names = []
        res.environment_scene_tree_ids.forEach((item,index)=>{
          ids.push(item.id)
          names.push(this.lang == 'zh'?item.name:item.code_name)
        })
        this.labelData.ids = ids
        this.labelData.names = names

        this.ruleForm = {
          area:res.area,
          route:res.route,
          vehicle_id:res.vehicle_id,
          device_combination_id:res.device_combination_id,
          data_source_type:res.data_source_type,
          driver:res.driver,
          recorder:res.recorder,
          starttime:res.starttime,
          endtime:res.endtime,
          file_root_directory:res.file_root_directory,
          date:[res.starttime,res.endtime],
          trip_name:res.trip_name,
          environment_scene_tree_ids:ids
        }
        this.hasURL(res)
      })
    },
    byteToTB(e){
        let byte = e
        if(byte > 0){
            let kb = byte / 1024
            if(kb >= 1024){
                let mb = kb / 1024
                if(mb >= 1024){
                    let gb = mb / 1024
                    if(gb >= 1024){
                        let tb = gb / 1024
                        return tb.toFixed(1) + 'TB'
                    }else{
                        return gb = gb.toFixed(1)+'GB'
                    }
                }else{
                    return mb = mb.toFixed(1)+'MB'
                }
            }else{
                return kb = kb.toFixed(1)+'KB'
            }
        }else{
            return '0KB'
        }
    },
    handleClose(){
      this.dialogVisible = false
    },
    getFIleList(arg){
      if(this.sensortabPosition == 'all'){
        delete this.formInline.sensor_type
      }else{
        this.formInline.sensor_type = this.sensortabPosition
      }
      this.formInline.trip_id = this.$route.params.id
      collection_file(this.formInline).then(res=>{
        this.source_system_annotate = []
        this.total = res.total
        this.fileList = res.results
        this.source_system_annotate = res.source_system_annotate[0]
        for (const [key, value] of Object.entries(this.source_system_annotate)) {
          if(value == 0){
            delete this.source_system_annotate[key]
          }
        }
        if(this.tabPosition == null || arg && res.total==0){
          this.tabPosition='all'
        }
        //
        // console.log(this.source_system_annotate)
      }).catch(err=>{
        console.log(err)
      })
    },
    getStartandEndTime(date){
      if(date == null){
        this.ruleForm.starttime = null
        this.ruleForm.endtime = null
      }else{
        this.ruleForm.starttime = date[0]
        this.ruleForm.endtime = date[1]
      }
    },
    openRegistration(){
      this.RegistrationProps.dialogVisible = true
    },
    handleSelectionChange(val) {
      let data_ids = []
      this.setFileStorageStatusProps.checkList = []
      val.forEach(item => {
        let obj = {
          storage_status_online:item.storage_status_online,
          storage_status_half_online:item.storage_status_half_online,
          storage_status_offline:item.storage_status_offline
        }
        for(let i in obj){
          if(obj[i]){
            if(!this.setFileStorageStatusProps.checkList.includes(i)){
              this.setFileStorageStatusProps.checkList.push(i)
            }
          }
        }
        data_ids.push(item.data_id)
      });
      this.multipleSelection = data_ids;
      this.exportFileProps.data_ids = data_ids;
      this.setFileStorageStatusProps.file_ids = data_ids;
    },
    scan_check_file_list(){
      this.formInline.scan = 1
      collection_file(this.formInline).then(res=>{
        this.$notify({
        title: this.$t('sceanrioBank.success'),
        message: this.$t('new.Scan_succeeded'),
        type: 'success'
        });
        delete this.formInline.scan;
        for (const [key, value] of Object.entries(this.source_system_annotate)) {
          if(value == 0){
            delete this.source_system_annotate[key]
          }
        }
        console.log(this.source_system_annotate,'this.source_system_annotate')
        this.fileList = res.results
      })
    },
    deleteconfirm(){
      if(this.radio == 2){
        this.$confirm(this.$t('new.deleteFiles'), this.$t('new.Tips'), {
        confirmButtonText: this.$t('new.confirm'),
        cancelButtonText: this.$t('new.Cancel'),
        type: 'warning'
        }).then(() => {
          delete_files({data_ids:this.multipleSelection,delete_way:this.radio}).then(res=>{
            this.$notify({
            title: this.$t('sceanrioBank.success'),
            message: this.$t('new.successfulDelete'),
            type: 'success'
            });
            this.getFIleList('delete')
            this.dialogVisible = false
          }).catch((err) => {
            console.log(err,'errerrerr')
            this.$message({
                type: 'warning',
                message: err.error_message == 'no delete permission'?this.$t('new.no_delete_permission'):this.$t('new.undelete')
            });
          });
        })
      }else{
        delete_files({data_ids:this.multipleSelection,delete_way:this.radio}).then(res=>{
          this.$notify({
            title: this.$t('sceanrioBank.success'),
            message: this.$t('new.successfulDelete'),
            type: 'success'
          })
          this.getFIleList('delete')
          this.dialogVisible = false
        }).catch((err) => {
            console.log(err,'errerrerr')
            this.$message({
                type: 'warning',
                message: err.error_message == 'no delete permission'?this.$t('new.no_delete_permission'):this.$t('new.undelete')
            });
        });
      }
    },
    deleteFileList(){
      if(this.multipleSelection.length > 0){
        this.dialogVisible = true
      }else{
        this.$notify({
        title: this.$t('new.No_files_selected_for_deletion'),
        message: this.$t('cutIn.warning'),
        type: 'warning'
        });
      }
    },
    reduction(){
      this.ruleForm = {
        area:this.labelData.area,
        route:this.labelData.route,
        vehicle_id:this.labelData.vehicle_id,
        device_combination_id:this.labelData.device_combination_id,
        driver:this.labelData.driver,
        data_source_type:this.labelData.data_source_type,
        recorder:this.labelData.recorder,
        starttime:this.labelData.starttime,
        endtime:this.labelData.endtime,
        file_root_directory:this.labelData.file_root_directory,
        date:[this.labelData.starttime,this.labelData.endtime],
        trip_name:this.labelData.trip_name,
        names:this.labelData.names,
        ids:this.labelData.ids
      }
      this.$forceUpdate()
    },
    selectChanged(){
      this.$forceUpdate()
    },
    editTripInfo(){
      this.editName='保存编辑'
      this.editType='success'
      this.isEidet = true
      getArea().then(res=>{
        this.Area = res.message
        this.getAreaListedit(this.ruleForm.area)
        // this.$forceUpdate()
      })
    },
    editTripStorageStatus(){
      trip_info(parseInt(this.$route.params.id)).then(res=>{
        this.map_url = res.map_url
        this.cameraVideoProps.src = res.camera_video_url
        this.lidarVideoProps.src = res.lidar_video_url
        this.storage_status={
          storage_status_online:res.storage_status_online,
          storage_status_half_online:res.storage_status_half_online,
          storage_status_offline:res.storage_status_offline
        }
        this.storage_path={
          path_prefix_online:res.path_prefix_online,
          path_prefix_half_online:res.path_prefix_half_online,
          path_prefix_offline:res.path_prefix_offline
        }
        this.labelData = res

        let ids = []
        let names = []
        res.environment_scene_tree_ids.forEach((item,index)=>{
          ids.push(item.id)
          names.push(this.lang == 'zh'?item.name:item.code_name)
        })
        this.labelData.ids = ids
        this.labelData.names = names
        this.hasURL(res)
        this.getFIleList()
      })
    },
    editTripInfoOk(){
      this.editName='编辑 Trip'
      this.editType='primary'
      console.log(this.ruleForm,'this.ruleForm')
      this.ruleForm.environment_scene_tree_ids = this.labelData.ids
      trip_update(this.ruleForm,parseInt(this.$route.params.id)).then(res=>{
        this.$notify({
          title: this.$t('sceanrioBank.success'),
          message: this.$t('new.Editsucceeded'),
          type: 'success'
        });
        this.isEidet = false
        trip_info(parseInt(this.$route.params.id)).then(res=>{
          this.map_url = res.map_url
          this.cameraVideoProps.src = res.camera_video_url
          this.lidarVideoProps.src = res.lidar_video_url
          this.storage_status={
            storage_status_online:res.storage_status_online,
            storage_status_half_online:res.storage_status_half_online,
            storage_status_offline:res.storage_status_offline
          }
          this.storage_path={
            path_prefix_online:res.path_prefix_online,
            path_prefix_half_online:res.path_prefix_half_online,
            path_prefix_offline:res.path_prefix_offline
          }
          this.labelData = res
          let ids = []
          let names = []
          res.environment_scene_tree_ids.forEach((item,index)=>{
            ids.push(item.id)
            names.push(this.lang == 'zh'?item.name:item.code_name)
          })
          this.labelData.ids = ids
          this.labelData.names = names
          this.hasURL(res)
        })
      }).catch((err)=>{
        this.$notify({
          title: this.$t('cutIn.warning'),
          message: err.error_message=='trip_name This field may not be blank.'?
            this.$t('new.Name_cannot_be_empty'):err.error_message.indexOf('already exists') !== -1?
            this.$t('new.Duplicatename'):err.error_message,
          type: 'warning'
        });
      })
    },
    closeSelectedTag(view) {
      this.$store.dispatch('tagsView/delView', this.$route).then(({ visitedViews }) => {})
    },
    onCopy: function (e) {
      console.log(e)
      this.$notify({
        title: this.$t('sceanrioBank.success'),
        message: this.$t('new.Path_copied_successfully')+e.text,
        type: 'success'
      });
    },
    onError: function (e) {
      this.$notify.error({
        title: this.$t('new.error'),
        message: this.$t('new.Path_copy_failed')
      });
    },
    getAreaListedit(area){
      let self = this
      this.Area.forEach(item=>{
        if(item.area_id == area){
          inPlanSelectRoute(item.area_name).then(res=>{
            self.routes = res.message
            self.ruleForm.route = self.ruleForm.route
          }).catch(err=>{
            console.log(err)
          })
        }
      })
    },
    getAreaList(area){
      let self = this
      this.Area.forEach(item=>{
        if(item.area_id == area){
          inPlanSelectRoute(item.area_name).then(res=>{
            self.routes = res.message
            self.ruleForm.route = null
          }).catch(err=>{
            console.log(err)
          })
        }
      })
    },
    tripDelete(){
      this.$confirm(this.$t('new.deleteTirpMessage'), this.$t('new.Tips'), {
        confirmButtonText: this.$t('new.confirm'),
        cancelButtonText: this.$t('new.Cancel'),
        type: 'warning'
      }).then(() => {
        let params={
          ids:[this.$route.params.id]
        }
        trip_delete(params).then(res=>{
          this.$message({
            type: 'success',
            message: this.$t('new.Deletionsucceeded')
          });
          // this.getTripList()
          this.closeSelectedTag()
          this.$router.push('/FileManage/collectionTrip')
          // location.reload()
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: this.$t('new.undelete')
        });
      });
    },
    handleSizeChange(val) {
      this.formInline.limit = val
      this.tableHeight = 67 * (val+1)
      this.getFIleList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.formInline.offset = (val-1)*this.formInline.limit
      this.getFIleList()
    },
    gettopicInfo(row){
      if(row.topic_count == 0){
        this.$message({
          message:this.$t('new.Content_information_is_empty'),
          type: 'warning'
        });
      }else if(row.topic_count>0){
        this.topicInfoProps.dialogVisible = true
        this.topicInfoProps.row = row
        this.topicInfoProps.datauri = row.datauri
      }
    },
    formatSeconds(value) {
      var theTime = parseInt(value);// 需要转换的时间秒
      var theTime1 = 0;// 分
      var theTime2 = 0;// 小时
      var theTime3 = 0;// 天
      if(theTime > 60) {
        theTime1 = parseInt(theTime/60);
        theTime = parseInt(theTime%60);
        if(theTime1 > 60) {
        theTime2 = parseInt(theTime1/60);
        theTime1 = parseInt(theTime1%60);
        if(theTime2 > 24){
          //大于24小时
          theTime3 = parseInt(theTime2/24);
          theTime2 = parseInt(theTime2%24);
        }
        }
      }
      var result = '';
      if(theTime > 0){
        result = ""+parseInt(theTime)+"s";
      }
      if(theTime1 > 0) {
        result = ""+parseInt(theTime1)+"min"+result;
      }
      if(theTime2 > 0) {
        result = ""+parseInt(theTime2)+"h"+result;
      }
      if(theTime3 > 0) {
        result = ""+parseInt(theTime3)+"day"+result;
      }
      return result;
    }
  }
}
</script>

<style lang="scss">
#tripInfo{
  padding: 10px;
  .el-table .warning-row {
    background: #F56C6C;
    .cell{
      color:#ffffff!important
    }
  }
  .el-table tbody tr:hover > td {
      background-color: transparent;
  }
  .gr_class{
    color:#67C23A
  }
  .blue_class{
    color:#409EFF
  }
  .or_class{
    color:#E6A23C
  }
  .red_class{
    color:#F56C6C
  }
  .map_url_is_null{
    width: 100%;
    height: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 500;
  }
 .sensor{
  .el-radio-button__inner{
    font-size: 12px!important;
    background: rgba($color: #9faab4, $alpha: .8)!important;
    box-shadow: -1px 0 0 0 #c8c9ca;
    -webkit-box-shadow: -1px 0 0 0 #c8c9ca;
    color: #e7e9eb;
    border-color: #c8c9ca;
    font-weight: 400;
  }
  .el-radio-button__inner:hover{
    background: rgba($color: #13ce66, $alpha: .5) !important;
    box-shadow: -1px 0 0 0 #c8c9ca;
    -webkit-box-shadow: -1px 0 0 0 #c8c9ca;
    color: #e7e9eb;
    border-color: #c8c9ca;
    font-weight: 600;
  }
  .el-radio-button__orig-radio:checked+.el-radio-button__inner{
    background: #13ce66!important;
    // box-shadow: -1px 0 0 0 #14d614;
    color: #fff;
    border-color: #c8c9ca;
    font-weight: 500;
  }
 }

  // .el-table:hover{
  //   background: #F56C6C!important;
  // }
  // .warning-row:hover{
  //   background: #F56C6C!important;
  //   .cell{
  //     color:#000000!important
  //   }
  // }
  // .hover-row{
  //   background:#F56C6C!important;
  //   color:#000000!important;
  // }
  .el-descriptions__table{
    width: 80%!important;
  }
  .el-descriptions-item__cell{
    width: 150px!important;
  }
  .pathSelect{
    width: 100%;
    padding: 10px 0;
    margin: 5px 0;
    // border-bottom: 1px solid #e6ebf5;
  }
}
</style>
