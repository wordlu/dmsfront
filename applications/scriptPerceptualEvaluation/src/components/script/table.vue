<template>
  <div class="script_table">
    <!-- 合并任务 -->
    <el-table v-if="activeIndex == 'merge'"
      ref="multipleTable"
      :data="tableData"
      stripe
      style="width: 100%;height: calc(100% - 70px);overflow: auto;"
      @selection-change="handleSelectionChange">

      <el-table-column  v-if="this.activeIndex !== 'merge'"
        type="selection"
        width="55"
      >
      </el-table-column>

      <el-table-column
        prop="id"
        label="id" >
        <template slot-scope="scope">
        {{scope.row.id}}
        </template>
      </el-table-column>

      <el-table-column 
        label="时间" width="330px">
        <template slot-scope="scope">
          <!-- 时间 -->
          {{ formatter(scope.row.attributes?.startdate,"yyyy-MM-dd hh:mm:ss") }} - {{ formatter(scope.row.attributes?.enddate,"yyyy-MM-dd hh:mm:ss") }}
        </template>
      </el-table-column>
      <el-table-column >
        <template slot-scope="scope">
        <span style="color: red;" v-if="scope.row.attributes?.status=='failed'">失败</span>
        <span style="color: blue;" v-else-if="scope.row.attributes?.status=='running'">进行中</span> 
        <span style="color: green;" v-else-if="scope.row.attributes?.status=='success'">已通过</span> 
        <span style="color: yellow;" v-else-if="scope.row.attributes?.status=='queued'">排队中</span>
        <span v-else >{{scope.row.attributes?.status}}</span>  

        </template>
      </el-table-column>

      <el-table-column >
        <template slot-scope="scope">
          <span >{{scope.row.attributes?.parameters?.single_task_ids.join(', ')}}</span>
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
              <el-dropdown-item  v-if="((scope.row.attributes?.output)&&(activeIndex =='single'))" command="KPI" icon="el-icon-more"><a target="_blank" :href="`/api/func_alt_kpi_download?dataset_id=${scope.row.attributes?.output?scope.row.attributes?.output.id:''}&file_type=csv`">下载KPI结果</a></el-dropdown-item>
              <el-dropdown-item  v-if="scope.row.attributes?.output" command="KPI" icon="el-icon-more"><a target="_blank" :href="`/api/func_alt_kpi_download?dataset_id=${scope.row.attributes?.output?scope.row.attributes?.output.id:''}&file_type=pdf`">下载PDF报告</a></el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    <!-- 单任务 -->
    <el-table v-else
      ref="multipleTable"
      :data="tableData"
      stripe
      style="width: 100%;height: calc(100% - 70px);overflow: auto;"
      @selection-change="handleSelectionChange">
      <el-table-column  v-if="this.activeIndex !== 'merge'"
        type="selection"
        width="55"
        :disable="this.activeIndex == 'single'">
      </el-table-column>
      <el-table-column
        prop="id"
        label="id" >
        <template slot-scope="scope">
        {{scope.row.id}}
        </template>
      </el-table-column>

      <el-table-column 
        label="时间" width="330px">
        <template slot-scope="scope">
          <!-- 时间 -->
          {{ formatter(scope.row.attributes?.startdate,"yyyy-MM-dd hh:mm:ss") }} - {{ formatter(scope.row.attributes?.enddate,"yyyy-MM-dd hh:mm:ss") }}
        </template>
      </el-table-column>
      <!--  'failed': '失败',
      'running': '进行中',
      'success': '已通过',
      'queued': '排队中' -->
      <el-table-column >
        <template slot-scope="scope">
        <span style="color: red;" v-if="scope.row.attributes?.status=='failed'">失败</span>
        <span style="color: blue;" v-else-if="scope.row.attributes?.status=='running'">进行中</span> 
        <span style="color: green;" v-else-if="scope.row.attributes?.status=='success'">已通过</span> 
        <span style="color: yellow;" v-else-if="scope.row.attributes?.status=='queued'">排队中</span>
        <span v-else >{{scope.row.attributes?.status}}</span>  

        </template>
      </el-table-column>

      <el-table-column v-if="this.activeIndex == 'single'" 
        label="真值标签" align="center">
        <template slot-scope="scope">
          <!-- 标签 -->
          {{scope.row.attributes?.ref_input?scope.row.attributes?.ref_input.name:''}}
          <tags :icons="filterTags(scope.row.attributes?.ref_input?.tags)" :hasClear="false"/>
        </template>
      </el-table-column>
      <!-- header-align="center" -->
      <el-table-column v-if="this.activeIndex == 'single'"
        label="时空同步后标签" align="center">
        <template slot-scope="scope">
          <!-- 标签 -->
          {{scope.row.attributes?.dut_input?scope.row.attributes?.dut_input.name:''}}
          <tags :icons="filterTags(scope.row.attributes?.dut_input?.tags)" :hasClear="false"/>
        </template>
      </el-table-column>
      
      <!-- 算法版本 -->
      <el-table-column  v-if="this.activeIndex == 'single'">
        <template slot-scope="scope">
          {{scope.row.attributes?.alt_version}}
        </template>
      </el-table-column>
      <!-- 算法同步版本 -->
      <el-table-column  v-if="this.activeIndex == 'single'">
        <template slot-scope="scope" >
          {{scope.row.attributes?.config_version}}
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
              <el-dropdown-item  v-if="scope.row.attributes?.output" command="KPI" icon="el-icon-more"><a target="_blank" :href="`/api/func_alt_kpi_download?dataset_id=${scope.row.attributes?.output?scope.row.attributes?.output.id:''}&file_type=csv`">下载KPI结果</a></el-dropdown-item>
              <el-dropdown-item  v-if="scope.row.attributes?.output" command="KPI" icon="el-icon-more"><a target="_blank" :href="`/api/func_alt_kpi_download?dataset_id=${scope.row.attributes?.output?scope.row.attributes?.output.id:''}&file_type=pdf`">下载PDF报告</a></el-dropdown-item>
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
  </div>
