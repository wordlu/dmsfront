<template>
  <div class="script_table" ref="chartAreaItem" >
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect">
      <el-menu-item
        v-for="(item,i) in subSteps"
        :key="item.assignment_name+i"
        :index="item.assignment_name">{{ item.assignment_name }}({{ item.count }})</el-menu-item>
      <el-menu-item :index="chartStepName">{{$t(`stepList['${chartStepName}']`)}}</el-menu-item>
    </el-menu>
    <el-button class="refresh" type="danger" icon="el-icon-refresh" size="mini" @click.native="getList(activeIndex)" circle></el-button>
    <!-- task -->
    <div v-if="activeIndex !== chartStepName">
      <!-- 筛选 -->
      <div class="search">
        <div class="search-input">
          <el-input
            :placeholder="$t(`stepList['搜索数据集名称']`)"
            prefix-icon="el-icon-search"
            clearable
            v-model="searchForm.input">
          </el-input>
        </div>
        <div class="search-input">
          <el-select v-model="searchForm.status" multiple :placeholder="$t(`stepList['选择任务状态']`)" clearable>
            <el-option v-for="item in status_count" :key="item.status" :label="getStatusLabel(item.status, item.count)" :value="item.status"></el-option>
          </el-select>
        </div>
        <div class="search-input" v-if="is_owner">
          <el-select v-model="searchForm.operator" multiple :placeholder="$t(`stepList['选择操作员']`)" clearable>
            <el-option v-for="item in group_member" :key="item._user_id" :label="item.name" :value="item._user_id"></el-option>
          </el-select>
        </div>
        <!-- 时间 -->
        <div class="block">
          <el-date-picker
            v-model="searchForm.time"
            type="datetimerange"
            :picker-options="pickerOptions"
            range-separator="-"
            :start-placeholder="$t(`stepList['开始日期']`)"
            :end-placeholder="$t(`stepList['结束日期']`)"
            align="right">
          </el-date-picker>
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
        <!-- 任务ID -->
        <!-- <el-table-column
          prop="id"
          label="ID"
          width="120px">
          <template slot-scope="scope">
          {{scope.row.id}}
          </template>
        </el-table-column> -->
        <!-- trip tag-->
        <el-table-column  
          label="trip" align="center" width="180px">
          <template slot-scope="scope">
            <tags :icons="filterTags(getRowData(scope.row, 'dataseTags'), 'trip')" :hasClear="false"/>
          </template>
        </el-table-column>
        <!-- bag名 -->
        <el-table-column :label="$t(`stepList['包名']`)" 
          :sortable="true" :sort-method="sortByDate"
          :column-key="'file'"
          show-overflow-tooltip width="240px" class-name="cell-cursor">
          <template slot-scope="scope">
            {{getBagName(getRowData(scope.row, 'datasetPrefix'))}}
          </template>
        </el-table-column>
         <!-- 用户名称 -->
         <el-table-column
          v-if="is_owner"
          show-overflow-tooltip
          :label="$t(`stepList['操作员']`)"
          width="120px">
          <template slot-scope="scope">
          {{scope.row.attributes.current? scope.row.attributes.current.user_name : '--'}}
          </template>
        </el-table-column>
        <!-- 任务名称 -->
        <el-table-column
          show-overflow-tooltip
          :label="$t(`stepList['数据集名称']`)" 
          width="160px">
          <template slot-scope="scope">
          {{getRowData(scope.row, 'datasetName')}}
          </template>
        </el-table-column>
        <!-- 时间 -->
        <el-table-column 
          :label="$t(`stepList['时间']`)" width="330px">
          <template slot-scope="scope">
            {{ formatter(getRowData(scope.row, 'startdate'),"yyyy-MM-dd hh:mm:ss") }} - {{ formatter(getRowData(scope.row, 'enddate'),"yyyy-MM-dd hh:mm:ss") }}
          </template>
        </el-table-column>
        <!-- 标注数据集 tag-->
        <el-table-column  
          :label="$t(`stepList['标签']`)" align="center">
          <template slot-scope="scope">
            <tags :icons="filterTags(getRowData(scope.row, 'dataseTags'), 'noTrip')" :hasClear="false"/>
          </template>
        </el-table-column>
        <!-- 数据集地址 -->
        <!-- <el-table-column label="数据集地址" show-overflow-tooltip width="120px">
          <template slot-scope="scope">
            {{getRowData(scope.row, 'datasetPrefix')}}
          </template>
        </el-table-column> -->
        <el-table-column width="80px" :label="$t(`stepList['作业状态']`)" >
          <template slot-scope="scope">
           {{ getRowData(scope.row, 'operatingStatus') }}
          </template>
        </el-table-column>
        <!-- 状态 -->
        <el-table-column width="80px" :label="$t(`stepList['任务状态']`)" >
          <template slot-scope="scope">
          {{getRowData(scope.row, 'status')}}
          </template>
        </el-table-column>
        <!-- 帧数 -->
        <el-table-column width="80px" :label="$t(`stepList['帧数']`)" >
          <template slot-scope="scope">
          {{getRowData(scope.row, 'framenum')}}
          </template>
        </el-table-column>
        <!-- 框数 -->
        <!-- <el-table-column width="80px" label="框数" >
          <template slot-scope="scope">
          {{getRowData(scope.row, 'labelcount')}}
          </template>
        </el-table-column> -->
        <!-- 操作列 -->
        <el-table-column
          prop="name"
          :label="$t(`stepList['操作']`)"
          width="50">
          <template slot-scope="scope">
            <el-dropdown @command="(val) => handleCommand(val, scope.row)">
              <span class="el-dropdown-link">
                <i class="el-icon-more"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item  command="开始" icon="el-icon-more"
                  v-show="!is_admin && showDropdownMenu(scope.row, '开始') && isAppointor(scope.row)">{{$t(`stepList['开始任务']`)}}</el-dropdown-item>
                <el-dropdown-item  command="完成" icon="el-icon-more"
                  v-show="!is_admin && showDropdownMenu(scope.row, '完成') && isAppointor(scope.row)">{{$t(`stepList['提交任务']`)}}</el-dropdown-item>
                <el-dropdown-item  command="跳过" icon="el-icon-more"
                  v-show="!is_admin && showDropdownMenu(scope.row, '跳过') && isAppointor(scope.row)">{{$t(`stepList['跳过任务']`)}}</el-dropdown-item>
                <el-dropdown-item  command="打回" icon="el-icon-more"
                  v-show="!is_admin && showDropdownMenu(scope.row, '打回') && isAppointor(scope.row)">{{$t(`stepList['驳回任务']`)}}</el-dropdown-item>
                <el-dropdown-item  command="重新分配" icon="el-icon-more"
                  v-show="!is_admin && is_owner && getRowData(scope.row, 'operatingStatus') === '待开始'">{{$t(`stepList['重新分配']`)}}</el-dropdown-item>
                <el-dropdown-item  command="查看详情" icon="el-icon-more"
                  v-show="showDropdownMenu(scope.row, '查看详情')">{{$t(`stepList['查看详情']`)}}</el-dropdown-item>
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
      <!-- 详细信息 -->
      <el-dialog :title="$t(`stepList['详细信息']`)" :visible.sync="showDetailsDialog">
        <el-descriptions :title="$t(`stepList['数据集信息']`)" v-show="is_owner">
          <el-descriptions-item :label="$t(`stepList['数据集名称']`)">
            {{getRowData(currentRow, 'datasetName')}}
          </el-descriptions-item>
          <el-descriptions-item :label="$t(`stepList['数据集标签']`)">
            <tags :icons="filterTags(getRowData(currentRow, 'dataseTags'), 'noTrip')" :hasClear="false"/>
          </el-descriptions-item>
      </el-descriptions>
        <el-descriptions :title="$t(`stepList['任务信息']`)" v-show="is_owner">
            <el-descriptions-item :label="$t(`stepList['操作员']`)">
              {{getRowData(currentRow, 'user_name')}}
            </el-descriptions-item>
            <el-descriptions-item :label="$t(`stepList['作业状态']`)">
              {{getRowData(currentRow, 'operatingStatus')}}
            </el-descriptions-item>
            <el-descriptions-item :label="$t(`stepList['任务状态']`)">
              {{getRowData(currentRow, 'status')}}
            </el-descriptions-item>
            <el-descriptions-item 
              v-for="item in DetailsDialogDataHeader" 
              :key="item.key"
              :label="item.value">
              {{ getTimeDate(DetailsDialogData[item.key], item.value) }}
            </el-descriptions-item>
            <el-descriptions-item :label="$t(`stepList['帧数']`)">
              {{getRowData(currentRow, 'framenum')}}
            </el-descriptions-item>
            <el-descriptions-item :label="$t(`stepList['人工耗时']`)+'('+$t(`stepList['小时']`)+')'">
              {{parseFloat((getRowData(currentRow, 'workhours') / 3600).toFixed(4))}}
            </el-descriptions-item>
            <el-descriptions-item 
              v-for="(val,key,index) in accuracyData" 
              :key="key+index"
              :label="key">
              {{ val }}
            </el-descriptions-item>
        </el-descriptions>
        <div class="errot-title">comments{{ $t(`stepList['错误信息']`) }}</div>
        <el-table border
          height="250"
          :data="DetailsDialogComments" 
          style="width: 100%;overflow: auto;" 
          class="show-detail-table">
          <el-table-column v-for="item in DetailsDialogCommentsHeader" :prop="item.key" :key="item.key" :label="item.value">
            <template slot-scope="scope">
              {{ getTimeDate(scope.row[item.key], item.value) }}
            </template>
          </el-table-column>
        </el-table>
      </el-dialog>
    </div>
    <div v-else class="chart-area">
      <el-row :gutter="12">
        <el-col :span="3" v-for="(value,keyName) in cardArray" :key="keyName" style="margin-bottom: 20px;min-width:180px">
          <el-card shadow="always" :body-style="{ 'text-align':'center' }">
            <div class="card-name">{{$t(`stepList['${keyName}']`)}}</div>
            <div class="card-value">{{ value }}</div>
          </el-card>
        </el-col>
      </el-row>
      <div class="chart-item" >
        <insightpage :allData="allData1"/>
      </div>
    </div>
    <reassignTaskVue :reassignTaskProps="reassignTaskProps" @getList="getList" v-if="reassignTaskProps.dialogVisible" />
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
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'
import reassignTaskVue from './reassignTask.vue'
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTags.vue'

export default {
  components:{
    tags,
    insightpage,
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
      pickerOptions: {
          shortcuts: [{
            text: this.$t(`stepList['最近一周']`),
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end]);
            }
          }, {
            text: this.$t(`stepList['最近一个月']`),
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end]);
            }
          }, {
            text: this.$t(`stepList['最近三个月']`),
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit('pick', [start, end]);
            }
          }]
      },
      searchForm:{
        input:'',
        icons:[],
        status: [],
        time: [],
        operator: [],
      },
      // iconsall:[],
      showFilterContent:false,
      oneClearTag:{},
      subSteps: [],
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
    this.chartItemWidth = this.$refs.chartAreaItem.offsetWidth - 24 * 4
    this.allData1.initWidth = this.chartItemWidth
    window.addEventListener('message', this.handleMessage);
    this.skipSubStep = this.getUrlKey('chart')
    // 步骤
    this.getSteps()
    //图表
    // this.getChartData()
  },
  created(){
    // this.getSteps()
  },
  methods: {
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
      } else if (type === 'startdate' || type === 'enddate') {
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