<template>
  <div class="dataSet_table">
    <el-table
      :data="tableData"
      stripe
      style="width: 100%;height: calc(100% - 70px);overflow: auto;">
      <el-table-column
        prop="name"
        label="场景库名称">
      </el-table-column>
      <el-table-column
        label="标签">
        <template #default="scope">
          <tags :icons="filterTags(scope.row.tags)" style="width:240px" />
        </template>
      </el-table-column>
      <el-table-column
        prop="start_time"
        label="时间">
      </el-table-column>
      <el-table-column
        prop="duration"
        label="持续时间">
      </el-table-column>
    </el-table>

    <div class="paging">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="currentPage"
        :page-size="100"
        layout="prev, pager, next, jumper"
        :total="total">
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
      currentPage:0,
      total:0,
      activeRow:{},
      params:{
        offset:0,
        limit:10,
        project:this.$route.params.id,
        sort:'-created'
      }
    }
  },
  watch:{
    reList(newVal){
      this.getList()
    },
    search:{
      handler(newVal){
        let tags = []
        newVal.icons.forEach(item => {
          tags.push(item.id)
        });
        this.params.name = newVal.input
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
    filterTags(tags){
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
    getList(){
      this.$api['findAll']('datasets',this.params).then(res=>{
        this.total = res.count
        this.tableData = res.data
      })
      this.tableData = [{name: '场景库111111111',tags: ['LD70d056b6'], start_time: '2023-07-23 12:34:22', end_time: '2023-07-23 12:34:22', duration: '8s'}, ]
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.params.offset = this.params.limit * (val - 1)
      console.log(`当前页: ${val}`);
    },
    handleCommand(command) {
      if(command == '数据详情'){
        this.$router.push(`/dataShow/sceneView/${this.$route.params.id}`)
      }else if(command == '删除'){
        this.$api['removeitem']('datasets',this.activeRow.id).then(res=>{
          this.getList()
          this.$message({
            message: `名称为 ${this.activeRow.name} 的数据集已被删除`,
            type: 'success'
          });
        })
      }
    },
    toDataInfo(row){
      console.log(row,'toDataInfo')
    },
    handleClick(e){
      this.activeRow = e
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