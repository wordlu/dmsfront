<template>
  <div id="dailyList">
    <!-- <el-pagination
      class="pagination-normal"
      layout="prev, pager, next"
      @current-change="handleCurrentChange"
      small
      :page-size="options.limit"
      :total="total">
    </el-pagination> -->
    <el-table
      :data="tableData"
      style="width: 100%;"
      :height="tableHeight"
      tooltip-effect="dark"
      border
      lazy
      v-loading="loading"
      element-loading-text="拼命加载中"
      element-loading-spinner="el-icon-loading"
      :header-cell-style="{ color:'#000000', 'line-hight':'50px', 'text-align': 'center'}"
      >
      <el-table-column
        prop="bu"
        label="项目归属BU"
        align="center">
      </el-table-column>
      <el-table-column
        prop="projectname"
        label="项目"
        align="center">
      </el-table-column>
      <el-table-column
        prop="account"
        label="人员"
        align="center">
      </el-table-column>
      <el-table-column
        prop="worktype1"
        label="工时类型(一类)"
        align="center">
      </el-table-column>
      <el-table-column
        prop="worktype2"
        label="工时类型(二类)"
        align="center"
        style="padding: 0;">
      </el-table-column>
      <el-table-column
        prop="normaltime"
        label="正常工时"
        align="center"
        style="padding: 0;">
      </el-table-column>
      <!-- <el-table-column
        prop="overtime"
        align="center"
        label="加班工时"> -->
      <!-- </el-table-column> -->
      <!-- <el-table-column
        prop="alltime"
        align="center"
        label="合计">
        <template slot-scope="scope">
          {{ getAllTime(scope.row) }}
        </template>
      </el-table-column> -->
    </el-table>
  </div>
</template>

<script>
const { export_json_to_excel } = require('@/excel/Export2Excel');

export default {
  props:{
    date: String,
    project: String,
    depValue: String,
    buValue: String,
  },
  data() {
    return {
      tableTreeData: [],
      tableData: [],
      tableHeight:0,
      loading:false,
      headers:[
        {"projectname":"项目"},
        {"account":"人员"},
        {"worktype1":"工时类型(一类)"},
        {"worktype2":"工时类型(二类)"},
        {"normaltime":"正常工时"},
        // {"overtime":"加班工时"},
        // {"alltime":"合计"}
      ],
    }
  },
  computed: {

  },
  mounted() {
    // this.getTableData(this.date)
    this.$nextTick(()=>{
      this.tableHeight = $('#dailyList').height() - 32-40;
    })
  },
  methods: {
    exportData() {
      let n = this.date
      if (!this.date) {
        const date = new Date();
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        n = `${year}-${month}`;
      }
      this.loading = true
      let params = { 
        "month": n,
        "projectname": this.project,
        'filter[bu]': this.buValue,
        'filter[department]': this.depValue
      }
      this.$api['findAll']('work-type-hours', params).then(res => {
          let headers = []
          let headers_key = []
          for(let i=0;i<this.headers.length;i++){
            for(let key in this.headers[i]){
              headers.push(this.headers[i][key])
              headers_key.push(key)
            }
          }
          res.data.forEach(it => {
            it.alltime = this.getAllTime(it)
          });
          export_json_to_excel({
            header:headers,
            data:this.formatJson(headers_key,res.data),
            filename:`项目统计报表`+this.getCurrentTime()
          })
          this.loading = false
      }).catch(err => {
        console.log(err)
        this.$notify({
            title: '警告',
            message: '项目统计报表导出失败',
            type: 'warning'
          });
        this.loading = false
      })
    },
    formatJson(filterVal, jsonData) {
      for(let i=0;i<jsonData.length;i++){
        if(jsonData[i].startdate){
          jsonData[i].startdate = this.dateFormat('YYYY-mm-dd',jsonData[i].startdate)
        }
        if(jsonData[i].enddate){
          jsonData[i].enddate = this.dateFormat('YYYY-mm-dd',jsonData[i].enddate)
        }
        if(jsonData[i].actualstartdate){
          jsonData[i].actualstartdate = this.dateFormat('YYYY-mm-dd',jsonData[i].actualstartdate)
        }
        if(jsonData[i].actualenddate){
          jsonData[i].actualenddate = this.dateFormat('YYYY-mm-dd',jsonData[i].actualenddate)
        }
      }

      return jsonData.map(v => filterVal.map(j => {
        return v[j]
      }))
    },
    getCurrentTime() {
      const currentDate = new Date();
      const year = currentDate.getFullYear(); // 获取年份
      const month = (currentDate.getMonth() + 1).toString().padStart(2, '0'); // 获取月份，并确保是两位数
      const day = currentDate.getDate().toString().padStart(2, '0'); // 获取日期，并确保是两位数
      const hours = currentDate.getHours().toString().padStart(2, '0'); // 获取小时，并确保是两位数
      const minutes = currentDate.getMinutes().toString().padStart(2, '0'); // 获取分钟，并确保是两位数
      const seconds = currentDate.getSeconds().toString().padStart(2, '0'); // 获取秒钟，并确保是两位数
      const milliseconds = currentDate.getMilliseconds().toString().padStart(3, '0'); // 获取毫秒，并确保是三位数

      const currentDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
      return currentDateTime;
    },
    getAllTime(row) {
      return row.normaltime + row.overtime
    },
    async getTableData(n) {
      // if(!this.project) return;
      this.loading = true
      if (!n) {
        const date = new Date();
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        n = `${year}-${month}`;
      }
      let params = { 
        "month": n,
        "projectname": this.project,
        'filter[bu]': this.buValue,
        'filter[department]': this.depValue
      }
      this.$api['findAll']('work-type-hours', params).then(res => {
        this.tableData = res.data
        this.loading = false
      }).catch(err => {
        console.log(err)
        this.loading = false
      })
    },
  },
  watch: {
    date: function(n, o) {
      this.getTableData(n)
    },
    project: function(n, o) {
      console.log("=====", n, o)
      this.getTableData(this.date)
    }
  }
}
</script>

