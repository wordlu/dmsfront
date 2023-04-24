<template>
  <div id="sceneMining">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        <!-- 场景挖掘任务检索 -->
        {{$t('sceanrioBank.miningtaskScearch')}}：
      </div>
      <div class="clearfix">
        <div style="display:flex">
          <div class="margin taskVal">
            <el-input  v-model="formInline.computing_task_id" size="mini">
              <template slot="prepend">{{$t('sceanrioBank.Task_id')}}</template>
            </el-input>
          </div>
          <div class="margin filename">
            <el-input :placeholder="$t('sceanrioBank.filename')" v-model="formInline.filename" size="mini">
              <!-- 文件名 -->
              <template slot="prepend">{{$t('sceanrioBank.filename')}}</template>
            </el-input>
          </div>
        </div>
        <br>
        <div class="margin date_val">
        <!-- 日期检索 -->
        <div class="date_val_title">{{$t('sceanrioBank.date')}}</div>
          <el-date-picker v-model="formInlinedate" type="daterange" align="right" unlink-panels range-separator="-"
            :start-placeholder="$t('sceanrioBank.StartDate')" :end-placeholder="$t('sceanrioBank.endDate')" size="mini"
            value-format="yyyy-MM-dd" @change="getStartandEndTime(formInlinedate)" :picker-options="pickerOptions">
          </el-date-picker>
          <el-button style="margin-left:15px" size="mini" type="primary" @click="searchProcesstask">
            <!-- 搜索 -->
            {{ $t('sceanrioBank.search')}}
          </el-button>
        </div>
        <br>
        <!-- <div style="display:flex">
          <div class="margin taskVal">
            <el-input :placeholder="$t('sceanrioBank.username')" v-model="formInline.user_name" size="mini">
              <template slot="prepend">{{$t('sceanrioBank.username')}}</template>
            </el-input>
          </div>
          <div class="margin date_val">
            <div class="date_val_title">{{$t('sceanrioBank.taskStatus')}}</div>
            <el-select v-model="formInline.task_status" clearable :placeholder="$t('sceanrioBank.Pleaseselect')" size="mini">
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value">
              </el-option>
            </el-select>
          </div>
        </div> -->
      </div>
    </el-card>
    <el-card class="box-card">
      <div slot="header">
        <el-button type="primary" size="mini" @click="openCreatedtask">{{$t('sceanrioBank.createNewTask')}}</el-button>
      </div>
      <div class="sceneList">
        <el-table :data="tableData" style="width: 100%"
          row-key="computing_task_id" border :height="tableHeight" :span-method="arraySpanMethod" lazy
          :header-row-style="{height:'38px'}" ref="singleTable" :load="load"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          :tree-props="{children: 'children', hasChildren: 'hasChildren'}">
          <el-table-column prop="computing_task_id" fixed :label="$t('sceanrioBank.Task_id')" width="100">
          </el-table-column>
          <el-table-column prop="trip_id" label="TripId" width="70">
          </el-table-column>
          <el-table-column :label="$t('sceanrioBank.status')" width="120">
            <template slot-scope="props">
              <!-- 待处理 -->
              <div v-if="props.row.task_status == 'Created'">{{$t('sceanrioBank.Created')}}</div>
              <!-- 处理中 -->
              <div v-if="props.row.task_status == 'Processing'">{{$t('sceanrioBank.Processing')}}</div>
              <!-- 完成 -->
              <div v-if="props.row.task_status == 'Finished'">{{$t('sceanrioBank.Finished')}}</div>
              <!-- 取消 -->
              <div v-if="props.row.task_status == 'Canceled'">{{$t('sceanrioBank.Canceled')}}</div>
              <!-- 异常 -->
              <div v-if="props.row.task_status == 'Exception'">{{$t('sceanrioBank.Exception')}}</div>
              <div v-if="props.row.task_status == 'errer'">{{$t('sceanrioBank.Exception')}}</div>
            </template>
          </el-table-column>
          <el-table-column :label="$t('sceanrioBank.filename')" sortable width="280">
            <template slot-scope="props">
              <el-form label-position="left" inline class="demo-table-expand">
                <div v-if="props.row.node !== 1">
                  {{ props.row.desc_str!==''?JSON.parse(props.row.desc_str).f:'' }}  <a v-clipboard:copy="JSON.parse(props.row.desc_str).f" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a><br />
                  {{ props.row.desc_str!==''?JSON.parse(props.row.desc_str).ego:'' }} <a v-clipboard:copy="JSON.parse(props.row.desc_str).ego" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a><br />
                  {{ props.row.desc_str!==''?JSON.parse(props.row.desc_str).obj:'' }}<a v-clipboard:copy="JSON.parse(props.row.desc_str).obj" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a>
                </div>
                <div v-if="props.row.node == 1">
                  <span>
                    {{$t('sceanrioBank.file')}}(error/done/processing/created)：<span
                      style="color:red">{{props.row.error_items}}</span>/<span
                      style="color:green">{{props.row.done_items}}</span>/<span
                      style="color:orange">{{props.row.processing_items}}</span>/<span
                      style="color:blue">{{props.row.created_items}}</span>
                  </span>
                  <span style="margin-left:15px">
                    {{$t('sceanrioBank.totalFiles')}}：<span style="">{{props.row.total_items}}</span>
                  </span>
                  <span style="margin-left:15px">
                    {{ $t('sceanrioBank.startTime')}}：<span style="">{{props.row.start_time?formatter(props.row.start_time,"yyyy-MM-dd hh:mm:ss"):''}}</span>
                  </span>
                  <span style="margin-left:15px" v-if="props.row.task_status == 'Finished'">
                    {{$t('sceanrioBank.cost')}}：<span style="">{{props.row.start_time?difference(formatter(props.row.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(props.row.end_time,"yyyy-MM-dd hh:mm:ss")):''}}</span>
                  </span>
                  <el-button zize="mini"  style="margin-left:15px"
                  v-if="props.row.task_status !== 'Finished' && props.row.task_status !== 'Canceled'  && props.row.task_status !== 'Exception'"
                    @click="implement_forced_stop(props.row.computing_task_id)" type="danger">
                    {{$t('sceanrioBank.exit')}}</el-button>
                </div>
              </el-form>
            </template>
          </el-table-column>
          <!-- 数据重整 -->
          <el-table-column sortable :label="$t('sceanrioBank.Dataprepare')" width="250">
            <template slot-scope="props" v-if="props.row.node !== 1">
              <div v-for="(item,index) in props.row.level_3" :key="index">
                <div v-if="item.task_type == 'Prepare'">
                  <div v-if="item.task_status == 'Created'">
                    <!-- 待处理 -->
                    {{$t('sceanrioBank.Created')}}
                  </div>
                  <!-- 取消 -->
                  <div v-if="item.task_status == 'Canceled'">{{$t('sceanrioBank.Canceled')}}</div>

                  <div
                    v-if="item.task_status == 'Finished' || item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.framePreprocess')}}：</span>{{item.start_time?formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"):''}}
                  </div>

                  <div v-if="item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(new Date(),"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>

                  <div v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(item.end_time,"yyyy-MM-dd hh:mm:ss")):""}}
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.completed')}}：</span>
                    <el-button type="text">{{$t('sceanrioBank.viewLog')}}</el-button>
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Exception'">
                    <el-button type="text" style="color:red">{{$t('sceanrioBank.Viewerrorlog')}}</el-button>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <!-- 帧预处理 -->
          <el-table-column sortable :label="$t('sceanrioBank.Frame')" width="250">
            <template slot-scope="props" v-if="props.row.node !== 1">
              <div v-for="(item,index) in props.row.level_3" :key="index">
                <div v-if="item.task_type == 'Frame_preprocess'">
                  <div v-if="item.task_status == 'Created'">
                    <!-- 待处理 -->
                    {{$t('sceanrioBank.Created')}}
                  </div>
                  <!-- 取消 -->
                  <div v-if="item.task_status == 'Canceled'">{{$t('sceanrioBank.Canceled')}}</div>

                  <div
                    v-if="item.task_status == 'Finished' || item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.framePreprocess')}}：</span>{{item.start_time?formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"):''}}
                  </div>
                  <div
                    v-if="item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(new Date(),"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>
                  <div v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(item.end_time,"yyyy-MM-dd hh:mm:ss")):""}}
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.completed')}}：</span>
                    <el-button type="text">{{$t('sceanrioBank.viewLog')}}</el-button>
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Exception'">
                    <el-button type="text" style="color:red">{{$t('sceanrioBank.Viewerrorlog')}}</el-button>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <!-- 感知视频 -->
          <el-table-column sortable  :label="$t('sceanrioBank.Videogeneration')"  width="250">
            <template slot-scope="props" v-if="props.row.node !== 1">
              <div v-for="(item,index) in props.row.level_3" :key="index">
                <div v-if="item.task_type == 'Generate_video'">
                 <div v-if="item.task_status == 'Created'">
                    <!-- 待处理 -->
                    {{$t('sceanrioBank.Created')}}
                  </div>
                  <!-- 取消 -->
                  <div v-if="item.task_status == 'Canceled'">{{$t('sceanrioBank.Canceled')}}</div>
                  <div
                    v-if="item.task_status == 'Finished' || item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.framePreprocess')}}：</span>{{item.start_time?formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"):''}}
                  </div>
                  <div
                    v-if="item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(new Date(),"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>
                  <div v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(item.end_time,"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.completed')}}：</span>
                    <el-button type="text">{{$t('sceanrioBank.viewLog')}}</el-button>
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Exception'">
                    <el-button type="text" style="color:red">{{$t('sceanrioBank.Viewerrorlog')}}</el-button>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <!-- 语义Lv0 -->
          <el-table-column sortable :label="$t('sceanrioBank.semanticRecognitionLv0')" width="250">
            <template slot-scope="props" v-if="props.row.node !== 1">
              <div v-for="(item,index) in props.row.level_3" :key="index">
                <div v-if="item.task_type == 'Semantic_lv0'">
                 <div v-if="item.task_status == 'Created'">
                    <!-- 待处理 -->
                    {{$t('sceanrioBank.Created')}}
                  </div>
                  <!-- 取消 -->
                  <div v-if="item.task_status == 'Canceled'">{{$t('sceanrioBank.Canceled')}}</div>
                  <div
                    v-if="item.task_status == 'Finished' || item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.framePreprocess')}}：</span>{{item.start_time?formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"):''}}
                  </div>
                  <div
                    v-if="item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(new Date(),"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>
                  <div v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(item.end_time,"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.completed')}}：</span>
                    <el-button type="text">{{$t('sceanrioBank.viewLog')}}</el-button>
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Exception'">
                    <el-button type="text" style="color:red">{{$t('sceanrioBank.Viewerrorlog')}}</el-button>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <!-- 语义Lv1 -->
          <el-table-column sortable :label="$t('sceanrioBank.semanticRecognitionLv1')" width="250">
            <template slot-scope="props" v-if="props.row.node !== 1">
              <div v-for="(item,index) in props.row.level_3" :key="index">
                <div v-if="item.task_type == 'Semantic_lv1'">
                 <div v-if="item.task_status == 'Created'">
                    <!-- 待处理 -->
                    {{$t('sceanrioBank.Created')}}
                  </div>
                  <!-- 取消 -->
                  <div v-if="item.task_status == 'Canceled'">{{$t('sceanrioBank.Canceled')}}</div>
                  <div
                    v-if="item.task_status == 'Finished' || item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.framePreprocess')}}：</span>{{item.start_time?formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"):''}}
                  </div>
                  <div
                    v-if="item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(new Date(),"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>
                  <div v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(item.end_time,"yyyy-MM-dd hh:mm:ss")):""}}
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.completed')}}：</span>
                    <el-button type="text">{{$t('sceanrioBank.viewLog')}}</el-button>
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Exception'">
                    <el-button type="text" style="color:red">{{$t('sceanrioBank.Viewerrorlog')}}</el-button>
                  </div>

                </div>
              </div>
            </template>
          </el-table-column>
          <!-- 语义Lv2 -->
          <el-table-column sortable :label="$t('sceanrioBank.semanticRecognitionLv2')" width="250">
            <template slot-scope="props" v-if="props.row.node !== 1">
              <div v-for="(item,index) in props.row.level_3" :key="index">
                <div v-if="item.task_type == 'Semantic_lv2'">
                 <div v-if="item.task_status == 'Created'">
                    <!-- 待处理 -->
                    {{$t('sceanrioBank.Created')}}
                  </div>
                  <!-- 取消 -->
                  <div v-if="item.task_status == 'Canceled'">{{$t('sceanrioBank.Canceled')}}</div>
                  <div
                    v-if="item.task_status == 'Finished' || item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.framePreprocess')}}：</span>{{item.start_time?formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"):''}}
                  </div>
                  <div
                    v-if="item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(new Date(),"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>
                  <div v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(item.end_time,"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.completed')}}：</span>
                    <el-button type="text">{{$t('sceanrioBank.viewLog')}}</el-button>
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Exception'">
                    <el-button type="text" style="color:red">{{$t('sceanrioBank.Viewerrorlog')}}</el-button>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <!-- 索引计算 -->
          <el-table-column sortable :label="$t('sceanrioBank.indexCalculation')" width="250">
            <template slot-scope="props" v-if="props.row.node !== 1">
              <div v-for="(item,index) in props.row.level_3" :key="index">
                <div v-if="item.task_type == 'Index_calculation'">
                 <div v-if="item.task_status == 'Created'">
                    <!-- 待处理 -->
                    {{$t('sceanrioBank.Created')}}
                  </div>
                  <!-- 取消 -->
                  <div v-if="item.task_status == 'Canceled'">{{$t('sceanrioBank.Canceled')}}</div>
                  <div
                    v-if="item.task_status == 'Finished' || item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.framePreprocess')}}：</span>{{item.start_time?formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"):''}}
                  </div>
                  <div
                    v-if="item.task_status == 'Processing'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(new Date(),"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>
                  <div v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.cost')}}：</span>{{item.start_time?difference(formatter(item.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(item.end_time,"yyyy-MM-dd hh:mm:ss")):''}}
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Finished'">
                    <span>{{$t('sceanrioBank.completed')}}：</span>
                    <el-button type="text">{{$t('sceanrioBank.viewLog')}}</el-button>
                  </div>
                  <div @click="lookLogs(item. computing_task_id,item.task_type)"
                    v-if="item.task_status == 'Exception'">
                    <el-button type="text" style="color:red">{{$t('sceanrioBank.Viewerrorlog')}}</el-button>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[50]" :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>

    <createdComputingTask :propsCreatedComputingTask="propsCreatedComputingTask"
      @getCreatedComputingTaskData="getCreatedComputingTaskData" v-if="propsCreatedComputingTask.dialogVisible" />
  </div>
