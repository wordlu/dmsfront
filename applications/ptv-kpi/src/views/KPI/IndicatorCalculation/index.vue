<template>
  <div id="IndicatorCalculation">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <el-form :inline="true" :model="formInline" size="mini" class="demo-form-inline">
          <el-form-item label="任务id">
            <el-input v-model.trim="formInline.kpi_task_id" placeholder="任务id" :clearable="true" @clear="delete formInline.kpi_task_id;"></el-input>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="formInline.status" placeholder="状态" :clearable="true" @clear="delete formInline.status;">
              <el-option v-for="(item,index) in starts" :key="index" :label="$store.getters.language === 'zh'?item.name:item.name_en" :value="item.name_en"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="测评类型">
            <el-select v-model.trim="formInline.compare_methods" placeholder="测评类型" :clearable="true" @clear="delete formInline.compare_methods;">
              <el-option label="Car_DUT" value="Car_DUT"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="真值文件">
            <el-input v-model.trim="formInline.ground_truth_file" placeholder="真值文件" :clearable="true" @clear="delete formInline.ground_truth_file;"></el-input>
          </el-form-item>
          <el-form-item label="待测文件">
            <el-input v-model.trim="formInline.evaluated_file" placeholder="待测文件" :clearable="true" @clear="delete formInline.evaluated_file;"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onSubmit">查询</el-button>
            <el-button @click="formInline = {};getList()" plain>重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <!-- 新增KPI任务 -->
      <el-button type="primary" @click="openCreateBox" size="mini" style="margin-bottom:10px">
        <!-- 新增KPI任务 -->
        {{ $t('KPI_management.addTask')}}
      </el-button>
      <div class="listTable">
        <el-table :data="tableData" border :height="tableHeight" style="width: 100%;margin-bottom:5px" @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <!-- 任务id -->
          <el-table-column fixed prop="kpi_task_id" :label="$t('KPI_management.taskID ')" width="80">
          </el-table-column>
          <!-- 状态 -->
          <el-table-column prop="status" :label="$t('KPI_management.status')" width="90">
            <template slot-scope="scope">
              <span>{{$store.getters.language === 'zh'?scope.row.status_cn:scope.row.status}}</span>
            </template>
          </el-table-column>
          <!-- 真值文件地址 -->
          <el-table-column prop="ground_truth_file" :label="$t('KPI_management.Truth_File')">
            <template slot-scope="scope">
              {{scope.row.ground_truth_file}} <a v-clipboard:copy="scope.row.ground_truth_file" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a> <br />
            </template>
          </el-table-column>
          <!-- 被测评文件地址 -->
          <el-table-column prop="evaluated_file"  :label="$t('KPI_management.FilestobeCompared')">
            <template slot-scope="scope">
              {{scope.row.evaluated_file}} <a v-clipboard:copy="scope.row.evaluated_file" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a> <br />
            </template>
          </el-table-column>
          <!-- 参数文件地址  20220823shaochenye要求remove-->
          <!-- <el-table-column prop="cfg_file"  :label="$t('KPI_management.PathtoConfigurationFile')" width="180">
          </el-table-column> -->
          <!-- 比较类型 -->
          <el-table-column width="180" prop="compare_method" :label="$t('KPI_management.ComparisonType')">
          </el-table-column>
          <!-- 被测算法版本 -->
          <el-table-column width="150" prop="evaluated_method_version" :label="$t('KPI_management.EvaluationAlgorithmVersion')">
          </el-table-column>
          <!-- 开始时间 -->
          <el-table-column width="150" prop="start_time" :label="$t('KPI_management.StartTime')">
            <template slot-scope="scope">
              <span v-if="scope.row.start_time"> {{ formatter(scope.row.start_time, "yyyy-MM-dd hh:mm:ss") }}</span>
            </template>
          </el-table-column>
          <!-- 结束时间 -->
          <el-table-column width="150" prop="end_time" :label="$t('KPI_management.EndTime')">
            <template slot-scope="scope">
              <span v-if="scope.row.end_time">{{ formatter(scope.row.end_time, "yyyy-MM-dd hh:mm:ss") }}</span>
            </template>
          </el-table-column>
          <!-- 操作 -->
          <el-table-column fixed="right" :label="$t('KPI_management.Operation')" width="140">
            <template slot-scope="scope" class="load2">
              <!-- 在线查看 -->
              <el-button @click="openPdf(scope.row)" type="text" size="small" v-if="scope.row.status == 'Finished'">
                <!-- 在线查看 -->
                {{ $t('KPI_management.ReadOnline')}}
                </el-button>
              <div v-if="scope.row.status == 'Processing'" class="loading" v-loading="scope.row.status == 'Processing'"
                :element-loading-text="$t('KPI_management.Processing')" element-loading-spinner="el-icon-loading"
                element-loading-background="rgba(0, 0, 0, 0)"></div>
              <!-- 异常 -->
              <span v-if="scope.row.status == 'Exception'">
                <!-- 异常 -->
                {{ $t('KPI_management.Exception')}}
              </span>
              <!-- 打开数据 -->
              <el-button @click="openKpiData(scope.row)" type="text" size="small"
                v-if="(scope.row.report_add&&(scope.row.status == 'Finished'))">
                打开数据
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[10, 20, 30, 40 , 100 ]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>
    <createKpi :createKpi="createKpi" @getList="getList"
      v-if="createKpi.dialogVisible" />
  </div>
