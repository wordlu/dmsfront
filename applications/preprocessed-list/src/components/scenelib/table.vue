<template>
  <div class="dataSet_table">
    <el-table
      :data="tableData"
      stripe>
      <el-table-column
        prop="name"
        
        label="数据集名称">
      </el-table-column>
      <el-table-column
        label="标签">
        <template #default="scope">
          <tags :icons="filterTagsArray(scope.row.tags)" :hasClear="false" />
        </template>
      </el-table-column>
      <el-table-column
        prop="category"
        align="center"
        label="类型">
        <template #default="scope">
          {{ formatterType(scope.row.category) }}
        </template>
      </el-table-column>
      <el-table-column
        prop="prefix"
        align="center"
        show-overflow-tooltip
        :width="300"
        label="地址">
      </el-table-column>
      <el-table-column
        prop="updated"
        label="时间">
        <template #default="scope">
          {{ formatter(scope.row.updated,"yyyy-MM-dd hh:mm:ss") }}
        </template>
      </el-table-column>
      <!-- <el-table-column
        prop="time"
        width="400"
        label="KPI运行时间">
        <template #default="scope">
          <span>{{ formatter(scope.row.startdate, "yyyy-MM-dd hh:mm:ss") }} - {{ formatter(scope.row.enddate, "yyyy-MM-dd hh:mm:ss") }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="tag"
        label="真值数据集">
        <template #default="scope">
          <span>{{ scope.row.dut_datasetname }}</span>
          <div class="tags-area">
            <tagsNew :icons="filterTagsArray(scope.row.dut_datasettags)" :hasClear="false" :arrangeNumber="6"/>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        prop="tag"
        label="待测数据集">
        <template #default="scope">
          <span>{{ scope.row.ref_datasetname }}</span>
          <div class="tags-area">
            <tagsNew :icons="filterTagsArray(scope.row.ref_datasettags)" :hasClear="false" :arrangeNumber="6"/>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        prop="time"
        width="400"
        label="同步后时间">
        <template #default="scope">
          <span>{{ formatter(scope.row.kpi_start_ts, "yyyy-MM-dd hh:mm:ss") }} - {{ formatter(scope.row.kpi_end_ts, "yyyy-MM-dd hh:mm:ss") }}</span>
        </template>
      </el-table-column> -->
      <el-table-column
        label="操作"
        width="50">
        <template #default="scope">
          <div class="dropdown">
            <el-dropdown trigger="click" @command="handleCommand">
              <span class="el-dropdown-link">
                <el-icon class="el-icon--right"><MoreFilled /></el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <!-- <el-dropdown-item  :icon="MoreFilled">场景详情</el-dropdown-item> -->
                  <el-dropdown-item :icon="MoreFilled">数据详情</el-dropdown-item>
                  <!-- <el-dropdown-item command="编辑" :icon="MoreFilled">在线查看</el-dropdown-item> -->
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <div class="paging">
      <el-pagination
        :current-page.sync="currentPage"
        :page-size="pageSize"
        layout="prev, pager, next, jumper"
        size="small"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange">
      </el-pagination>
    </div>
  </div>
</template>
<script setup>
import {
  MoreFilled,
  Plus,
} from '@element-plus/icons-vue'
import { useRouter , useRoute } from 'vue-router'
import { contactMessageBox } from "@/utils/messageBox"
import jsCookie from 'js-cookie';
import { getCurrentInstance } from 'vue';

const { proxy } = getCurrentInstance()
const $filter = proxy.$filter
const router = useRouter()

const handleCommand = (command) => {
  if(command.label === "统计分析"){
    window.history.pushState(null,'',`/project/preprocessedInfo/${command.id}`)
  } else if(command.label === "在线查看") {
    window.history.pushState(null,'',`/project/preprocessedInfo/${command.id}`)
  }
  else{
    contactMessageBox((err)=>{console.log(err)})
  }
  
}
</script>
<script>
import tagsNew from '@/components/tags/tagsNew.vue'
import { func_kpi_executions } from '@/api/scene'

export default {
  components:{
    // tags,
    tagsNew
  },
  props:{
    search:Object,
    iconsall:Array,
    reList:Number
  },
  data(){
    return{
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
      tableData:[],
      currentPage: 1,
      pageSize: 10,
      total:0,
      findAll_result:{
        data:new Array(),
        count:Number,
        limit:Number,
        offset:Number
      },
      params:{
        offset:0,
        limit:10,
        project:this.$route.params.id,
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
    formatterType(type) {
      const item = this.dataType.filter(it => it.value === type)[0]
      return item ? item.name : type
    },
    filterTagsArray(tags){
      let tagsArr = []
      let iconsall = this.iconsall;
      if (!tags) return []
      for(let i=0;i<tags.length;i++){
        for(let j=0;j<iconsall.length;j++){
          if(iconsall[j].id == tags[i]){
            tagsArr.push(iconsall[j])
          }
        }
      }
      return tagsArr;
    },  
    filterTags(tag){
      debugger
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
      this.currentPage = val
      this.params.offset = this.params.limit * (val - 1)
      console.log(`当前页: ${val}`);
      this.getList()
    },
    getList(){
      // /api/ca_dms/models/datasets?filter[category]=前处理
      let params = {
        'page[offset]': this.params.offset,
        'page[limit]': this.params.limit,
        'filter[project]':this.$route.params.id,
        'sort':'-created',
        'filter[category]': '前处理',
        "filter[created][min]":'2000-01-01 00:00:00'
      }
      this.$api['findAll']('datasets', params).then(res=>{
        this.total = res.count
        this.tableData = res.data
      })
      // // console.log(this.params.tags,'this.params.tags')
      // if (this.params.input){
      //   // params['filter[dataset]'] = this.params.input
      //   params['dataset'] = this.params.input
      // }
      // if (this.params.tags){
      //   // params['filter[tag]'] = this.params.tags
      //   params['tags'] = this.params.tags
      // }

      // func_kpi_executions(params).then(res=>{
      //   this.total = res.count
      //   this.findAll_result.data = []
      //   for(let i=0;i<res.data.length;i++){
      //     if(res.data[i].id){
      //       res.data[i].attributes.id = res.data[i].id
      //     }
      //     if(res.data[i].relationships){
      //       res.data[i].attributes.relationships = res.data[i].relationships
      //     }
      //     this.findAll_result.data.push(res.data[i].attributes)
      //   }
      //   this.findAll_result["count"] = res.meta.pagination?res.meta.pagination.count:res.meta.count?res.meta.count:0;
      //   this.findAll_result["limit"] = res.meta.pagination?res.meta.pagination.limit:res.meta.limit?res.meta.limit:0;
      //   this.findAll_result["offset"] = res.meta.pagination?res.meta.pagination.offset:res.meta.offset?res.meta.offset:0;
      //   this.tableData = this.findAll_result.data
      //   this.total = res.meta.count
      // }).catch(err=>{
      //   console.log(err)
      // })
    },
    async getFilterTags(props) {
      let tags;
      if (props.icons.length > 0){
        tags = props.icons.filter(it => it.category === '行为交互').map(item => item.id).join(',')
        this.params.tags = tags
      } else{
        delete this.params.tags;
      }
      
      if (props.input){
        this.params.input = props.input
      } else{
        delete this.params.input;
      }

      if (props.startEndDate) {
        this.params.startEndDate = props.startEndDate
      } else {
        delete this.params.startEndDate
      }

      const datasetTags = props.icons.filter(it => it.category !== '行为交互').map(item => item.id).join(',')

      let dsIds = '';
      if (datasetTags) {
        const dsData = await this.$api['findAll']('datasets',{
          "offset": 0,
          "limit": 100,
          "project": this.$route.params.id,
          "filter[created][min]": "2000-01-01 00:00:00",
          "tags": datasetTags
        })
        dsIds = dsData ? dsData.data.map(it => it.id).join(',') : ''
      }
      if (!dsIds && !this.params.tags) {
        this.findAll_result["count"] = 0;
        this.findAll_result["limit"] = 0;
        this.findAll_result["offset"] = 0;
        this.tableData = []
        this.total = 0
      }
      //有ds并且有tag
      if (dsIds) {
        if (this.params.input && dsIds.indexOf(this.params.input) === -1) {
          this.params.input = dsIds + ',' + this.params.input
        } else if (!this.params.input || (this.params.input && dsIds.indexOf(this.params.input) !== -1)) {
          this.params.input = dsIds
        }
      }
      this.getList()
    },
    pageChange() {
      this.getList()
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
.tags-area{
  display: flex;
  // justify-content: center;
  // align-items: center;
  flex-wrap: wrap;
  .icon-item{
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-left: 4px;
    cursor:pointer;
    height: 32px;
    margin-bottom: 1.5px;
    .icon-item-Clearday{
      // padding: 0px 6px;
      height: 32px;
      display: flex;
      align-items: center;
    }
    .clearTag{
      width: 24px;
      position: relative;
      .dataSetListClear{
        position: absolute;
        right: 6px;
        top: 50%;
        margin-top: -8px;
      }
    }
  }
  .icon-item-show{
    border-radius: 8px 24px 24px 8px;
  }
}
.dataSet_table {
  height: 100%;
  padding: 15px 0;
  display: flex;
  flex-direction: column;

  .scene-name {
    display: flex; 
    align-items: center;

    .scene-name-tag-icon {
      width: 24px; 
      height: 24px; 
      margin-right: 10px;
    }
  }
  .dropdown{
    height: 100%;
    display: flex;
    align-items: center;
  }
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

.el-message-box{
  width: 480px;
  height: 200px;
  font-size: 14px;
  box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.08);
  border-radius: 12px!important;
  .el-message-box__title{
    font-family: 'Noto Sans SC';
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    line-height: 28px;
    color: #313235;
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