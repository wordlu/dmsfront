<template>
  <div class="script_table" ref="chartAreaItem">
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect" >
      <el-menu-item
        v-for="(item,i) in subSteps"
        :key="item.sub_step_name+i"
        :index="item.sub_step_name">{{ item.sub_step_name }}</el-menu-item>
      <el-menu-item :index="chartStepName">{{ chartStepName }}</el-menu-item>
    </el-menu>
    <!--  -->
    <!-- task -->
    <div v-if="activeIndex !== chartStepName">
      <!-- 筛选 -->
      <div class="search">
        <div class="search-input">
          <el-input
            placeholder="搜索数据集名称"
            prefix-icon="el-icon-search"
            clearable
            v-model="searchForm.input">
          </el-input>
          <!-- <div class="vertical"></div> -->
        </div>
        <!-- 时间 -->
        <div class="block">
          <el-date-picker
            v-model="searchForm.time"
            type="datetimerange"
            :picker-options="pickerOptions"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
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
        <tagsVue style="height: 32px;margin-top: 4px;" :icons="searchForm.icons" @clearTag="clearTag"/>
        <div class="search-input">
          <el-input
            placeholder="搜索任务ID"
            prefix-icon="el-icon-search"
            
            clearable
            v-model="searchForm.input">
          </el-input>
          <div class="vertical"></div>
        </div>
        <div class="search-input">
          <el-input
            placeholder="搜索任务名称"
            prefix-icon="el-icon-search"

            clearable
            v-model="searchForm.input">
          </el-input>
          <div class="vertical"></div>
        </div>
        <div class="search-input">
          <el-input
            placeholder="搜索任务状态"
            prefix-icon="el-icon-search"
            
            clearable
            v-model="searchForm.input">
          </el-input>
          <div class="vertical"></div>
        </div>
        <div class="search-input">
          <el-input
            placeholder="搜索人员名称"
            prefix-icon="el-icon-search"
            clearable
            v-model="searchForm.input">
          </el-input>
        </div>
      </div>
      <el-table 
        ref="multipleTable"
        :key="subStep"
        :data="tableData"
        stripe
        style="width: 100%;height: calc(100vh - 240px);overflow: auto;">
        <el-table-column
          prop="id"
          label="id" >
          <template slot-scope="scope">
          {{scope.row.id}}
          </template>
        </el-table-column>
        <!-- 任务名称 -->
        <el-table-column
          show-overflow-tooltip
          label="taskname" >
          <template slot-scope="scope">
          {{getRowData(scope.row, 'taskname')}}
          </template>
        </el-table-column>
        <!-- 时间 -->
        <el-table-column 
          label="时间" width="330px">
          <template slot-scope="scope">
            {{ formatter(getRowData(scope.row, 'startdate'),"yyyy-MM-dd hh:mm:ss") }} - {{ formatter(getRowData(scope.row, 'enddate'),"yyyy-MM-dd hh:mm:ss") }}
          </template>
        </el-table-column>
        <!-- 数据集名称 -->
        <el-table-column show-overflow-tooltip>
          <template slot-scope="scope">
            {{getRowData(scope.row, 'datasetName')}}
          </template>
        </el-table-column>
      
        <!-- 标注数据集 tag-->
        <el-table-column  
          label="标签" align="center">
          <template slot-scope="scope">
            <!-- 标签 -->
            <!-- {{scope.row.ref_input?scope.row.ref_input.name:''}} -->
            <tags :icons="filterTags(getRowData(scope.row, 'dataseTags'))" :hasClear="false"/>
          </template>
        </el-table-column>
        <!-- 数据集地址 -->
        <el-table-column show-overflow-tooltip>
          <template slot-scope="scope">
            {{getRowData(scope.row, 'datasetPrefix')}}
          </template>
        </el-table-column>
        <!-- 状态 -->
        <el-table-column >
          <template slot-scope="scope">
            <!-- ||'Processing' -->
          <!-- <span style="color: red;" v-if="scope.row.status=='failed'">失败</span>
          <span style="color: blue;" v-else-if="scope.row.status=='running'">进行中</span> 
          <span style="color: green;" v-else-if="scope.row.status=='success'">已通过</span> 
          <span style="color: yellow;" v-else-if="scope.row.status=='queued'">排队中</span> -->
          {{getRowData(scope.row, 'status')}}
          </template>
        </el-table-column>
        <el-table-column
          prop="name"
          label="操作"
          width="50">
          <template slot-scope="scope">
            <el-dropdown @command="(val) => handleCommand(val, scope.row)">
              <span class="el-dropdown-link">
                <el-button type="text" size="small" icon="el-icon-more"></el-button>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item  command="开始" icon="el-icon-more" 
                  v-show="showDropdownMenu(scope.row, '开始')">开始任务</el-dropdown-item>
                <el-dropdown-item  command="完成" icon="el-icon-more" 
                  v-show="showDropdownMenu(scope.row, '完成')">提交任务</el-dropdown-item>
                <el-dropdown-item  command="跳过" icon="el-icon-more" 
                  v-show="showDropdownMenu(scope.row, '跳过')">跳过任务</el-dropdown-item>
                <el-dropdown-item  command="打回" icon="el-icon-more"
                  v-show="showDropdownMenu(scope.row, '打回')">退回任务 </el-dropdown-item>
                <el-dropdown-item  command="查看详情" icon="el-icon-more">查看详情 </el-dropdown-item>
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
      <el-dialog title="详细信息" :visible.sync="showDetailsDialog">
        <el-table border :data="DetailsDialogData" class="show-detail-table">
          <el-table-column v-for="(item,index) in tableHead" :key="item+index" :label="item" :property="item"></el-table-column>
        </el-table>
      </el-dialog>
    </div>
    <div v-else class="chart-area">
      <el-row :gutter="12">
        <el-col :span="3" v-for="card in cardArray" :key="card.name" style="margin-bottom: 20px;">
          <el-card shadow="always" :body-style="{ 'text-align':'center' }">
            <div class="card-name">{{ card.name }}</div>
            <div class="card-value">{{ card.value }}</div>
          </el-card>
        </el-col>
      </el-row>
      <el-form :inline="true" :model="formInline" class="demo-form-inline">
        <el-form-item label="步骤">
          <el-select v-model="formInline.step" placeholder="步骤">
            <el-option label="区域一" value="shanghai"></el-option>
            <el-option label="区域二" value="beijing"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="formInline.type" placeholder="类型">
            <el-option label="区域一" value="shanghai"></el-option>
            <el-option label="区域二" value="beijing"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="时间">
          <el-date-picker
            v-model="formInline.date"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
      </el-form>
      <div class="chart-item" >
        <insightpage  :allData="allData1"/>
      </div>
    </div>
  </div>
