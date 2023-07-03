<template>
  <div class="dataSet_table">
    <el-table
      :data="tableData"
      stripe>
      <el-table-column
        prop="id"
        label="场景库ID"
        width="240">
      </el-table-column>
      <el-table-column
        prop="tag"
        width="100px"
        label="标签">
        <template #default="scope">
          <img 
            class="tag-icon" 
            :src="`/${$filter.filterTag(scope.row.tag)?.pattern}`" 
            alt="">
        </template>
      </el-table-column>
      <el-table-column
        prop="time"
        label="时间">
        <template #default="scope">
          <span>{{ formatter(scope.row.startdate, "yyyy-MM-dd hh:mm:ss") }} - {{ formatter(scope.row.enddate, "yyyy-MM-dd hh:mm:ss") }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="duration"
        label="持续时间"
        width="100">
        <template #default="scope">
          <span>持续{{ getDuration(scope.row.startdate, scope.row.enddate) }}s</span>
        </template>
      </el-table-column>
    </el-table>

    <div class="paging">
      <el-pagination
        v-model:current-page.sync="currentPage"
        v-model:page-size="pageSize"
        layout="prev, pager, next, jumper"
        size="small"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange">
      </el-pagination>
    </div>
  </div>
</template>

<script>
import tags from '@/components/tags/tags.vue'
export default {
  components:{
    tags
  },
  props:{
    search:Object,
    iconsall:Array,
    reList:Number
  },
  data(){
    return{
      tableData:[],
      currentPage: 1,
      pageSize: 10,
      total:0,
      params:{
        offset:0,
        limit:10,
        project:this.$route.params.id,
        sort:'-created',
        "filter[created][min]":'2000-01-01 00:00:00'
      }
    }
  },
  watch:{
    // reList(newVal){
    //   this.getList()
    // },
    search:{
      handler(newVal){
        this.getFilterTags(newVal)
      },
      deep: true
    }
  },
  created(){
    this.getList()
  },
  methods: {
    filterTags(tag){
      let iconsall = this.iconsall;
      for(let j=0;j<iconsall.length;j++){
        if(iconsall[j].id == tag){
          return iconsall[j]
        }
      }
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.params.offset = this.params.limit * (val - 1)
      console.log(`当前页: ${val}`);
      this.getList()
    },
    getList(){
      this.$api['findAll']('scenes', this.params).then(res=>{
        this.total = res.count
        this.tableData = res.data
      })
    },
    getFilterTags(icons) {
      const tags = icons.map(item => item.id).join(',')
      this.getList(tags)
    },
    pageChange() {
      this.getList()
    },
    toDataInfo(row){
      console.log(row,'toDataInfo')
    },
    // 获取持续时间
    getDuration(start, end) {
      const start_s = new Date(start).getTime()
      const end_s = new Date(end).getTime()
      return Math.floor((end_s - start_s) / 1000)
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
  },
}
</script>

<style lang="scss">
.dataSet_table{
  height: 100%;
  padding: 15px 0;
  display: flex;
  flex-direction: column;
  .el-table__header-wrapper{
    display: none;
  }
  .paging{
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .tag {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    background-color: green;
  }
  .tag-icon {
    width: 40px;
    height: 40px;
    display: block;
  }
}
</style>

<style>
.dataSet_table .el-table .cell{
  font-family: 'Noto Sans SC';
  font-size: 14px;
  line-height: 44px;
  color: #2D2F39;
}
</style>