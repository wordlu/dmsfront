<template>
  <div class="script_table" ref="chartAreaItem" >
    <div class="head">
      <div class="title">
        <i class="el-icon-s-order"></i>
        <span>{{ $route.params.id == 'OBU' ? "车端" : "场端" }}({{ total }})</span>
      </div>
      <div class="btn-area">
        <el-button size="mini" icon="el-icon-caret-right" class="create-task" @click="dialogVisible = true">创建任务</el-button>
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
        :showFilterContent="showFilterContent" 
        :oneClearTag="oneClearTag" 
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
      @cell-click="bagCellClick"
      style="width: 100%;height: calc(100vh - 340px);overflow: auto;">
      <el-table-column
        prop="id"
        label="ID"
        width="120px">
        <template slot-scope="scope">
        {{scope.row.id}}
        </template>
      </el-table-column>
      <el-table-column
        prop="status"
        label="状态"
        width="120px">
        <template slot-scope="scope">
        {{scope.row.status}}
        </template>
      </el-table-column>
      <el-table-column label="原始数据集" width="100px">
        <template slot-scope="scope">
          {{scope.row.dut_dataset}}
        </template>
      </el-table-column>
      <!-- dut_dataset_tags -->
      <el-table-column  
        label="原始tag" align="center" width="300px">
        <template slot-scope="scope">
          <tags :icons="filterTags(scope.row.dut_dataset_tags, 'trip')" :hasClear="false"/>
        </template>
      </el-table-column>
      <!-- 任务起始时间 -->
      <el-table-column 
        label="任务起始时间" width="330px">
        <template slot-scope="scope">
          {{ formatter(scope.row.start_time, "yyyy-MM-dd hh:mm:ss") }} - {{ formatter(scope.row.end_time,"yyyy-MM-dd hh:mm:ss") }}
        </template>
      </el-table-column>
      <el-table-column label="真值数据集" width="100px">
        <template slot-scope="scope">
          {{scope.row.gt_dataset}}
        </template>
      </el-table-column>
      <!-- gt_dataset_tags -->
      <el-table-column  
        label="原始tag" align="center" width="300px">
        <template slot-scope="scope">
          <tags :icons="filterTags(scope.row.gt_dataset_tags, 'trip')" :hasClear="false"/>
        </template>
      </el-table-column>
      <el-table-column
        prop="description"
        label="描述">
        <template slot-scope="scope">
        {{scope.row.description}}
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
              <el-dropdown-item command="数据详情" icon="el-icon-more">{{ $t(`dataSet['数据详情']`) }}</el-dropdown-item>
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
        :page-size="10"
        layout="prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </div>
    <el-dialog v-if="dialogVisible"
      :title="$t(`common['创建任务']`)"
      :visible.sync="dialogVisible"
      width="40%"
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
          <!-- 新增备注 -->
          <el-form-item label="描述">
            <el-input
              type="textarea"
              :rows="2"
              placeholder="请填写描述"
              v-model="ruleForm.description">
            </el-input>
          </el-form-item>
          <!-- 新增trip相关标签的筛选 -->
          <el-form-item label="数据集" prop="dataset">
            <el-collapse accordion>
              <el-collapse-item>
                <div>与现实生活一致：与现实生活的流程、逻辑保持一致，遵循用户习惯的语言和概念；</div>
                <div>在界面中一致：所有的元素和结构需保持一致，比如：设计样式、图标和文本、元素的位置等。</div>
              </el-collapse-item>
            </el-collapse>
          </el-form-item>
        </el-form>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">{{$t(`common['取消']`)}}</el-button>
        <el-button type="primary" @click="createTask">{{$t(`common['确认']`)}}</el-button>
      </span>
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
// import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'
import reassignTaskVue from './reassignTask.vue'
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTags.vue'
import { func_gts_task_list } from '@/api/stepList'

