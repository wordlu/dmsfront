<template>
  <div class="script_table">
    <!-- task -->
    <el-table 
      ref="multipleTable"
      :data="tableData"
      stripe
      style="width: calc(100%-56px);height: calc(100% - 0px);overflow: auto;">


      <!-- 公司名称 -->
      <el-table-column
        label="taskname" >
        <template slot-scope="scope">
        {{scope.row?.tenant}}
        </template>
      </el-table-column>

      <!-- 用户名称 -->
      <el-table-column
        label="用户名称" >
        <template slot-scope="scope">
        {{scope.row?.name}}
        </template>
      </el-table-column>



      <el-table-column
        prop="id"
        label="id" >
        <template slot-scope="scope">
        {{scope.row.id}}
        </template>
      </el-table-column>
      <!-- 时间 -->
      <!-- <el-table-column 
        label="时间" width="330px">
        <template slot-scope="scope">
          {{ formatter(scope.row.attributes?.startdate,"yyyy-MM-dd hh:mm:ss") }} - {{ formatter(scope.row.attributes?.enddate,"yyyy-MM-dd hh:mm:ss") }}
        </template>
      </el-table-column> -->

      <!-- 数据集名称 -->
      <el-table-column >
        <template slot-scope="scope">
          作业组
        </template>
      </el-table-column>

      <!-- 状态 -->
      <el-table-column >
        <template slot-scope="scope">
          <!-- ||'Processing' -->
        <span style="color: red;" v-if="scope.row.attributes?.status=='failed'">失败</span>
        <span style="color: blue;" v-else-if="scope.row.attributes?.status=='running'">进行中</span> 
        <span style="color: green;" v-else-if="scope.row.attributes?.status=='success'">已通过</span> 
        <span style="color: yellow;" v-else-if="scope.row.attributes?.status=='queued'">排队中</span>
        <span v-else >{{scope.row.attributes?.status}}</span>  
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
              <el-dropdown-item   command="KPI" icon="el-icon-more">开始任务</el-dropdown-item>
              <el-dropdown-item   command="KPI" icon="el-icon-more">提交任务</el-dropdown-item>
              <el-dropdown-item   command="KPI" icon="el-icon-more">暂停任务</el-dropdown-item>
              <el-dropdown-item   command="KPI" icon="el-icon-more">查看详情</el-dropdown-item>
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
import { label_tasks } from '@/api/label_dms'
import tags from '@/components/tags/tags.vue'
import Cookies from 'js-cookie'
export default {
  components:{
    tags
  },
  props:{
    search:Object,
    iconsall:Array,
    // activeIndex:String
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
        // project:this.$route.params.id
        // type:'标注'
      },

    }
  },
  watch:{
    search:{
      handler(newVal){

        // this.params = newVal
        // let tags = []
        // newVal.icons.forEach(item => {
        //   tags.push(item.id)
        // });
        if(newVal.name !== '' || newVal.name){
          this.params.name = newVal.name
        }else{
          if (this.params.name) {
            delete this.params.name
          }
          
        }

        if(newVal.tenant !== '' || newVal.tenant){
          this.params.tenant = newVal.tenant
        }else{
          if (this.params.tenant) {
            delete this.params.tenant
          }
        }
        if(newVal.groups !== '' || newVal.groups){
          this.params.groups = newVal.groups
        }else{
          if (this.params.groups) {
            delete this.params.groups
          }
        }
        // this.params.tags = tags.toString()
        this.getListInit()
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
    // arraysEqual(array1, array2) {
    //   return array1.length === array2.length && array1.every((value, index) => value === array2[index]);
    // },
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
    // filterTags(tags){
    //   // console.log(this.iconsall.length,tags,'filterTags');
    //   if (tags ==undefined) {
    //     return []
    //   }
    //   let tagsArr = []
    //   let iconsall = this.iconsall;
    //   for(let i=0;i<tags.length;i++){

    //     for(let j=0;j<iconsall.length;j++){
    //       if(iconsall[j].id == tags[i]){
    //         tagsArr.push(iconsall[j])
    //       }
    //     }
    //   }
    //   return tagsArr;
    // },
    getListInit(){
      this.params.limit = 10
      this.params.offset = 0
    },
    getList(task_type){
      let params={
        // 'type':'标注'
        // 'project_id':this.params.project,
        'limit':this.params.limit,        
        'offset':this.params.offset,
        // 'page[limit]':this.params.limit,        
        // 'page[offset]':this.params.offset,
        // '[created][min]':'',
        'filter[name][fuzzy-match]':this.params.name,
        'filter[tenant][fuzzy-match]':this.params.tenant,
        'filter[groups][fuzzy-match]':this.params.groups
        // 'task_type':task_type||this.activeIndex,
        // 'search_text':this.search.input||undefined
      }

      // label_tasks(params)
      this.$labelApi['findAll']('users',params)
      // this.$api['findAll']('datasets',this.params).then(res=>{
      // this.$api['findAll']('scripts',this.params)
      .then(res=>{
        let data =  JSON.parse(JSON.stringify(res))
        console.log(res,'func_alt_kpi_tasks');
        this.total = res.count
        
        this.tableData = JSON.parse(JSON.stringify(res.data))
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