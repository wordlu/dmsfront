<template>
  <div id="algorithmPerceptionToPerform">
    <!-- kpi及算法 -->
    <!-- 查询 -->
    <div class="seacch">
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <!-- 查询 -->
          <span>{{$t('KPI_management.search')}}</span>
        </div>
        <!-- 查询集合 -->
        <el-form ref="search_params" :model="search_params" label-width="140px">
          <el-row :gutter="0">
            <!-- 集合任务ID -->
            <el-col :span="6">
              <el-form-item :label="$t('KPI_management.setTaskId')">
                <el-input size="mini" v-model="search_params.computing_task_id"></el-input>
              </el-form-item>
            </el-col>
            <!-- 训练任务ID -->
            <el-col :span="6">
              <el-form-item  :label="$store.getters.language === 'zh'?'训练任务ID':'Training task ID'">
                <el-input size="mini" v-model="search_params.training_task_id"></el-input>
              </el-form-item>
            </el-col>
            <!-- 日期 -->
            <el-col :span="5">
                <el-form-item :label="$store.getters.language === 'zh'?'集合任务创建时间':'Set task creation time'">
                  <!-- clearable -->
                  <el-date-picker
                    v-model="search_params.twodate"
                    type="daterange"
                    clearable
                    align="right"
                    unlink-panels
                    range-separator="-"
                    :start-placeholder="$store.getters.language === 'zh'?'最早时间':'Earliest time'"
                    :end-placeholder="$store.getters.language === 'zh'?'最晚时间':'Latest time'"
                    format="yyyy-MM-dd"
                    value-format="yyyy-MM-dd"
                    :picker-options="$store.getters.language === 'zh'?pickerOptions:pickerOptions_en">
                  </el-date-picker>
                </el-form-item>
              </el-col>

          </el-row>
          <!-- 查询集合按钮 -->
          <el-form-item id="searchPosition">
            <el-button type="primary" size="mini" @click="get_perception_set_tasks_list()">{{$t('KPI_management.Query_scenario')}}</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>

    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('KPI_management.AlgorithmExecutionOfPreceptionDataset')}}</span>
      </div>
      <!-- 新增任务 -->
      <el-button type="primary" @click="openCreateBox" size="mini" style="margin-bottom:10px">
          <!-- {{ $t('KPI_management.addTask')}} -->
          {{$t('KPI_management.CreateTask')}}
      </el-button>
      <el-button type="success" size="mini" @click="openResultComparison('keyIndicators')" >{{$t('KPI_management.IndexComparison')}}</el-button>
      <el-button type="success" size="mini" @click="openResultComparison('objList')" >{{$t('KPI_management.objectsComparison')}}</el-button>
      <!-- 列表 -->
      <div>
        <el-table :data="tableData" row-key="computing_task_id" :span-method="arraySpanMethod" border style="width: 100%" lazy
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          :header-row-style="{height:'38px'}" ref="singleTable" :load="load"  :row-class-name="tableRowClassName"
          :tree-props="{children: 'children', hasChildren: 'hasChildren'}" @selection-change="handleSelectionChange">
          <el-table-column type="selection" :selectable="performSelect" idth="55">
          </el-table-column>
          <el-table-column prop="computing_task_id" :label="$t('KPI_management.taskID')" width="80" align="center">
          </el-table-column>
          <el-table-column :prop="($store.getters.language == 'en')? 'task_status':'task_status_cn'" :label="$t('KPI_management.status')" width="80" align="center">
          </el-table-column>
          <el-table-column prop="algorithm_name" :label="$t('KPI_management.PerceptionScene')"  width="80"  align="center">
            <template slot-scope="scope">
              <!-- 子任务显示 -->
              <div>
                <span v-if="scope.row.perception_scene_id">
                  id:{{scope.row.perception_scene_id}}<br />
                </span>
                <span v-if="scope.row.data_file_tags">
                  <!-- {{scope.row.data_file_tags}} -->
                  {{ $store.getters.language === 'zh'?scope.row.data_file_tags_cn:scope.row.data_file_tags}}
                </span>
              </div>

              <!-- 父任务显示 使用 kpi_task_count判定为父任务-->
              <div v-if="scope.row.kpi_task_count">
                <el-row>
                  <!-- 算法 集合-->
                  <el-col :span="8">
                    <span>
                      {{$t('KPI_management.Algorithm')}}:{{scope.row.algorithm_name}}<br />
                      {{$t('KPI_management.dataSet')}}:{{scope.row.perception_set_name}}
                    </span>

                  </el-col>
                  <!--2、算法执行 kpi评测  -->
                  <el-col :span="8">
                    <span>
                      <!-- 算法执行 -->
                      {{$t('KPI_management.AlgorithmExecution')}}:<span class="red">{{scope.row.algorithm_task_count.exception_count}}</span>/<span
                        class="green">{{scope.row.algorithm_task_count.finished_count}}</span>/<span
                        class="Processing">{{scope.row.algorithm_task_count.processing_count}}</span>/<span
                        class="blue">{{scope.row.algorithm_task_count.created_count+scope.row.algorithm_task_count.canceled_count}}</span><br />
                      <!-- kpi测评 -->
                      {{$t('KPI_management.KPIExecution')}}:<span class="red">{{scope.row.kpi_task_count.exception_count}}</span>/<span
                        class="green">{{scope.row.kpi_task_count.finished_count}}</span>/<span
                        class="Processing">{{scope.row.kpi_task_count.processing_count}}</span>/<span
                        class="blue">{{scope.row.kpi_task_count.created_count+scope.row.kpi_task_count.canceled_count}}</span>
                    </span>
                  </el-col>
                  <!--3 开始时间耗时 -->
                  <el-col :span="8">
                    <div
                      :class="{Exception:(scope.row.task_status=='Exception'),Finished:(scope.row.task_status=='Finished'),Processing:(scope.row.task_status=='Processing')}">
                      {{ ($store.getters.language == 'en')? scope.row.task_status:scope.row.task_status_cn}} {{$t('KPI_management.Takes')}}
                      {{(scope.row.computing_time_s)?(scope.row.computing_time_s):$t('KPI_management.NoData') }}<span
                        v-if="scope.row.computing_time_s">s</span>
                        <el-button @click="DownloadAllLog(scope.row)" type="text" size="small">
                            {{$t('KPI_management.download')}} log
                          </el-button>
                    </div>
                    {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.start_time)) }}
                  </el-col>

                  <!-- 4、强制终止 -->
                  <!-- <el-col :span="4">
                    <el-button v-if="(scope.row.task_status=='Created'||scope.row.task_status=='Processing')"
                      @click="Forced(scope.row)" type="danger" size="mini">{{$t('sceanrioBank.exit')}}</el-button>
                  </el-col> -->
                </el-row>
              </div>

            </template>
          </el-table-column>
          <!-- 容量 帧数 时长 -->
          <el-table-column :label="$t('sceanrioBank.startTime')" width="80" align="center">
            <template slot-scope="scope" v-if="scope.row.algorithm_status">
              <span v-if="scope.row.perception_scene_id">
                {{$t('KPI_management.Frames')}}:{{scope.row.data_file_frame_count}}<br />
              </span>
              <span v-if="scope.row.data_file_tags">
                {{$t('sceanrioBank.duration')}}(s)：{{scope.row.data_file_duration_s}}
              </span>
            </template>
          </el-table-column>

          <el-table-column :label="$t('sceanrioBank.file')" align="center" min-width=“200”>
            <template slot-scope="scope" v-if="scope.row.algorithm_status">
              <span v-if="scope.row.true_value_file_path">
                GT:{{scope.row.true_value_file_path}}
                <a v-clipboard:copy="scope.row.true_value_file_path" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a> <br />
              </span>
              <span v-if="scope.row.data_file_path">
                DUT:{{scope.row.data_file_path}}
                <a v-clipboard:copy="scope.row.data_file_path" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a> <br />
              </span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('KPI_management.Algorithm_execution_status')" width="170" align="center">
            <template slot-scope="scope" v-if="scope.row.algorithm_status">
              <div v-if="scope.row.algorithm_status_cn">
                <div
                  :class="{Exception:(scope.row.algorithm_status=='Exception'),Finished:(scope.row.algorithm_status=='Finished'),Processing:(scope.row.algorithm_status=='Processing')}">
                  {{ ($store.getters.language == 'zh')?scope.row.algorithm_status_cn:scope.row.algorithm_status }} {{$t('KPI_management.Takes')}}
                  {{scope.row.algorithm_computing_time_s?(scope.row.algorithm_computing_time_s.toFixed(2)):($store.getters.language === 'zh'?'暂无数据':'no data') }}s
                </div>
                {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.algorithm_start_time)) }}

                <!-- 下载算法结果  已完成-->
                <div v-if="scope.row.algorithm_status=='Finished'">
                  <!-- 下载算法文件 -->
                  <el-button @click="DownloadFile(scope.row)" type="text" size="small">
                    <!-- 在线查看 -->
                    <!-- {{ $t('KPI_management.ReadOnline')}} -->
                    {{$t('KPI_management.Download_algorithm_results')}} (.bag)
                  </el-button>
                </div>
                <!-- 算法执行 下载log 异常  -->
                <div v-if="(scope.row.algorithm_status=='Exception')||!(scope.row.data_file_path)">
                  <el-button @click="DownloadLog(scope.row)" type="text" size="small">
                    <!-- 在线查看 -->
                    <!-- {{ $t('KPI_management.ReadOnline')}} -->
                    {{$t('KPI_management.download')}} log
                  </el-button>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column :label="$t('KPI_management.KPI_evaluation_status')" width="170" align="center">
            <template slot-scope="scope" v-if="scope.row.kpi_info">
              <div
                :class="{Exception:(scope.row.kpi_info.status=='Exception'),Finished:(scope.row.kpi_info.status=='Finished'),Processing:(scope.row.kpi_info.status=='Processing')}">
                <!-- {{ ($store.getters.language == 'en')? scope.row.kpi_info.status
                : (scope.row.kpi_info.status=='Exception' ? "异常"
                : (scope.row.kpi_info.status=='Processing'? "进行中"
                : (scope.row.kpi_info.status=='Finished' ? "完成"
                : scope.row.kpi_info.status))) }}  -->
                {{ ($store.getters.language == 'en')? scope.row.kpi_info.status:scope.row.kpi_info.status_cn}}
                {{$t('KPI_management.Takes')}}
                {{(scope.row.kpi_info.computing_time_s)?(scope.row.kpi_info.computing_time_s.toFixed(2)):$t('KPI_management.NoData')}}
                <span v-if="scope.row.kpi_info.computing_time_s">s</span>
              </div>
              {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.kpi_info.start_time)) }}
              <!-- 下载算法结果  已完成 v-if="scope.row.kpi_info.report_add=='Finished'"-->
              <div>
                <el-button v-if="scope.row.kpi_info.report_add&&scope.row.kpi_info.status == 'Finished'"
                  @click="openPdf(scope.row.kpi_info)" type="text" size="small">
                  <!-- 在线查看 -->
                  <!-- {{ $t('KPI_management.ReadOnline')}} -->
                  {{$t('KPI_management.View_kpi_results')}}.pdf
                </el-button>
              </div>
              <!-- kpi测评 下载log 异常  -->
              <div v-if="(scope.row.kpi_info.status=='Exception')||!(scope.row.kpi_info.report_add)">
                <!-- 下载log -->
                <el-button @click="DownloadLog2(scope.row)" type="text" size="small">
                  <!-- 在线查看 -->
                  <!-- {{ $t('KPI_management.ReadOnline')}} -->
                  {{$t('KPI_management.download')}} log
                </el-button>
              </div>
            </template>
          </el-table-column>
          <el-table-column :label="$store.getters.language === 'zh'?'生成DUT视频':'Generate DUT video'" width="170" align="center">
            <template slot-scope="scope" v-if="scope.row.generate_video_status">
              <div v-if="scope.row.generate_video_status_cn">
                <div
                  :class="{Exception:(scope.row.generate_video_status=='Exception'),Finished:(scope.row.generate_video_status=='Finished'),Processing:(scope.row.generate_video_status=='Processing')}">
                  {{ ($store.getters.language == 'zh')?scope.row.generate_video_status_cn:scope.row.generate_video_status }} {{$t('KPI_management.Takes')}}
                  <!-- {{scope.row.generate_video_computing_time_s }}s -->
                  {{(scope.row.generate_video_computing_time_s)?(scope.row.generate_video_computing_time_s.toFixed(2)):$t('KPI_management.NoData')}}s
                </div>
                {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.generate_video_start_time)) }}

                <!-- 下载算法结果  已完成-->
                <div v-if="scope.row.generate_video_status=='Finished'">
                  <!-- 下载DUT视频文件 -->
                  <el-button @click="DownloadFileMp4(scope.row)" type="text" size="small">
                    {{$store.getters.language === 'zh'?'查看DUT视频':'Check out the DUT video'}} (.mp4)
                  </el-button>
                </div>
                <!-- dut 下载log 异常  -->
                <div v-if="(scope.row.generate_video_status=='Exception')||!(scope.row.data_file_path)">
                  <el-button @click="DownloadLogDut(scope.row)" type="text" size="small">
                    {{$t('KPI_management.download')}} log
                  </el-button>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column :label="$store.getters.language === 'zh'?'KPI结果汇总':'KPI result summary'" width="170" align="center">
            <template slot-scope="scope">
              <!-- 父任务显示 使用 kpi_task_count判定为父任务-->
              <div v-if="((scope.row.merge_kpi_status)&&(!scope.row.ischildren))">
                <div
                      :class="{Exception:(scope.row.merge_kpi_status=='Exception'),Finished:(scope.row.merge_kpi_status=='Finished'),Processing:(scope.row.merge_kpi_status=='Processing')}">
                      {{ ($store.getters.language == 'en')? scope.row.merge_kpi_status:scope.row.merge_kpi_status_cn}} {{$t('KPI_management.Takes')}}
                      {{(scope.row.merge_kpi_computing_time_s)?(scope.row.merge_kpi_computing_time_s):$t('KPI_management.NoData') }}<span
                        v-if="scope.row.computing_time_s">s</span>
                    </div>
                    {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.merge_kpi_start_time)) }}
              </div>
              <div v-else>
                <span  v-if="!scope.row.ischildren"> {{$store.getters.language === 'zh'?'未开始':'created'}}</span>

              </div>
            </template>
          </el-table-column>
          <el-table-column :label="$store.getters.language === 'zh'?'分析报告计算':'Analysis report calculation'" width="170" align="center">
            <template slot-scope="scope">

              <div v-if="(scope.row.analyse_kpi_status)">
                <div
                      :class="{Exception:(scope.row.analyse_kpi_status=='Exception'),Finished:(scope.row.analyse_kpi_status=='Finished'),Processing:(scope.row.analyse_kpi_status=='Processing')}">
                      {{ ($store.getters.language == 'en')? scope.row.analyse_kpi_status:scope.row.analyse_kpi_status_cn}} {{$t('KPI_management.Takes')}}
                      {{(scope.row.analyse_kpi_computing_time_s)?(scope.row.analyse_kpi_computing_time_s):$t('KPI_management.NoData') }}<span
                        v-if="scope.row.analyse_kpi_computing_time_s">s</span>
                    </div>
                    {{$t('sceanrioBank.startTime')}}：{{ time(new Date(scope.row.analyse_kpi_start_time)) }}
              </div>
              <div v-else>
                <span  v-if="!scope.row.ischildren"> {{$store.getters.language === 'zh'?'未开始':'created'}}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column :label="$store.getters.language === 'zh'?'操作':'Operation'" width="170" align="center">
            <template slot-scope="scope">
              <!-- 父任务显示 使用 kpi_task_count判定为父任务-->
              <div v-if="scope.row.kpi_task_count">
                  <!-- 强制终止 -->
                    <el-button v-if="(scope.row.task_status=='Created'||scope.row.task_status=='Processing')"
                      @click="Forced(scope.row)" type="danger" size="mini">{{$t('sceanrioBank.exit')}}</el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
        <!-- 页码 -->
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[50]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
      <!-- 列表 -->
      <div>
        <el-dialog
          :title="$t('KPI_management.CreateTask')"
          :visible.sync="createTask.dialogVisible"
          width="650px"
          :before-close="handleClose"
          >
          <!-- <span></span> -->
          <!-- 表单 -->
          <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm" style="width: 600px">
            <el-form-item :label="$t('KPI_management.Algorithm')" prop="algorithm_id" >
              <el-select v-model="ruleForm.algorithm_id" style="width:480px">
                <el-option v-for="item in Algorithms_list_Data" :key="item.id" :label="item.name_version" :value="item.id">  </el-option>
              </el-select>
            </el-form-item>
            <!--  -->
            <el-form-item :label="$t('KPI_management.setName')" prop="perception_set_id">
              <el-select v-model="ruleForm.perception_set_id" style="width:480px">
                <el-option v-for="item in PerceptionCollection_list_Data" :key="item.id" :label="item.set_name" :value="item.id">  </el-option>
              </el-select>
              <!-- <el-input  v-model="ruleForm.PerceptionCollection"></el-input> -->
            </el-form-item>

          </el-form>
          <!-- 表单结束 -->
          <span slot="footer" class="dialog-footer">
            <el-button @click="closeDialog()">{{$t('KPI_management.cancel')}}</el-button>
            <el-button type="primary"  @click="submitForm('ruleForm')">{{$t('KPI_management.create')}}</el-button>
          </span>
        </el-dialog>
      </div>
    </el-card>
    <keyIndicatorsVue :keyIndicatorsProps="keyIndicatorsProps" v-if="keyIndicatorsProps.dialogVisible"/>
    <objListVue :objListProps="objListProps"  v-if="objListProps.dialogVisible"/>
  </div>