</template>
<script>
import { func_label_task_transition, func_list_label_task } from '@/api/stepList'
import tags from '@/components/tags/tags.vue'
import jsCookie from 'js-cookie'
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'

export default {
  components:{
    tags,
    insightpage
  },
  props:{
    search:Object,
    iconsall:Array,
  },
  data(){
    return{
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
      value2: '',
      searchForm:{
        input:'',
        icons:[]
      },
      iconsall:[],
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
      DetailsDialogData: [],
      tableHead: [],
      skipSubStep: '',
      chartStepName: '任务统计',
      formInline: {
        step: '',
        type: '',
        date: ''
      },
      cardArray: [{
        name: "任务总量",
        prop: 'prop1',
        value: '29'
      },{
        name: "任务总量2",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量3",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量4",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量5",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量6",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量7",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量8",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量9",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量10",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量11",
        prop: 'prop1',
        value: '292'
      }],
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
        initTitle: 'DUT物体个数',
        needTitle: true,
      },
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
    }
  },
  created(){
    this.getSteps()
    window.addEventListener('message', this.handleMessage);
    this.skipSubStep = this.getUrlKey('chart')
  },
  methods: {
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
      if (type === 'taskname' || type === 'status') {
        return data[type]
      } else if (type === 'startdate' || type === 'enddate') {
        return data['current']['collection'][type]
      } else if (type === 'datasetName') {
        return data['current']['dataset']['name']
      } else if (type === 'datasetPrefix') {
        return data['current']['dataset']['prefix']
      } else if (type === 'dataseTags') {
        return data['current']['dataset']['tags']
      } else if (type === 'cat') {
        return data['current'][type]
      } else if (type === 'assignment') {
        return data['current']['collection'][type]
      }
    },
    showDropdownMenu(row, type) {
      const data = row.attributes ? row.attributes : {}
      const cat = data['current']['cat']
      const status = data['current']['status']
      const statusLimit = {
        '待开始': ['开始', '跳过', '打回'],
        '待再次开始': ['开始'],
        '进行中': ['完成', '跳过', '打回'],
        '已完成': [],
        '已跳过': [],
        '已驳回': []
      }
      const catLimit = {
        '挑选': ['完成', '开始', '跳过'],
        '标注': ['开始', '完成', '跳过'],
        '质检': ['完成', '开始', '打回'],
        '验收': ['完成', '开始', '打回'],
      }
      const statusShow = statusLimit[status] ? statusLimit[status].includes(type) : false
      const catShow = catLimit[cat] ? catLimit[cat].includes(type) : false
      return statusShow && catShow
    },
    async getSteps() {
      const baseProjectId = this.$route.params.id
      // 获取flowId
      const flowData = await this.$api['findAll']('flows', {'filter[project]': baseProjectId})
      const flowId = flowData.data[0] ? flowData.data[0]['id'] : ''
      // 获取step name
      flowId && this.$api['findAll']('executions', {
        'sort': '-startdate',
        'page[limit]': 1,
        'filter[flow]': flowId
      }).then(res=>{
        const data = res.data[0]
        if (data) {
          // 获取任务列表
          this.getTasks(data)
        }
      })
    },
    getChartData() {
      this.chartItemWidth = this.$refs.chartAreaItem.offsetWidth - 24 * 4
      this.allData1.initWidth = this.chartItemWidth
      this.allData1.data = [
          {
              "x": "博世标注质检",
              "y": 32,
              "z": "测试1"
          },
          {
              "x": "博世标注质检",
              "y": 55,
              "z": "测试2"
          },
          {
              "x": "博世标注质检",
              "y": 100,
              "z": "测试3"
          },
          {
              "x": "物体车切出",
              "y": 10,
              "z": "测试1"
          },
          {
              "x": "物体车切出",
              "y": 34,
              "z": "测试2"
          },
          {
              "x": "主车减速",
              "y": 60,
              "z": "测试1"
          },
          {
              "x": "主车减速",
              "y": 90,
              "z": "测试2"
          },
          {
              "x": "物体车切入",
              "y": 32,
              "z": "测试1"
          },
          {
              "x": "物体车切入",
              "y": 55,
              "z": "测试2"
          },
      ]
    },
    getTasks(data) {
      const [ firstItem ] = Object.values(data.parameters)
      const [subSteps] = firstItem.params
      if (subSteps) {
        this.subSteps = JSON.parse(subSteps.value)
        if (this.skipSubStep) {
          // 跳到图表步骤
          this.activeIndex = this.chartStepName
          this.getChartData()

        } else {
          this.activeIndex = this.subSteps[0].sub_step_name
          if (this.activeIndex) {
            this.getList(this.activeIndex)
          }
        }
        
      }
    },
    handleSelect(key, keyPath) {
        this.activeIndex = key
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
    formatter(thistime, fmt) {
      if (!thistime) return '--'
      const isUTC = thistime.indexOf('Z') > -1 ? 'UTC' : ''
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
    getList(task_type){
      const params = {
        'page[offset]': this.params.offset,
        'page[limit]': this.params.limit,
        'filter[project]': this.$route.params.id,
        'filter[current.name]': task_type
      }
      func_list_label_task(params) 
      .then(res=>{
        this.total = res.meta.count
        this.subStep = task_type
        this.tableData = [...res.data]
      }).catch(err=>{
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
      if (type === '完成' || type === '打回')  paramsData.params = qtData
      func_label_task_transition(paramsData).then(() => {
        this.$message({
          type: 'success',
          message: '操作成功'
        });
        this.getList(this.activeIndex)
      }).catch(_ => {
        this.$message({
          type: 'error',
          message: '操作失败'
        });
      })
    },
    handleCommand(command, row) {
      if (command === '跳过' || command === '开始' || command === '挑选') {
        this.getOpt(row, command)
      } else if (command === '打回' || command === '完成') {
        window.parent.postMessage({
          cmd: "请求QT",
          result: {
            row,
            type: command
          }
        }, '*');
      } else if (command === '查看详情') {
        this.showDetailsDialog = true
        this.DetailsDialogData = row.attributes.current.collection.params.data
        if (this.DetailsDialogData[0]) {
          this.tableHead = Object.keys(this.DetailsDialogData[0])
        }
      }
    },
  },
}
</script>

<style lang="scss">
.script_table{
  height: 100%;
  // padding-top: 15px;
  .el-table__header-wrapper{
    display: none;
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
}

</style>