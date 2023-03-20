<template>
  <div id="auditor">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span style="margin-left:15px">
          <el-button size="mini" plain>{{$t('taskmanagementList.All')}}</el-button>
          <el-button type="success" size="mini" plain>{{$t('taskmanagementList.done')}}</el-button>
          <el-button type="danger" size="mini" plain>{{$t('taskmanagementList.revise')}}</el-button>
        </span>
      </div>
      <div>
        <el-table
          :data="tableData"
          style="width: 100%"
          :row-class-name="tableRowClassName">
          <el-table-column
            prop="task_type"
            :label="$t('TableListName.type')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="state"
            :label="$t('TableListName.status')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="Assigned"
            :label="$t('TableListName.userName')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="start_date"
            :label="$t('TableListName.CreateDate')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="end_date"
            :label="$t('TableListName.EndDate')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="describe"
            :label="$t('TableListName.Description')">
          </el-table-column>
          <el-table-column
            fixed="right"
            :label="$t('TableListName.Edit')"
            width="100">
            <template slot-scope="scope">
              <el-button @click="IsInfo(scope.row)" type="text" size="small">{{$t('TableListName.Info')}}</el-button>
              <el-button type="text" size="small">{{$t('TableListName.Edit')}}</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      tableData: [
      //   {
      //   task_type: '审核任务',
      //   state: '已审核',
      //   Assigned: '',
      //   start_date:'2020-6-10',
      //   end_date:'2020-6-20',
      //   describe:'审核时注意切入场景的标记'
      // }, {
      //   task_type: '审核任务',
      //   state: '未审核',
      //   Assigned: '',
      //   start_date:'2020-6-10',
      //   end_date:'2020-6-20',
      //   describe:'审核时注意切入场景的标记'
      // }, {
      //   task_type: '审核任务',
      //   state: '未审核',
      //   Assigned: '',
      //   start_date:'2020-6-10',
      //   end_date:'2020-6-20',
      //   describe:'审核时注意切入场景的标记'
      // }
      ]
    }
  },
  mounted(){

  },
  methods: {
    tableRowClassName({row, rowIndex}) {
      if (row.state === '未审核') {
        return 'warning-row';
      } else if (row.state === '已审核') {
        return 'success-row';
      } else if (row.state === '未分配') {
        return 'no-row';
      } else if (row.state === '超时') {
        return 'chao-row';
      }
      return '';
    }
  }
}
</script>

<style lang="scss">
#auditor{
  background-color: rgb(240, 242, 245);
  padding: 10px;
  .el-table .warning-row {
    background: oldlace;
  }

  .el-table .success-row {
    background: #f0f9eb;
  }

  .el-table .no-row {
    background: #cccccc;
  }

  .el-table .chao-row {
    background: rgb(241, 143, 143);
  }
}
</style>
