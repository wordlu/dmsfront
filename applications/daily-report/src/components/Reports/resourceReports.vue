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
        prop="date"
        label="项目"
        align="center"
        width="150">
      </el-table-column>
      <el-table-column
        prop="date"
        label="参与人员"
        align="center"
        width="150">
      </el-table-column>
      <el-table-column
        prop="status"
        label="合计工时(含加班)"
        align="center"
        width="150">
      </el-table-column>
      <el-table-column
        prop="projectkey"
        label="合计工时(不含加班)"
        align="center"
        style="padding: 0;"
        width="250">
      </el-table-column>
      <el-table-column
        prop="reviewers"
        label="立项项目工时(不含加班)"
        align="center"
        style="padding: 0;"
        width="150">
      </el-table-column>
      <el-table-column
        prop="summary"
        label="售前项目工时(不含加班)"
        width="150">
      </el-table-column>
      <el-table-column
        prop="summary"
        label="部门管理工时(不含加班)"
        width="150">
      </el-table-column>
      <el-table-column
        prop="worktype"
        align="center"
        label="合计"
        width="150">
      </el-table-column>
    </el-table>
  </div>
</template>

<script>

export default {
  props:{
    date: Date
  },
  data() {
    return {
      // fiftertableData:[],
      tableTreeData: [],
      // options:{
        // limit:20,
        // offset:0
      // },
      tableData: [],
      // currentPage: 2,
      // total:0,
      tableHeight:0,
      loading:false,
      // projects:[],
      // multipleSelection:[],
      // activeRow:{},
      // projects1:[],
      // usernamesArray: []
    }
  },
  computed: {

  },
  mounted() {
    this.$nextTick(()=>{
      this.tableHeight = $('#dailyList').height() - 32-40;
    })

    // TODO:  加载一个月的数据 

  },
  methods: {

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
