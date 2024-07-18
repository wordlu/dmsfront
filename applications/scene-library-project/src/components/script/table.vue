<template>
  <div class="script_table_gt"
    ref="chartAreaItem"
    v-loading.fullscreen.lock="fullscreenLoading"
    element-loading-text="创建任务中..."
    element-loading-background="rgba(0, 0, 0, 0.3)">
    <div class="head">
      <div class="title">
        <i class="el-icon-s-order"></i>
        <span>治理任务({{ total }})</span>
      </div>
      <div class="btn-area">
        <el-button size="mini" icon="el-icon-caret-right" class="create-task" @click="createTask">创建任务</el-button>
      </div>
    </div>
    <!-- 筛选 -->
    <div class="search">
      <div class="search-input">
        <el-input placeholder="搜索ID" prefix-icon="el-icon-search" clearable v-model="searchForm.input">
        </el-input>
      </div>
    </div>
    <el-table ref="multipleTable" :key="subStep" :data="tableData" stripe
      style="width: 100%;height: calc(100vh - 340px);overflow: auto;">
      <el-table-column prop="id" label="ID" show-overflow-tooltip>
        <template slot-scope="scope">
          {{ scope.row.id }}
        </template>
      </el-table-column>
      <el-table-column prop="status" align="left" label="状态" >
        <template slot-scope="scope">
          <div class="status-tag" :class="'status-tag-' + getStatusTag(scope.row.status)">
            {{ getStatusName(scope.row.status) }}
          </div>
        </template>
      </el-table-column>
      <el-table-column label="存储名称" show-overflow-tooltip>
        <template slot-scope="scope">
          {{ scope.row.storename }}
        </template>
      </el-table-column>
      <el-table-column label="输入路径"  show-overflow-tooltip>
        <template slot-scope="scope">
          {{ scope.row.inputpath }}
        </template>
      </el-table-column>
      <!-- 任务起始时间 -->
      <el-table-column label="任务起始时间" align="center">
        <template slot-scope="scope">
          <div style="display:flex; flex-direction:column; align-items: center;">
            <div>{{ formatter(scope.row.startdate, "yyyy-MM-dd hh:mm:ss") }}</div>
            <div> - </div>
            <div>{{ formatter(scope.row.enddate, "yyyy-MM-dd hh:mm:ss") }}</div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="name" label="操作" width="50">
        <template slot-scope="scope">
          <el-dropdown @command="(val) => handleCommand(val, scope.row)">
            <span class="el-dropdown-link">
              <i class="el-icon-more"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="数据详情" icon="el-icon-more">数据详情</el-dropdown-item>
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
    <el-dialog v-if="dialogVisible" title="创建任务" :visible.sync="dialogVisible"
      width="30%" :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="create-task">
          <el-form-item label="存储位置:" prop="connector">
            <el-select v-model="ruleForm.connector" placeholder="请选择">
              <el-option v-for="item in connectors" :key="item.id" :label="item.name" :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="数据位置:" prop="prefix">
            <el-input ref="input" v-model="ruleForm.prefix" @focus="getPrefix"></el-input>
          </el-form-item>
        </el-form>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">{{ $t(`common['取消']`) }}</el-button>
        <el-button type="primary" @click="createTaskSubmit">{{ $t(`common['确认']`) }}</el-button>
      </span>
    </el-dialog>
    <fileManager :reqip="reqip" @setPath="getPath" :fileManagerProps="fileManagerProps" v-if="fileManagerProps.dialogVisible" />
  </div>