</template>

<script>
import { KpiTaskList , Pdfdown } from '@/api/kpi.js'
import createKpi from '../createKPI/createKpi.vue'
export default {
  components: { createKpi},
  data() {
    return {
      formInline: {
        
      },
      tableHeight: window.innerHeight - 200, //表格高度
      currentPage: 1,
      pageSize: 10,
      total: 0,
      tableData: [
      ],
      restaurants: [],
      state: '',
      timeout: null,
      dateTime: '',
      createKpi: {
        dialogVisible: false
      },
      multipleSelection:[],
      rtk_SHOW:false,//RTK显示隐藏  从配置文件读取
      // rtk_SHOW:true,//RTK显示隐藏  从配置文件读取
      starts:[
        {
          name_en:"Created",
          name:"已创建"
        },{
          name_en:"Processing",
          name:"进行中"
        },{
          name_en:"Finished",
          name:"已完成"
        },{
          name_en:"Canceled",
          name:"已取消"
        },{
          name_en:"Exception",
          name:"出错"
        }
      ]
    }
  },
  mounted() {
    this.getList()
    this.restaurants = this.loadAll();
  },
  methods: {
    openKpiData(row){
      window.open('http://10.86.24.28:8080/perceptionEvaluation')
    },
    onSubmit() {
      this.getList()
    },
    onCopy(e) {  // 复制成功
      this.$message({
        message: this.$t('KPI_management.Copysucceeded'),
        type: 'success'
      })
    },
    onError(e) { // 复制失败
      this.$message({
        message: '复制失败！',
        type: 'error'
      })
    },
    // 剪切板
    copyToClip(value) {
      let _this = this
      // 等待数据写入label
      setTimeout(() => {
        _this.$copyText(value).then(function (e) {
          // alert('Copied')
          _this.$message({
            message: this.$t('KPI_management.Copysucceeded'),
            type: 'success'
          });
          console.log(e)
        }, function (e) {
          // alert('Can not copy')
          console.log(e)
        })
      }, 0);
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    openCreateBox() {
      this.createKpi.dialogVisible = true
    },
    getList() {
      this.formInline.page = this.currentPage
      this.formInline.size = this.pageSize
      KpiTaskList(this.formInline).then(res => {
        this.total = res.count
        this.tableData = res.results
      }).catch(err => {
        console.log(err)
      })
    },
    //打开pdf
    openPdf(row) {
      this.$router.push({name:'kpiReport',params:{id:process.env.VUE_APP_BASE_API+'/'+row.report_add}})
    },
    // pdf下载
    pdfdDownload(row) {
      // pdf文件名
      let name = row.kpi_task_id+'.pdf'

      let report_add = process.env.VUE_APP_BASE_API+''+row.report_add
      const a = document.createElement('a')
      // 这里是将url转成blob地址，
      fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
        a.href = URL.createObjectURL(blob)
        a.download = name || '' // 下载文件的名字
        document.body.appendChild(a)
        a.click()
      })
    },
    loadAll() {
      return [

      ];
    },
    formatter(thistime, fmt) {
      let $this = new Date(thistime)
      let o = {
        'M+': $this.getMonth() + 1,
        'd+': $this.getDate(),
        'h+': $this.getHours(),
        'm+': $this.getMinutes(),
        's+': $this.getSeconds(),
        'q+': Math.floor(($this.getMonth() + 3) / 3),
        'S': $this.getMilliseconds()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this.getFullYear() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    },
    querySearchAsync(queryString, cb) {
      var restaurants = this.restaurants;
      var results = queryString ? restaurants.filter(this.createStateFilter(queryString)) : restaurants;
      clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        cb(results);
      }, 3000 * Math.random());
    },
    createStateFilter(queryString) {
      return (state) => {
        return (state.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0);
      };
    },
    handleSelect(item) {
      console.log(item);
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.currentPage = val
      this.getList()
    }
  },
}
</script>

