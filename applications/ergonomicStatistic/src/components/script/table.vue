<template>
  <div class="script_table">
    <el-table
      :data="tableData"
      stripe
      style="width: 100%;height: calc(100% - 70px);overflow: auto;">
      <el-table-column v-for="(item,index) in tableHeadData" :key="item+index"
        :prop="item"
        :label="item"
        :show-overflow-tooltip="true">
      </el-table-column>
      <!-- <el-table-column
        prop="公司"
        label="公司名称">
      </el-table-column>
      <el-table-column
        prop="id"
        label="用户登录ID">
      </el-table-column>
      <el-table-column
        prop="用户名"
        label="用户名">
      </el-table-column>
      <el-table-column
        prop="任务总量"
        label="任务总量">
      </el-table-column>
      <el-table-column
        prop="任务合格率"
        label="任务合格率">
      </el-table-column>
      <el-table-column
        prop="框总数"
        label="框总数">
      </el-table-column>
      <el-table-column
        prop="框数正确率"
        label="框数正确率">
      </el-table-column>
      <el-table-column
        prop="总工时"
        label="总工时">
      </el-table-column>
      <el-table-column
        prop="工效"
        label="工效">
      </el-table-column> -->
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
export default {
  components:{
  },
  props:{
    search:Object,
    iconsall:Array,
    tableData: Array,
    tableHeadData: Array,
  },
  data(){
    return{
      tableData:[],
      currentPage:0,
      total:0,
      params:{
        offset:0,
        limit:10,
        project:this.$route.params.id
      }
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
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.params.offset = this.params.limit * (val - 1)
      console.log(`当前页: ${val}`);
      this.getList()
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
      if (command === 'detail') {
        // this.$router.push(`/script/scriptInfo/${row.id}`)
        this.$router.push({path:`/project/scriptInfo/${row.id}`, query: {projectId: this.$route.params.id} });
      } else if(command == '删除'){
        this.$emit('contactDialog')
      }else if(command == '编辑'){
        this.$emit('contactDialog')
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
    // display: none;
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