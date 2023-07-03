<template>
  <div class="connector_table">
    <el-table
      :data="tableData"
      stripe
      style="width: 100%;height: calc(100% - 70px);overflow: auto;">
      <el-table-column
        prop="name"
        label="连接器名称">
      </el-table-column>
      <el-table-column
        prop="connecttype"
        label="连接器类型">
      </el-table-column>
      <el-table-column
        prop="updated"
        label="时间">
        <template slot-scope="scope">
          {{ formatter(scope.row.updated,"yyyy-MM-dd hh:mm:ss") }}
        </template>
      </el-table-column>
      <el-table-column
        prop="name"
        label="操作"
        width="50">
        <template slot-scope="scope">
          <el-dropdown @command="val => handleCommand(val, scope.row)">
            <span class="el-dropdown-link">
              <el-button type="text" size="small" icon="el-icon-more"></el-button>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="detail" @click="toDataInfo(scope.row)" icon="el-icon-more">连接器详情</el-dropdown-item>
              <el-dropdown-item command="edit" icon="el-icon-more">编辑</el-dropdown-item>
              <el-dropdown-item command="delete" icon="el-icon-more">删除</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>

    <div class="paging">
      <el-pagination
        @size-change="getList"
        @current-change="getList"
        :current-page.sync="currentPage"
        :page-size="pageSize"
        layout="prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </div>
  </div>
</template>

<script>
export default {
  props:{
    search: String,
    iconsall:Array,
    reList:Number
  },
  data(){
    return{
      tableData:[],
      currentPage:1,
      pageSize: 10,
      total:0,
      searchName:''
    }
  },
  watch:{
    reList(newVal){
      this.getList()
    },
    search:{
      handler(newVal){
        this.searchName = newVal
        this.getList()
      },
      deep: true
    }
  },
  created(){
    this.getList()
  },
  methods: {
    getList(){
      // this.params.offset = (this.currentPage - 1) * this.pageSize
      // this.params.limit = this.pageSize
      let option;
      if(this.searchName !== ''){
        option = {
          offset: (this.currentPage - 1) * this.pageSize,
          limit: this.pageSize,
          fuzzyMatch:[
            'name',this.searchName
          ],
          sort:'-created',
          project:this.$route.params.id
        }
      }else{
        option = {
          offset: (this.currentPage - 1) * this.pageSize,
          limit: this.pageSize,
          sort:'-created',
          project:this.$route.params.id
        }
      }
      
      this.$api['findAll']('connectors',option).then(res=>{
        this.total = res.count
        this.tableData = res.data
      })
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
    },
    handleCommand(command, row) {
      if(command === 'detail'){
        this.$emit('showDetail', row)
        // this.$router.push(`/dataShow/sceneView/${this.$route.params.id}`)
      }else if(command === 'delete' || command === 'edit'){
        const h = this.$createElement;
      this.$msgbox({
        title: '联系客服',
        message: h('p', null, [
          h('span', { style: 'color: #5A5E72;fontSize: 14px' }, 'The human experience is far larger and richer than just running around and busy to the limit  '),
          h('span', { style: 'color: #FF7900' }, '000-000 0000')
        ]),
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = '执行中...';
            setTimeout(() => {
              done();
              setTimeout(() => {
                instance.confirmButtonLoading = false;
              }, 300);
            }, 3000);
          } else {
            done();
          }
        }
      }).then(action => {
        
      }).catch(()=>{
        
      })
      }
    },
    toDataInfo(row){
      console.log(row,'toDataInfo')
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
.connector_table{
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

.el-message-box__btns{
    padding-top: 16px;
    .el-button--primary{
      background-color: #FF7900!important;
      border-color: #FF7900!important;
      color: #ffffff!important;
    }
    .el-button{
      background: #F3F4F7;
      color: #2D2F39;
    }
    .el-button:hover{
      color: #2D2F39;
      border-color: #DCDFE6;
    }
    .el-button--primary:hover{
      color: #ffffff;
    }
  }
</style>