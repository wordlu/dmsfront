<template>
  <div class="script_table" 
    ref="chartAreaItem"  
    v-loading.fullscreen.lock="fullscreenLoading"
    element-loading-text="创建任务中..."
    element-loading-background="rgba(0, 0, 0, 0.3)">
    <div class="head">
      <div class="title">
        <i class="el-icon-s-order"></i>
        <span>{{ $route.params.id == 'OBU' ? "车端" : "场端" }}({{ total }})</span>
      </div>
      <div class="btn-area">
        <el-button size="mini" icon="el-icon-caret-right" class="create-task" @click="createTask">创建任务</el-button>
      </div>
    </div>
    <!-- 筛选 -->
    <div class="search">
      <div class="search-input">
        <el-input
          placeholder="搜索数据集名称"
          prefix-icon="el-icon-search"
          clearable
          v-model="searchForm.input">
        </el-input>
        <div class="vertical"></div>
      </div>
      <!-- 筛选按钮 -->
      <filterTagsVue
        v-if="showTags"
        categoryStr="真值系统"
        :showFilterContent="showFilterContent" 
        :oneClearTag="oneClearTag" 
        :ip="filterTagsVueIP"
        :icons="searchForm.icons"
        @setAllTags="setAllTags"
        @reFilter="reFilter"
        @setShowFilterContent="setShowFilterContent" />
      <tagsVue style="height: 32px;margin-top: 4px;" :icons="searchForm.icons" @clearTag="clearTag" :hasClear="true"/>
    </div>
    <el-table 
      ref="multipleTable"
      :key="subStep"
      :data="tableData"
      stripe
      style="width: 100%;height: calc(100vh - 340px);overflow: auto;">
      <el-table-column
        prop="id"
        label="ID"
        show-overflow-tooltip
        width="240px">
        <template slot-scope="scope">
        {{scope.row.id}}
        </template>
      </el-table-column>
      <el-table-column
        prop="status"
        align="left"
        label="状态"
        width="120px">
        <template slot-scope="scope">
          <div class="status-tag" :class="'status-tag-'+getStatusTag(scope.row.status)">
            {{getStatusName(scope.row.status)}}
          </div>
        </template>
      </el-table-column>
      <el-table-column label="待测数据集" width="150px" show-overflow-tooltip>
        <template slot-scope="scope">
          {{scope.row.dut_dataset}}
        </template>
      </el-table-column>
      <el-table-column label="真值数据集" width="150px" show-overflow-tooltip>
        <template slot-scope="scope">
          {{scope.row.gt_dataset}}
        </template>
      </el-table-column>
      <el-table-column 
        label="任务起始时间" width="250" align="center">
        <template slot-scope="scope">
          <div style="display:flex; flex-direction:column; align-items: center;">
            <div>{{ formatter(scope.row.startdate, "yyyy-MM-dd hh:mm:ss") }}</div>
            <div> - </div>
            <div>{{ formatter(scope.row.enddate,"yyyy-MM-dd hh:mm:ss") }}</div>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        width="300"
        prop="overview"
        align="center"
        label="overview">
        <template v-slot:header='scope'>
          <span>
            overview
            <el-tooltip
              :aa="scope"
              class="item"
              effect="dark"
              placement="top-start"
            >
            <i class="el-icon-question"> </i>
          
            <div style="width: 160px" slot="content">
              大于60%为优, 50%-60%为中, 小于50%为低
            </div>
            </el-tooltip>
          </span>
        </template>
        <template slot-scope="scope">
          <div v-if="scope.row.status === 'success'">
            <div :style="{color: getoverviewstatus(scope.row.over_view, 'mAP')}">
              mAP: {{getoverview(scope.row.over_view, "mAP")}}
            </div>
            <div :style="{color: getoverviewstatus(scope.row.over_view, 'mAP')}">
              Nds: {{getoverview(scope.row.over_view, "Nds")}}
            </div>
          </div>
          <div v-else>
            --
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="description" show-overflow-tooltip align="center" label="描述">
        <template slot-scope="scope">
          <span v-show="scope.$index !== editIndex" @click="handleEdit(scope.row, scope.$index)">{{ scope.row.description }}</span>
          <el-input
            :ref="`input-${scope.$index}`"
            v-show="scope.$index === editIndex"
            v-model="scope.row.description"
            @blur="handleSave(scope.row)"
            @keyup.enter.native="handleSave(scope.row)"
          ></el-input>
        </template>
      </el-table-column>
      <el-table-column
        prop="name"
        label="操作"
        width="50">
        <template slot-scope="scope">
          <el-dropdown @command="(val) => handleCommand(val, scope.row)">
            <span class="el-dropdown-link">
              <i class="el-icon-more"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="数据详情" icon="el-icon-more">数据详情</el-dropdown-item>
              <el-dropdown-item v-show="scope.row.status === 'success'" command="成果" icon="el-icon-more">成果</el-dropdown-item>
              <el-dropdown-item v-show="scope.row.status === 'success'" command="创建报告" icon="el-icon-more">创建报告</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    <div class="paging">
      <el-pagination 
        @size-change="handleSizeChange" 
        @current-change="handleCurrentChange"
        :current-page.sync="currentPage" 
        :page-size="params.limit" 
        layout="prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </div>
    <el-dialog v-if="dialogVisible"
      title="创建任务"
      :visible.sync="dialogVisible"
      width="40%"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="create-task-gt-dut">
          <el-form-item label="DUT数据集" prop="dutdatasetValue">
            <div class="dataset-select">
              <el-radio-group v-model="datasetcat_dut" style="margin-bottom: 20px;" disabled>
                <el-radio-button label="OBU">车端</el-radio-button>
                <el-radio-button label="RSU">场端</el-radio-button>
              </el-radio-group>
              <el-select v-model="ruleForm.dutdatasetValue" placeholder="请选择">
                <el-option
                  v-for="item in dutdatasets"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id">
                </el-option>
              </el-select>
            </div>
          </el-form-item>
          <el-form-item label="GT数据集" prop="gtdatasetValue">
            <div class="dataset-select">
              <el-radio-group v-model="datasetcat_gt" style="margin-bottom: 20px;" disabled>
                <el-radio-button label="OBU">车端</el-radio-button>
                <el-radio-button label="RSU">场端</el-radio-button>
              </el-radio-group>
              <el-select v-model="ruleForm.gtdatasetValue" placeholder="请选择">
                <el-option
                  v-for="item in gtdatasets"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id">
                </el-option>
              </el-select>
            </div>
          </el-form-item>
          <!-- 参数配置 -->
          <el-form-item label="" prop="script" v-if="showDetail" class="params-setup">
            <div class="title">参数配置:</div>
            <div class="params">
              <div class="params-list">
                <!-- 参数列表 -->
                <div class="params-item" v-for="(val, key, index) in execParams" :key="key">
                  <!-- 分割线 -->
                  <p class="split-line" :class="{ 'hide': index === 0 }"></p>
                  <!--参数下子标题  -->
                  <p class="params-item-name">{{ val.title }}</p>
                  <!-- 输入参数区域 -->
                  <div v-for="(p_val, p_key, p_index) in val.params" :key="p_key" :class="{ 'pt-4': p_index !== 0 }">
                    <p class="params-item-key">{{ p_val.title }}</p>
                    <!-- 开关 -->
                    <el-switch v-if="p_val.controltype == 'switch'" v-model="p_val.value" :active-value="'true'"
                      :inactive-value="'false'"></el-switch>
                    <!-- 多选 -->
                    <el-select v-else-if="p_val.controltype == 'select'" class="params-item-key-val" v-model="p_val.value"
                      @change="(value) => changeOptions(p_val, p_val.key, value)">
                      <el-option :key="item_selete.label" v-if="p_val.options" v-for="item_selete in p_val.options" :label="item_selete.label"
                        :value="item_selete.value"></el-option>
                    </el-select>
                    <div v-else-if="val.name+p_val.key==='roi_synchronizationpos'">
                      <el-input
                        placeholder="请输入坐标点,例如[[10, 10],[20, 10],[20, 20]]"
                        class="params-item-key-val" 
                        @blur="drawPolygon(p_val.value)"
                        v-model="p_val.value" />
                      <div class="roi_synchronizationpoint_list">
                        <canvas ref="canvas" :width="canvasWidth" :height="canvasHeight"></canvas>
                      </div>
                    </div>
                    <!-- 原始input -->
                    <el-input v-else class="params-item-key-val" v-model="p_val.value" />
                  </div>
                </div>
              </div>
              <div class="empty-params" v-show="isEmptyObject(execParams)">暂无参数</div>
            </div>
          </el-form-item>
        </el-form>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="showDetail = !showDetail">详细信息
          <i class="el-icon-d-arrow-right el-icon--right" style="transform:rotate(90deg)" v-show="!showDetail"></i>
          <i class="el-icon-d-arrow-left el-icon--right" style="transform:rotate(90deg)" v-show="showDetail"></i>
        </el-button>
        <el-button @click="handleClose">{{$t(`common['取消']`)}}</el-button>
        <el-button type="primary" @click="createTaskSubmit">{{$t(`common['确认']`)}}</el-button>
      </span>
    </el-dialog>

    <!-- 创建报告 -->
    <el-dialog v-if="createKpiVisible" 
      :visible.sync="createKpiVisible"
      :before-close="handlekpiClose" title="创建KPI报告"
      width="800" height="484">
      <createKpiVue :createKpi="createKpi" :ip="filterTagsVueIP" :sceneInfo="sceneInfo" @closeDialog="handlekpiClose" />
    </el-dialog>
  </div>