</template>

<script>
import { parent_task_param , smp_sub_task , forced_stop , task_log ,downloadLog } from '@/api/scenario'
import createdComputingTask from './createdComputingTask/index'
import moment from 'moment'
export default {
  components:{ createdComputingTask },
  data(){
    return{
      //请求参数
      formInline:{
        // limit: 50,
        // offset: 0,
        // computing_task_id:'',
        // start_time:'',
        // end_time:'',
        // task_status:'',
        // filename:'',
        // date_val:'',
        // user_name:'',
        // statusVal:'',
      },
      tableHeight: window.innerHeight - 30 - 180 - 49 - 20 - 32 - 86,
      propsCreatedComputingTask:{
        dialogVisible: false
      },
      pickerOptions: {
        shortcuts: [{
          text: this.$t('Resourcemanagement.lastWeek'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: this.$t('Resourcemanagement.lastMonth'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: this.$t('Resourcemanagement.lastThreeMonth'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      options:[],
      value2: '',
      statusVal:'',
      tableData: [],
      pagesize:50,
      total:0,
      currentPage:1,
      formInlinedate:null,//用于储存日期，并切分开始结束
    }
  },
  watch:{
    //监听 查询兑现的变化 并改变task列表的数据
    // formInline:{
    //   deep:true,
    //   handler:function(val){
    //     this.$nextTick(()=>{
    //       let params={
    //         computing_task_id:val.computing_task_id,
    //         start_time:val.date_val[0],
    //         end_time:val.date_val[1],
    //         task_status:val.task_status
    //       }
    //       for(var key in params) {
    //         if(params[key] === '' || params[key] === undefined || params[key] === null || params[key] === 'null' || params[key] === 'undefined') {
    //           delete params[key]
    //         }
    //       }
    //       parent_task_param(params).then(res=>{
    //         if(res.message.length !== 0){
    //           res.message.forEach(item => {
    //             item.hasChildren = true
    //             item.children = []
    //             item.node = 1
    //           });
    //         }
    //         this.tableData = res.message
    //         this.total = res.count
    //         this.$set(this.tableData)
    //       }).catch(err=>{
    //         console.log(err)
    //       })
    //     })
    //   }
    // }
  },
  mounted(){
    this.$nextTick(() => {
      this.$refs.singleTable.doLayout(); // 解决表格错位
    });
    //获取列表
    this.getparent_task_param()

  },
  methods:{
    // 复制
    onCopy(e) {  // 复制成功
      this.$message({
        message: '复制成功！',
        type: 'success'
      })
    },
    onError(e) { // 复制失败
      this.$message({
        message: '复制失败！',
        type: 'error'
      })
    },
    // 剪切板
    copyToClip(value) {
      let _this = this
      // 等待数据写入label
      setTimeout(() => {
        _this.$copyText(value).then(function (e) {
          // alert('Copied')
          _this.$message({
            message: '复制成功',
            type: 'success'
          });
          console.log(e)
        }, function (e) {
          // alert('Can not copy')
          console.log(e)
        })
      }, 0);

    },
    searchProcesstask(){
      this.$nextTick(()=>{
        this.currentPage = 1

        // let params={
        //   computing_task_id:this.formInline.computing_task_id,
        //   start_time:this.formInline.start_time ,
        //   end_time:this.formInline.end_time,
        //   task_status:this.formInline.task_status,
        //   // 增加文件名搜索
        //   filename:this.formInline.filename

        // }
        // let params = this.formInline
        // for(var key in params) {
        //   if(params[key] === '' || params[key] === undefined || params[key] === null || params[key] === 'null' || params[key] === 'undefined') {
        //     delete params[key]
        //   }
        // }

        parent_task_param(this.formInline, this.currentPage, this.pagesize).then(res => {
          if (res.results.length !== 0){
            res.results.forEach(item => {
              item.hasChildren = true
              item.children = []
              item.node = 1
            });
          }
          this.tableData = res.results
          this.total = res.total
          this.$set(this.tableData)
        }).catch(err=>{
          console.log(err)
        })
      })
    },
    handleClick(row) {
			console.log(row);
		},
		handleSizeChange(val) {
			let self = this
      self.pagesize = val
      this.getparent_task_param()
			// let params={
      //   computing_task_id:this.formInline.computing_task_id,
      //   start_time:this.formInline.date_val == null?null:this.formInline.date_val[0],
      //   end_time:this.formInline.date_val == null?null:this.formInline.date_val[1],
      //   task_status:this.formInline.task_status
      // }
      // for(var key in params) {
      //   if(params[key] === '' || params[key] === undefined || params[key] === null || params[key] === 'null' || params[key] === 'undefined') {
      //     delete params[key]
      //   }
      // }
      // parent_task_param(params).then(res=>{
      //   if(res.message.length !== 0){
      //     res.message.forEach(item => {
      //       item.hasChildren = true
      //       item.children = []
      //       item.node = 1
      //     });
      //   }
      //   this.tableData = res.message
      //   this.total = res.count
      //   this.$set(this.tableData)
      // }).catch(err=>{
      //   console.log(err)
      // })
		},
		handleCurrentChange(val) {
			let self = this
      this.currentPage = val
      this.getparent_task_param()
			// let params={
      //   computing_task_id:this.formInline.computing_task_id,
      //   start_time:this.formInline.date_val == null?null:this.formInline.date_val[0],
      //   end_time:this.formInline.date_val == null?null:this.formInline.date_val[1],
      //   task_status:this.formInline.task_status
      // }
      // for(var key in params) {
      //   if(params[key] === '' || params[key] === undefined || params[key] === null || params[key] === 'null' || params[key] === 'undefined') {
      //     delete params[key]
      //   }
      // }
      // parent_task_param(params).then(res=>{
      //   if(res.message.length !== 0){
      //     res.message.forEach(item => {
      //       item.hasChildren = true
      //       item.children = []
      //       item.node = 1
      //     });
      //   }
      //   this.tableData = res.message
      //   this.total = res.count
      //   this.$set(this.tableData)
      // }).catch(err=>{
      //   console.log(err)
      // })
		},
		selectList(el){
			let self = this
			self.getparent_task_param(params)
    },
    // 处理时间开始结束切分
    getStartandEndTime(date){
      if(date == null){
        delete this.formInline.start_time
        delete this.formInline.end_time
      }else{
        this.formInline.start_time = date[0]
        this.formInline.end_time = date[1]
      }
    },
    // 获取列表 新需求2022.8.3创建后刷新
    getparent_task_param() {
      parent_task_param(this.formInline,this.currentPage,this.pagesize).then(res => {
        res.results.forEach(item => {
          item.hasChildren = true
          item.children = []
          item.node = 1
        });
        this.total = res.total
        this.tableData = res.results
      }).catch(err=>{
        console.log(err)
      })
    },
    // handleSizeChange(val) {
    //   console.log(`每页 ${val} 条`);
    // },
    // handleCurrentChange(val) {
    //   console.log(`当前页: ${val}`);
    // },
    load(tree, treeNode, resolve) {
      smp_sub_task(tree.computing_task_id).then(res=>{
        resolve(res.message)
      }).catch(err=>{
        console.log(err)
      })
    },
    //下载日志
    // lookLogs(e){


    //   task_log(e).then(res=>{
    //     this.$confirm(res.message[0].log_str, 'logs', {
    //       confirmButtonText: this.$t('sceanrioBank.confirm'),
    //       type: 'info'
    //     })
    //   }).catch(err=>{
    //     console.log(err)
    //   })
    // },

    lookLogs(task_id,task_step) {
      console.log(task_id,task_step,'lookLogs');
      // task_id,task_step
      let params = {
        'task_id': task_id,
        'task_step': task_step
      }
      downloadLog(params).then(res => {
        console.log(res,'downloadLog');
        // this.$confirm(res.message[0].log_str, 'logs', {
        //   confirmButtonText: this.$t('sceanrioBank.confirm'),
        //   type: 'info'
        // })
        // console.log(res);
        let name = task_id  + '.log'
        let log_url = process.env.VUE_APP_BASE_API + '/ld_sm_statics/' + res.log_path
        const a = document.createElement('a')
        // 这里是将url转成blob地址，
        fetch(log_url).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
          a.href = URL.createObjectURL(blob)
          a.download = name || '' // 下载文件的名字
          document.body.appendChild(a)
          a.click()
        })
      }).catch(err => {
        console.log(err)
      })
    },
    //查看错误日志
    lookErrer(e){
      task_log(e).then(res=>{
        this.$confirm(res.message[0].log_str, 'error logs', {
          confirmButtonText: this.$t('sceanrioBank.confirm'),
          type: 'warning'
        })
      }).catch(err=>{
        console.log(err)
      })
    },
    // 还原
    // reductionTaskList(){
    //   this.formInline={
    //     computing_task_id:'',
    //     start_time:'',
    //     end_time:'',
    //     task_status:'',
    //     filename:'',
    //     date_val:'',
    //     user_name:'',
    //     statusVal:'',
    //   }
    //   parent_task_param(this.formInline, this.currentPage, this.pagesize).then(res=>{
    //     res.results.forEach(item => {
    //       item.hasChildren = true
    //       item.children = []
    //       item.node = 1
    //     });
    //     this.tableData = res.results
    //     this.total = res.total
    //     this.$set(this.tableData)
    //     console.log(this.tableData)
    //   }).catch(err=>{
    //     console.log(err)
    //   })
    // },
    formatter(thistime, fmt) {
      if(thistime == null){
        return ''
      }else{
        let test = new Date()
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
      }
    },
    difference(beginTime, endTime){
        var dateBegin = new Date(beginTime);
        var dateEnd = new Date(endTime);
        var dateDiff = dateEnd.getTime() - dateBegin.getTime();//时间差的毫秒数

        //dateDiff =  (dateDiff/20<1000)?1000:(dateDiff/20)    //时间调整20倍速

        var dayDiff = Math.floor(dateDiff / (24 * 3600 * 1000));//计算出相差天数
        var leave1 = dateDiff % (24 * 3600 * 1000);    //计算天数后剩余的毫秒数
        var hours = Math.floor(leave1 / (3600 * 1000));//计算出小时数
        if(hours < 10){
          hours = '0'+hours
        }
        //计算相差分钟数
        var leave2 = leave1 % (3600 * 1000);   //计算小时数后剩余的毫秒数
        var minutes = Math.floor(leave2 / (60 * 1000)); //计算相差分钟数
        if(minutes < 10){
          minutes = '0'+minutes
        }
        //计算相差秒数
        var leave3 = leave2 % (60 * 1000);     //计算分钟数后剩余的毫秒数
        var seconds = Math.round(leave3 / 1000);
        if(seconds < 10){
          seconds = '0'+seconds
        }
        let diff
        if (dayDiff>=1) {
          diff =dayDiff +'day'+  hours +':'+ minutes +':'+ seconds //兼容超过24小时情况
        }else{
          diff = hours +':'+ minutes +':'+ seconds
        }
        return diff;
        // document.getElementById("show").innerHTML = "<h1>" + "相差" + dayDiff + "天" + hours + "小时" + minutes + "分钟" + seconds + "秒" + "</h1>";
    },
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 3) {
        if(row.hasChildren){
          return [1, 5];
        }
      }
    },
    implement_forced_stop(e) {
      forced_stop(e).then(res => {
        console.log(res)

        setTimeout(() => {
          this.$nextTick(() => {
            this.propsCreatedComputingTask.dialogVisible = false
            parent_task_param(this.formInline, this.currentPage, this.pagesize).then(res => {
              res.results.forEach(item => {
                item.hasChildren = true
                item.children = []
                item.node = 1
              });
              this.tableData = res.results
              this.total = res.total
              this.$set(this.tableData)
            }).catch(err => {
              console.log(err)
            })
          })
          this.$message({
            message: this.$store.getters.language === 'zh' ? '当前列表已刷新' : 'The current list is refreshed',
            type: 'success'
          });
        }, 1000);

        this.$message({
          // message: res.message,
          message:this.$store.getters.language === 'zh'?(res.message_cn||res.message):res.message ,
          type: 'success'
        });


      }).catch(err => {
        console.log(err)
        this.$message({
          // message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          message:this.$store.getters.language === 'zh'?( err.error_message_cn|| err.error_message): err.error_message ,
          type: 'warning'
        });
      })
    },
    openCreatedtask(){
      this.propsCreatedComputingTask.dialogVisible = true
    },
    getCreatedComputingTaskData(e) {

      //  增加一个延时刷新3秒

      this.propsCreatedComputingTask.dialogVisible = false
      let _this = this
      setTimeout(() => {
        _this.$nextTick(() => {
          // _this.propsCreatedComputingTask.dialogVisible = false
          parent_task_param(this.formInline, _this.currentPage, _this.pagesize).then(res => {
            res.results.forEach(item => {
              item.hasChildren = true
              item.children = []
              item.node = 1
            });
            _this.tableData = res.results
            _this.total = res.total
            _this.$set(_this.tableData)
          }).catch(err => {
            console.log(err)
          })
        })
        _this.$message({
          message: this.$store.getters.language === 'zh'?'当前列表已刷新':'The current list is refreshed',
          type: 'success'
        });
      }, 3000);



      // this.$nextTick(()=>{
      //   this.propsCreatedComputingTask.dialogVisible = false
      //   parent_task_param({}, this.currentPage, this.pagesize).then(res=>{
      //     res.results.forEach(item => {
      //       item.hasChildren = true
      //       item.children = []
      //       item.node = 1
      //     });
      //     this.tableData = res.results
      //     this.total = res.total
      //     this.$set(this.tableData)
      //   }).catch(err=>{
      //     console.log(err)
      //   })
      // })
    }
  }
}
</script>
<style>
#copy:hover{
  color:blue;
}
.cell{
  font-size: 13px;
}
.el-table th, .el-table td{
  padding: 9px 0;
}
.el-card__header{
  padding: 10px 20px;
}
.el-card__body{
  padding: 10px 20px;
}
body .el-table th.gutter{
  display: table-cell!important;
}
</style>
<style lang="scss">
#sceneMining{
  width: 100%;
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);
  .taskVal{
    .el-input__inner{
      width: 70px;
    }
  }
  .filename{
    .el-input__inner{
      width: 250px;
    }
  }
  .el-tooltip{
    width:100%!important
  }
  // .el-card__header{

  // }
  // .clearfix{
  //   // display: flex;
  //   // flex-wrap: wrap;
  // }
  .date_val{
    display: flex;
    .date_val_title{
      width: 100px;
      font-size: 13px;
      color: #909399;
      background-color: #F5F7FA;
      display: flex;
      justify-content: center;
      align-items: center;
      border: 1px solid #DCDFE6;
      border-right: none;
      border-radius: 4px 0 0 4px;
    }
    .el-input__inner{
      border-radius: 0px 4px 4px 0px!important;
    }
  }
}
.margin{
  margin-right: 10px;
}
.cell{
  font-size: 13px;
  .el-table__indent{
    padding-left:0!important
  }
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
// .el-icon-circle-close::before{
//   color:red!important;
//   background: red!important;
// }
</style>
