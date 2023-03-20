<template>
  <div id="print">
    <el-dialog
      :title="$t('aware.preview')"
      :visible.sync="printProps.dialogVisible"
      width="700px"
      top="10px"
      :before-close="handleClose">
      <span ref="print" style="width:700px">
        <b class="printB" style="width:100%;text-align: center;font-size: 24px;margin-bottom:25px;display: block;">{{ $t('aware.Batch_file_import') }} - {{ $t('aware.Registration_Information') }}</b>
        <el-table
          :data="tableData"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          style="width: 700px">
          <el-table-column
            prop="perception_set_id"
            :label="$t('aware.Set_ID')"
            align="center"
            width="100">
          </el-table-column>
          <el-table-column
            prop="scan_count"
            align="center"
            :label="$t('aware.Total_number_of_directory_files')">
          </el-table-column>
          <el-table-column
            prop="add_count"
            align="center"
            :label="$t('aware.Number_of_registration_files')">
            <template slot-scope="scope">
              <span style="color:#67c23a">
                {{scope.row.add_count}}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="scene_count"
            align="center"
            :label="$t('aware.Number_of_scenario_recognition')">
            <template slot-scope="scope">
              <span style="color:#67c23a">
                {{scope.row.scene_count}}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="update_count"
            align="center"
            :label="$t('aware.Number_of_updated_files')">
            <template slot-scope="scope">
              <span style="color:#67c23a">
                {{scope.row.update_count}}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="delete_count"
            align="center"
            :label="$t('aware.Number_of_deleted_files')">
            <template slot-scope="scope">
              <span style="color:#F56C6C">
                {{scope.row.delete_count}}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            :label="$t('aware.Error_number')">
            <template slot-scope="scope">
              <span style="color:#F56C6C">
                {{scope.row.messages.length}}
              </span>
            </template>
          </el-table-column>
        </el-table>
        <div style="margin-top:15px;display: flex;">
          <el-tag type="info"> {{ $t('aware.filePath') }}: {{printProps.data.file_path}}</el-tag>
        </div>
        <div style="margin-top:15px">
          <label style="margin-bottom:10px;display:block">{{ $t('aware.Log_details') }}：</label>
          <div v-for="(item,index) in printProps.data.messages" :key="index"  :style="`word-wrap: break-word;padding:7px;background:${item.type == 'warning'?'#e6a23c':'#f56c6c'};color:#fff;border-radius: 7px;font-size:14px;margin-bottom:5px`">
            <div style="color:#7211ee"><b>{{ $t('aware.Error_file') }}：</b></div>
            {{item.item}}
            <div style="color:#7211ee"><b>{{ $t('aware.Error_message') }}：</b></div>
            {{item.message}}
          </div>
        </div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="printProps.dialogVisible = false">{{ $t('aware.cancel') }}</el-button>
        <el-button size="mini" type="primary" @click="printPdf">{{ $t('aware.Print_log') }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    printProps:Object
  },
  data(){
    return{
      tableData:[]
    }
  },
  created(){
    this.tableData.push(this.printProps.data)
  },
  methods:{
    printPdf(){
      let self = this
      self.$print(self.$refs.print)
    }
  }
}
</script>

<style lang="scss">
#print{
  // text-align: center;
  .el-tag{
    width: 100%;
    color:#000000;
  }
}
</style>