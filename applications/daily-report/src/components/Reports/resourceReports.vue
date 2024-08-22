<template>
  <div id="dailyList">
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
        label="BU"
        align="center">
      </el-table-column>
      <el-table-column
        prop="department"
        label="部门"
        align="center">
      </el-table-column>
      <el-table-column
        prop="account"
        label="参与人员"
        align="center">
      </el-table-column>
      <!-- <el-table-column
        prop="total"
        label="合计工时(含加班)"
        align="center">
        <template slot-scope="scope">
          {{ getTotal(scope.row) }}
        </template>
      </el-table-column> -->
      <el-table-column
        prop="totalnormal"
        label="合计工时"
        align="center"
        style="padding: 0;">
      </el-table-column>
      <el-table-column
        prop="protime"
        label="立项项目工时"
        align="center"
        style="padding: 0;">
        <template slot-scope="scope">
          {{ getworktypehours(scope.row.worktypehours, '立项项目') }}
        </template>
      </el-table-column>
      <el-table-column
        prop="preprotime"
        align="center"
        label="售前项目工时">
        <template slot-scope="scope">
          {{ getworktypehours(scope.row.worktypehours, '部门售前项目') }}
        </template>
      </el-table-column>
      <el-table-column
        prop="deptime"
        align="center"
        label="部门管理工时">
        <template slot-scope="scope">
          {{ getworktypehours(scope.row.worktypehours, '部门管理') }}
        </template>
      </el-table-column>
      <el-table-column
        prop="idleDays"
        align="center"
        label="闲置人天">
        <template slot-scope="scope">
          {{ getIdleDays(scope.row.totalnormal) }}
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
const { export_json_to_excel } = require('@/excel/Export2Excel');
import { func_is_workday } from '@/api/dailyReport'

export default {
  props:{
    date: String,
    depValue: String,
    buValue: String,
  },
  data() {
    return {
      requiredDays: 0,
      tableTreeData: [],
      tableData: [],
      tableHeight:0,
      loading:false,
      headers:[
        {"bu":"BU"},
        {"department":"部门"},
        {"account":"参与人员"},
        // {"total":"合计工时(含加班)"},
        {"totalnormal":"合计工时"},
        {"protime":"立项项目工时"},
        {"preprotime":"售前项目工时"},
        {"deptime":"部门管理工时"},
        {"idleDays": "闲置人天"}
      ],
    }
  },
  computed: {

  },
  async mounted() {
    let dateValue = this.date
    if (!this.date) {
      const date = new Date();
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      dateValue = `${year}-${month}`;
    }
    this.requiredDays = (await func_is_workday({'check_date': dateValue})).check_date
    this.getTableData(this.date)
    this.$nextTick(()=>{
      this.tableHeight = $('#dailyList').height() - 32-40;
    })
  },
  watch: {
    date: async function(n, o) {
      this.requiredDays = (await func_is_workday({'check_date': n})).check_date
      this.getTableData(n)
    },
    depValue: function(n, o) {
      this.getTableData(this.date)
    }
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
      this.$api['findAll']('project-type-hours', { 
        "month": n,
        'filter[bu]': this.buValue,
        'filter[department]': this.depValue
      }).then(res => {
          let headers = []
          let headers_key = []
          for(let i=0;i<this.headers.length;i++){
            for(let key in this.headers[i]){
              headers.push(this.headers[i][key])
              headers_key.push(key)
            }
          }
          res.data.forEach(it => {
            it.total = this.getTotal(it)
            it.idleDays = this.getIdleDays(it.totalnormal)
            it.protime = this.getworktypehours(it.worktypehours, '立项项目')
            it.preprotime = this.getworktypehours(it.worktypehours, '部门售前项目')
            it.deptime = this.getworktypehours(it.worktypehours, '部门管理')
          });
          console.log(res.data)
          export_json_to_excel({
            header:headers,
            data:this.formatJson(headers_key,res.data),
            filename:`部门维度报表`+this.getCurrentTime()
          })
          this.loading = false
      }).catch(err => {
        console.log(err)
        this.$notify({
            title: '警告',
            message: '项目报表导出失败',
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
    getTotal(row) {
      return row.totalnormal+row.totalover
    },
    getIdleDays(totalnormal) {
      if (totalnormal) {
        const days = (totalnormal / 8).toFixed(2)
        return (this.requiredDays - days).toFixed(2)
      }
      return this.requiredDays
    },
    getworktypehours(data, type) {
      if (data) {
        return data[type] ? data[type].normaltime : '--'
      }
      return '--'
    },
    async getTableData(n) {
      this.loading = true
      if (!n) {
        const date = new Date();
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        n = `${year}-${month}`;
      }
      if (!this.buValue) return;
      this.$api['findAll']('project-type-hours', { 
        "month": n,
        'filter[bu]': this.buValue,
        'filter[department]': this.depValue
      }).then(res => {
        this.tableData = res.data
        this.loading = false
      }).catch(err => {
        console.log(err)
        this.loading = false
      })
    },
  },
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