</template>
<script>
import { 
  func_label_task_transition, 
  func_list_label_task, 
  func_label_task_transition_get, 
  func_collect_data,
} from '@/api/stepList'
import tags from '@/components/tags/tags.vue'
import jsCookie from 'js-cookie'
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTagsVue.vue'
import { func_gts_task_list, fetchFlowExecute, func_gts_ingress, updateFlowExecute } from '@/api/stepList'
import { findAll, updateItem } from '@/api/jsonApi'
import createKpiVue from "@/components/kpiList/createKpi.vue";

export default {
  components:{
    tags,
    createKpiVue,
    tagsVue,
    filterTagsVue
  },
  props:{
    search:Object,
  },
  data(){
    return{
      fullscreenLoading: false,
      showDetail: false,
      canvasWidth: 286,
      canvasHeight: 286,
      canvasMargin: 5,
      statusMap: {
        'failed': '失败',
        'running': '进行中',
        'success': '已通过',
        'queued': '排队中'
      },
      sceneInfo:{},
      createKpi:{},
      createKpiVisible: false,
      execParams: [],
      resetExecParams: [],
      showTags:false,
      filterTagsVueIP: '',
      ingress: [],
      DUTdatasetCollapse: ['DUTdataset'],
      GTdatasetCollapse: ['GTdataset'],
      scriptCollapse: ['script'],
      gtdatasets: [],
      dutdatasets: [],
      datasetcat_gt: '',
      datasetcat_dut: '',
      dialogVisible: false,
      count: 0,
      rules: {
        dutdatasetValue: [
          { required: true, message: '请选择DUT数据集', trigger: 'change' }
        ],
        gtdatasetValue: [
          { required: true, message: '请选择GT数据集', trigger: 'change' }
        ],
      },
      searchForm:{
        input:'',
        icons:[],
        status: [],
        time: [],
        operator: [],
      },
      ruleForm: {
        gtdatasetValue: '',
        dutdatasetValue: '',
        datasetValue: '',
        connector: 'label-data-connector',
        tag_id: '',
        tagsTrip:[],
        prefix: '',
        description:'',
      },
      resetRuleForm: {
        gtdatasetValue: '',
        dutdatasetValue: '',
        datasetValue: '',
        connector: 'label-data-connector',
        tag_id: '',
        tagsTrip:[],
        prefix: '',
        description:'',
      },
      iconsall:[],
      showFilterContent:false,
      oneClearTag:{},
      subSteps: ['车端'],
      subStep: '',
      activeIndex: '',
      runArridList:[],//标记已执行的 id列表
      tableData:[],
      currentPage:0,
      total:0,
      params: {
        offset:0,
        limit:10,
      },
      showDetailsDialog: false,
      DetailsDialogData: {},
      DetailsDialogDataHeader: [],
      DetailsDialogComments: [],
      DetailsDialogCommentsHeader: [],
      // tableHead: [],
      skipSubStep: '',
      chartStepName: '任务统计',
      cardArray: {},
      allData1: {
        data: [],
        activeContent: {
          policyName: 'stack',
          index: 1,
          x: 'x',
          y: 'y',
          z: 'z'
        },
        initHeight: 280,
        initWidth: 0,
        initTitle: '按步骤统计任务个数',
        needTitle: true,
      },
      is_owner: false,
      is_admin: jsCookie.get('roles').includes('manager'),
      reassignTaskProps:{
        dialogVisible:false
      },
      group_member:[],
      status_count: [],
      currentRow: {},
      _user_id: '',
      removeWorkoffData: {
        "remove_workoff": false, 
        "on_working_time": "09:00",
        "off_working_time": "18:00"
      },
      editIndex: -1,
      accuracyData: {},
      hasPermissions:false //拥有权限  允许获取list
    }
  },
  watch:{
    searchForm:{
      handler(newVal){
        let tags = []
        newVal.icons.forEach(item => {
          tags.push(item.id)
        });
        if(newVal.input !== '' || newVal.input){
          this.params.dataset_name = newVal.input
        }else{
          delete this.params.dataset_name
        }
        if(tags.length > 0) {
          this.params.tag_id = tags.toString()
        } else {
          delete this.params.tag_id
        }
        this.params.offset = 0
        this.getTaskList()
      },
      deep: true
    },
    // searchForm: {
    //   handler(newVal){
    //     this.getTaskList(this.activeIndex)
    //   },
    //   deep: true
    // },
  },
  async mounted(){
    await this.gtsIngress()
    this.getdatasetcat()
  },
  methods: {
    drawPolygon(value) {
      const canvas = this.$refs.canvas[0];
      const context = canvas.getContext('2d');
      
     // 清空画布
      context.clearRect(0, 0, this.canvasWidth + this.canvasMargin * 2, this.canvasHeight + this.canvasMargin * 2);
      // 解析输入的点坐标
      const points = this.parsePoints(value);

      if (points.length < 2) {
        return; // 至少需要两个点来绘制多边形
      }

      // 计算图形的范围
      const minX = Math.min(...points.map(point => point[0]));
      const minY = Math.min(...points.map(point => point[1]));
      const maxX = Math.max(...points.map(point => point[0]));
      const maxY = Math.max(...points.map(point => point[1]));

      // 计算图形的宽度和高度
      const width = maxX - minX;
      const height = maxY - minY;

      // 计算缩放比例，以适应Canvas的大小
      const scaleX = (this.canvasWidth - this.canvasMargin * 2) / width;
      const scaleY = (this.canvasHeight - this.canvasMargin * 2) / height;
      const scale = Math.min(scaleX, scaleY);

      // 计算偏移量，以确保图形在Canvas中居中显示
      const offsetX = this.canvasMargin + (this.canvasWidth - width * scale) / 2 - minX * scale;
      const offsetY = this.canvasMargin + (this.canvasHeight - height * scale) / 2 - minY * scale;
      // 开始绘制多边形
      context.beginPath();
      
      console.log((points[0][0] * scale + offsetX).toFixed(4), (points[0][1] * scale + offsetY).toFixed(4))
      context.moveTo((points[0][0] * scale + offsetX).toFixed(4), (points[0][1] * scale + offsetY).toFixed(4));
      for (let i = 1; i < points.length; i++) {
        console.log((points[i][0] * scale + offsetX).toFixed(4), (points[i][1] * scale + offsetY).toFixed(4))
        context.lineTo((points[i][0] * scale + offsetX).toFixed(4), (points[i][1] * scale + offsetY).toFixed(4));
      }
      context.closePath();
      // 设置样式并绘制
      context.strokeStyle = '#c0c4cc';
      context.fillStyle = '#FF7900';
      context.lineWidth = 2;
      context.fill();
      context.stroke();
    },
    parsePoints(input) {
      // 通过正则表达式解析输入的点坐标
      const regex = /\[(-?\d+\.?\d*),\s*(-?\d+\.?\d*)\]/g;
      const points = [];
      let match;

      while ((match = regex.exec(input)) !== null) {
        points.push([parseFloat(match[1]), parseFloat(match[2])]);
      }

      return points;
    },
    handleEdit(row, index) {
      this.editIndex = index
      // 延迟聚焦，确保 DOM 已经更新
      this.$nextTick(() => {
        const inputRef = this.$refs[`input-${index}`];
        if (inputRef) {
          inputRef?.focus();
        }
      });
    },
    handleSave(row) {
      this.editIndex = -1
      const desc = row.description || '--'
      const params = {
        data: {
          type: 'executions',
          id: row.id,
          attributes: {
            "description": desc,
          }
        }
      }
      updateItem(`${this.filterTagsVueIP}/api/ca_dms/models/executions`, params).then((res) => {
        console.log(res)
        this.getTaskList()
      }).catch(err => {
        console.error(err)
        this.$message({
          message: `修改描述失败`,
          type: 'error'
        });
        this.getTaskList()
      })
    },
    getdatasetcat() {
      const cat = this.$route.params.id
      if (cat === 'OBU' || cat === 'RSU') {
        this.datasetcat_dut = cat
        this.datasetcat_gt = cat
      } else {
        this.datasetcat_dut = 'OBU'
        this.datasetcat_gt = 'RSU'
      }
    },
    isEmptyObject(obj) {
      return Object.keys(obj).length === 0 && obj.constructor === Object;
    },
    getoverviewstatus(data, type) {
      return data.find(it => it.name === type).color
    },
    getoverview(data, type) {
      const num = data.find(it => it.name === type).value
      return num.toFixed(4) +'%'
    },
    getStatusTag(status) {
      if (!status) return 'queued' 
      return status
    },
    getStatusName(status) {
      if (!status) return '排队中' 
      return this.statusMap[status]
    },
    handlekpiClose() {
      this.createKpiVisible = false
    },
    resetDialog() {
      this.execParams = JSON.parse(JSON.stringify(this.resetExecParams))
      this.ruleForm = JSON.parse(JSON.stringify(this.resetRuleForm))
    },
    handleClose(done) {
      this.$confirm(this.$t(`common['确认关闭']`)+'？',this.$t(`common['系统提示']`), {
            confirmButtonText: this.$t(`common['确定']`),
            cancelButtonText: this.$t(`common['取消']`),
            type: 'warning'
        })
        .then(_ => {
          this.resetDialog()
          this.showDetail = false
          this.dialogVisible = false
        })
        .catch(_ => {});
    },
    gtsIngress() {
      func_gts_ingress().then(res => {
        const data = res.data.map(it => it.attributes)
        this.ingress = data
        this.filterTagsVueIP = this.getIp()
        this.getTaskList()
        this.showTags = true
      })
    },
    getParams() {
      const flowId = this.getFlowId()
      fetchFlowExecute(this.filterTagsVueIP, { flow: flowId, get_parameters: 1 }).then(res=> {
        this.execParams = res.data
        this.resetExecParams = res.data
      })
    },
    getIp() {
      let ip = ''
      const cat = this.$route.params.id
      if (cat === "OBU") {
        ip = this.ingress.find(it => it.description === '车端评测').ingress
      } else if (cat === "RSU") {
        ip = this.ingress.find(it => it.description === '场端评测').ingress
      } else {
        ip = this.ingress.find(it => it.description === '场真车dut').ingress
      }
      return ip
    },
    getFlowId() {
      let flowid = ''
      const cat = this.$route.params.id
      if (cat === "OBU") {
        flowid = this.ingress.find(it => it.description === '车端评测').flow_id
      } else if (cat === "RSU") {
        flowid = this.ingress.find(it => it.description === '场端评测').flow_id
      } else {
        flowid = this.ingress.find(it => it.description === '场真车dut').flow_id
      }
      return flowid
    },
    getTagId(type) {
      let id = ''
      const datasetcat = type === "gtdatasets" ? 'datasetcat_gt' : 'datasetcat_dut'
      if (this[datasetcat] === "OBU") {
        const name = type === "gtdatasets" ? '车端真值' : '车端待测'
        id = this.iconsall.find(it => it.name === name).id
      } else if (this[datasetcat] === "RSU") {
        const name = type === "gtdatasets" ? '场端真值' : '场端待测'
        id = this.iconsall.find(it => it.name === name).id
      } else {
        const name = type === "gtdatasets" ? '场端真值' : '车端待测'
        id = this.iconsall.find(it => it.name === name).id
      }
      return id
    },
    getDatasetList(type) {
      if (!this.showTags) return;
      const ip = this.filterTagsVueIP
      const tagid = this.getTagId(type)
      findAll(`${ip}/api/ca_dms/models/datasets`, {"tags": tagid}).then(res => {
        const data = res.data.map(it => {
          const item = it.attributes
          item.id = it.id
          return item
        })

        this[type] = data
      })
    },
    createTask() {
      this.getDatasetList('gtdatasets')
      this.getDatasetList('dutdatasets')
      this.getParams()
      this.dialogVisible = true
    },
    createTaskSubmit() {
      this.fullscreenLoading = true
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          const input_node_datasets_array =  [
            {
                "tag_ids": [
                  this.getTagId('gtdatasets')
                ],
                "dataset": this.ruleForm.gtdatasetValue
            },
            {
                "tag_ids": [
                  this.getTagId('dutdatasets')
                ],
                "dataset": this.ruleForm.dutdatasetValue
            }
          ]
          const postData = {
            flow:  this.getFlowId(),
            owner: jsCookie.get('account'),
            parameters: this.execParams,
            input_node_datasets: input_node_datasets_array,
            description: this.ruleForm.description
          }
          updateFlowExecute(this.filterTagsVueIP, postData).then(res => {
            this.dialogVisible = false
            this.fullscreenLoading = false
            this.resetDialog()
            this.getTaskList()
            this.$message({
              message: `创建任务成功`,
              type: 'success'
            });
          }).catch(err => {
            console.log(err)
            this.fullscreenLoading = false
            // this.$message({
            //   message: `创建任务失败`,
            //   type: 'error'
            // });
          })
        } else {
          console.log('error submit!!');
          this.fullscreenLoading = false
          return false;
        }
      });
    },
    getTaskList() {
      func_gts_task_list(this.filterTagsVueIP, { ...this.params }).then(res => {
        this.total = res.meta.count
        this.tableData = res.data.map(it => {
          const item = it.attributes
          item.id = it.id
          item.description = item.description ? item.description : '--'
          return item
        })
      })
    },
    setAllTags(tags){
      this.iconsall = tags
    },
    setShowFilterContent(bool){
      this.showFilterContent = bool
    },
    clearTag(item){
      this.oneClearTag = {}
      this.oneClearTag = item
    },
    reFilter(){
      this.searchForm.icons = []
    },
    formatter(thistime, fmt) {
      if (!thistime) return '--'
      const isUTC = thistime.indexOf ? (thistime.indexOf('Z') > -1 ? 'UTC' : '') : ''
      let $this = new Date(thistime)
      let o = {
        'M+': $this[`get${isUTC}Month`]() + 1,
        'd+': $this[`get${isUTC}Date`](),
        'h+': $this[`get${isUTC}Hours`](),
        'm+': $this[`get${isUTC}Minutes`](),
        's+': $this[`get${isUTC}Seconds`](),
        'q+': Math.floor(($this[`get${isUTC}Month`]() + 3) / 3),
        'S': $this[`get${isUTC}Milliseconds`]()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this[`get${isUTC}FullYear`]() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    },
    filterTags(tags){
      if (tags ==undefined) {
        return []
      }
      let tagsArr = []
      let iconsall = this.iconsall;
      for(let i=0;i<tags.length;i++){
        for(let j=0;j<iconsall.length;j++){
          if(iconsall[j].id == tags[i]){
            tagsArr.push(iconsall[j])
          }
        }
      }
      return tagsArr;
    },
    handleSizeChange(val) {
      this.params.limit = val
      this.getTaskList(this.activeIndex)
    },
    handleCurrentChange(val) {
      this.params.offset = this.params.limit * (val - 1)
      this.getTaskList(this.activeIndex)
    },
    handleCommand(command, row) {
      const flowId = this.getFlowId()
      if(command == '数据详情'){
        this.$router.push(`/project/projectTruthValueFlowHistory/${flowId}?executionId=${row.id}&reqip=${this.filterTagsVueIP}&redirect=truthValueDataset/kpi/${this.$route.params.id}`)
      } else if(command == '成果'){
        this.$router.push(`/project/kpiManageInfoTruthValue/${row.id}?reqip=${this.filterTagsVueIP}`)
      } else if(command == '创建报告'){
        this.sceneInfo = row
        this.createKpiVisible = true
      }
    }
  },
}
</script>
<style lang="scss">
.roi_synchronizationpoint_list {
  canvas {
    border: 1px solid #c0c4cc;
    margin-top: 20px;
  }
}