<style lang="scss">
#copy:hover{
  color:blue;
}
#IndicatorCalculation {
  width: 100%;
  height: calc(100vh - 86px);
  box-sizing: border-box;
  padding: 5px;
  overflow: auto;
  .el-card__header{
    .el-form-item__content{
      margin-left: 0px!important;
    }

    .el-form-item__label {
      width: 80px !important;
    }

    .el-form-item--mini.el-form-item{
      margin-bottom: 7px;
    }
  }

  

  .Personalplate {
    width: 100%;
  }

  .Personalplate-item {
    width: 100%;
    padding: 10px 10px;
    font-size: 14px;
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid #cccccc;
    cursor: pointer;
  }

  .Personalplate-item:hover {
    background: #e6e4e4;
  }

  .Personalplate {
    padding: 10px;
  }

  .Statistics-item-box {
    width: 100%;
    height: 100%;
    display: flex;
    cursor: pointer;
    justify-content: space-between;
    flex-wrap: wrap;

    .creatdNewBox {
      width: 49.5%;
      height: 49%;
      border-radius: 5px;
      padding: 10px 0;

      .create-top {
        font-size: 16px;
        color: #202d40;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 5px 15px;
      }

      .create-bottom {
        line-height: 16px;
        font-size: 12px;
        color: #202d40;
        font-weight: 400;
        opacity: .5;
        padding: 5px 15px;
      }
    }
  }

  .creatdNewTask {
    width: 100%;
    background: #d9ecff;
    box-shadow: 0 0 0 0.5px #c4e2ff;
  }

  .seefileTree {
    width: 100%;
    background: #ffedd9;
    box-shadow: 0 0 0 0.5px #c4e2ff;
  }

  .createdNewcollection {
    width: 100%;
    background: #ccf4ff;
    box-shadow: 0 0 0 0.5px #c4e2ff;
  }

  .seeSceneTree {
    width: 100%;
    background: #f6ffcc;
    box-shadow: 0 0 0 0.5px #c4e2ff;
  }

  .creatdNewTask:hover {
    background: #bcddfd;
  }

  .seefileTree:hover {
    background: #fdcebc;
  }

  .createdNewcollection:hover {
    background: #bfeffd;
  }

  .seeSceneTree:hover {
    background: #eafdbf;
  }

  .el-card__header {
    padding: 10px 10px;
  }

  .el-card__body {
    padding: 10px;
  }

  .el-table--medium th,
  .el-table--medium td {
    padding: 6px 0;
    font-size: 12px;
  }

  .Statistics>.el-card__body {
    display: flex;
  }

  .Statistics {
    .el-card__body {
      display: flex;
      justify-content: space-between;

      .Statistics-item {
        width: calc(25% - 5px);

        .el-card__body {
          width: 100%;
          height: 100%;
        }
      }
    }
  }
}

body .el-table th.gutter {
  display: table-cell !important;
}
.loading{
  width: 100%;
  height:100%;
  // background: pink;
  position: absolute;
  top: 5%;
  left: 0%;
  font-size: 16px;

}
body .loading .el-loading-spinner .el-loading-text {
  color: #1890ff;
  margin: 3px 0;
  font-size: 12px;
  position: relative;
  top: -10px;
  // left: 30%;
}

</style>