</template>
<script>
import { func_alt_kpi_tasks,func_alt_kpi_merge } from '@/api/script'
import tags from '@/components/tags/tags.vue'
import Cookies from 'js-cookie'
export default {
  components:{
    tags
  },
  props:{
    search:Object,
    iconsall:Array,
    activeIndex:String
  },
  data(){
    return{
      runArridList:[],//标记已执行的 id列表
      // activeIndex:'single',
      tableData:[],
      currentPage:0,
      total:0,
      params:{
        offset:0,
        limit:10,
        project:this.$route.params.id
      },
      multipleSelection: [],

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
    this.getList()
  },
  methods: {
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
    handleSelectionChange(val) {
      console.log(val);
      this.multipleSelection = val;
    },
    formatter(thistime, fmt) {
      if (!thistime) return 'null'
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
    getListInit(task_type){
      this.activeIndex = task_type
      // 
      this.params.limit = 10
      this.params.offset = 0
      console.log(this.activeIndex,'xxx');
    },
    getList(task_type){
      let params={
        'project_id':this.params.project,
        'page[limit]':this.params.limit,
        'page[offset]':this.params.offset,
        'task_type':task_type||this.activeIndex,
        'search_text':this.search.input||undefined
      }
      func_alt_kpi_tasks(params)
      // this.$api['findAll']('datasets',this.params).then(res=>{
      // this.$api['findAll']('scripts',this.params)
      .then(res=>{
        let data =  JSON.parse(JSON.stringify(res))
        console.log(res,'func_alt_kpi_tasks');
        this.total = res.meta.count
        
        this.tableData = JSON.parse(JSON.stringify(res.data))
        // this.tableData.shift()
        console.log(this.tableData,'tableData');
        this.multipleSelection = []
      }).catch(err=>{

      })
    },
    mergeTask(){
      if (this.multipleSelection.length<2) {
        this.$message('需要选中一个以上的任务');
        return
      }
      // 设置一个防抖
      let arrid = []
      let single_task_ids = []
      try {
        arrid  = this.multipleSelection.map(item=>item.attributes.output.id)
        single_task_ids = this.multipleSelection.map(item=>item.id)
        
      } catch (error) {
        this.$message('存在没有id的项,无法合并');
        console.log(error);
        return
      }
      let data={
        'owner':Cookies.get('account'),
        'project_id':this.params.project,
        'input_datasets':arrid,
        'single_task_ids':single_task_ids
      }
      if (this.arraysEqual(arrid, this.runArridList)) {
          this.$message('选中的id组合已经执行合并操作,无法再次合并');
          return
      }
      // console.log(data,'ddd',this.arraysEqual(arrid, this.runArridList));
      // this.runArridList = data.input_datasets;//标记已执行的 id列表

      this.$message('合并任务执行中');
      func_alt_kpi_merge(data).then(res=>{
        this.$message(arrid+'已经执行合并');
        this.runArridList = data.input_datasets;//标记已执行的 id列表
        let data =  JSON.parse(JSON.stringify(res))
        console.log(res,'func_alt_kpi_tasks');
        this.total = res.meta.count
        this.tableData = JSON.parse(JSON.stringify(res.data))
        // console.log(this.tableData.length,'tableData');
      }).catch(err=>{
        
      })
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.params.offset = this.params.limit * (val - 1)
      console.log(`当前页: ${val}`);
      this.getList()
    },
    handleClick(){
      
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
    handleCommand(command, row) {
      if (command === 'KPI') {
        // this.$router.push(`/script/scriptInfo/${row.id}`)
        // this.$router.push({path:`/project/scriptInfo/${row.id}`, query: {projectId: this.$route.params.id} });

         // 下载 kpi
        console.log('KPI下载');
      } else if(command == 'PDF'){
        // 下载pdf
        console.log('PDF下载');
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