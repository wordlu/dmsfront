<template>
  <div class="dataSet_table">
    <el-table
      :data="tableData"
      stripe
      style="width: 100%;height: calc(100% - 70px);overflow: auto;">
      <el-table-column
        prop="name"
        label="名称">
      </el-table-column>
      <el-table-column
        label="标签">
        <template slot-scope="scope">
          <tags :icons="filterTags(scope.row.tags)" :hasClear="false" />
        </template>
      </el-table-column>
      <el-table-column
        prop="category"
        align="center"
        label="类型">
        <template slot-scope="scope">
          <!-- {{ byteToTB(scope.row.size) }} -->
          {{ formatterType(scope.row.category) }}
        </template>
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
          <el-dropdown @command="(val) => handleCommand(val, scope.row)" v-if="scope.row.name !== '双杆标定'">
            <span class="el-dropdown-link">
              <el-button @click="handleClick(scope.row)" type="text" size="small" icon="el-icon-more"></el-button>
            </span>
            <el-dropdown-menu slot="dropdown">
              <!-- <el-dropdown-item command="数据详情" icon="el-icon-more">{{ $t(`dataSet['数据详情']`) }}</el-dropdown-item> -->
              <!-- <el-dropdown-item command="数据可视化" icon="el-icon-more" v-if="customflow">{{ $t(`dataSet['数据可视化']`) }}</el-dropdown-item> -->
              <el-dropdown-item command="数据可视化" icon="el-icon-more" v-if="customflow">数据可视化</el-dropdown-item>
              <!-- <el-dropdown-item command="编辑" icon="el-icon-more">{{ $t(`common['编辑']`) }}</el-dropdown-item> -->
              <!-- <el-dropdown-item command="删除" icon="el-icon-more">{{ $t(`common['删除']`) }}</el-dropdown-item> -->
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
import tags from '@/components/tags/tags.vue'
import jsCookie from 'js-cookie'
export default {
  components:{
    tags
  },
  props:{
    search:Object,
    iconsall:Array,
    reList:Number,
    reqip:String
  },
  data(){
    return{
      tableData:[],
      currentPage:0,
      total:0,
      activeRow:{},
      dataType:[{
        name: '点云',
        value: 'pointCloud'
      }, {
        name: '摄像头视频',
        value: 'cameraVideo'
      }, {
        name: '感知视频',
        value: 'perceptualVideo'
      }, {
        name: 'can',
        value: 'can'
      }, {
        name: '高精惯导',
        value: 'inertialNavigation'
      }, {
        name: '高精地图',
        value: 'map'
      }, {
        name: '自动化标注成果',
        value: 'autoLabeling'
      }, {
        name: '人工标注成果',
        value: 'manualLabeling'
      }],
      params:{
        offset:0,
        limit:10,
        project:this.$route.params.id,
        sort:'-created',
        "filter[created][min]":'2000-01-01 00:00:00'
      },
      customflow:false,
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
        if(newVal.input !== '' || newVal.input){
          this.params.fuzzyMatch = [
            'name',newVal.input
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
    this.customflow = jsCookie.get('customflow') === 'true'?true:false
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
      this.$api['findAll']('datasets', this.params, this.reqip).then(res=>{
        this.total = res.count
        this.tableData = res.data
      })
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.params.offset = this.params.limit * (val - 1)
      this.getList()
    },
    handleCommand(command, row) {
      if(command == '数据详情'){
        this.$emit('showDetailClick', row);
        // 数据可视化
        // this.$router.push(`/project/sceneView/${this.$route.params.id}`)
      }else if(command == '数据可视化'){
        this.$router.push({
          name:'visualization',
          params:{
            dataset:row.id,
            app_name:'dataset'
          },
          query:{
            datasetprefix: row.prefix,
          }
        })
        console.log(row,'row')
        location.reload()
      }else if(command == '删除'){  
        this.$confirm(this.$t(`common['确认删除']`)+'？','',{
        confirmButtonText:this.$t(`common['确认']`),
        cancelButtonText:this.$t(`common['取消']`),
      })
        .then(_ => {
          this.$api['removeitem']('datasets',this.activeRow.id).then(res=>{
            this.getList()
            this.$message({
              message: `${this.activeRow.name} ${this.$t(`common['删除成功']`)}`,
              type: 'success'
            });
          })
        })
        .catch(_ => {});
      }else if(command == '编辑'){
        this.$emit('openEditDataDom',row)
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
    formatterType(type) {
      const item = this.dataType.filter(it => it.value === type)[0]
      return item ? item.name : type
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
  padding-top: 15px;
  // .el-table__header-wrapper{
  //   display: none;
  // }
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