<style lang="scss" >
.el-tooltip__popper {
  max-width:50%;
}
.el-button--primary {
  background-color: #FF7900 !important;
  border-color: #FF7900 !important;
}
#dailyList{
  // height:67.5vh;
  height:59.5vh;

  .summary-cell {
    color: #2D2F39;
    font-family: Poppins;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
  }

  .table-tag-cell {
    color: #5A5E72;
    font-family: Poppins;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
  }

  .el-table {
    border-radius: 12px;
  }

  .el-table--medium .el-table__cell {
      padding: 4px 0;
  }

  .el-table--scrollable-y .el-table__body-wrapper {
      color: #2D2F39;
      font-size: 14px;
  }

  .table-opt {
    .el-icon-more {
      color: #5a5e72;
    }
  }

  .el-icon-success {
    color: #50BBAE !important;
  }
  .el-icon-error {
    color: #EB4747 !important;
  }
  .el-icon-edit-outline {
    color: #FF7900 !important;
  }

  .el-radio__input.is-checked .el-radio__inner {
    border-color: #FF7900 !important;
    background: #FF7900 !important;
  }

  .el-radio__input.is-checked+.el-radio__label {
    color: #FF7900 !important;
  }

  .normal-time {
    display: flex;
    align-items: center;
    justify-content: center;

    .normaltime {
      color: #50BBAE;
    }

    .overtime {
      color: #EB4747;
    }

    .separate {
      margin: 4px;
    }
  }

  // 去掉hover背景色
  .el-table tbody tr:hover>td, .el-table__fixed-right tbody tr:hover>td{
      background-color:#fff !important
  }

  .pagination-normal {
    position: absolute;
    top: 111px;
    right: 40px;
  }

  .el-pagination button:disabled, .el-pagination .btn-next, .el-pager li, .el-pagination .btn-prev {
    background: transparent;
  }

  .el-pager li.active {
    color: #FF7900;
  }

}
.el-descriptions-item__label{
  width: 100px!important;
}

html body #dailyList .hidden-checkbox-row .el-checkbox__inner{
  // background: pink;
  display: none;
}
html body #dailyList .show-checkbox-row .el-checkbox__inner{
  position: relative;
  // background: pink;
  left: 10px;
}
.columnIndex0 {
  // background-color: red;
  border-right: none !important;
  vertical-align: top !important;
}
.columnIndex1 {
  // background-color: red;
  // border-left: none !important;
  vertical-align: top !important;
}
.headerCelldefault {
  color: #8D91A5 !important;
  background: #f3f4f7 !important;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  border-right: none !important;
}
.withBorder {
  border-right: 1px solid #dfe6ec !important;
}
.textLeft {
  text-align: left !important;
}

.worktype {
  .el-tag--plain.el-tag--warning {
    background-color: #fff;
    border-color: #FF7900;
    color: #FF7900;
  }
}

.reviewer_account {
  display: flex;
  justify-content: center;

  .cn-name {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    // background: #FF7900;
    background: transparent;
    font-size: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #2D2F39;
    // color: #fff;
  }

  .el-tag.el-tag--warning {
    background-color: #FF7900;
    border-color: #FF7900;
    color: #fff;
  }
}

</style>