</template>
<script>
import {
  func_label_task_transition,
  func_list_label_task,
  func_label_task_transition_get,
  func_collect_data,
  updateFlowExecute
} from '@/api/stepList'
import tags from '@/components/tags/tags.vue'
import jsCookie from 'js-cookie'
// import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'
// import reassignTaskVue from './reassignTask.vue'
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTagsVue.vue'
import { func_gts_task_list, fetchFlowExecute, func_gts_ingress } from '@/api/stepList'
import { findAll } from '@/api/jsonApi'
import fileManager from '@/components/script/fileManager/fileManager.vue';
export default {
  components: {
    tags,
    // insightpage,
    // reassignTaskVue,
    tagsVue,
    filterTagsVue,
    fileManager
  },
  props: {
    search: Object,
  },
  data() {
    return {
      fileManagerProps:{
        dialogVisible:false,
        path:''
      },
      connectors: [],
      fullscreenLoading: false,
      showDetail: false,
      statusMap: {
        'failed': '失败',
        'running': '进行中',
        'success': '已通过',
        'queued': '排队中'
      },
      execParams: [],
      resetExecParams: [],
      showTags: false,
      reqip: '',
      ingress: [],
      datasetCollapse: ['dataset'],
      scriptCollapse: ['script'],
      datasets: [],
      datasetcat: '',
      dialogVisible: false,
      count: 0,
      searchForm: {
        input: '',
        icons: [],
        status: [],
        time: [],
        operator: [],
      },
      ruleForm: {
        connector:'',
        prefix: '',
      },
      resetRuleForm: {
        connector:'',
        prefix: '',
      },
      rules: {
        connector: [
          { required: true, message: '请选择存储位置', trigger: 'change' }
        ],
        prefix: [
          { required: true, message: '请选择位置', trigger: 'change' }
        ],
      },
      iconsall: [],
      showFilterContent: false,
      oneClearTag: {},
      subSteps: ['车端'],
      subStep: '',
      activeIndex: '',
      runArridList: [],//标记已执行的 id列表
      tableData: [],
      currentPage: 0,
      total: 0,
      params: {
        offset:0,
        limit:10,
        sort: '-startdate'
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
      is_owner: false,
      is_admin: jsCookie.get('roles').includes('manager'),
      reassignTaskProps: {
        dialogVisible: false
      },
      group_member: [],
      status_count: [],
      currentRow: {},
      _user_id: '',
      removeWorkoffData: {
        "remove_workoff": false,
        "on_working_time": "09:00",
        "off_working_time": "18:00"
      },
      accuracyData: {},
      hasPermissions: false //拥有权限  允许获取list
    }
  },
  watch: {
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
    // datasetcat(newV, oldV) {
    //   this.getDatasetList()
    // }
  },
  async mounted() {
    await this.gtsIngress()
    this.datasetcat = this.$route.params.id
  },
  methods: {
    getPath(path){
      this.ruleForm.prefix = path;
      this.$refs.input.blur();
    },
    getPrefix(){
      const currentConnector = this.connectors.find(it => it.id === this.ruleForm.connector)
      if (!currentConnector) {
        this.$message({
          message: `请先选择存储位置`,
          type: 'error'
        });
        return;
      }
      this.fileManagerProps.dialogVisible = true;
      this.fileManagerProps.path = currentConnector.params.mountPath;
      this.fileManagerProps.connector = currentConnector.params.connector;
    },
    // isEmptyObject(obj) {
    //   return Object.keys(obj).length === 0 && obj.constructor === Object;
    // },
    getStatusTag(status) {
      if (!status) return 'queued'
      return status
    },
    getStatusName(status) {
      if (!status) return '排队中'
      return this.statusMap[status]
    },
    resetDialog() {
      this.execParams = JSON.parse(JSON.stringify(this.resetExecParams))
      this.ruleForm = JSON.parse(JSON.stringify(this.resetRuleForm))
    },
    handleClose(done) {
      this.$confirm(this.$t(`common['确认关闭']`) + '？', this.$t(`common['系统提示']`), {
        confirmButtonText: this.$t(`common['确定']`),
        cancelButtonText: this.$t(`common['取消']`),
        type: 'warning'
      })
        .then(_ => {
          this.resetDialog()
          this.showDetail = false
          this.dialogVisible = false
        })
        .catch(_ => { });
    },
    gtsIngress() {
      func_gts_ingress().then(res => {
        const data = res.data.map(it => it.attributes)
        this.ingress = data
        this.reqip = this.getIp()
        this.getTaskList()
        this.showTags = true
      })
    },
    getParams() {
      const flowId = this.getFlowId()
      fetchFlowExecute(this.reqip, { flow: flowId, get_parameters: 1 }).then(res => {
        this.execParams = res.data
      })
    },
    getIp() {
      let ip = this.ingress.find(it => it.description === '数据治理').ingress
      return ip
    },
    getFlowId() {
      let flowid = this.ingress.find(it => it.description === '数据治理').flow_id
      return flowid
    },
    getTagId() {
      let id = ''
      if (this.datasetcat === "OBU") {
        id = this.iconsall.find(it => it.name === '车端原始').id
      } else if (this.datasetcat === "RSU") {
        id = this.iconsall.find(it => it.name === '场端原始').id
      }
      return id
    },
    // getDatasetList() {
    //   if (!this.showTags) return;
    //   const ip = this.reqip
    //   const tagid = this.getTagId()
    //   findAll(`${ip}/api/ca_dms/models/datasets`, { "tags": tagid }).then(res => {
    //     const data = res.data.map(it => {
    //       const item = it.attributes
    //       item.id = it.id
    //       return item
    //     })

    //     this.datasets = data
    //   })
    // },
    getConnectors() {
      const ip = this.reqip
      findAll(`http://dms${window.server.domain}/api/storage/models/endpoints`, {}).then(res => {
        const data = res.data.map(it => {
          const item = it.attributes
          item.id = it.id
          return item
        })

        this.connectors = data
      })
    },
    createTask() {
      // this.getDatasetList()
      // this.getParams()
      this.getConnectors()
      this.dialogVisible = true
    },
    createTaskSubmit() {
      this.fullscreenLoading = true
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          // {
          //   "flow": "ld_data_governance",
          //   "owner": "zhiguo.pan",
          //   "system_type": "data_governance",
          //   "store_name": "wj"
          //   "parameters": {},
          //   "input_node_datasets": [
          //       {
          //           "connector": "default-oss-connector",  // 连接器
          //           "path": "datasets/rawdata/scene_20221019105301"。// 数据位置
          //       }
          //   ],
          //   "description": "test-task"
          // }
          const currentConnector = this.connectors.find(it => it.id === this.ruleForm.connector)
          const postData = {
            "flow":  this.getFlowId(),
            "owner": jsCookie.get('account'),
            "system_type": "data_governance",
            "store_name": currentConnector.name,
            "parameters": {},
            "input_node_datasets": [
                {
                    "connector": currentConnector.params.connector,  // 连接器
                    "path": this.ruleForm.prefix// 数据位置
                }
            ]
          }
          updateFlowExecute(this.reqip, postData).then(res => {
            this.resetDialog()
            this.dialogVisible = false
            this.fullscreenLoading = false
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
      const ip = this.reqip
      findAll(`${ip}/api/ca_dms/models/executions`, { ...this.params}).then(res => {
        this.total = res.meta.count
        this.tableData = res.data.map(it => {
          const item = it.attributes
          item.id = it.id
          return item
        })
      })
    },
    setAllTags(tags) {
      this.iconsall = tags
    },
    setShowFilterContent(bool) {
      this.showFilterContent = bool
    },
    clearTag(item) {
      this.oneClearTag = {}
      this.oneClearTag = item
    },
    reFilter() {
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
    filterTags(tags) {
      if (tags == undefined) {
        return []
      }
      let tagsArr = []
      let iconsall = this.iconsall;
      for (let i = 0; i < tags.length; i++) {
        for (let j = 0; j < iconsall.length; j++) {
          if (iconsall[j].id == tags[i]) {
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
      if (command == '数据详情') {
        this.$router.push(`/project/projectTruthValueFlowHistory/${flowId}?executionId=${row.id}&reqip=${this.reqip}&redirect=truthValueDataset/task/${this.$route.params.id}`)
      }
    }
  },
}
</script>
<style lang="scss">
.script_table_gt {
  height: 100%;
  position: relative;

    .el-dialog {

      .el-dialog__body {
        overflow-y: auto;
        height: auto;

        .create-task {

        }
      }
    }

  .el-dropdown,
  .el-dropdown-link {
    font-size: 14px !important;
  }

  .empty-params {
    display: flex;
    justify-content: center;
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

    .cell {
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

  // 搜索
  .search {
    width: 100%;
    padding: 12px;
    margin-top: 20px;
    background: #F9F9FB;
    border-radius: 12px;
    display: flex;

    .search-input {
      width: 332px;
      padding-right: 12px;
      position: relative;

      .vertical {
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


  .refresh {
    position: absolute;
    top: 22px;
    right: 10px;
  }

  // padding-top: 15px;
  .el-menu--horizontal>.el-menu-item.is-active {
    color: var(--01-netural-n-700, #2D2F39);

    /* General/text-lg/CN-Medium */
    font-family: PingFang SC;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    border-bottom: none !important;
  }

  .el-menu--horizontal>.el-menu-item.is-active::after {
    content: '';
    width: 50%;
    height: 0px;
    display: block;
    margin: 0 auto;
    border-bottom: 2px solid #FF7900;
  }

  .el-menu--horizontal>.el-menu-item {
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

  .el-table__header-wrapper {
    // display: none;
  }

  .show-detail-table {
    .el-table__header-wrapper {
      display: flex;
    }
  }

  .paging {
    display: flex;
    justify-content: center;
    align-items: center;
    padding-top: 20px;
  }

  .cell {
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

  .el-dropdown,
  .el-dropdown-link {
    cursor: pointer;
    color: #409EFF;
    display: block;
    font-size: 18px;

  }
}
</style>