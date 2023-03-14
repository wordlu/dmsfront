<!-- 感知集合KPI 数据集-kpi报告 -->
<template>
  <div id="algorithmPerceptionResult">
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
            <el-col :span="8">
              <el-form-item :label="$t('KPI_management.setTaskId')">
                <el-input size="mini" v-model="search_params.computing_task_id" :placeholder="$store.getters.language === 'zh'?'支持多个id查询，多个请用 ，分割':'Support multiple id query, multiple please use, points'"></el-input>
              </el-form-item>
            </el-col>
            <!-- 算法名称 -->
            <el-col :span="8">
              <el-form-item :label="$t('KPI_management.Algorithm')">
                <el-input size="mini" v-model="search_params.algorithm_name"></el-input>
              </el-form-item>
            </el-col>
            <!-- 集合名称 -->
            <el-col :span="8">
              <el-form-item :label="$t('KPI_management.setName')">
                <el-input size="mini" v-model="search_params.perception_set_name"></el-input>
              </el-form-item>
            </el-col>
            <!-- 训练任务ID -->
            <el-col :span="8">
              <el-form-item  :label="$store.getters.language === 'zh'?'训练任务ID':'Training task ID'" >
                <el-input size="mini" v-model="search_params.training_task_id"  :placeholder="$store.getters.language === 'zh'?'支持多个id查询，多个请用 ，分割':'Support multiple id query, multiple please use, points'"></el-input>
              </el-form-item>
            </el-col>

            <!-- 日期 -->
            <el-col :span="8">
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
                    :picker-options="pickerOptions">
                  </el-date-picker>
                </el-form-item>
              </el-col>
          </el-row>
          <!-- 查询集合按钮 -->
          <el-form-item id="searchPosition">
            <el-button type="primary" size="mini" @click="getList()">{{$t('KPI_management.Query_scenario')}}</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="box-card">
        <!-- 查询文件 -->
        <el-form ref="search_params" :model="expand_load_parms" label-width="140px">
          <el-row :gutter="0">
            <!-- 物体类型 -->
            <el-col :span="8">
              <el-form-item :label="$t('KPI_management.ObjectType')">
                <!-- <el-input size="mini" v-model="expand_load_parms.obj_class"></el-input> -->
                <el-select
                  v-model="expand_load_parms.obj_class">
                  <el-option
                    v-for="item in selectData_kpi_indexs"
                    :key="item.value"
                    :label="$store.getters.language === 'zh'?item.label:item.value"
                    :value="item.value">
                    <!-- {{$store.getters.language === 'zh'?item.label:item.value}} -->
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <!-- 准确率 -->
            <el-col :span="8">
              <el-form-item :label="$t('KPI_management.Precision')" id="precision">
                <el-col :span="10">
                  <el-input size="mini" v-model="expand_load_parms.precision_gt" style="width: 100%;"></el-input>
                </el-col>
                <el-col class="line" :span="1">%</el-col>
                <el-col class="line" :span="2">-</el-col>
                <el-col :span="10">
                  <el-input size="mini" v-model="expand_load_parms.precision_lt"  style="width: 100%;" ></el-input>
                </el-col>
                <el-col class="line" :span="1">%</el-col>
              </el-form-item>
            </el-col>
            <!-- 召回率 -->
            <el-col :span="8">
              <el-form-item  :label="$t('KPI_management.Recall')" id="recall">
                <el-col :span="10">
                  <el-input size="mini" v-model="expand_load_parms.recall_gt" style="width: 100%;"></el-input>
                </el-col>
                <el-col class="line" :span="1">%</el-col>
                <el-col class="line" :span="2">-</el-col>
                <el-col :span="10">
                  <el-input size="mini" v-model="expand_load_parms.recall_lt"  style="width: 100%;" ></el-input>
                </el-col>
                <el-col class="line" :span="1">%</el-col>
              </el-form-item>
            </el-col>
          </el-row>
          <!-- 查询文件按钮 -->
          <el-form-item id="searchPosition">
            <el-button type="primary" size="mini" @click="searchLoadlist()">{{$t('KPI_management.Query_files')}}</el-button>
          </el-form-item>
        </el-form>
        <!-- 表单 -->
        <!-- <el-button type="primary" size="mini" @click="" style="margin-bottom:10px">
                  查询
              </el-button> -->
      </el-card>
    </div>

    <!-- 结果 -->
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('KPI_management.result')}}</span>
      </div>
      <!-- 筛选 -->
      <el-checkbox v-model="precision_recall">{{$store.getters.language === 'zh'?'显示准召':'Show precision-recall'}}</el-checkbox>
      <el-checkbox v-model="tps">{{$store.getters.language === 'zh'?'显示':'Show'}} TP、FP、FN、IDSW</el-checkbox>
      <!-- 4排序 -->
      <span class="ordertitle">
      {{$store.getters.language === 'zh'?'&nbsp  总任务排序:':' &nbsp Total task sorting:'}}
      </span>

      <el-select size="mini" v-model="search_params.sort" placeholder=""  @change="getList()" style="width: 170px;">
        <!-- 正序 -->
        <el-option :label="$t('KPI_management.order_of_sets')" value="ct_time"></el-option>
        <!-- 倒序 -->
        <!-- <el-option :label="$t('KPI_management.reverse_order_of_sets')" value="-ct_time"></el-option> -->
        <el-option v-for="item in allOption"  :label="item.title" :key='item.value+`search_params`' :value="item.value"></el-option>
      </el-select>
      <el-select size="mini" v-model="search_params.orderbysort" placeholder=""  @change="getList()" style="width: 60px;">
        <!-- 正序 -->
        <el-option :label="'\u2191'" value=""></el-option>
        <!-- 倒序 -->
        <el-option :label="'\u2193'" value="-"></el-option>
      </el-select>
      <span class="ordertitle">
            {{$store.getters.language === 'zh'?'文件排序:':'File sorting:'}}
      </span>

      <el-select size="mini" v-model="expand_load_parms.sort" placeholder=""  @change="searchLoadlist()" style="width: 170px;">
        <el-option v-for="item in allOption"  :label="item.title" :key='item.value+`expand_load_parms`' :value="item.value"></el-option>
      </el-select>
      <el-select size="mini" v-model="expand_load_parms.orderbysort" placeholder=""  @change="searchLoadlist()" style="width: 60px;">
        <!-- 正序 -->
        <el-option :label="'\u2191'" value=""></el-option>
        <!-- 倒序 -->
        <el-option :label="'\u2193'" value="-"></el-option>
      </el-select>
      <br><br>

      <!-- 1、仅显示已经勾选的总任务 -->
      <el-button v-if="!isfilter"  type="primary" @click="filter" size="mini" style="margin-bottom:10px">
        {{$t('KPI_management.show_selected_tasks_only')}}
      </el-button>
      <el-button v-else  type="primary" @click="refilter" size="mini" style="margin-bottom:10px">
        {{$t('KPI_management.Show_all_unfiltered_total_tasks')}}
      </el-button>
      <!-- <el-button @click="refilter()">清除所有过滤</el-button> -->
      <!-- 2对比-主要指标 -->
      <el-button type="success" size="mini" @click="openResultComparison('keyIndicators')" >{{$t('KPI_management.IndexComparison')}}</el-button>
      <!-- 3对比-物体列表 -->
      <el-button type="success" size="mini" @click="openResultComparison('objList')" >{{$t('KPI_management.objectsComparison')}}</el-button>
      <!--  新增结果对比-相对位置2022.12.29 -->
      <el-button type="success" size="mini" @click="openResultComparison('RelativePosition')" > {{$store.getters.language === 'zh'?'结果对比-相对位置':'Result comparison - Relative position'}}</el-button>


      <!-- 5、将文件导入感知集合 -->
      <el-button   type="primary"  size="mini" @click="handleImport_file_perception_set()" >{{$t('KPI_management.Import_file_perception_set')}}</el-button>
      <!-- 下载结果-本页集合列表-->
      <el-button type="success" size="mini" @click="openExportBoxDownloadSet()" > {{$store.getters.language === 'zh'?'下载结果-本页集合列表':'Download results – sets list on this page'}}</el-button>
      <!--下载结果-文件结果列表  2023.2.15 shaochenye要求移除 不要下载全部文件-->
      <el-button v-if="0" type="success"  size="mini" @click="openExportBoxDownloadFile()" > {{$store.getters.language === 'zh'?'下载结果-文件结果列表':'Download results - fifile results list'}}</el-button>
      <!-- 列表 -->
      <div class="tableWrap">
        <el-table  :indent='20' :data="tableData" :highlight-current-row="true" @current-change="handlecurrentRowChange" row-key="computing_task_id" border style="width: 100%" lazy :expand-row-keys="expands" @expand-change="expandSelect" height="650"
          :header-row-style="{height:'38px'}" ref="singleTable" :load="load" :row-class-name="tableRowClassName"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          :tree-props="{children: 'children', hasChildren: 'hasChildren'}" @selection-change="handleSelectionChange">
          <el-table-column type="selection" :reserve-selection="true" :selectable="performSelect"  width="55">
          </el-table-column>
          <el-table-column prop="computing_task_id" fixed :label="$t('sceanrioBank.Task_id')" width="100" align="center" :filters="filtersData"
            :filter-method="filterHandler">
          </el-table-column>
          <el-table-column prop="algorithm_name" fixed :label="$t('KPI_management.Algorithm')" width="180" align="center">
          </el-table-column>
          <el-table-column  fixed :label="$t('KPI_management.setName')+'/'+$t('KPI_management.file')" :show-overflow-tooltip="true" width="180"  align="center">
            <template slot-scope="scope">
              <div v-if="scope.row.results_sub_tasks">
                {{$t('KPI_management.SceneType')}}：{{ $store.getters.language === 'zh'?scope.row.data_file_tags_cn:scope.row.data_file_tags}}<br/>
                {{$t('KPI_management.file')}}：{{ scope.row.data_file_name }}<br/>
                <el-button @click.stop="pdfdDownload(scope.row)" type="text" size="small">
                <!-- 下载 -->
                {{ $t('KPI_management.DownLoad')}}PDF
              </el-button>
                <!-- 中文复制 -->
                <a  v-if="$store.getters.language === 'zh'"  @click.stop="" v-clipboard:copy="(
                  '集合任务id:'+(scope.row.pantent_computing_task_id==null?'':scope.row.pantent_computing_task_id)+
                  '\n文件任务ID:'+(scope.row.computing_task_id==null?'':scope.row.computing_task_id)+
                  '\n场景类型:'+(scope.row.data_file_tags_cn==null?'':scope.row.data_file_tags_cn)+
                  '\n点云文件:'+(scope.row.data_file_name==null?'':scope.row.data_file_name)+
                  '\n标注文件:'+(scope.row.true_value_file_name==null?'':scope.row.true_value_file_name)+
                  '\n感知文件:'+(scope.row.algo_task_out_path==null?'':scope.row.algo_task_out_path)+
                  '\nKPI统计目录:'+(scope.row.kpi_task_out_path==null?'':scope.row.kpi_task_out_path)+
                  '\nDUT结果视频:'+(scope.row.dut_point_cloud_video_path==null?'':scope.row.dut_point_cloud_video_path)
                  )" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i>
                </a>
                <!-- 英文 -->
                <a v-else @click.stop="" v-clipboard:copy="(
                  'Set task ID:'+(scope.row.pantent_computing_task_id==null?'':scope.row.pantent_computing_task_id)+
                  '\nFile task ID:'+(scope.row.computing_task_id==null?'':scope.row.computing_task_id)+
                  '\nScenario type:'+(scope.row.data_file_tags==null?'':scope.row.data_file_tags)+
                  '\nPoint cloud file:'+(scope.row.data_file_name==null?'':scope.row.data_file_name)+
                  '\nPerception file:'+(scope.row.true_value_file_name==null?'':scope.row.true_value_file_name)+
                  '\nLabel file:'+(scope.row.algo_task_out_path==null?'':scope.row.algo_task_out_path)+
                  '\nKPI statistics directory:'+(scope.row.kpi_task_out_path==null?'':scope.row.kpi_task_out_path)+
                  '\nDUT result video:'+(scope.row.dut_point_cloud_video_path==null?'':scope.row.dut_point_cloud_video_path)
                  )" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i>
                </a>
              </div>
              <div v-else>
                {{ scope.row.perception_set_name }}<br/>
                <a  @click.stop="" v-clipboard:copy="scope.row.perception_set_name" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="frames_count"  :label="$t('KPI_management.Frames')"  width="180" align="center">
          </el-table-column>
          <el-table-column prop="duration_s"  :label="$t('KPI_management.duration')+'/s'"  width="180" align="center">
          </el-table-column>

          <!-- 以下为index ['alls','car','van','truck','motorcycle','cyclist','pedestrian'] "-->
          <template v-if="precision_recall || tps">
            <el-table-column  v-for="(item, index) in ranserData_kpi_indexs" :key="index" :label="item" border align="center">
              <el-table-column label="tp"  align="center"  width="180" v-if="tps">
                <template v-if="scope.row.kpi_indexs && scope.row.kpi_indexs[item]" slot-scope="scope">
                    {{ scope.row.kpi_indexs[item].tp }}
                </template>
              </el-table-column>
              <el-table-column label="fp"  align="center"  width="180" v-if="tps">
                <template v-if="scope.row.kpi_indexs && scope.row.kpi_indexs[item]" slot-scope="scope">
                    {{ scope.row.kpi_indexs[item].fp }}
                </template>
              </el-table-column>
              <el-table-column label="fn"  align="center"  width="180" v-if="tps">
                <template v-if="scope.row.kpi_indexs && scope.row.kpi_indexs[item]" slot-scope="scope">
                    {{ scope.row.kpi_indexs[item].fn }}
                </template>
              </el-table-column>
              <el-table-column label="precision" v-if="precision_recall"   width="180" align="center">
                <template v-if="scope.row.kpi_indexs && scope.row.kpi_indexs[item]" slot-scope="scope">
                  <span v-bind:class="{ green: scope.row.kpi_indexs[item].precision >= 0.95, blue: (scope.row.kpi_indexs[item].precision >= 0.7 && scope.row.kpi_indexs[item].precision < 0.9), red: scope.row.kpi_indexs[item].precision < 0.7 }" >
                    {{ Math.round((scope.row.kpi_indexs[item].precision + Number.EPSILON) * 1000) / 10 }}%</span>
                </template>
              </el-table-column>
              <el-table-column  label="recall" v-if="precision_recall"  width="180" align="center">
                <template v-if="scope.row.kpi_indexs && scope.row.kpi_indexs[item]" slot-scope="scope">
                  <span v-bind:class="{ green: scope.row.kpi_indexs[item].recall >= 0.95, blue: (scope.row.kpi_indexs[item].recall >= 0.7 && scope.row.kpi_indexs[item].recall < 0.9), red: scope.row.kpi_indexs[item].recall < 0.7 }" >
                    {{ Math.round((scope.row.kpi_indexs[item].recall + Number.EPSILON) * 1000) / 10 }}%</span>
                </template>
              </el-table-column>
              <el-table-column label="f1_score"  width="180"  align="center" v-if="precision_recall">
                <template v-if="scope.row.kpi_indexs && scope.row.kpi_indexs[item]" slot-scope="scope">
                    {{ scope.row.kpi_indexs[item].f1_score }}
                </template>
              </el-table-column>
              <el-table-column  label="idsw"  width="180"  align="center" v-if="tps">
                <template v-if="scope.row.kpi_indexs && scope.row.kpi_indexs[item]" slot-scope="scope">
                    {{ scope.row.kpi_indexs[item].idsw }}
                </template>
              </el-table-column>
            </el-table-column>
          </template>
          <el-table-column fixed="right" :label="$t('table.export')"   align="center">
            <template slot-scope="scope">
              <!-- 下载csv -->
              <el-button type="primary" icon="el-icon-download" size="mini" @click.stop="openExportBox(scope.row.computing_task_id,scope.row)" circle v-if="!scope.row.results_sub_tasks"></el-button>
              <!-- 下载 kpi_matching_path-->
              <el-button type="info" icon="el-icon-download" size="mini" @click.stop="DownLoadkpi_matching_path(scope.row.computing_task_id,scope.row)" circle v-if="scope.row.results_sub_tasks&&scope.row.kpi_matching_path"></el-button>
            </template>
          </el-table-column>
        </el-table>
        <!-- 页码 -->
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[50]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>
    <keyIndicatorsVue :keyIndicatorsProps="keyIndicatorsProps" v-if="keyIndicatorsProps.dialogVisible"/>
    <objListVue :objListProps="objListProps"  v-if="objListProps.dialogVisible"/>
    <!-- 将文件导入感知集合  1、当前展开选中的父任务，2、弹窗显示隐藏 3、当前选择文件-->
    <import_file_perception_set  :expands_sub_tasks_file="computing_task_id_save_sub_tasks_maps.get(this.expands[0].computing_task_id)" @close_i="import_file_perception_set_data.dialogVisible = false" :import_file_perception_set_data="import_file_perception_set_data" :currentRow="currentRow"     v-if="import_file_perception_set_data.dialogVisible"/>
  </div>
