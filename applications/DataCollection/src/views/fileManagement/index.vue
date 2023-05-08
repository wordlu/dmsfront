<template>
  <div id="fileManagement">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <!-- <span>查询文件</span> -->
        <span>{{$t('new.query_file')}}</span>
      </div>
      <div>
        <el-form :inline="true" size="mini" :model="formInline" class="demo-form-inline">
          <el-form-item :label="$t('new.fileId')">
            <el-input v-model.trim="formInline.data_id" :clearable="true" @clear="delete formInline.data_id"></el-input>
          </el-form-item>
          <el-form-item label="Trip ID">
            <el-input v-model.trim="formInline.trip_id" :clearable="true" @clear="delete formInline.trip_id"></el-input>
          </el-form-item>
          <!-- 计划或任务名称 -->
          <el-form-item v-if="isShow" :label="$t('new.planOrTask')">
            <el-input v-model.trim="formInline.plan_task_name" :clearable="true" @clear="delete formInline.plan_task_name"></el-input>
          </el-form-item>
          <br>
          <el-form-item :label="$t('new.Subsystem')">
            <el-select v-model="formInline.data_source_system" :clearable="true" @clear="delete formInline.data_source_system">
              <el-option
                v-for="item in data_source_list"
                :key="item.id"
                :label="lang == 'zh'?item.cn:item.name"
                :value="item.name">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('new.Sensor_Type')">
            <el-select v-model="formInline.sensor_type" :clearable="true" @clear="delete formInline.sensor_type">
              <el-option
                v-for="item in sensor_type_list"
                :key="item.id"
                :label="item.name"
                :value="item.name">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('new.fileUrl')">
            <el-input v-model.trim="formInline.datauri" :clearable="true" @clear="delete formInline.datauri"></el-input>
          </el-form-item>
          <br>
          <el-form-item>
            <el-button type="primary" @click="onSubmit">{{$t('new.search')}}</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <!-- <span>文件列表</span> -->
        <span>{{$t('new.fileList')}}</span>
      </div>
      <div>
        <el-button type="primary" plain @click="scan_check_file_list" size="mini">
          <!-- 扫描服务器上的文件列表 -->
          {{$t('new.Check_all_files_on_Server')}}
        </el-button>
        <el-button type="danger" @click="deleteFileList" plain size="mini">
          <!-- 删除所选文件 -->
          {{$t('new.delete')}}

        </el-button>
        <el-table
          ref="multipleTable"
          :data="fileList"
          tooltip-effect="dark"
          style="width: 100%"
          :height="tableHeight"
          :row-class-name="tableRowClassName"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <el-table-column
            prop="data_id"
            :label="$t('new.fileId')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="trip"
            label="Trip ID"
            width="120">
          </el-table-column>
          <el-table-column
            prop="plan_desc"
            :label="$t('new.plan')"
            v-if="isShow"
            width="120">
          </el-table-column>
          <el-table-column
            prop="task_desc"
            :label="$t('new.task')"
            v-if="isShow"
            width="120">
          </el-table-column>
          <el-table-column
            :label="$t('new.size')"
            width="120">
            <template slot-scope="scope">
              {{byteToTB(scope.row.filesize)}} <br>
            </template>
          </el-table-column>
          <el-table-column
            prop="sensor_type"
            :label="$t('new.Sensor_Type')"
            width="120">
          </el-table-column>
          <el-table-column
            :label="$t('new.Subsystem')"
            width="120">
            <template slot-scope="scope">
              {{lang == 'zh'?getName(scope.row.data_source_system):scope.row.data_source_system }}
            </template>
          </el-table-column>
          <el-table-column
            :label="$t('new.file_path')"
            width="500">
            <template slot-scope="scope">
              {{scope.row.datauri}} <br>
              <span style="color:red" v-if="scope.row.is_exists == 0">{{$t('new.file_missing')}}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="name"
            :label="$t('new.timeRange')"
            width="400">
            <template slot-scope="scope">
              {{scope.row.data_starttime_utc}} <br/> {{scope.row.data_endtime_utc}}
            </template>
          </el-table-column>
          <el-table-column
            :label="$t('new.Upload_date_and_user_name')"
            width="200">
            <template slot-scope="scope">
              {{scope.row.upload_time}}
              <br/>
              {{scope.row.creator}}
            </template>
          </el-table-column>
        </el-table>

        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[50]"
          :page-size="formInline.limit"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>

    <el-dialog
      :title="$t('new.Tips')"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose">
      <div>
        <el-radio v-model="radio" :label="1">
          <!-- 仅删除文件注册信息 -->
          {{$t('new.Only_file_registration_information_is_deleted')}}
        </el-radio> <br>
        <el-radio v-model="radio" :label="2">
           <!-- 永久物理删除磁盘上的文件 -->
           {{$t('new.Permanently_physically_deletes')}}
        </el-radio>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">{{$t('new.Cancel')}}</el-button>
        <el-button type="primary" @click="deleteconfirm">{{$t('new.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { data_source_system } from '@/api/trip'
import { collection_file , sensor_type , scan_check_file , delete_files } from '@/api/file'
import Cookies from 'js-cookie'
export default {
  data(){
    return{
      data_source_list:[],
      sensor_type_list:[],
      formInline:{
        limit:50,
        offset:0
      },
      total:0,
      fileList:[],
      multipleSelection:[],
      tableHeight:44 * 13,
      currentPage: 0,
      radio:1,
      dialogVisible:false,
      isShow:false
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    },
  },
  created(){
    // let WEB_CONFIGURE = JSON.parse(Cookies.get('WEB_CONFIGURE'))
    // this.isShow = WEB_CONFIGURE.configurePermissions.functions[0].visible?WEB_CONFIGURE.configurePermissions.functions[0].visible:false
    let WEB_CONFIGURE = this.$CommandInfoIsVisible
    WEB_CONFIGURE.forEach(item=>{
        if(item.component==='dataCollection'&& item.visible == 1){
          this.isShow = true
        }
    })
    this.getFIleList()
    data_source_system().then(res=>{
      this.data_source_list = res.results

      this.data_source_list.map((item, i) => {
        if (item.name && item.name == "RECORDER") {
          item.cn = '记录仪源系统'
        } else if (item.name && item.name == "PRE_PROCESS") {
          item.cn = '前处理源系统'
        } else if (item.name && item.name == "EDITER") {
          item.cn = '标记后源系统'
        } else if (item.name && item.name == "SCENARIO") {
          item.cn = '场景挖掘源系统'
        } else if (item.name && item.name == "SCENARIO_EXPORT") {
          item.cn = '场景导出源系统'
        }
      })
    })
    sensor_type().then(res=>{
      this.sensor_type_list = res.results
    })
  },
  methods:{
    handleClose(){
      this.dialogVisible = false
    },
    tableRowClassName({row, rowIndex}) {
      if(row.is_exists == 0){
        return 'warning-row';
      }
      return '';
    },
    getName(n){
      let name = n == 'RECORDER'?'记录仪源系统':
                n == 'PRE_PROCESS'?'前处理源系统':
                n == 'EDITER'?'标注源系统':
                n == 'SCENARIO'?'场景挖掘源系统':
                n == 'SCENARIO_EXPORT'?'场景导出源系统':'未知'
      return name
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
    getFIleList(){
      collection_file(this.formInline).then(res=>{
        this.total = res.total
        this.fileList = res.results
      }).catch(err=>{
          if(err.error_message.indexOf('Enter a number.') == -1){
            this.$message({
              message: this.$t('new.Search_Error'),
              type: 'warning'
            });
          }else{
            this.$message({
              message: this.$t('new.File_ID_input_format_error'),
              type: 'warning'
            });
          }
        })
    },
    scan_check_file_list(){
      this.formInline.scan = 1
      collection_file(this.formInline).then(res=>{
        this.$notify({
        title: this.$t('sceanrioBank.success'),
        message: this.$t('new.Scan_succeeded'),
        type: 'success'
        });
        delete this.formInline.scan;
        this.fileList = res.results
      })
    },
    onSubmit(){
      this.formInline.offset = 0
      this.getFIleList()
    },
    handleSelectionChange(val) {
      let trip_ids = []
      val.forEach(item => {
          trip_ids.push(item.data_id)
      });
      this.multipleSelection = trip_ids;
    },
    handleSizeChange(val) {
      this.formInline.limit = val
      this.getFIleList()
    },
    handleCurrentChange(val) {
      this.formInline.offset = (val-1)*this.formInline.limit
      this.getFIleList()
    },
    deleteconfirm(){
      if(this.radio == 2){
        this.$confirm(this.$t('new.deleteFiles'), this.$t('new.Tips'), {
        confirmButtonText: this.$t('new.confirm'),
        cancelButtonText: this.$t('new.Cancel'),
        type: 'warning'
        }).then(() => {
          delete_files({data_ids:this.multipleSelection,delete_way:this.radio}).then(res=>{
              this.$notify({
              title: this.$t('sceanrioBank.success'),
              message: this.$t('new.Deletionsucceeded'),
              type: 'success'
              });
              this.getFIleList()
              this.dialogVisible = false
          }).catch(() => {
            this.$message({
                type: 'warning',
                message: err.error_message == 'no delete permission'?this.$t('new.no_delete_permission'):this.$t('new.undelete')
            });
          });
        }).catch(() => {
          this.$message({
              type: 'info',
              message:this.$t('new.undelete')
          });
          this.dialogVisible = false
        });
      }else{
        delete_files({data_ids:this.multipleSelection,delete_way:this.radio}).then(res=>{
            this.$notify({
            title: this.$t('sceanrioBank.success'),
            message: this.$t('new.Deletionsucceeded'),
            type: 'success'
            });
            this.getFIleList()
            this.dialogVisible = false
        }).catch(() => {
          this.$message({
              type: 'warning',
              message: err.error_message == 'no delete permission'?this.$t('new.no_delete_permission'):this.$t('new.undelete')
          });
        });
      }
    },
    deleteFileList(){
      if(this.multipleSelection.length > 0){
        this.dialogVisible = true
      }else{
          this.$notify({
          title: this.$t('cutIn.warning'),
          message: this.$t('new.No_files_selected_for_deletion'),
          type: 'warning'
          });
      }
    }
  }
}
</script>

<style lang="scss">
#fileManagement{
  padding: 10px;
  .el-table .warning-row {
    background: #F56C6C;
    .cell{
      color:#ffffff!important
    }

  }
}
</style>
