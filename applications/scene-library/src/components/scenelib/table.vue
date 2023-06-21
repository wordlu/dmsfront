<template>
  <div class="dataSet_table">
    <el-table
      :data="tableData"
      stripe>
      <el-table-column
        prop="id"
        label="场景库ID">
      </el-table-column>
      <el-table-column
        prop="tag"
        label="标签">
        <template #default="scope">
          <span>{{ scope.row.tag }}</span>
          <!-- <tags style="width:240px" /> -->
          <!-- <tags :icons="scope.row.tag" style="width:240px" /> -->
        </template>
      </el-table-column>
      <el-table-column
        prop="time"
        label="时间">
        <template #default="scope">
          <span>{{ scope.row.startdate }} - {{ scope.row.enddate }}</span>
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
        :total="total"
        @size-change="getList"
        @current-change="getList">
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
    getList(tags){
      const query = {
        offset: (this.currentPage - 1) * this.pageSize,
        limit: this.pageSize,
      }
      if (tags) {
        query.tags= tags
      }
      this.$api['findAll']('scenes', query).then(res=>{
        this.total = res.count
        this.tableData = res.data
      })
    },
    getFilterTags(icons) {
      const tags = icons.map(item => item.id).join(',')
      this.getList(tags)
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
  },
}
</script>

<style lang="scss">
.dataSet_table{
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
    width: 240px;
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