export default {
  components:{
    tags,
    // insightpage,
    reassignTaskVue,
    tagsVue,
    filterTagsVue
  },
  props:{
    search:Object,
    // iconsall:Array,
  },
  data(){
    return{
      dialogVisible: false,
      count: 0,
      searchForm:{
        input:'',
        icons:[],
        status: [],
        time: [],
        operator: [],
      },
      ruleForm: {
        name: '',
        connector: 'label-data-connector',
        tag_id: '',
        tagsTrip:[],
        prefix: '',
        description:'',
      },
      // iconsall:[],
      showFilterContent:false,
      oneClearTag:{},
      subSteps: ['车端'],
      subStep: '',
      activeIndex: '',
      runArridList:[],//标记已执行的 id列表
      tableData:[],
      currentPage:0,
      total:0,
      params:{
        'offset': 0,
        'limit': 10,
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
      taskStatus: ["进行中","待再次开始","待开始","已驳回","已完成","已跳过"],
      status_count: [],
      currentRow: {},
      _user_id: '',
      removeWorkoffData: {
        "remove_workoff": false, 
        "on_working_time": "09:00",
        "off_working_time": "18:00"
      },
      accuracyData: {},
      hasPermissions:false //拥有权限  允许获取list
    }
  },
  watch:{
    search:{
      handler(newVal){
        let tags = []
        newVal.icons.forEach(item => {
          tags.push(item.id)
        });
        if(newVal.input !== '' || newVal.input){
          this.params.fuzzyMatch = [
            'title',newVal.input
          ]
        }else{
          delete this.params.fuzzyMatch
        }
        this.params.tags = tags.toString()
        this.getList()
      },
      deep: true
    },
    searchForm: {
      handler(newVal){
        this.getList(this.activeIndex)
      },
      deep: true
    },
  },
  mounted(){
    this.getTaskList()

  },
  created(){
    // this.getSteps()
  },
  methods: {
    getTaskList() {
      func_gts_task_list({ip: "http://geely-kpi.geely.dms.10.86.14.200.nip.io"}).then(res => {
        this.total = res.meta.count
        this.tableData = res.data.map(it => {
          const item = it.attributes
          item.id = it.id
          return item
        })
      })
    },
    sortByDate(obj1, obj2) {
      let val1 = this.getBagName(this.getRowData(obj1, 'datasetPrefix'))
      let val2 = this.getBagName(this.getRowData(obj2, 'datasetPrefix'))
      return val1.localeCompare(val2)
    },
    getStatusLabel(name, count) {
      return `${name}（${count}）`
    },
    bagCellClick(row, column, cell, event) {
      if (column.columnKey === "file") {
        // 发送qt消息，仅复制路径
        window.parent.postMessage({
            cmd: "请求QT",
            result: {
              row,
              type: '复制路径'
            }
          }, '*');
      }
    },
    getBagName(name) {
      const arr = name.split('/')
      return arr[arr.length - 1]
    },
    getChartData() {
      const baseProjectId = this.$route.params.id
      const params = {
          "step.project": baseProjectId,
          "type": 'step',
          "fork": 'totalstat'
      }
      // const host = window.location.host.split('.').slice(1).join('.')
      // const sourceuri = `${window.location.protocol}//${host}/api/func_collect_data`
      // func_collect_data(sourceuri, params).then(data => {
      func_collect_data(params).then(data => {
        //图表数据
        this.allData1.activeContent.x = 'x'
        this.allData1.activeContent.y = 'y'
        this.allData1.activeContent.z = 'z'
        // this.allData1.data = data.char_list
        let sortList = data.char_list
        const zArr = Array.from(new Set(data.char_list.map(it => it.z)))
        const stepArr = this.subSteps
        stepArr.forEach(item => {
          zArr.forEach(it => {
            const data = sortList.find(val => val.z === it && val.x === item.assignment_name)
            if (!data) {
              sortList.push({
                x: item.assignment_name,
                y: 0,
                z: it
              })
            }
          })
        })
        //按小步骤排序
        this.allData1.data = sortList.sort(function(a, b){
          return stepArr.map(s => s.assignment_name).indexOf(a.x) < stepArr.map(s => s.assignment_name).indexOf(b.x) ? -1 : 1;
        });
        //卡片数据
        this.cardArray = Object.keys(data)
          .filter((key) => key !== 'char_list')
          .reduce((obj, key) => {
            return Object.assign(obj, {
              [key]: data[key]
            });
          }, {});
        }).catch(_ => {
          console.log(_)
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
    addScript(){

      const h = this.$createElement;
      contactMessageBox(h, (err) => console.log(err))
    },
    getUrlKey: function (name) {
        return decodeURIComponent((new RegExp('[?|&]' + name + '=' + '([^&;]+?)(&|#|;|$)').exec(location.href) || [, ""])[1].replace(/\+/g, '%20')) || null
    },
    getRowData(row, type) {
      const data = row.attributes ? row.attributes : {}
      const currentData = data['current']
      if (type === 'taskname' || type === 'status') {
        return data[type]
      } else if (type === 'start_time' || type === 'end_time') {
        return currentData ? currentData['collection'][type] : ''
      } else if (type === 'datasetPrefix') {
        return currentData ? currentData['dataset']['prefix'] : ''
      } else if (type === 'datasetName') {
        return currentData ? currentData['dataset']['origindataset']['name'] : ''
      } else if (type === 'dataseTags') {
        return currentData ? currentData['dataset']['tags'] : ''
      } else if (type === 'framenum') {
        return currentData ? currentData['dataset']['framenum'] : ''
      } else if (type === 'cat' || type === 'user_name') {
        return currentData ? currentData[type] : ''
      } else if (type === 'operatingStatus') {
        return currentData ? currentData['status'] : ''
      } else if (type === 'assignment' || type === 'workhours') {
        return currentData ? currentData['collection'][type] : ''
      } else if (type === 'labelcount') {
        if (!currentData) return '--'
        return currentData['collection']['params']['data'] ? currentData['collection']['params']['data']['labelcount'] : '--'
      }
    },
    isAppointor(row) {
      const data = row.attributes ? row.attributes : {}
      const userId = data['current'] ? data['current']['operator'] : ''
      return this._user_id === userId
    },
    showDropdownMenu(row, type) {
      const data = row.attributes ? row.attributes : {}
      if (!data['current']) return;
      const cat = data['current']['cat']
      const status = data['current']['status']
      const statusLimit = {
        '待开始': ['开始', '跳过','查看详情'],
        '待再次开始': ['开始', '查看详情'],
        '进行中': ['完成', '跳过', '打回','查看详情'],
        '已完成': ['查看详情'],
        '已跳过': ['查看详情'],
        '已驳回': ['查看详情'],
      }
      const catLimit = {
        '挑选': ['完成', '开始', '跳过', '查看详情'],
        '标注': ['开始', '完成', '跳过', '查看详情'],
        '质检': ['完成', '开始', '打回', '查看详情'],
        '验收': ['完成', '开始', '打回', '查看详情'],
      }
      const statusShow = statusLimit[status] ? statusLimit[status].includes(type) : false
      const catShow = catLimit[cat] ? catLimit[cat].includes(type) : false
      return statusShow && catShow
    },
    async getSteps() {
      const baseProjectId = this.$route.params.id
      func_list_label_task({'filter[project]': baseProjectId, 'page[limit]': 1}).then(res=>{
        this.hasPermissions = true
        this.getTasks(res.data)
        this.getList(this.activeIndex)
      }).catch(err=>{
        this.hasPermissions = false

        const {errors: [{detail}]} = err
        const str = detail
        this.$message({
          type: 'error',
          message: str
        });
        console.log(err)
      })
    },
    getTasks(data) {
      this.subSteps = data.map(it => it.attributes)
      if (this.skipSubStep || !this.subSteps[0]) {
        // 跳到图表步骤
        this.activeIndex = this.chartStepName
        this.getChartData()
      } else {
        this.activeIndex = this.subSteps[0].assignment_name
        if (this.activeIndex) {
          this.getList(this.activeIndex)
        }
      }
    },
    handleSelect(key, keyPath) {
      this.activeIndex = key
      this.searchForm = {
        input:'',
        icons:[],
        status: [],
        time: [],
        operator: [],
      }
      if (this.activeIndex === this.chartStepName) {
        this.getChartData()
      } else {
        this.getList(this.activeIndex)
      }
    },
    //数组差异检测
    arraysEqual(array1, array2) {
      return array1.length === array2.length && array1.every((value, index) => value === array2[index]);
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
    getTimeDate(value, key) {
      if (key.indexOf('时间') > -1) {
        return this.timeFormatYMD(value)
      }
      return value
    },
    timeFormatYMD(timestamp){
      // 创建一个新的Date对象，传入时间戳
      var date = new Date(timestamp * 1000);
      // 获取年、月、日、时、分、秒
      var year = date.getFullYear();
      var month = ("0" + (date.getMonth() + 1)).slice(-2);
      var day = ("0" + date.getDate()).slice(-2);
      var hour = ("0" + date.getHours()).slice(-2);
      var minute = ("0" + date.getMinutes()).slice(-2);
      var second = ("0" + date.getSeconds()).slice(-2);

      // 拼接成所需格式
      var formattedDate = year + "-" + month + "-" + day + " " + hour + ":" + minute + ":" + second;
      return formattedDate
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
    filterTags(tags, showType){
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
      if (showType === 'trip') {
        tagsArr = tagsArr.filter(it => it.category === "trip")
      } else if (showType === 'noTrip') {
        tagsArr = tagsArr.filter(it => it.category !== "trip")
      }
      return tagsArr;
    },
    getList(task_type){
      if (!this.hasPermissions) {
        return
      }
      const params = {
        'page[offset]': this.params.offset,
        'page[limit]': this.params.limit,
        // 'page[limit]': 9999,
        'filter[project]': this.$route.params.id,
        'filter[current.name]': task_type
      }
      if (this.searchForm.input) params['filter[current.dataset.origindataset.name]'] = this.searchForm.input
      if (this.searchForm.icons && this.searchForm.icons.length > 0) {
        params['filter[current.dataset.tags]'] = this.searchForm.icons.map(it => it.id).toString()
      }
      if (this.searchForm.status && this.searchForm.status.length > 0) {
        params['filter[current.status]'] = this.searchForm.status.map(it => it).toString()
      }
      if (this.searchForm.operator && this.searchForm.operator.length > 0) {
        params['filter[current.operator]'] = this.searchForm.operator.map(it => it).toString()
      }
      if (this.searchForm.time && this.searchForm.time.length > 0) {
        params['filter[startdate]'] = new Date(this.searchForm.time[0]).getTime() / 1000
        params['filter[enddate]'] = new Date(this.searchForm.time[1]).getTime() / 1000
      }
      
      func_list_label_task(params) 
      .then(res=>{
        this.total = res.meta.count
        
        this.subSteps.forEach(it => {
          if (it.assignment_name === task_type) it.count = res.meta.count
        })
        this.subStep = task_type
        this.tableData = [...res.data]
        this.is_owner = res.meta.is_owner //是否为管理人员(生管+组长)
        this.is_admin = jsCookie.get('roles') == 'manager' // 是否是生管
        this.group_member = res.meta.group_member
        this.status_count = res.meta.status_count
        this._user_id = res.meta._user_id
      }).catch(err=>{
        const {errors: [{detail}]} = err
        const str = detail
        this.$message({
          type: 'error',
          message: str
        });
        console.log(err)
      })
    },
    handleSizeChange(val) {
      this.params.limit = val
      this.getList(this.activeIndex)
    },
    handleCurrentChange(val) {
      this.params.offset = this.params.limit * (val - 1)
      this.getList(this.activeIndex)
    },
    handleMessage (event) {
      const cmd = event.data.cmd ? event.data.cmd : ''
      let data = event.data.result ? event.data.result : {}
      cmd === '请求QT回调' && this.submitTask(data)
    },
    submitTask(data) {
      if (data.type === '开始') return;
      this.getOpt(data.row, data.type, data.qtData)
    },
    getOpt(row, type, qtData) {
      let paramsData = { 
        "owner": jsCookie.get('account'),
        "labeltask_id": row.id,
        "assignment_id": this.getRowData(row, 'assignment'),
        "action": type,
        "params": null
      }
      if (type === '完成' || type === '打回')  {
        paramsData.params = qtData
        paramsData = {...paramsData, ...this.removeWorkoffData}
      }
      if (type === '跳过') {
        paramsData = {...paramsData, ...this.removeWorkoffData}
      }
      
      func_label_task_transition(paramsData).then(() => {
        this.$message({
          type: 'success',
          message: this.$t(`stepList['操作成功']`)
        });
        this.getList(this.activeIndex)
        // 开始任务需要调用qt
        if (type === '开始') {
          window.parent.postMessage({
            cmd: "请求QT",
            result: {
              row,
              type
            }
          }, '*');
        }
      }).catch(err => {
        const {errors: [{detail}]} = err
        const str = detail ? detail : this.$t(`stepList['操作失败']`)
        this.$message({
          type: 'error',
          message: str
        });
      })
    },
    getTaskTransition(row, command) {
      func_label_task_transition_get({
        assignment_id:row.attributes.current['_id'],
        action: command,
      }).then((data) => {
        const target_path = data.data.target_path
        if (target_path) {
          window.parent.postMessage({
            cmd: "请求QT",
            result: {
              row,
              type: command,
              targetPath: target_path
            }
          }, '*');
        }
      }).catch(_ => {
        this.$message({
          type: 'error',
          message: this.$t(`stepList['请求qt操作失败']`)
        });
      })
    },
    getAccuracy(data, callback) {
      const params = {
          "taskid": data.id,
          "fork": 'radio'
      }
      func_collect_data(params).then(res => {
        callback(res)
      })
    },
    handleCommandMethod(command, row) {
      const currentParams = row.attributes.current.collection.params
      if (command === '跳过' || command === '开始') {
        this.getOpt(row, command)
      } else if (command === '打回' || command === '完成') {
        this.getTaskTransition(row, command)
      } else if (command === '查看详情') {
        this.showDetailsDialog = true
        this.currentRow = row
        this.DetailsDialogData = currentParams.data ? currentParams.data : {}
        this.DetailsDialogDataHeader = currentParams.data_header ? currentParams.data_header : []
        // this.DetailsDialogData.framenum = this.getRowData(row, 'framenum')
        // this.DetailsDialogDataHeader.push({key: "framenum", value: "帧数"})
        this.DetailsDialogComments = row.attributes.current.collection.params.comments
        this.DetailsDialogCommentsHeader = row.attributes.current.collection.params.comments_header
        this.getAccuracy(row, (res) => {
          this.accuracyData = res
        })
      } else if(command === '重新分配'){
        this.reassignTaskProps.dialogVisible = true
        this.reassignTaskProps.row = row
        this.reassignTaskProps.activeIndex = this.activeIndex
        this.reassignTaskProps.group_member = this.group_member
      }
    },
    async handleCommand(command, row) {
      // 完成、驳回、跳过任务时增加是否剔除非工作时段
      if (command === '跳过' || command === '完成' || command === '打回') {
        // await this.$confirm('是否剔除非工作时段?', '', {
        //   confirmButtonText: '是',
        //   cancelButtonText: '否',
        // }).then(() => {
        //   this.removeWorkoffData['remove_workoff'] = true
        // }).catch(() => {
        //   this.removeWorkoffData['remove_workoff'] = false
        // });
        this.removeWorkoffData['remove_workoff'] = true
      } 
      this.handleCommandMethod(command, row)
    },
  },
}
</script>
<style lang="scss">

.script_table{
  height: 100%;
  position: relative;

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