</template>

<script>
import { obj_List,perception_set_kpi_results_list ,perception_set_kpi_results_sub_tasks,getTask_id ,get_kpi_pdf_path} from '@/api/kpi.js'



import moment from "moment"; //引入moment时间处理方法
// moment.locale("zh-cn");
// 长时间
export const time = function (value, formater = "YYYY-MM-DD HH:mm:ss") {
  return moment(value).format(formater);
};

//结果对比-主要指标
import keyIndicatorsVue from '../components/keyIndicators.vue'
import objListVue from '../components/objList.vue'



// import keyIndicatorsVue from '../components/keyIndicators.vue'
// 将场景从 集合结果页面导回 感知集合
import import_file_perception_set from '../components/import_file_perception_set.vue'
import CsvExportor from 'csv-exportor'


export default {
  components: { keyIndicatorsVue , objListVue , import_file_perception_set},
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
      ranserData_kpi_indexs: ['alls', 'car', 'van', 'truck', 'motorcycle', 'cyclist', 'pedestrian'],//渲染数据列名字
      ranserData_kpi_indexs_species:['tp','fp','fn','precision','recall','f1_score','idsw'],//渲染页面的
      //显示总任务筛选的数据
      allOption:[
        // {
        //   title:'title',
        //   value:'value'
        // }
      ],
      selectData_kpi_indexs: [
        { value: 'alls', label: '全部' },
        { value: 'car', label: '轿车' },
        { value: 'van', label: '箱货' },
        { value: 'truck', label: '卡车' },
        { value: 'motorcycle', label: '摩托车' },
        { value: 'cyclist', label: '自行车' },
        { value: 'pedestrian', label: '行人' }
      ],
      expands: [],//当前展开子任务的父任务
      expandedRowsLastState: {
        state: true,
        data: {}
      },
      expand_load_parms: {//查询文件参数
        obj_class: 'alls',
        precision_gt: '',//准确率大于
        precision_lt: '',////准确率小于
        recall_gt: '',//召回率大于
        recall_lt: '',//召回率小于
        sort: 'alls_precision',
        orderbysort:'-'
      },
      maps: new Map(),  // 用来记录每个层级懒加载函数的参数
      computing_task_id_save_sub_tasks_maps: new Map(),  // 用来记录每个层级懒加载函数的参数
      // 查询表单
      search_params: {
        // computing_task_id: '',  //集合任务ID
        // algorithm_name: '', //算法名称
        // perception_set_name: '',//集合名称
        // sort: '-ct_time',
        sort: 'alls_precision',
        orderbysort:'-'

      },
      // new
      // tableHeight: window.innerHeight - 195, //表格高度
      currentPage: 1,
      pageSize: 50,
      total: 0,
      keyIndicatorsProps: {
        dialogVisible: false
      },
      objListProps: {
        dialogVisible: false
      },
      relativeDataProps: {//相对位置22.12.29
        dialogVisible: false
      },
      multipleSelection: [],
      isfilter: 0,
      tableData: [],
      tableData2: [],
      Algorithms_list_Data: [],//算法列表
      filtersData: [
        { text: this.$t('KPI_management.show_selected_tasks_only'), value: '显示选中的' }
      ],
      currentRow: '',//当前子任务
      // computing_task_id:’‘,//请求到的对比 computing_task_id
      import_file_perception_set_data: {//文件导入感知集合
        dialogVisible: false,
      },
      precision_recall: true,//显示准召
      tps: false,//显示TP等
      multipleSelectioncsv:[],//筛选csv
    }
  },
  created() {
    // 查询所有感知集合KPI结果总任务
    this.getList()
  },
  mounted(){

    this.makeOption()//渲染排序
    this.layouttable()// 解决表格错位
  },
  watch: {
    precision_recall: {
      handler(newName, oldName) {
        this.layouttable()

      },
      immediate: true
    },
    tps: {
      handler(newName, oldName) {
        this.layouttable() // 解决表格错位

      },
      immediate: true
    }
  },
  methods: {
    getDate(){
      // 获取当前时间
      let now = new Date();

      // 获取年、月、日
      let year = now.getFullYear();
      let month = (now.getMonth() + 1).toString().padStart(2, '0');
      let day = now.getDate().toString().padStart(2, '0');

      // 获取时、分、秒
      let hours = now.getHours().toString().padStart(2, '0');
      let minutes = now.getMinutes().toString().padStart(2, '0');
      let seconds = now.getSeconds().toString().padStart(2, '0');

      // 输出结果
      console.log(`当前时间：${year}-${month}-${day} ${hours}:${minutes}:${seconds}`);
      return `[${year}-${month}-${day} ${hours}:${minutes}:${seconds}]`

    },
    stop_a(){
      console.log('复制');
    },
    // 九宫格
    openDetail(row) {
      // console.log(row);
      let self = this
      let routeUrl = self.$router.resolve({
        name: 'algorithmRelativePosition',//修改场景搜索结果详情页路由地址
        params: {
          // id: self.$Base64.encode(JSON.stringify(params))
          id: self.$Base64.encode(JSON.stringify(row))
        }
      })
      window.open(routeUrl.href, '_blank');

    },
    // pdf下载
    pdfdDownload(row) {
      console.log(row, 'pdf');
      get_kpi_pdf_path(row.kpi_id).then(res => {
        console.log(res);


        // pdf文件名
        // let name = row.kpi_task_id+'.pdf'
        let name = row.computing_task_id + '.pdf'

        let report_add = process.env.VUE_APP_BASE_API + '/' + res.report_add   //拼接地址pdf
        const a = document.createElement('a')
        // 这里是将url转成blob地址，
        fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
          a.href = URL.createObjectURL(blob)
          a.download = name || '' // 下载文件的名字
          document.body.appendChild(a)
          a.click()
        })
      }).catch(err=>{
        console.log(err);

        this.$message({
          showClose: true,
          message: this.$store.getters.language === 'zh'?err.error_message_cn:err.error_message,
          type: 'error'
        });

      })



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
    // 剪切板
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
    layouttable(){
      this.$nextTick(() => {
        this.$refs.singleTable.doLayout();// 解决表格错
      });
    },
    // 本行子文件下载
    openExportBox(id,row){
      this.$alert('数据导出为csv格式文件', '数据导出', {
        confirmButtonText: '导 出',
        callback: action => {
          console.log(action,'action')
          if(action == 'cancel'){

          }else if(action == 'confirm'){
            let params = this.expand_load_parms
            params.computing_task_id = id
            console.log(row,'rowrowrowrowrow')
            perception_set_kpi_results_sub_tasks(this.removeProperty(params)).then(res=>{
              res.forEach(item => {
                if (!item.data_file_name) {
                  item.data_file_name= this.$t('KPI_management.No_files')
                }
                item.results_sub_tasks = true
                item.pantent_computing_task_id = id
                // item.children = []
                // item.node = 1
              });
              let heads = ['algorithm_name', 'perception_set_name','data_file_name',"duration_s",
              'alls/f1_score','alls/fn','alls/fp','alls/idsw','alls/precision','alls/recall','alls/tp',
              'car/f1_score','car/fn','car/fp','car/idsw','car/precision','car/recall','car/tp',
              'cyclist/f1_score','cyclist/fn','cyclist/fp','cyclist/idsw','cyclist/precision','cyclist/recall','cyclist/tp',
              'motorcycle/f1_score','motorcycle/fn','motorcycle/fp','motorcycle/idsw','motorcycle/precision','motorcycle/recall','motorcycle/tp',
              'pedestrian/f1_score','pedestrian/fn','pedestrian/fp','pedestrian/idsw','pedestrian/precision','pedestrian/recall','pedestrian/tp',
              'truck/f1_score','truck/fn','truck/fp','truck/idsw','truck/precision','truck/recall','truck/tp',
              'van/f1_score','van/fn','van/fp','van/idsw','van/precision','van/recall','van/tp'
              ]  // csv表格的头部
              let csvData = []    // csv表格的内容
              let arrNew = res
              for(let i=0; i<arrNew.length; i++) {
                let obj = arrNew[i];    // 每行都是obj
                csvData.push({
                  'computing_task_id': obj.computing_task_id?obj.computing_task_id:'',
                  [heads[0]]: obj.algorithm_name,
                  [heads[1]]: obj.perception_set_name,
                  [heads[2]]: obj.data_file_name,
                  'frames_count': obj.frames_count?obj.frames_count:'',
                  [heads[3]]: obj.duration_s,
                  //alls
                  [heads[4]]: obj.kpi_indexs.alls&&obj.kpi_indexs.alls.f1_score!==null?obj.kpi_indexs.alls.f1_score:'',
                  [heads[5]]: obj.kpi_indexs.alls&&obj.kpi_indexs.alls.fn!==null?obj.kpi_indexs.alls.fn:'',
                  [heads[6]]: obj.kpi_indexs.alls&&obj.kpi_indexs.alls.fp!==null?obj.kpi_indexs.alls.fp:'',
                  [heads[7]]: obj.kpi_indexs.alls&&obj.kpi_indexs.alls.idsw!==null?obj.kpi_indexs.alls.idsw:'',
                  [heads[8]]: obj.kpi_indexs.alls&&obj.kpi_indexs.alls.precision!==null?obj.kpi_indexs.alls.precision:'',
                  [heads[9]]: obj.kpi_indexs.alls&&obj.kpi_indexs.alls.recall!==null?obj.kpi_indexs.alls.recall:'',
                  [heads[10]]: obj.kpi_indexs.alls&&obj.kpi_indexs.alls.tp!==null?obj.kpi_indexs.alls.tp:'',
                  //car
                  [heads[11]]: obj.kpi_indexs.car && obj.kpi_indexs.car.f1_score !== null ? obj.kpi_indexs.car.f1_score : '',
                  [heads[12]]: obj.kpi_indexs.car && obj.kpi_indexs.car.fn !== null ? obj.kpi_indexs.car.fn : '',
                  [heads[13]]: obj.kpi_indexs.car && obj.kpi_indexs.car.fp !== null ? obj.kpi_indexs.car.fp : '',
                  [heads[14]]: obj.kpi_indexs.car && obj.kpi_indexs.car.idsw !== null ? obj.kpi_indexs.car.idsw : '',
                  [heads[15]]: obj.kpi_indexs.car && obj.kpi_indexs.car.precision !== null ? obj.kpi_indexs.car.precision : '',
                  [heads[16]]: obj.kpi_indexs.car && obj.kpi_indexs.car.recall !== null ? obj.kpi_indexs.car.recall : '',
                  [heads[17]]: obj.kpi_indexs.car && obj.kpi_indexs.car.tp !== null ? obj.kpi_indexs.car.tp : '',
                  //cyclist
                  [heads[18]]: obj.kpi_indexs.cyclist && obj.kpi_indexs.cyclist.f1_score !== null ? obj.kpi_indexs.cyclist.f1_score : '',
                  [heads[19]]: obj.kpi_indexs.cyclist && obj.kpi_indexs.cyclist.fn !== null ? obj.kpi_indexs.cyclist.fn : '',
                  [heads[20]]: obj.kpi_indexs.cyclist && obj.kpi_indexs.cyclist.fp !== null ? obj.kpi_indexs.cyclist.fp : '',
                  [heads[21]]: obj.kpi_indexs.cyclist && obj.kpi_indexs.cyclist.idsw !== null ? obj.kpi_indexs.cyclist.idsw : '',
                  [heads[22]]: obj.kpi_indexs.cyclist && obj.kpi_indexs.cyclist.precision !== null ? obj.kpi_indexs.cyclist.precision : '',
                  [heads[23]]: obj.kpi_indexs.cyclist && obj.kpi_indexs.cyclist.recall !== null ? obj.kpi_indexs.cyclist.recall : '',
                  [heads[24]]: obj.kpi_indexs.cyclist && obj.kpi_indexs.cyclist.tp !== null ? obj.kpi_indexs.cyclist.tp : '',
                  //motorcycle

                  [heads[25]]: obj.kpi_indexs.motorcycle && obj.kpi_indexs.motorcycle.f1_score !== null ? obj.kpi_indexs.motorcycle.f1_score : '',
                  [heads[26]]: obj.kpi_indexs.motorcycle && obj.kpi_indexs.motorcycle.fn !== null ? obj.kpi_indexs.motorcycle.fn : '',
                  [heads[27]]: obj.kpi_indexs.motorcycle && obj.kpi_indexs.motorcycle.fp !== null ? obj.kpi_indexs.motorcycle.fp : '',
                  [heads[28]]: obj.kpi_indexs.motorcycle && obj.kpi_indexs.motorcycle.idsw !== null ? obj.kpi_indexs.motorcycle.idsw : '',
                  [heads[29]]: obj.kpi_indexs.motorcycle && obj.kpi_indexs.motorcycle.precision !== null ? obj.kpi_indexs.motorcycle.precision : '',
                  [heads[30]]: obj.kpi_indexs.motorcycle && obj.kpi_indexs.motorcycle.recall !== null ? obj.kpi_indexs.motorcycle.recall : '',
                  [heads[31]]: obj.kpi_indexs.motorcycle && obj.kpi_indexs.motorcycle.tp !== null ? obj.kpi_indexs.motorcycle.tp : '',
                  //pedestrian
                  [heads[32]]: obj.kpi_indexs.pedestrian&& obj.kpi_indexs.pedestrian.f1_score !== null ?obj.kpi_indexs.pedestrian.f1_score:'',
                  [heads[33]]: obj.kpi_indexs.pedestrian&& obj.kpi_indexs.pedestrian.fn !== null ?obj.kpi_indexs.pedestrian.fn:'',
                  [heads[34]]: obj.kpi_indexs.pedestrian&& obj.kpi_indexs.pedestrian.fp !== null ?obj.kpi_indexs.pedestrian.fp:'',
                  [heads[35]]: obj.kpi_indexs.pedestrian&& obj.kpi_indexs.pedestrian.idsw !== null ?obj.kpi_indexs.pedestrian.idsw:'',
                  [heads[36]]: obj.kpi_indexs.pedestrian&& obj.kpi_indexs.pedestrian.precision !== null ?obj.kpi_indexs.pedestrian.precision:'',
                  [heads[37]]: obj.kpi_indexs.pedestrian&& obj.kpi_indexs.pedestrian.recall !== null ?obj.kpi_indexs.pedestrian.recall:'',
                  [heads[38]]: obj.kpi_indexs.pedestrian&& obj.kpi_indexs.pedestrian.tp !== null ?obj.kpi_indexs.pedestrian.tp:'',
                  //truck

                  [heads[39]]: obj.kpi_indexs.truck&& obj.kpi_indexs.truck.f1_score !== null ?obj.kpi_indexs.truck.f1_score:'',
                  [heads[40]]: obj.kpi_indexs.truck&& obj.kpi_indexs.truck.fn !== null ?obj.kpi_indexs.truck.fn:'',
                  [heads[41]]: obj.kpi_indexs.truck&& obj.kpi_indexs.truck.fp !== null ?obj.kpi_indexs.truck.fp:'',
                  [heads[42]]: obj.kpi_indexs.truck&& obj.kpi_indexs.truck.idsw !== null ?obj.kpi_indexs.truck.idsw:'',
                  [heads[43]]: obj.kpi_indexs.truck&& obj.kpi_indexs.truck.precision !== null ?obj.kpi_indexs.truck.precision:'',
                  [heads[44]]: obj.kpi_indexs.truck&& obj.kpi_indexs.truck.recall !== null ?obj.kpi_indexs.truck.recall:'',
                  [heads[45]]: obj.kpi_indexs.truck&& obj.kpi_indexs.truck.tp !== null ?obj.kpi_indexs.truck.tp:'',

                  //van

                  [heads[46]]: obj.kpi_indexs.van&& obj.kpi_indexs.van.f1_score !== null ?obj.kpi_indexs.van.f1_score:'',
                  [heads[47]]: obj.kpi_indexs.van&& obj.kpi_indexs.van.fn !== null ?obj.kpi_indexs.van.fn:'',
                  [heads[48]]: obj.kpi_indexs.van&& obj.kpi_indexs.van.fp !== null ?obj.kpi_indexs.van.fp:'',
                  [heads[49]]: obj.kpi_indexs.van&& obj.kpi_indexs.van.idsw !== null ?obj.kpi_indexs.van.idsw:'',
                  [heads[50]]: obj.kpi_indexs.van&& obj.kpi_indexs.van.precision !== null ?obj.kpi_indexs.van.precision:'',
                  [heads[51]]: obj.kpi_indexs.van&& obj.kpi_indexs.van.recall !== null ?obj.kpi_indexs.van.recall:'',
                  [heads[52]]: obj.kpi_indexs.van&& obj.kpi_indexs.van.tp !== null ?obj.kpi_indexs.van.tp:'',

                })

                // csvData.unshift(7)
                console.log(csvData,'csvData')
              }
              heads.splice(3, 0, 'frames_count');
              heads.unshift("computing_task_id")
              // 导出csv文件:
              CsvExportor.downloadCsv(
                csvData,
                { header: heads },
                'algorithm_name_'+row.algorithm_name+this.getDate()+'.csv'
              )
            }).catch(err=>{
              console.log(err)
            })
          }

        }
      });
    },
    // 文件kpi_matching_path
    DownLoadkpi_matching_path(id,row){
      console.log(id,row);
        if(row.kpi_matching_path){

        }

        // let name = row.kpi_task_id+'.pdf'
        let name = id + '.csv'

        let report_add = process.env.VUE_APP_BASE_API + '/' + row.kpi_matching_path  //拼接地址pdf
        const a = document.createElement('a')
        // 这里是将url转成blob地址，
        fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
          a.href = URL.createObjectURL(blob)
          a.download = name || '' // 下载文件的名字
          document.body.appendChild(a)
          a.click()
        })


    },
    // 本页集合下载
    openExportBoxDownloadSet(){
      this.$alert('数据导出为csv格式文件', '数据导出', {
        confirmButtonText: '导 出',
        callback: action => {
          console.log(action,'action')
          if(action == 'cancel'){

          }else if(action == 'confirm'){


            this.search_params.offset = (this.currentPage - 1) * this.pageSize
            this.search_params.limit = this.pageSize
            perception_set_kpi_results_list(this.search_params).then(res=>{
              let heads

              // csv表格的头部-全部
              let heads_all = ['computing_task_id','algorithm_name', 'perception_set_name','frames_count',"duration_s",
              'alls/f1_score','alls/fn','alls/fp','alls/idsw','alls/precision','alls/recall','alls/tp',
              'car/f1_score','car/fn','car/fp','car/idsw','car/precision','car/recall','car/tp',
              'cyclist/f1_score','cyclist/fn','cyclist/fp','cyclist/idsw','cyclist/precision','cyclist/recall','cyclist/tp',
              'motorcycle/f1_score','motorcycle/fn','motorcycle/fp','motorcycle/idsw','motorcycle/precision','motorcycle/recall','motorcycle/tp',
              'pedestrian/f1_score','pedestrian/fn','pedestrian/fp','pedestrian/idsw','pedestrian/precision','pedestrian/recall','pedestrian/tp',
              'truck/f1_score','truck/fn','truck/fp','truck/idsw','truck/precision','truck/recall','truck/tp',
              'van/f1_score','van/fn','van/fp','van/idsw','van/precision','van/recall','van/tp'
              ]

              // csv表格的头部-无准召和tp等
              let heads_min = ['computing_task_id','algorithm_name', 'perception_set_name','frames_count',"duration_s",
              ]


               // csv表格的头部-准召
              let heads_zhunzhao = ['computing_task_id','algorithm_name', 'perception_set_name','frames_count',"duration_s",
              'alls/f1_score','alls/precision','alls/recall',
              'car/f1_score','car/precision','car/recall',
              'cyclist/f1_score','cyclist/precision','cyclist/recall',
              'motorcycle/f1_score','motorcycle/precision','motorcycle/recall',
              'pedestrian/f1_score','pedestrian/precision','pedestrian/recall',
              'truck/f1_score','truck/precision','truck/recall',
              'van/f1_score','van/precision','van/recall',
              ]

              //  // csv表格的头部-tp等
              let heads_tp = ['computing_task_id','algorithm_name', 'perception_set_name','frames_count',"duration_s",
              'alls/fn','alls/fp','alls/idsw','alls/tp',
              'car/fn','car/fp','car/idsw','car/tp',
              'cyclist/fn','cyclist/fp','cyclist/idsw','cyclist/tp',
              'motorcycle/fn','motorcycle/fp','motorcycle/idsw','motorcycle/tp',
              'pedestrian/fn','pedestrian/fp','pedestrian/idsw','pedestrian/tp',
              'truck/fn','truck/fp','truck/idsw','truck/tp',
              'van/fn','van/fp','van/idsw','van/tp'

              ]
            if (this.precision_recall&&this.tps) {
              heads = heads_all
            }else if (this.precision_recall&&!this.tps) {
              heads = heads_zhunzhao
            } else if (!this.precision_recall&&this.tps) {
              heads = heads_tp
            }else if (!this.precision_recall&&!this.tps) {
              heads = heads_min
            }



              let csvData = []    // csv表格的内容
              // let arrNew = res.results
              let arrNew = this.isfilter==1 ?this.multipleSelectioncsv:this.tableData


              console.log(this.tableData,'this.tableData');

              console.log(res,'数据');
              for(let i=0; i<arrNew.length; i++) {

                let obj = arrNew[i];    // 每行都是obj 不存在的属性用空字符替代

                let pushData={}

                // for(let j=0; j<heads.length; j++){
                //   // 存在 / (algorithm_name 或者 alls/f1_score两类)

                //   pushData[heads[j]] = heads[j].includes("/") ?

                //     ((obj[heads[j].split("/")[0]]?obj[heads[j].split("/")[0]][heads[j].split("/")[1]]:'')) :

                //     obj[heads[j]]

                // }


                for(let j = 0; j < heads.length; j++) {
                  // 判断当前元素是否包含 /
                  if (heads[j].includes("/")) {
                    // 如果包含，说明是形如 alls/f1_score 的元素，需要进行二次解析
                    const [key1, key2] = heads[j].split("/"); // 分别获取 alls 和 f1_score
                    console.log(key1,key2);
                    // 判断 obj 对象中是否包含 key1，如果存在则再判断 key1 对应的对象中是否包含 key2
                    // 如果包含，则取出该元素的值，否则取空字符串
                    pushData[heads[j]] = obj.kpi_indexs&&obj.kpi_indexs[key1]&&obj.kpi_indexs[key1][key2]!==null ? obj.kpi_indexs[key1][key2] : "";
                    console.log(pushData[heads[j]]);
                  } else {
                    // 如果不包含 /，说明是形如 algorithm_name 的元素，直接从 obj 中获取该元素的值
                    pushData[heads[j]] = obj[heads[j]];
                  }

                }

                csvData.push(pushData)
                // csvData.push({
                //   'computing_task_id': obj.computing_task_id?obj.computing_task_id:'',
                //   'algorithm_name': obj.algorithm_name,
                //   'perception_set_name': obj.perception_set_name,
                //   'frames_count': obj.frames_count?obj.frames_count:'',
                //   'duration_s': obj.duration_s,
                //   //alls
                //   'palls/f1_score': obj.kpi_indexs.alls?obj.kpi_indexs.alls.f1_score+'测试':'',
                //   'alls/fn': obj.kpi_indexs.alls?obj.kpi_indexs.alls.fn:'',
                //   'alls/fp': obj.kpi_indexs.alls?obj.kpi_indexs.alls.fp:'',
                //   'alls/idsw': obj.kpi_indexs.alls?obj.kpi_indexs.alls.idsw:'',
                //   'alls/precision': obj.kpi_indexs.alls?obj.kpi_indexs.alls.precision:'',
                //   'alls/recall': obj.kpi_indexs.alls?obj.kpi_indexs.alls.recall:'',
                //   'alls/tp': obj.kpi_indexs.alls?obj.kpi_indexs.alls.tp:'',
                //   //car
                //   'car/f1_score': obj.kpi_indexs.car?obj.kpi_indexs.car.f1_score:'',
                //   'car/fn': obj.kpi_indexs.car?obj.kpi_indexs.car.fn:'',
                //   'car/fp': obj.kpi_indexs.car?obj.kpi_indexs.car.fp:'',
                //   'car/idsw': obj.kpi_indexs.car?obj.kpi_indexs.car.idsw:'',
                //   'car/precision': obj.kpi_indexs.car?obj.kpi_indexs.car.precision:'',
                //   'car/recall': obj.kpi_indexs.car?obj.kpi_indexs.car.recall:'',
                //   'car/tp': obj.kpi_indexs.car?obj.kpi_indexs.car.tp:'',
                //   //cyclist
                //   'cyclist/f1_score': obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.f1_score:'',
                //   'cyclist/fn': obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.fn:'',
                //   'cyclist/fp': obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.fp:'',
                //   'cyclist/idsw': obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.idsw:'',
                //   'cyclist/precision': obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.precision:'',
                //   'cyclist/recall': obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.recall:'',
                //   'cyclist/tp': obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.tp:'',
                //   //motorcycle
                //   'motorcycle/f1_score': obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.f1_score:'',
                //   'motorcycle/fn': obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.fn:'',
                //   'motorcycle/fp': obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.fp:'',
                //   'motorcycle/idsw': obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.idsw:'',
                //   [heads[29]]: obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.precision:'',
                //   [heads[30]]: obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.recall:'',
                //   [heads[31]]: obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.tp:'',
                //   //pedestrian
                //   [heads[32]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.f1_score:'',
                //   [heads[33]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.fn:'',
                //   [heads[34]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.fp:'',
                //   [heads[35]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.idsw:'',
                //   [heads[36]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.precision:'',
                //   [heads[37]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.recall:'',
                //   [heads[38]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.tp:'',
                //   //truck
                //   [heads[39]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.f1_score:'',
                //   [heads[40]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.fn:'',
                //   [heads[41]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.fp:'',
                //   [heads[42]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.idsw:'',
                //   [heads[43]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.precision:'',
                //   [heads[44]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.recall:'',
                //   [heads[45]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.tp:'',
                //   //van
                //   [heads[46]]: obj.kpi_indexs.van?obj.kpi_indexs.van.f1_score:'',
                //   [heads[47]]: obj.kpi_indexs.van?obj.kpi_indexs.van.fn:'',
                //   [heads[48]]: obj.kpi_indexs.van?obj.kpi_indexs.van.fp:'',
                //   [heads[49]]: obj.kpi_indexs.van?obj.kpi_indexs.van.idsw:'',
                //   [heads[50]]: obj.kpi_indexs.van?obj.kpi_indexs.van.precision:'',
                //   [heads[51]]: obj.kpi_indexs.van?obj.kpi_indexs.van.recall:'',
                //   [heads[52]]: obj.kpi_indexs.van?obj.kpi_indexs.van.tp:'',
                // })

              }
              // heads.unshift("computing_task_id")
              // 导出csv文件:
              console.log(csvData);
              CsvExportor.downloadCsv(
                csvData,
                { header: heads },
                'results_list'+(this.search_params.offset+1)+'-'+(this.search_params.offset+this.pageSize)+this.getDate()+'.csv'
              )
            }).catch(err=>{
              console.log(err)
            })
          }

        }
      });
    },
    //文件结果列表
    openExportBoxDownloadFile(){
      this.$alert('数据导出为csv格式文件', '数据导出', {
        confirmButtonText: '导 出',
        callback: action => {
          console.log(action,'action')
          if(action == 'cancel'){

          }else if(action == 'confirm'){
            this.search_params.offset = (this.currentPage - 1) * this.pageSize
            this.search_params.limit = this.pageSize
            let params = this.search_params
            params.include_subtasks = true
            perception_set_kpi_results_list(params).then(res=>{
              // res.forEach(item => {
              //   if (!item.data_file_name) {
              //     item.data_file_name= this.$t('KPI_management.No_files')
              //   }

              // });
              let heads = ['algorithm_name', 'perception_set_name','data_file_name',"duration_s",
              'alls/f1_score','alls/fn','alls/fp','alls/idsw','alls/precision','alls/recall','alls/tp',
              'car/f1_score','car/fn','car/fp','car/idsw','car/precision','car/recall','car/tp',
              'cyclist/f1_score','cyclist/fn','cyclist/fp','cyclist/idsw','cyclist/precision','cyclist/recall','cyclist/tp',
              'motorcycle/f1_score','motorcycle/fn','motorcycle/fp','motorcycle/idsw','motorcycle/precision','motorcycle/recall','motorcycle/tp',
              'pedestrian/f1_score','pedestrian/fn','pedestrian/fp','pedestrian/idsw','pedestrian/precision','pedestrian/recall','pedestrian/tp',
              'truck/f1_score','truck/fn','truck/fp','truck/idsw','truck/precision','truck/recall','truck/tp',
              'van/f1_score','van/fn','van/fp','van/idsw','van/precision','van/recall','van/tp'
              ]  // csv表格的头部
              let csvData = []    // csv表格的内容
              let arrNew = res.results
              console.log(res,'数据');
              for(let i=0; i<arrNew.length; i++) {

                let obj = arrNew[i];    // 每行都是obj
                csvData.push({
                  [heads[0]]: obj.algorithm_name,
                  [heads[1]]: obj.perception_set_name,
                  [heads[2]]: obj.data_file_name?obj.data_file_name:'',
                  [heads[3]]: obj.duration_s,
                  //alls
                  [heads[4]]: obj.kpi_indexs.alls?obj.kpi_indexs.alls.f1_score:'',
                  [heads[5]]: obj.kpi_indexs.alls?obj.kpi_indexs.alls.fn:'',
                  [heads[6]]: obj.kpi_indexs.alls?obj.kpi_indexs.alls.fp:'',
                  [heads[7]]: obj.kpi_indexs.alls?obj.kpi_indexs.alls.idsw:'',
                  [heads[8]]: obj.kpi_indexs.alls?obj.kpi_indexs.alls.precision:'',
                  [heads[9]]: obj.kpi_indexs.alls?obj.kpi_indexs.alls.recall:'',
                  [heads[10]]: obj.kpi_indexs.alls?obj.kpi_indexs.alls.tp:'',
                  //car
                  [heads[11]]: obj.kpi_indexs.car?obj.kpi_indexs.car.f1_score:'',
                  [heads[12]]: obj.kpi_indexs.car?obj.kpi_indexs.car.fn:'',
                  [heads[13]]: obj.kpi_indexs.car?obj.kpi_indexs.car.fp:'',
                  [heads[14]]: obj.kpi_indexs.car?obj.kpi_indexs.car.idsw:'',
                  [heads[15]]: obj.kpi_indexs.car?obj.kpi_indexs.car.precision:'',
                  [heads[16]]: obj.kpi_indexs.car?obj.kpi_indexs.car.recall:'',
                  [heads[17]]: obj.kpi_indexs.car?obj.kpi_indexs.car.tp:'',
                  //cyclist
                  [heads[18]]: obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.f1_score:'',
                  [heads[19]]: obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.fn:'',
                  [heads[20]]: obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.fp:'',
                  [heads[21]]: obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.idsw:'',
                  [heads[22]]: obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.precision:'',
                  [heads[23]]: obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.recall:'',
                  [heads[24]]: obj.kpi_indexs.cyclist?obj.kpi_indexs.cyclist.tp:'',
                  //motorcycle
                  [heads[25]]: obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.f1_score:'',
                  [heads[26]]: obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.fn:'',
                  [heads[27]]: obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.fp:'',
                  [heads[28]]: obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.idsw:'',
                  [heads[29]]: obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.precision:'',
                  [heads[30]]: obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.recall:'',
                  [heads[31]]: obj.kpi_indexs.motorcycle?obj.kpi_indexs.motorcycle.tp:'',
                  //pedestrian
                  [heads[32]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.f1_score:'',
                  [heads[33]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.fn:'',
                  [heads[34]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.fp:'',
                  [heads[35]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.idsw:'',
                  [heads[36]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.precision:'',
                  [heads[37]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.recall:'',
                  [heads[38]]: obj.kpi_indexs.pedestrian?obj.kpi_indexs.pedestrian.tp:'',
                  //truck
                  [heads[39]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.f1_score:'',
                  [heads[40]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.fn:'',
                  [heads[41]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.fp:'',
                  [heads[42]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.idsw:'',
                  [heads[43]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.precision:'',
                  [heads[44]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.recall:'',
                  [heads[45]]: obj.kpi_indexs.truck?obj.kpi_indexs.truck.tp:'',
                  //van
                  [heads[46]]: obj.kpi_indexs.van?obj.kpi_indexs.van.f1_score:'',
                  [heads[47]]: obj.kpi_indexs.van?obj.kpi_indexs.van.fn:'',
                  [heads[48]]: obj.kpi_indexs.van?obj.kpi_indexs.van.fp:'',
                  [heads[49]]: obj.kpi_indexs.van?obj.kpi_indexs.van.idsw:'',
                  [heads[50]]: obj.kpi_indexs.van?obj.kpi_indexs.van.precision:'',
                  [heads[51]]: obj.kpi_indexs.van?obj.kpi_indexs.van.recall:'',
                  [heads[52]]: obj.kpi_indexs.van?obj.kpi_indexs.van.tp:'',
                })

                console.log(arrNew[i].subtasks,'数据循环 subtasks');

                // load subtasks 子任务写入
                  for(let x=0; x<arrNew[i].subtasks.length; x++) {

                    let subtasks_obj = arrNew[i].subtasks[x];
                    // console.log(subtasks_obj.data_file_name);
                    // console.log(subtasks_obj,'subtasks_obj');
                        // subtasks 写入行
                    csvData.push({
                      [heads[0]]: subtasks_obj.algorithm_name,
                      // [heads[1]]: subtasks_obj.perception_set_name,
                      [heads[1]]: subtasks_obj.data_file_tags_cn,
                      [heads[2]]: subtasks_obj.data_file_name?subtasks_obj.data_file_name:'',
                      [heads[3]]: subtasks_obj.duration_s,
                      //alls
                      [heads[4]]: subtasks_obj.kpi_indexs.alls?subtasks_obj.kpi_indexs.alls.f1_score:'',
                      [heads[5]]: subtasks_obj.kpi_indexs.alls?subtasks_obj.kpi_indexs.alls.fn:'',
                      [heads[6]]: subtasks_obj.kpi_indexs.alls?subtasks_obj.kpi_indexs.alls.fp:'',
                      [heads[7]]: subtasks_obj.kpi_indexs.alls?subtasks_obj.kpi_indexs.alls.idsw:'',
                      [heads[8]]: subtasks_obj.kpi_indexs.alls?subtasks_obj.kpi_indexs.alls.precision:'',
                      [heads[9]]: subtasks_obj.kpi_indexs.alls?subtasks_obj.kpi_indexs.alls.recall:'',
                      [heads[10]]: subtasks_obj.kpi_indexs.alls?subtasks_obj.kpi_indexs.alls.tp:'',
                      //car
                      [heads[11]]: subtasks_obj.kpi_indexs.car?subtasks_obj.kpi_indexs.car.f1_score:'',
                      [heads[12]]: subtasks_obj.kpi_indexs.car?subtasks_obj.kpi_indexs.car.fn:'',
                      [heads[13]]: subtasks_obj.kpi_indexs.car?subtasks_obj.kpi_indexs.car.fp:'',
                      [heads[14]]: subtasks_obj.kpi_indexs.car?subtasks_obj.kpi_indexs.car.idsw:'',
                      [heads[15]]: subtasks_obj.kpi_indexs.car?subtasks_obj.kpi_indexs.car.precision:'',
                      [heads[16]]: subtasks_obj.kpi_indexs.car?subtasks_obj.kpi_indexs.car.recall:'',
                      [heads[17]]: subtasks_obj.kpi_indexs.car?subtasks_obj.kpi_indexs.car.tp:'',
                      //cyclist
                      [heads[18]]: subtasks_obj.kpi_indexs.cyclist?subtasks_obj.kpi_indexs.cyclist.f1_score:'',
                      [heads[19]]: subtasks_obj.kpi_indexs.cyclist?subtasks_obj.kpi_indexs.cyclist.fn:'',
                      [heads[20]]: subtasks_obj.kpi_indexs.cyclist?subtasks_obj.kpi_indexs.cyclist.fp:'',
                      [heads[21]]: subtasks_obj.kpi_indexs.cyclist?subtasks_obj.kpi_indexs.cyclist.idsw:'',
                      [heads[22]]: subtasks_obj.kpi_indexs.cyclist?subtasks_obj.kpi_indexs.cyclist.precision:'',
                      [heads[23]]: subtasks_obj.kpi_indexs.cyclist?subtasks_obj.kpi_indexs.cyclist.recall:'',
                      [heads[24]]: subtasks_obj.kpi_indexs.cyclist?subtasks_obj.kpi_indexs.cyclist.tp:'',
                      //motorcycle
                      [heads[25]]: subtasks_obj.kpi_indexs.motorcycle?subtasks_obj.kpi_indexs.motorcycle.f1_score:'',
                      [heads[26]]: subtasks_obj.kpi_indexs.motorcycle?subtasks_obj.kpi_indexs.motorcycle.fn:'',
                      [heads[27]]: subtasks_obj.kpi_indexs.motorcycle?subtasks_obj.kpi_indexs.motorcycle.fp:'',
                      [heads[28]]: subtasks_obj.kpi_indexs.motorcycle?subtasks_obj.kpi_indexs.motorcycle.idsw:'',
                      [heads[29]]: subtasks_obj.kpi_indexs.motorcycle?subtasks_obj.kpi_indexs.motorcycle.precision:'',
                      [heads[30]]: subtasks_obj.kpi_indexs.motorcycle?subtasks_obj.kpi_indexs.motorcycle.recall:'',
                      [heads[31]]: subtasks_obj.kpi_indexs.motorcycle?subtasks_obj.kpi_indexs.motorcycle.tp:'',
                      //pedestrian
                      [heads[32]]: subtasks_obj.kpi_indexs.pedestrian?subtasks_obj.kpi_indexs.pedestrian.f1_score:'',
                      [heads[33]]: subtasks_obj.kpi_indexs.pedestrian?subtasks_obj.kpi_indexs.pedestrian.fn:'',
                      [heads[34]]: subtasks_obj.kpi_indexs.pedestrian?subtasks_obj.kpi_indexs.pedestrian.fp:'',
                      [heads[35]]: subtasks_obj.kpi_indexs.pedestrian?subtasks_obj.kpi_indexs.pedestrian.idsw:'',
                      [heads[36]]: subtasks_obj.kpi_indexs.pedestrian?subtasks_obj.kpi_indexs.pedestrian.precision:'',
                      [heads[37]]: subtasks_obj.kpi_indexs.pedestrian?subtasks_obj.kpi_indexs.pedestrian.recall:'',
                      [heads[38]]: subtasks_obj.kpi_indexs.pedestrian?subtasks_obj.kpi_indexs.pedestrian.tp:'',
                      //truck
                      [heads[39]]: subtasks_obj.kpi_indexs.truck?subtasks_obj.kpi_indexs.truck.f1_score:'',
                      [heads[40]]: subtasks_obj.kpi_indexs.truck?subtasks_obj.kpi_indexs.truck.fn:'',
                      [heads[41]]: subtasks_obj.kpi_indexs.truck?subtasks_obj.kpi_indexs.truck.fp:'',
                      [heads[42]]: subtasks_obj.kpi_indexs.truck?subtasks_obj.kpi_indexs.truck.idsw:'',
                      [heads[43]]: subtasks_obj.kpi_indexs.truck?subtasks_obj.kpi_indexs.truck.precision:'',
                      [heads[44]]: subtasks_obj.kpi_indexs.truck?subtasks_obj.kpi_indexs.truck.recall:'',
                      [heads[45]]: subtasks_obj.kpi_indexs.truck?subtasks_obj.kpi_indexs.truck.tp:'',
                      //van
                      [heads[46]]: subtasks_obj.kpi_indexs.van?subtasks_obj.kpi_indexs.van.f1_score:'',
                      [heads[47]]: subtasks_obj.kpi_indexs.van?subtasks_obj.kpi_indexs.van.fn:'',
                      [heads[48]]: subtasks_obj.kpi_indexs.van?subtasks_obj.kpi_indexs.van.fp:'',
                      [heads[49]]: subtasks_obj.kpi_indexs.van?subtasks_obj.kpi_indexs.van.idsw:'',
                      [heads[50]]: subtasks_obj.kpi_indexs.van?subtasks_obj.kpi_indexs.van.precision:'',
                      [heads[51]]: subtasks_obj.kpi_indexs.van?subtasks_obj.kpi_indexs.van.recall:'',
                      [heads[52]]: subtasks_obj.kpi_indexs.van?subtasks_obj.kpi_indexs.van.tp:'',
                    })
                    // console.log(csvData);

                  }


              }
              // 导出csv文件:
              CsvExportor.downloadCsv(
                csvData,
                { header: heads },
                'results_list'+(this.search_params.offset+1)+'-'+(this.search_params.offset+this.pageSize)+this.getDate()+'_all_file.csv'
              )
            }).catch(err=>{
              console.log(err)
            })
          }

        }
      });
    },
    // 感知集合 KPI 结果查询
    searchLoadlist(){
      // 浮点数转换
      this.expand_load_parms.precision_gt =this.expand_load_parms.precision_gt? parseFloat(this.expand_load_parms.precision_gt):''
      this.expand_load_parms.precision_lt=this.expand_load_parms.precision_lt?parseFloat(this.expand_load_parms.precision_lt):''
      this.expand_load_parms.recall_gt = this.expand_load_parms.recall_gt?parseFloat(this.expand_load_parms.recall_gt):''
      this.expand_load_parms.precision_lt = this.expand_load_parms.precision_lt?parseFloat(this.expand_load_parms.precision_lt):''
      // console.log(this.expands,'zhankai');
      this.$nextTick(() => {
          //必须打开子任务
          if (!this.expands.length||(!this.expandedRowsLastState.state&&(this.expandedRowsLastState.data==this.expands[0]))) {
            this.$message({
              message:this.$store.getters.language === 'zh'?'请您先展开一个集合结果，然后才能查询集合中的文件结果':'Please expand a scenario before querying the file results in the scenario.' ,
              type: 'warning'
            });
            return
          }
          // 输入必须存在
          if (!(this.expand_load_parms.precision_gt||this.expand_load_parms.precision_lt||this.expand_load_parms.recall_gt||this.expand_load_parms.recall_lt)) {
            // this.$message({
            //   message:this.$store.getters.language === 'zh'?'请输入筛选条件':'Please enter the filter criteria.' ,
            //   type: 'warning'
            // });
            // return
          }else{
            // 输入左小右大 异常提示
            if ((this.expand_load_parms.precision_gt&&this.expand_load_parms.precision_lt&&(this.expand_load_parms.precision_gt>this.expand_load_parms.precision_lt))||(this.expand_load_parms.recall_gt&&this.expand_load_parms.recall_lt&&(this.expand_load_parms.recall_gt>this.expand_load_parms.recall_lt))) {
              this.$message({
                message:this.$store.getters.language === 'zh'?'您填写的查询范围不可用，请修改后再次尝试。':'The query range you filled in is unavailable, please edit it and try again.' ,
                type: 'warning'
              });
              return
            }
          }

          // 处理子任务

          const { tree, treeNode, resolve } = this.maps.get(this.expands[0].computing_task_id)//取出对应的节点数据
          this.$set(this.$refs.singleTable.store.states.lazyTreeNodeMap, this.expands[0].computing_task_id, []); //将对应节点下的数据清空，从而实现数据的重新加载
          this.load( tree, treeNode, resolve ) //重新加载子任务数据

          console.log(tree, treeNode, resolve,' 搜索取出');
        //
        })

    },
    // 文件导入感知集合
    handleImport_file_perception_set(){
      console.log(this.currentRow,'导入currentRow');
      if (!this.currentRow.perception_scene_id) {
        this.$message({
          message: this.$t('KPI_management.No_subtasks_selected'),
          type: 'warning'
        });
        return
      }
      //必须打开子任务
      if (!this.expands.length||(!this.expandedRowsLastState.state&&(this.expandedRowsLastState.data==this.expands[0]))) {
            this.$message({
              message:this.$store.getters.language === 'zh'?'请您先展开一个集合结果，然后才能查询集合中的文件结果':'Please expand a scenario before querying the file results in the scenario.' ,
              type: 'warning'
            });
            return
          }
      // if (this.expands.length<1) {
      //   this.$message({
      //     message: this.$store.getters.language === 'zh' ? '请您先展开一个集合结果，然后才能查询集合中的文件结果' : 'Please expand a scenario before querying the file results in the scenario.',
      //     type: 'warning'
      //   });
      //   return
      // }
      this.import_file_perception_set_data.dialogVisible = true
    },
    // 是否可勾选
    performSelect(row){
      if(row.results_sub_tasks){
            return false  //不可勾选
        }else{
            return true  //可勾选
        }

    },
    // 当前选中子任务
    handlecurrentRowChange(val) {
      if (val.hasChildren) {
        this.$message({
        message: this.$t('KPI_management.Please_click_the_file_corresponding_to_the_subtask'),
        type: 'warning'
      });
        this.currentRow = '';
        return
      }
      this.currentRow = val;
      this.import_file_perception_set_data.nowselect
      this.$message(this.$t('KPI_management.Corresponding_file')+'：'+val.data_file_name);

    },
    // 过滤 布尔值返回
    filterHandler(value, row, column) {
      this.multipleSelectioncsv =Array.from(this.multipleSelection)  //csv导出用
      let istrue = false
      this.multipleSelection.forEach(item => {
          if (row.computing_task_id == item.computing_task_id) {
            console.log(item,'itme',row.computing_task_id,'row.computing_task_id',item.computing_task_id,'item.computing_task_id ');
            istrue = true
            return
          }
        });
      // return row[property] === value;

      return istrue
    },
    // 筛选 仅显示选中的
    filter(){
      // 清除数组
      let multipleSelection =Array.from(this.multipleSelection)
      this.multipleSelectioncsv =Array.from(this.multipleSelection)  //csv导出用
      this.tableData = []
      this.tableData = Array.from(this.multipleSelection)
      // this.multipleSelection =[...this.tableData]
      // 导入筛选条件
      // this.multipleSelection = []
      // this.$nextTick(() => {
      //     this.$refs.singleTable.toggleRowSelection(multipleSelection)
      // })
      // this.toggleSelection(multipleSelection)
      // this.toggleSelection(multipleSelection)
      // this.toggleSelection(multipleSelection)
      // multipleSelection.forEach(item => {
      //       this.$refs.singleTable.toggleRowSelection(item);
      // });


      this.$nextTick(() => {
          this.$refs.singleTable.toggleRowSelection(multipleSelection)

        // multipleSelection.forEach(item => {
        //       this.$refs.singleTable.toggleRowSelection(item);
        // });
      })
      this.multipleSelection = Array.from(multipleSelection)
      // 不显示筛选
      this.isfilter = 1
      // console.log('this.multipleSelection',multipleSelection);
      console.log(this.isfilter,'筛选');
    },
    refilter(){
      let multipleSelection =Array.from(this.multipleSelection)
      this.tableData =  Array.from(this.tableData2)
      this.$nextTick(() => {
          // this.$refs.singleTable.toggleRowSelection(multipleSelection)

        multipleSelection.forEach(item => {
              this.$refs.singleTable.toggleRowSelection(item);
        });
      })
      // this.multipleSelection = multipleSelection

        this.isfilter = 0
      // multipleSelection.forEach(item => {
      //       this.$refs.singleTable.toggleRowSelection(item);
      // });
    // 移除筛选
    console.log(this.isfilter,'筛选');


    },

    // 选中（数据裁剪）
    toggleSelection(rows) {
    // console.log(rows,'rows');
      if (rows) {
        rows.forEach(row => {
          this.$refs.singleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.singleTable.clearSelection();
      }
    },

    tableRowClassName({row, rowIndex}) {
      if (row.hasChildren) {
        return 'warning-row';
      }else{
        return 'ischildren';
      }
      // if (rowIndex === 1) {
      //   return 'warning-row';
      // } else if (rowIndex === 3) {
      //   return 'success-row';
      // }
      return '';
    },
    // 清除筛选
    // clearFilter() {

    //     this.$refs.filterTable.clearFilter();
    // },
     // 懒加载 针对打开子任务
    load(tree, treeNode, resolve) {
      this.maps.set(tree.computing_task_id, { tree, treeNode, resolve }) //存储
      // 获取过滤文件参数
      // let params = this.expand_load_parms
      const mergedObj = Object.assign({}, this.expand_load_parms);
      mergedObj.sort = mergedObj.orderbysort+mergedObj.sort
      mergedObj.orderbysort = undefined
      mergedObj.computing_task_id =  tree.computing_task_id

      perception_set_kpi_results_sub_tasks(this.removeProperty(mergedObj)).then(res=>{
        res.forEach(item => {
          if (!item.data_file_name) {
            item.data_file_name= this.$t('KPI_management.No_files')
          }
          item.results_sub_tasks = true
          item.pantent_computing_task_id = tree.computing_task_id
          // item.children = []
          // item.node = 1
        });
        this.computing_task_id_save_sub_tasks_maps.set(tree.computing_task_id,res) //存储  results_sub_tasks
        resolve(res)
        this.$message({
              message:this.$store.getters.language === 'zh'?'数据加载成功':'The data is loaded successfully' ,
              type: 'success'
            });
      }).catch(err=>{
        console.log(err)
      })
      this.$refs.singleTable.doLayout();// 解决表格错
    },
    search(){
      this.currentPage = 1
      this.getList()
    },
    getList(){
      this.tableData = []
      this.get_perception_set_kpi_results_list()
      this.layouttable() // 解决表格错位
    },

    // 查询所有感知集合KPI结果总任务
    get_perception_set_kpi_results_list() {
      this.search_params.offset = (this.currentPage - 1) * this.pageSize
      this.search_params.limit = this.pageSize
      let data = {}
      if (this.search_params.twodate && this.search_params.twodate[0]) {
        data.ct_time_after = this.search_params.twodate[0] || undefined//开始
        data.ct_time_before = this.search_params.twodate[1] || undefined//结束时间
      }
      const mergedObj = Object.assign(data, this.search_params);
      mergedObj.twodate = undefined
      mergedObj.sort = mergedObj.orderbysort+mergedObj.sort
      mergedObj.orderbysort = undefined

      perception_set_kpi_results_list(mergedObj).then(res => {
        res.results.forEach(item => {
          item.hasChildren = true
          item.children = []
          item.node = 1


          this.$set(item, "expanded", false);
        });

        this.total = res.count
        this.tableData = res.results
        this.tableData2 = [...res.results]
        this.$message({
          message: this.$store.getters.language === 'zh' ? '查询到' + res.count + '条数据' : res.count + 'result was found',
          type: 'success'
        });
         this.layouttable() // 解决表格错位
      }).catch(err=>{
        console.log(err);

        // this.$message({
        //   showClose: true,
        //   message: this.$store.getters.language === 'zh'?err.error_message_cn:err.error_message,
        //   type: 'error'
        // });

      })

      this.layouttable() // 解决表格错位

    },

    handleSelectionChange(val) {
      this.multipleSelection = val;
      // this.filtersData[0].value = this.multipleSelection
      console.log(this.multipleSelection);
    },

    //打开结果对比界面
    openResultComparison(type){
      // 相对位置 对比------
      if (type == 'RelativePosition') {//新增 相对位置
        // console.log(ids,'id');
        // this.relativeDataProps.dialogVisible = true
        let multipleSelection =Array.from(this.multipleSelection)
        console.log(multipleSelection);
        if (multipleSelection.length == (1+this.isfilter)) {
          this.relativeDataProps.computing_task_id = this.multipleSelection[0].computing_task_id
          // this.relativeDataProps.dialogVisible = true
          // 新标签页打开
          this.openDetail(this.relativeDataProps)

        }else{
          this.$message({
            message: '位置对比需要只勾选一个父任务',
            type: 'warning'
          });
        }

        return
      }

      // 获取taskid
      let taskidList=[] //存放接口返回task——i'd
      if (this.currentRow=='') {
        this.$message({
          message: this.$t('KPI_management.No_subtasks_selected'),
          type: 'warning'
        });
        return
      }

      if (this.multipleSelection.length<1) {
        this.$message({
          message: this.$t('KPI_management.Please_select_the_parent_task'),
          type: 'warning'
        });
      }

      if (this.multipleSelection.length>0) {
        let checkedCurrentRowISParents = false
        this.multipleSelection.forEach((item,index)=>{
          if (item.computing_task_id == this.currentRow.pantent_computing_task_id) {
            checkedCurrentRowISParents =true
          }
        })
        if (!checkedCurrentRowISParents) {
          this.$message({
            message: this.$t('KPI_management.Please_check_the_parent_task'),
            type: 'warning'
          });
          return
        }
      }

      let computing_task_idList=[] //请求用的父任务id

      this.multipleSelection.forEach(item => {
        if (item.computing_task_id) {
          computing_task_idList.push(item.computing_task_id)
        }
      });

      getTask_id({sub_task_id:this.currentRow.computing_task_id,perception_set_task_ids:computing_task_idList.join(',') }).then(res=>{
        console.log(res.results,'getTask_id');
        let noKpi_task_id = []
        res.results.forEach(item => {

          if (!item.kpi_task_id) {

            // this.$message({
            //   message: '任务未执行完毕，暂时不能进行结果对比',
            //   type: 'warning'
            // });
            noKpi_task_id.push(item.perception_set_task_id)

            return
          }else{
            taskidList.push(item.kpi_task_id)
          }
        });

        // 原逻辑
        if(this.multipleSelection.length!==0){
          let ids = [],isNull=[]
          ids = taskidList; //请求到的task_id
          isNull = noKpi_task_id;//无task_id的perception_set_task_id
          if( isNull.length!== 0){
            this.$confirm(`${this.$t('TableListName.Task_id')} ${isNull} ${this.$t('KPI_management.has_not_been_completed_an_the_results_cannot_be_compared_temporarily')}`, this.$t('KPI_management.Tips'), {
              confirmButtonText: this.$t('table.confirm'),
              showCancelButton:true,
              type: 'warning'
            })
          }else{
            if(type == 'RelativePosition'){//新增 相对位置
              return
            }else if(type == 'keyIndicators'){
              this.keyIndicatorsProps.ids = ids
              this.keyIndicatorsProps.taskIDs = res.results
              this.keyIndicatorsProps.dialogVisible = true
            }else{
              this.objListProps.taskIDs = res.results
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
          this.$confirm(this.$t('TableListName.No_task_to_compare_is_selected'), this.$t('TableListName.Tips'), {
            confirmButtonText: this.$t('table.confirm'),
            showCancelButton:false,
            type: 'warning'
          })
        }
      })
      // 获取taskid结束
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getList()
    },

    resetForm(formName) {
      this.$refs[formName].resetFields();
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
      return moment(value).format(formater);
    },
    // handleRowClick(row) {
    //   console.log(this.expands,'数组');

    //   row.expanded = !row.expanded;

    //   this.$refs.singleTable.toggleRowExpansion(row, row.expanded);
    //   this.tableData.forEach(item=>{
    //     this.$refs.singleTable.toggleRowExpansion(item, true);
    //   })

    // },
    // 只允许打开一个任务
    expandSelect(row,expandedRows) {
      console.log(row,expandedRows,'---------');

      this.expandedRowsLastState.state = expandedRows //用来判断是否是否关闭
      this.expandedRowsLastState.data = row //用来判断当前点击是否是唯一且关闭


      // expandedRows 返回布尔值 展开状态

      // 选择了非当前点开的父任务，保证仅打开一个
      if (expandedRows&&this.expands.length==1&&row!==this.expands[0]) {
          this.expands.forEach(item=>{
            this.$refs.singleTable.toggleRowExpansion(item, false);//关闭全部
          })
          this.$refs.singleTable.toggleRowExpansion(row, true);//打开本次选择
          this.expands=[row]
          return
      }
      // 首次次或者多次 进行数据重置
      if (expandedRows&&this.expands.length!=1) {//展开
        this.expands=[row]
        // this.$refs.singleTable.toggleRowExpansion(row, true);
      }else{
        // return
      }
    },
    // 移除空属性
    removeProperty(obj) {
      Object.keys(obj).forEach(item => {
        if (obj[item] === '' || obj[item] === undefined || obj[item] === null || obj[item] === 'null') delete obj[item]
      })
      return obj
    },
    // 渲染80个以上的下拉框
    makeOption() {
      let Data = []
      this.ranserData_kpi_indexs.forEach(item => {//all````
        this.ranserData_kpi_indexs_species.forEach(item2 => {//tp````
          // 升序
          Data.push({
            title: item + '/' + item2,
            value: item + '_' + item2,
          })
          // // 降序
          // Data.push({
          //   title: item + '/' + item2 + '\u2193',
          //   value: '-'+item + '_' + item2,
          // })
        })
      })
      this.allOption = Data
    }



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

  .Exception {
    color: red;
  }

  .Finished {
    color: green;
  }

  .Processing {
    color: orange;
  }

  #searchPosition {
    position: relative;
    // left: -60px;
    // top: 120px;
    left: -80px;
  }

  .el-table .warning-row {
    background: oldlace;
  }

  .el-table .success-row {
    background: #f0f9eb;
  }


// 解决滚动条被遮挡的问题
// ------------------ start ------------ //
/deep/ .el-table {
  .el-table__fixed {
    height: auto !important; // 此处的important表示优先于element.style
    bottom: 13px; // 改为自动高度后，设置与父容器的底部距离，则高度会动态改变
  }
}
/deep/ .el-table__body-wrapper {
  z-index: 2;
  background: gary;
}
// 当没有滚动条的时候
/deep/ .el-table__body-wrapper.is-scrolling-none~.el-table__fixed-right{
  right: 0 !important;
}
// 当有滚动条的时候 默认偏移距离
/deep/ .el-table--scrollable-y .el-table__fixed-right{
  height: auto !important; // 此处的important表示优先于element.style
  right: 10px !important;
  bottom: 13px;
}
.container /deep/ ::-webkit-scrollbar {
  width: 10px;
  height: 13px;
}
// end

// 原文链接：https://blog.csdn.net/yupyuping/article/details/117228194


  //   /deep/.el-table--enable-row-hover .el-table__body tr:hover>td{
  //     background-color: greenyellow;
  // }
  /* 选中某行时的背景色*/
  .el-table__body tr.current-row>td {
    // background-color: #92cbf1 !important;
    background-color: greenyellow !important;
  }

  /*鼠标移入某行时的背景色*/
  // .el-table--enable-row-hover .el-table__body tr:hover > td {
  //    background-color: #92cbf1;
  // }
</style>
<style>
  #algorithmPerceptionResult .el-table__body tr.current-row>td {
    background-color: greenyellow !important;
  }
  html body #algorithmPerceptionResult .ischildren .el-table-column--selection label {
    display: none;
  }
  .green{
    color: green;
  }
  .blue{
    color: blue;
  }
  .red{
    color: red;
  }
  #algorithmPerceptionResult #precision{
    display: inline;
  }
  .ordertitle{
    /* text-align: right; */
    vertical-align: middle;
    /* float: left; */
    font-size: 14px;
    color: #606266;
    line-height: 40px;
    padding: 0 12px 0 0;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
  }
  .tableWrap{
    /* min-width: 980px; */
    /* background: red; */
    /* height: 100px; */
  }
</style>