.script_table{
  height: 100%;
  position: relative;

  .el-dialog {

    .el-dialog__body {
      overflow-y: auto;
      height: auto;

      .create-task-gt-dut{

        .el-form-item__error {
          top: 6px;
          left: 330px;
        }

        .el-form-item--mini.el-form-item, .el-form-item--small.el-form-item {
          margin-bottom: 0;
        }

        .params-setup {

          .title {
            font-size: 14px;
            color: #606266;
            font-weight: bold;
          }
          .el-form-item__content {
            margin-left: 32px !important;
          }
        }

      }
    }
    }

  .el-dropdown, .el-dropdown-link  {
    font-size: 14px !important;
  }

  .el-button--primary {
    background-color: #FF7900;
    border-color: #FF7900;
  }

  .el-checkbox__input.is-checked+.el-checkbox__label {
    color: #ff7900;
  }

  .el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: #ff7900;
    border-color: #ff7900;
  }

  .el-checkbox__input.is-checked .el-checkbox__inner, .el-checkbox__input.is-indeterminate .el-checkbox__inner {
      background-color: #ff7900;
      border-color: #ff7900;
  }
  .params {
    display: flex;
    flex-direction: column;
    max-height: 400px;

    &-content {
      flex: 1;
      overflow: hidden;
    }

    &-title {
      padding: 0 16px;
      font-weight: 600;
      font-size: 24px;
      line-height: 32px;
      color: #2D2F39;
    }

    &-list {
      height: calc(100% - 40px);
      overflow: auto;
      padding: 0 16px;
    }

    &-item {
      padding-top: 24px 0;

      &-name {
        margin-top: 10px;
        font-weight: 600;
        font-size: 12px;
        line-height: 20px;
        color: #2D2F39;
      }

      &-key {
        font-size: 14px;
        line-height: 22px;
        color: #5A5E72;
        margin: 12px 0 4px;

        &-val {
          box-sizing: border-box;
          height: 40px;
          border-radius: 4px;
          font-size: 14px;
          color: #C2C5D6;
        }
      }
    }

    .run-btn {
      margin: 0 16px;
      border-radius: 8px;
    }
  }

  .dataset-select {
    display: flex;

    .el-radio-button__orig-radio:checked+.el-radio-button__inner {
      background-color: #ff7900;
      border-color: #ff7900;
      box-shadow: -1px 0 0 0 #ff7900;
    }

    .el-radio-button__orig-radio:disabled+.el-radio-button__inner {
      color: #2D2F39;
    }

    .el-radio-button__inner:hover {
      color: #ff7900;
    }

    .is-active {
      .el-radio-button__inner:hover {
        color: #fff;
      }
      .el-radio-button__orig-radio:disabled+.el-radio-button__inner {
        color: #fff;
      }
    }

    .el-select .el-input.is-focus .el-input__inner, .el-select .el-input__inner:focus{
      border-color: #ff7900;
    }

    .el-radio-group {
      margin-right: 30px;
    }
  }

  .el-collapse {
    border-top: none !important;
  }

  .el-button--primary {
    color: #FFF;
    background-color: #ff7900 !important;
    border-color: #ff7900 !important;
  }
  .el-button--default:hover {
    border-color: #ff7900 !important;
    background-color: #FFF1E5 !important;
    color: #ff7900 !important;
  }
  .el-button--default:focus {
    background: #FFF;
    border: 1px solid #DCDFE6;
    color: #606266 !important;
  }

  .el-table__header-wrapper {
    // display: none;
    .cell{
      color: #8D91A5 !important;
      font-size: 12px;
    }
  }

  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;

    .btn-area {
      display: flex;
      justify-content: flex-end;
      padding: 5px 24px;

      .create-task {
        background: #FF7900;
        border-color: #FF7900;
        border-radius: 8px;
        height: 32px;
        color: #FFF;
      }
    }

    .title {
      font-size: 16px;
      font-weight: bold;
      color: #2D2F39;
    }
  }

  .status-tag {
    width: 52px;
    height: 20px;
    border-radius: 4px;
    padding-bottom: 2px;
    font-size: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .status-tag-success {
    border: 1px solid #15B881;
    color: #15B881;
    background: #E3F6F0;
  }

  .status-tag-running {
    border: 1px solid #FF7900;
    color: #FF7900;
    background: #fff2e7;
  }

  .status-tag-queued {
    border: 1px solid #F6CE3E;
    color: #F6CE3E;
    background: #fdfbea;
  }

  .status-tag-failed {
    border: 1px solid #EB4747;
    color: #EB4747;
    background: #fde9e9;
  }

  // 'failed': '失败',
  //       'running': '进行中',
  //       'success': '已通过',
  //       'queued': '排队中'

   // 搜索
   .search {
    width: 100%;
    padding: 12px;
    margin-top: 20px;
    background: #F9F9FB;
    border-radius: 12px;
    display: flex;
    .search-input{
      width: 332px;
      padding-right: 12px;
      position: relative;
      .vertical{
        width: 2px;
        height: 28px;
        background: #E1E3EB;
        border-radius: 99px;
        position: absolute;
        top: 50%;
        margin-top: -14px;
        right: -1px;
      }
    }
  }

  
  .refresh{
    position: absolute;
    top: 22px;
    right:10px;
  }
  // padding-top: 15px;
  .el-menu--horizontal>.el-menu-item.is-active{
    color: var(--01-netural-n-700, #2D2F39);

    /* General/text-lg/CN-Medium */
    font-family: PingFang SC;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    border-bottom: none!important;
  }
  .el-menu--horizontal>.el-menu-item.is-active::after {
    content: '';
    width: 50%;
    height: 0px;
    display: block;
    margin: 0 auto;
    border-bottom: 2px solid #FF7900;
  }

  .el-menu--horizontal>.el-menu-item{
    color: var(--01-netural-n-300, #8D91A5);

    /* General/text-lg/CN-Medium */
    font-family: PingFang SC;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
  }

  .cell-cursor {
    cursor: pointer;
  }
  
  .el-table__header-wrapper{
    // display: none;
  }
  .show-detail-table {
    .el-table__header-wrapper{
      display: flex;
    }
  }
  .paging{
    display: flex;
    justify-content: center;
    align-items: center;
    padding-top: 20px;
  }
  .cell{
    // width: 240px;
    font-family: 'Noto Sans SC';
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    /* or 157% */

    /* 01 Netural/N700 */

    color: #2D2F39;


    /* Inside auto layout */

    flex: none;
    order: 0;
    flex-grow: 0;
  }

  .chart-area {
    margin-top: 20px;
  }

  .errot-title {
    font-size: 16px;
    font-weight: 700;
    color: #303133;
    margin-bottom: 10px;
    margin-top: 20px;
  }

  .el-dropdown,.el-dropdown-link {
    cursor: pointer;
    color: #409EFF;
    display: block;
    font-size: 18px;

  }
}

</style>