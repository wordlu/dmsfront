<template>
    <div id="scenarioDisplay">
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span class="header-title">Select the file type you want to export:</span>
          <div class="typeSelect">
            <el-select v-model="bookType" size="mini">
              <el-option
                v-for="item in bookTypes"
                :key="item"
                :label="item"
                :value="item">
              </el-option>
            </el-select>
            <el-button @click="export2Excel" style="margin-right:20px" size="mini">Export</el-button>
          </div>
        </div>
        <div>
          <!-- 文件展示列表 -->
          <el-table
            :data="getList.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
            :height="tableHeight"
            border
            style="width: 100%">
            <el-table-column
              fixed="left"
              type="index"
              width="55"
              label="index"
              :index="indexMethod">
            </el-table-column>
            <el-table-column
            label="scenarios">
              <template slot-scope="scope">
                <el-table
                  :data="scope.row.scenarios"
                  style="width: 100%"
                  :default-sort = "{prop: 'date', order: 'descending'}">
                  <el-table-column
                    width="180"
                    prop="scenariotopic_keylabel"
                    label="Scenario type">
                  </el-table-column>
                  <el-table-column
                    width="180"
                    prop="scenariotopic_valuelabel"
                    label="Scenario">
                  </el-table-column>
                  <el-table-column
                    width="250"
                    prop="scenario_starttime_utc"
                    label="Starting time">
                  </el-table-column>
                  <el-table-column
                    width="250"
                    prop="scenario_endtime_utc"
                    label="End time">
                  </el-table-column>
                </el-table>
              </template>
            </el-table-column>
            <el-table-column
              prop="datauri"
              width="230"
              label="File directory">
            </el-table-column>
            <el-table-column
              prop="area_name"
              width="100"
              label="Area">
            </el-table-column>
            <el-table-column
                fixed="right"
                label=" Copy"
                width="90">
                <template slot-scope="scope">
                  <el-button
                    @click.native.prevent="copyPathRow(scope.row)"
                    type="text"
                    size="small">
                    Copy
                  </el-button>
                </template>
              </el-table-column>
          </el-table>
          <!-- 分页 -->
          <el-pagination
            :page-size="pagesize"
            :total="total"
            background
            layout="prev, pager, next"
            style="margin-top:5px"
            @current-change="handleCurrentChange"
            @size-change="handleSizeChange"/>
        </div>
      </el-card>
    </div>
</template>

<script>
import { Message } from 'element-ui'
import { getFileList } from '@/api/dataManagement'
export default {
  data(){
    return{
      activeName: 'first',
      dataList:'',
      getList:[],//接口请求到的list
      showList:[],//处理后渲染页面的数据
      pagesize:10,
      total:0,
      tableHeight: window.innerHeight * 0.70,
      currentPage:1,
      bookTypes:['xlsx','csv','txt'],//导出文件格式选择
      bookType:'xlsx',
      multipleSelection:[],
      exportData:[]
    };
  },
  created(){
    let self = this;
    self.dataList = JSON.parse(self.$route.query.scenario);
    self.dataList.forEach(item => {
      delete item.backgroundColor;
    });
    // 优先级排序查询
    self.$axios('/api.liangdao.com/metadata/scenario_match?cond={"condition":'+JSON.stringify(self.dataList)+'}').then((res)=>{
    // getFileList(JSON.stringify(self.dataList)).then(res=>{
      self.total = res.data.result.length;
      self.getList = res.data.result;
      let data = res.data.result
      self.$message({
        message: self.total + ' pieces of data are found',
        type: 'success'
      });
      data.forEach( item => {
        item.scenarios.forEach(chItems=>{
          self.exportData.push({
            scenariotopic_keylabel:chItems.scenariotopic_keylabel,
            scenariotopic_valuelabel:chItems.scenariotopic_valuelabel,
            scenario_starttime_utc:chItems.scenario_starttime_utc,
            scenario_starttime_utc:chItems.scenario_starttime_utc,
            datauri:item.datauri,
            data_starttime_utc:item.data_starttime_utc,
            data_endtime_utc:item.data_endtime_utc
          })
        })
      })
    }).catch((err)=>{
      console.log('err'+err)
    })
  },
  mounted(){

  },
  methods:{
    toggleSelection(rows) {
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    handleClick(tab, event) {
      // console.log(tab)
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    indexMethod(index) {
      return index + 1;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
    // 点击复制文件路径
    copyPathRow(rows) {
      let self = this;
      this.$copyText(rows.datauri).then(function (e) {
        self.$message({
          message: 'Copy successful',
          type: 'success'
        });
      }, function (e) {
        self.$message({
          message: 'Copy failed, please copy again',
          type: 'warning'
        });
      })
    },
    // 将需要导出的数据进行 时间戳处理
    formatJson(filterVal, jsonData) {
      return jsonData.map(v => filterVal.map(j => {
        if (j === 'timestamp') {
          return parseTime(v[j])//parseTime 时间解析函数方法
        } else {
          return v[j]
        }
      }))
    },
    // 创建导出函数
    export2Excel() {
      let self = this;
      import('@/csv/Export2Excel').then(excel => {
        //每列数据对应名称
        const tHeader = ['scenariotopic_keylabel','scenariotopic_valuelabel','scenario_starttime_utc','scenario_starttime_utc','datauri','data_starttime_utc','data_endtime_utc']
        //每列对应的数据
        const filterVal = ['scenariotopic_keylabel','scenariotopic_valuelabel','scenario_starttime_utc','scenario_starttime_utc','datauri','data_starttime_utc','data_endtime_utc']
        const list = this.exportData//需要导出的数据
        const data = this.formatJson(filterVal,list)//时间戳处理
        const now = new Date().getTime()//获取当前时间
        const timeFormat = this.$moment(now).format("YYYYMMDDHHmmss")//时间格式转换
        const title = "Scenario file seatch" + timeFormat;//默认导出文件名的创建格式 '场景库' + 当前时间
        excel.export_json_to_excel({//根据以上配置进行数据导入文件内部
          header: tHeader,
          data,
          filename: title,
          bookType: this.bookType//所选的文件生成类型
        })
      })
    }
  }
}
</script>

<style lang="stylus">
  #scenarioDisplay{
    padding 10px
    background-color: rgb(240, 242, 245);
    .el-card__header{
      padding 10px 20px
    }
    .header-title{
      display flex;
      align-items center;
      font-size 14px;
    }
    .clearfix{
      display flex
    }
    .el-breadcrumb{
      margin-bottom 15px
    }
    .headerbBox{
      display flex
      justify-content space-between
    }
    .typeSelect{
      text-align right
      flex 1
    }
    .el-input{
      padding 0
      margin-right 25px
    }
    .header{
      display flex
      align-items center
    }
    .el-input__inner{
      text-align center
    }
    .el-input__icon{
      line-height 1
    }
    .cell{
      font-size 12px
    }
  };
  
</style>
<style>
body .el-table th.gutter{
  display: table-cell!important;
}
</style>