</template>

<script>
import {  algorithms_list , algorithm_exec_tasks_create , obj_List,perception_set_tasks_list ,perception_set_tasks_sub_tasks,perception_simple_list,perception_set_tasks_create,perception_set_tasks_kill_task,get_kpi_log_path } from '@/api/kpi.js'
import moment from "moment"; //引入moment时间处理方法
// moment.locale("zh-cn");
// 长时间
export const time = function (value, formater = "YYYY-MM-DD HH:mm:ss") {
  return moment(value).format(formater);
};

//结果对比-主要指标
import keyIndicatorsVue from '../components/keyIndicators.vue'
//结果对比-物体列表
import objListVue from '../components/objList.vue'

export default {
  components: { keyIndicatorsVue , objListVue },
  data() {
    return {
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
      PerceptionCollection_list_Data:[],//选中的感知集合
      tableHeight: (window.innerHeight - 30 - 180 - 49 - 20 - 32 - 86) < 400 ? 400 : window.innerHeight - 30 - 180 - 49 - 20 - 32 - 86,
      // tableHeight: window.innerHeight - 195, //表格高度
      currentPage: 1,
      pageSize: 50,
      total: 0,
      createTask: {
        dialogVisible: false
        // dialogVisible: true,
      },
      keyIndicatorsProps: {
        dialogVisible: false
      },
      objListProps: {
        dialogVisible: false
      },
      multipleSelection: [],
      tableData: [

      ],
      Algorithms_list_Data: [],//算法列表
      // 新建任务表单
      ruleForm: {
        algorithm_id: '',//算法id
        PerceptionCollection: '',//感知集合

      },
      //新建任务 规则 1、算法 2、感知集合
      rules: {
        algorithm_id: [
          { required: true, message: this.$t('KPI_management.Please_select_an_algorithm'), trigger: 'change' }
        ],
        perception_set_id: [
          { required: true, message: this.$t('KPI_management.Please_enter_the_set_name'), trigger: 'blur' },
          // { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
        ],
      },
      search_params:{
        twodate:[]
      }//搜索
    }
  },
  created() {
   // 查询所有感知集合KPI算法执行任务
    this.get_perception_set_tasks_list()
  },
  mounted(){
    this.$nextTick(() => {
      this.$refs.singleTable.doLayout();// 解决表格错位
    });
  },
  methods: {
    // 是否可勾选
    performSelect(row){
      if(row.ischildren){
            return true  //可勾选
        }else{
            return false  //不可勾选
        }

    },
    tableRowClassName({row, rowIndex}) {
      if (row.hasChildren) {
        return 'isparents';
      }else{
        return 'ischildren';
      }
    },
     // 懒加载 针对打开子任务
    load(tree, treeNode, resolve) {
      perception_set_tasks_sub_tasks(tree.computing_task_id).then(res=>{
        console.log(res,'111');
        res.sub_tasks.forEach((item)=>{
          item.ischildren = true
        })

        resolve(res.sub_tasks)
      }).catch(err=>{
        console.log(err)
      })
    },
     // 查询所有感知集合KPI算法执行任务
    get_perception_set_tasks_list(){
      // 计算页码
      let data={
        offset:(this.currentPage-1)*(this.pageSize),
        limit:this.pageSize,
      }
      if (this.search_params.twodate&&this.search_params.twodate[0]) {
        data.ct_time_after=this.search_params.twodate[0]||undefined//开始
        data.ct_time_before=this.search_params.twodate[1]||undefined//结束时间
      }

      const mergedObj = Object.assign(data, this.search_params);
      mergedObj.twodate = undefined
      // 请求list
      perception_set_tasks_list(mergedObj).then(res=>{
        // 查询所有感知集合KPI算法执行任务
        res.results.forEach(item => {
          item.hasChildren = true
          item.children = []
          item.node = 1
        });
        this.total = res.count
        this.tableData = res.results


      })
    },
    //感知集合列表
    get_perception_simple_list(){
      perception_simple_list().then(res=>{
        // console.log(res);
        // return
        this.PerceptionCollection_list_Data = res.results
      })
    },


    // 合并单元格
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      // console.log('合并单元格');
      if (columnIndex === 3) {
        if(row.hasChildren){
          return [1,6];
        }
      }else if(columnIndex === 4 || columnIndex === 5|| columnIndex === 6|| columnIndex === 7|| columnIndex === 8){
        if(row.hasChildren){
          return [0,0];
        }
      }


    },
    handleSelectionChange(val) {
      if(val.hasChildren){
        return
      }
      this.multipleSelection = val;
    },
    //打开结果对比界面
    openResultComparison(type){
      if(this.multipleSelection.length!==0){
        let ids = [],isNull=[]
        this.keyIndicatorsProps.taskIDs = []
        this.objListProps.taskIDs = []
        for(let i=0;i<this.multipleSelection.length;i++){
          this.keyIndicatorsProps.taskIDs.push({
            kpi_task_id:this.multipleSelection[i].kpi_info.kpi_task_id,
            perception_set_task_id:this.multipleSelection[i].computing_task_id
          })

          this.objListProps.taskIDs.push({
            kpi_task_id:this.multipleSelection[i].kpi_info.kpi_task_id,
            perception_set_task_id:this.multipleSelection[i].computing_task_id
          })
        }
        this.multipleSelection.forEach(item => {
          if(item.kpi_info == null||item.kpi_info.kpi_task_id == null){
            isNull.push(item.computing_task_id)
            // isNull.push(item.kpi_info.kpi_task_idkpi_task_id)
          }else{
            ids.push(item.kpi_info.kpi_task_id)
          }
          // ids.push(item.kpi_id)

        });
        if( isNull.length!== 0){
          this.$confirm(`${this.$t('KPI_management.taskID')} ${isNull} ${this.$t('KPI_management.has_not_been_completed_an_the_results_cannot_be_compared_temporarily')}`, this.$t('KPI_management.Tips'), {
            confirmButtonText: this.$t('KPI_management.confirm'),
            showCancelButton:true,
            type: 'warning'
          })
        }else{
          if(type == 'keyIndicators'){
            this.keyIndicatorsProps.ids = ids
            this.keyIndicatorsProps.dialogVisible = true
          }else{
            obj_List({
              size:50,
              page:1,
              kpi_task_id:ids
            }).then(res=>{
              this.objListProps.ids = ids
              this.objListProps.dut_attrs = res.dut_attrs
              this.objListProps.res = res
              this.objListProps.dialogVisible = true
            }).catch((err=>{
              this.$message({
                message:this.$store.getters.language == 'zh' ?err.error_message_cn||err.error_message:err.error_message,
                type: 'warning'
              });
            }))
          }
        }
      }else{
        this.$confirm(this.$t('KPI_management.No_task_to_compare_is_selected'), this.$t('KPI_management.Tips'), {
          confirmButtonText: this.$t('KPI_management.confirm'),
          showCancelButton:false,
          type: 'warning'
        })
      }
    },
    // 创建任务 dialog
    openCreateBox() {
      this.createTask.dialogVisible = true
      this.getAlgorithms_list()//获取算法列表
      this.get_perception_simple_list() //感知集合列表
    },
    // getlist
    getList() {
      this.get_perception_set_tasks_list()
    },
    // 获取算法列表
    getAlgorithms_list() {
      algorithms_list().then(res => {
        // return
        // this.total = res.count
        this.Algorithms_list_Data = res.results
      }).catch(err => {
        console.log(err)
      })
    },
    //
    // 新建kpi集合算法
    get_perception_set_tasks_create(){
      perception_set_tasks_create(this.ruleForm).then(res => {
        // console.log(res,'创建');
        // return
        // this.total = res.count
        // this.Algorithms_list_Data = res.results
        this.$message({
          message: this.$t('KPI_management.createdSuccessfully'),
          type: 'success'
        });
        this.closeDialog()
        this.getList()
      }).catch(err => {
        let tips =''
          if (this.$store.getters.language =='en') {
            tips = err.error_message

          }else{
            tips = err.error_message_cn
          }
        this.$message({
          message: tips,
          type: 'error'
        });
      })

    },
    addAlgorithm_exec_tasks(){

      algorithm_exec_tasks_create(this.ruleForm).then(res => {
        // console.log(res,'创建');
        // return
        // this.total = res.count
        // this.Algorithms_list_Data = res.results
        this.$message({
          message: this.$t('KPI_management.createdSuccessfully'),
          type: 'success'
        });
        this.closeDialog()
        this.getList()
      }).catch(err => {
        let tips =''
        console.log(err,'err');
          if (this.$store.getters.language =='en') {
            tips = err.error_message

          }else{
            tips = err.error_message_cn
          }
        this.$message({
          message: tips,
          type: 'error'
        });
      })
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      console.log( this.currentPage);
      this.getList()
    },
    handleClose(done) {
        this.$confirm(this.$t('Labelling.Confirmclosing'))
          .then(_ => {
            done();
            this.closeDialog()

          })
          .catch(_ => {});
    },
    // 提交表单
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 新建任务
          this.get_perception_set_tasks_create()
          // alert('创建')


        } else {
          // console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    closeDialog(){
      this.createTask.dialogVisible = false
      this.resetForm('ruleForm')
    },
    //打开pdf
    openPdf(row) {
      let report_add
      if(process.env.VUE_APP_BASE_API == '/site1' || process.env.VUE_APP_BASE_API == '/site2'){
        report_add = process.env.VUE_APP_BASE_API+'/'+row.report_add
      }else{
        report_add = '/'+row.report_add
      }
      
      window.open(report_add, '_blank');
      return
    },
    // bag文件下载
    DownloadFile(row) {
      // algorithm_result_path
      // pdf文件名
      let name = row.computing_task_id+'.bag'
      // console.log(row);
      // arr = row.algorithm_result_path.split('/');
      //

      let report_add
      if(process.env.VUE_APP_BASE_API == '/site1' || process.env.VUE_APP_BASE_API == '/site2'){
        report_add = process.env.VUE_APP_BASE_API+'/' +row.algorithm_result_path
      }else{
        report_add = '/'+row.algorithm_result_path
      }

      console.log(report_add);
      // window.open(report_add)
      // return
      const a = document.createElement('a')
      // 这里是将url转成blob地址，
      fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
        a.href = URL.createObjectURL(blob)
        a.download = name || '' // 下载文件的名字
        document.body.appendChild(a)
        a.click()
      })
    },
    DownloadFileMp4(row) {
      console.log(row,'mp4');
      let name = row.computing_task_id+'dut.mp4'
      let report_add
      if(process.env.VUE_APP_BASE_API == '/site1' || process.env.VUE_APP_BASE_API == '/site2'){
        report_add = process.env.VUE_APP_BASE_API+'/' +row.generate_video_path
      }else{
        report_add = '/'+row.generate_video_path
      }
      // console.log(process.env.VUE_APP_BASE_API,'process.env.VUE_APP_BASE_API')
      console.log(report_add);
      // window.open(report_add)
      // return
      const a = document.createElement('a')
      // 这里是将url转成blob地址，
      fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
        a.href = URL.createObjectURL(blob)
        a.download = name || '' // 下载文件的名字
        document.body.appendChild(a)
        a.click()
      })
    },
    // 算法执行 下载log
    DownloadLog(row) {
      // algorithm_result_path
      // 文件名
      let name = row.computing_task_id+'algorithm.log'

      get_kpi_log_path(row.algorithm_task_id).then(res=>{
        // let report_add = process.env.VUE_APP_BASE_API+'/ld_kpi_algorithm_statics' +row.log_path
        let report_add
        if(process.env.VUE_APP_BASE_API == '/site1' || process.env.VUE_APP_BASE_API == '/site2'){
          report_add = process.env.VUE_APP_BASE_API+'/' +res.log_path //拼接bag包
        }else{
          report_add = '/'+row.log_path
        }

        const a = document.createElement('a')
        // 这里是将url转成blob地址，
        fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
          a.href = URL.createObjectURL(blob)

          a.download = name || '' // 下载文件的名字
          document.body.appendChild(a)
          a.click()
        })

      })
    },
    // kpi评测 下载log
    DownloadLog2(row) {
      // log文件名
      let name = row.computing_task_id+'kpi_info_error.log'
      //kpi_task_id kpi测评
      get_kpi_log_path(row.kpi_task_id).then(res=>{
        let report_add
        if(process.env.VUE_APP_BASE_API == '/site1' || process.env.VUE_APP_BASE_API == '/site2'){
          report_add = process.env.VUE_APP_BASE_API+'/' +res.log_path //拼接bag包
        }else{
          report_add = '/'+row.log_path
        }

        const a = document.createElement('a')
        // 这里是将url转成blob地址，
        fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
          a.href = URL.createObjectURL(blob)

          a.download = name || '' // 下载文件的名字
          document.body.appendChild(a)
          a.click()
        })

      })
    },
    DownloadLogDut(row) {
      // log文件名
      let name = row.computing_task_id+'dut.log'

      get_kpi_log_path(row.generate_video_task_id).then(res=>{
        let report_add
        if(process.env.VUE_APP_BASE_API == '/site1' || process.env.VUE_APP_BASE_API == '/site2'){
          report_add = process.env.VUE_APP_BASE_API+'/' +res.log_path //拼接bag包
        }else{
          report_add = '/'+row.log_path
        }

        const a = document.createElement('a')
        // 这里是将url转成blob地址，
        fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
          a.href = URL.createObjectURL(blob)

          a.download = name || '' // 下载文件的名字
          document.body.appendChild(a)
          a.click()
        })

      })
    },
    // 算法执行 下载log
    DownloadAllLog(row) {
      // algorithm_result_path
      // 文件名
      let name = row.computing_task_id+'all.log'
      console.log(row);
      // arr = row.algorithm_result_path.split('/');
      get_kpi_log_path(row.computing_task_id).then(res=>{
        // let report_add = process.env.VUE_APP_BASE_API+'/ld_kpi_algorithm_statics' +row.log_path
        let report_add
        if(process.env.VUE_APP_BASE_API == '/site1' || process.env.VUE_APP_BASE_API == '/site2'){
          report_add = process.env.VUE_APP_BASE_API+'/' +res.log_path //拼接bag包
        }else{
          report_add = '/'+row.log_path
        }

        const a = document.createElement('a')
        // 这里是将url转成blob地址，
        fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
          a.href = URL.createObjectURL(blob)

          a.download = name || '' // 下载文件的名字
          document.body.appendChild(a)
          a.click()
        })

      })


    },
    // 强制终止
    Forced(row){
      perception_set_tasks_kill_task(row.computing_task_id).then(res => {
        // console.log(res,'执行算法');
        // return
        // console.log(res);
        let tips
        if (this.$store.getters.language === 'zh') {
          tips = '任务终止成功'
        }else{
          tips = 'Task exit successfully'
        }

        this.$message({
          message: tips,
          type: 'success'
        });
        this.getList()

      }).catch(err => {
        console.log(err)
        let tips
        if (this.$store.getters.language === 'zh') {
          tips = '任务终止失败'
        }else{
          tips = 'Task exit error'
        }

        this.$message({
          message: tips,
          type: 'error'
        });
        this.getList()
      })
    },
    // // moment将秒转换为时分秒，使用return返回结果，就可以直接在插值表达式中使用这个方法
    // convertSecToHHmmss(sec) {
    //   let currentTime = moment.duration(sec, "seconds");
    //   // 将获取到的下轮间隔秒数转换成时分秒
    //   return moment({
    //     h: currentTime.hours(),
    //     m: currentTime.minutes(),
    //     s: currentTime.seconds(),
    //   }).format("HH:mm:ss");
    // },
    time(value, formater = "YYYY-MM-DD HH:mm:ss") {
      if ((new Date(value).getTime())) {
        // value = new Date()
      }else{
        return this.$t('KPI_management.NoData')
        value = new Date()
      }
      return moment(value).format(formater);
    },
    onCopy(e) {  // 复制成功
      this.$message({
        message: this.$t('KPI_management.Copysucceeded'),
        type: 'success'
      })
    },
    onError(e) { // 复制失败
      this.$message({
        message: this.$t('KPI_management.copyfailed'),
        type: 'error'
      })
    },
    copyToClip(value) {
      let _this = this
      // 等待数据写入label
      setTimeout(() => {
        _this.$copyText(value).then(function (e) {
          // alert('Copied')
          _this.$message({
            message: this.$t('KPI_management.Copysucceeded'),
            type: 'success'
          });
          console.log(e)
        }, function (e) {
          // alert('Can not copy')
          console.log(e)
        })
      }, 0);
    },
  }
}
</script>

<style lang="scss" scoped>
#kpiAndalgorithm {
  width: 100%;
  height: calc(100vh - 90px);
  box-sizing: border-box;
  padding: 5px;
  overflow: auto;
}
.Exception{
  color: red;
}
.Finished{
  color: green;
}
.Processing{
  color: orange;
}
.red{
  color: red;
  // background: red;
}
.green{
  color: green;
}
.blue{
  color:rgb(0, 174, 255);
}



</style>
<style>
html body #algorithmPerceptionToPerform .isparents  .el-table-column--selection label{
    display: none !important;
}
html body #algorithmPerceptionToPerform .el-table__header-wrapper  .el-table-column--selection:nth-child(1)  .el-checkbox:nth-child(1){
  visibility: hidden ;
}

html body #algorithmPerceptionToPerform{
  min-width: 1024px;

}
</style>
