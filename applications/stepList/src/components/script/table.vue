<template>
  <div class="script_table">
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect">
      <el-menu-item
        v-for="(item,i) in subSteps"
        :key="item.sub_step_name+i"
        :index="item.sub_step_name">{{ item.sub_step_name }}</el-menu-item>
    </el-menu>
    <!--  -->
    <!-- task -->
    <el-table 
      ref="multipleTable"
      :key="subStep"
      :data="tableData"
      stripe
      style="width: 100%;height: calc(100% - 80px);overflow: auto;">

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
</template>
<script>
import { func_label_task_transition, func_list_label_task } from '@/api/stepList'
import tags from '@/components/tags/tags.vue'
import jsCookie from 'js-cookie'

export default {
  components:{
    tags
  },
  props:{
    search:Object,
    iconsall:Array,
  },
  data(){
    return{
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
      tableHead: []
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
  },
  methods: {
    getRowData(row, type) {
      const data = row.attributes ? row.attributes : {}
      if (type === 'taskname') {
        return data[type]
      } else if (type === 'startdate' || type === 'enddate') {
        return data['current']['collection'][type]
      } else if (type === 'datasetName') {
        return data['current']['dataset']['name']
      } else if (type === 'datasetPrefix') {
        return data['current']['dataset']['prefix']
      } else if (type === 'dataseTags') {
        return data['current']['dataset']['tags']
      } else if (type === 'status' || type === 'cat') {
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
    getTasks(data) {
      const [ firstItem ] = Object.values(data.parameters)
      const [subSteps] = firstItem.params
      if (subSteps) {
        this.subSteps = JSON.parse(subSteps.value)
        this.activeIndex = this.subSteps[0].sub_step_name
        if (this.activeIndex) {
          this.getList(this.activeIndex)
        }
      }
    },
    handleSelect(key, keyPath) {
        console.log(key, keyPath);
        this.activeIndex = key
        this.getList(this.activeIndex)
    },
    //数组差异检测
    arraysEqual(array1, array2) {
      return array1.length === array2.length && array1.every((value, index) => value === array2[index]);
    },
    toggleSelection(rows) {
      console.log(rows);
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
      // console.log(this.iconsall.length,tags,'filterTags');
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
  padding-top: 15px;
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
}

</style>