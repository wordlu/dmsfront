<template>
  <div id="perceptionFlow">
    <el-card class="box-card" style="margin-top:10px">
        <div slot="header" class="clearfix">
            <!-- <span>感知集合流水线</span> -->
            <span>{{$store.getters.language === 'zh'?'感知集合流水线':'Perception set flow line'}}</span>
        </div>
        <div>
          <el-table
            ref="multipleTable"
            :data="tableData"
            tooltip-effect="dark"
            style="width: 100%"
            :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
            :height="tableHeight"
            @selection-change="handleSelectionChange">
            <el-table-column
              type="selection"
              fixed="left"
              header-align="center"
              align="center"
              width="55">
            </el-table-column>
            <el-table-column
              :label="$store.getters.language === 'zh'?'任务ID':'Task ID'"
              fixed="left"
              header-align="center"
              align="center"
              show-overflow-tooltip
              width="120">
              <template slot-scope="scope">
                {{ scope.row.computing_task_id }}
              </template>
            </el-table-column>
            <el-table-column
            :label="$store.getters.language === 'zh'?'感知集合ID':'Perception set ID'"
              fixed="left"
              header-align="center"
              align="center"
              show-overflow-tooltip
              width="120">
              <template slot-scope="scope">
                <el-button type="text" @click="toPsInfo(scope.row.perception_set_id)">{{ scope.row.perception_set_id }}</el-button>
              </template>
            </el-table-column>
            <el-table-column
              :label="$store.getters.language === 'zh'?'感知集合名':'Perception set name'"
              fixed="left"
              header-align="center"
              align="center"
              show-overflow-tooltip
              >
              <template slot-scope="scope">
                {{ scope.row.set_name }}
              </template>
            </el-table-column>

            <el-table-column
              :label="$store.getters.language === 'zh'?'状态':'Status'"
              fixed="left"
              header-align="center"
              align="center"
              show-overflow-tooltip
              width="140">
              <template slot-scope="scope">
                <div  v-if=" scope.row.task_status == 'Created'">
                  {{$t('sceanrioBank.Created')}}

                </div>
                <!-- 处理中 -->
                <div style="color:orange;" v-if=" scope.row.task_status == 'Processing'">
                  {{$t('sceanrioBank.Processing')}}

                </div>
                <!-- 完成 -->
                <div  style="color:green;" v-if=" scope.row.task_status == 'Finished'">
                  {{$t('sceanrioBank.Finished')}}

                </div>
                <!-- 取消 -->
                <div v-if=" scope.row.task_status == 'Canceled'">
                  {{$t('sceanrioBank.Canceled')}}

                </div>
                <!-- 异常 -->
                <div style="color:red;" v-if=" scope.row.task_status == 'Exception'">
                  {{$t('sceanrioBank.Exception')}}

                </div>
              </template>
            </el-table-column>

            <el-table-column
              :label="$store.getters.language === 'zh'?'导出物体列表':'Export object list'"
              fixed="left"
              header-align="center"
              align="center"
              width="140">
              <template slot-scope="scope" v-if="scope.row.sub_tasks[0]">
                <!-- 待处理 -->
                <div  v-if="scope.row.sub_tasks[0].task_status == 'Created'">
                  {{$t('sceanrioBank.Created')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[0].computing_time_s,'H:i:s') }}
                </div>
                <!-- 处理中 -->
                <div style="color:orange;" v-if="scope.row.sub_tasks[0].task_status == 'Processing'">
                  {{$t('sceanrioBank.Processing')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[0].computing_time_s,'H:i:s') }}
                </div>
                <!-- 完成 -->
                <div  style="color:green;" v-if="scope.row.sub_tasks[0].task_status == 'Finished'">
                  {{$t('sceanrioBank.Finished')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[0].computing_time_s,'H:i:s') }}
                </div>
                <!-- 取消 -->
                <div v-if="scope.row.sub_tasks[0].task_status == 'Canceled'">
                  {{$t('sceanrioBank.Canceled')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[0].computing_time_s,'H:i:s') }}
                </div>
                <!-- 异常 -->
                <div style="color:red;" v-if="scope.row.sub_tasks[0].task_status == 'Exception'">
                  {{$t('sceanrioBank.Exception')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[0].computing_time_s,'H:i:s') }}
                </div>
                <div>{{$store.getters.language === 'zh'?'开始:':'start:'}}{{scope.row.sub_tasks[0].start_time}}</div>
                <div style="color:red;" v-if="scope.row.sub_tasks[0].task_status == 'Exception'">
                  <!-- <el-button type="text" @click="toPsInfo(scope.row.perception_set_id)">{{ scope.row.perception_set_id }}log</el-button> -->
                  <el-button type="text" @click="DownloadLog(scope.row.sub_tasks[0].computing_task_id)">{{$store.getters.language === 'zh'?'下载':'Download' }}log</el-button>
                </div>

              </template>
            </el-table-column>
            <el-table-column
              :label="$store.getters.language === 'zh'?'计算物体位置分布':'Calculate object position distribution'"
              fixed="left"
              header-align="center"
              align="center"
              show-overflow-tooltip
              width="140">
              <template slot-scope="scope" v-if="scope.row.sub_tasks[1]">
                <!-- 待处理 -->
                <div  v-if="scope.row.sub_tasks[1].task_status == 'Created'">
                  {{$t('sceanrioBank.Created')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}

                  {{ getSFM(scope.row.sub_tasks[1].computing_time_s,'H:i:s') }}
                </div>
                <!-- 处理中 -->
                <div style="color:orange;" v-if="scope.row.sub_tasks[1].task_status == 'Processing'">
                  {{$t('sceanrioBank.Processing')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[1].computing_time_s,'H:i:s') }}
                </div>
                <!-- 完成 -->
                <div  style="color:green;" v-if="scope.row.sub_tasks[1].task_status == 'Finished'">
                  {{$t('sceanrioBank.Finished')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[1].computing_time_s,'H:i:s') }}
                </div>
                <!-- 取消 -->
                <div v-if="scope.row.sub_tasks[1].task_status == 'Canceled'">
                  {{$t('sceanrioBank.Canceled')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[1].computing_time_s,'H:i:s') }}
                </div>
                <!-- 异常 -->
                <div style="color:red;" v-if="scope.row.sub_tasks[1].task_status == 'Exception'">
                  {{$t('sceanrioBank.Exception')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[1].computing_time_s,'H:i:s') }}
                </div>
                <div>{{$store.getters.language === 'zh'?'开始:':'start:'}}{{scope.row.sub_tasks[1].start_time}}</div>
                <div style="color:red;" v-if="scope.row.sub_tasks[1].task_status == 'Exception'">
                  <!-- <el-button type="text" @click="toPsInfo(scope.row.perception_set_id)">{{ scope.row.perception_set_id }}log</el-button> -->
                  <el-button type="text" @click="DownloadLog(scope.row.sub_tasks[1].computing_task_id)">{{$store.getters.language === 'zh'?'下载':'Download' }}log</el-button>
                </div>

              </template>
            </el-table-column>
            <el-table-column
              :label="$store.getters.language === 'zh'?'结果入库':'Result into database'"
              fixed="left"
              header-align="center"
              align="center"
              show-overflow-tooltip
              width="140">
              <template slot-scope="scope" v-if="scope.row.sub_tasks[2]">
                <!-- 待处理 -->
                <div  v-if="scope.row.sub_tasks[2].task_status == 'Created'">
                  {{$t('sceanrioBank.Created')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}

                  {{ getSFM(scope.row.sub_tasks[2].computing_time_s,'H:i:s') }}
                </div>
                <!-- 处理中 -->
                <div style="color:orange;" v-if="scope.row.sub_tasks[2].task_status == 'Processing'">
                  {{$t('sceanrioBank.Processing')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[2].computing_time_s,'H:i:s') }}
                </div>
                <!-- 完成 -->
                <div  style="color:green;" v-if="scope.row.sub_tasks[2].task_status == 'Finished'">
                  {{$t('sceanrioBank.Finished')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[2].computing_time_s,'H:i:s') }}
                </div>
                <!-- 取消 -->
                <div v-if="scope.row.sub_tasks[2].task_status == 'Canceled'">
                  {{$t('sceanrioBank.Canceled')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[2].computing_time_s,'H:i:s') }}
                </div>
                <!-- 异常 -->
                <div style="color:red;" v-if="scope.row.sub_tasks[2].task_status == 'Exception'">
                  {{$t('sceanrioBank.Exception')}}
                  {{$store.getters.language === 'zh'?'耗时:':'cost:'}}
                  {{ getSFM(scope.row.sub_tasks[2].computing_time_s,'H:i:s') }}
                </div>
                <div>{{$store.getters.language === 'zh'?'开始:':'start:'}}{{scope.row.sub_tasks[2].start_time}}</div>
                <div style="color:red;" v-if="scope.row.sub_tasks[2].task_status == 'Exception'">
                  <!-- <el-button type="text" @click="toPsInfo(scope.row.perception_set_id)">{{ scope.row.perception_set_id }}log</el-button> -->
                  <el-button type="text" @click="DownloadLog(scope.row.sub_tasks[2].computing_task_id)">{{$store.getters.language === 'zh'?'下载':'Download' }}log</el-button>
                </div>

              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :page-sizes="[50]"
            :page-size="limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total">
          </el-pagination>
        </div>
    </el-card>
  </div>
</template>

<script>
import { perception_object_position_task , set_purpose , set_algorithm , batch_ps,perception_object_task_log_download} from '@/api/PerceptionSet'
export default {
  data(){
    return{
      exportPerceptionSetProps:{
        dialogVisible:false,
        type:'set',
        ids:[]
      },
      addPsProp:{
        dialogVisible:false
      },
      sceneTreeProps:{
          dialogVisible:false
      },
      limit:50,
      total:null,
      formInline: {
        limit: 50,
        offset: 0
      },
      tableData: [],
      multipleSelection: [],
      currentPage: 1,
      tableHeight:44 * 13,
      set_purposeList:[],
      set_algorithmList:[],
      DeviceCombinationList:[],
      isShow:true
    }
  },
  computed: {
    webConfigure() {
      return this.$store.getters.webConfigure
    },
    lang() {
      return this.$store.getters.language
    },
  },
  watch:{
    formInline:{
      handler:function(val){

      },
      deep:true
    }
  },
  created(){
    this.getPsList()
    set_purpose().then(res=>{
      res.results.forEach((item,index)=>{
        if(item.name == 'train'){
          item.cn_name = '训练'
        }else if(item.name == 'test'){
          item.cn_name = '测试'
        }
      })
      this.set_purposeList = res.results
    })
    set_algorithm().then(res=>{
      this.set_algorithmList = res.results
    })

  },
  mounted(){

  },
  methods: {
    getSFM(seconds, dateFormat = 'H:i:s') {
      var obj = {};
      obj.H = Number.parseInt(seconds / 3600);
      obj.i = Number.parseInt((seconds - obj.H * 3600) / 60);
      obj.s = Number.parseInt(seconds - obj.H * 3600 - obj.i * 60);
      if (obj.H < 10) {
        obj.H = '0' + obj.H;
      }
      if (obj.i < 10) {
        obj.i = '0' + obj.i;
      }
      if (obj.s < 10) {
        obj.s = '0' + obj.s;
      }

      // 3.解析
      var rs = dateFormat.replace('H', obj.H).replace('i', obj.i).replace('s', obj.s);
      return rs;
    },
    DownloadLog(id) {
      let name = id+'.log'
      let report_add
      perception_object_task_log_download({'computing_task_id':id}).then(res=>{
        console.log(res.log_path,'log_path');

        // report_add = process.env.VUE_APP_BASE_API+'/' +res.log_path

        if (window.location.hostname =='localhost') {
          report_add =  '192.168.1.36:7000'+res.log_path
        }else{
          report_add =   res.log_path
        }
        console.log(report_add,'report_add');
        // window.open(report_add)
        // return
        const a = document.createElement('a')
        // 这里是将url转成blob地址，
        fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
          a.href = URL.createObjectURL(blob)
          a.download = name || '' // 下载文件的名字
          document.body.appendChild(a)
          a.click()
        })

      }).catch(err=>{

      })



    },
    openExportPerceptionSet(){
      if(this.exportPerceptionSetProps.ids.length > 0){
        this.exportPerceptionSetProps.dialogVisible = true
        this.exportPerceptionSetProps.type = 'set'
      }else{
        this.$confirm(this.$t('aware.Export_perception_set_tips'), this.$t('aware.Tips'), {
          confirmButtonText: this.$t('aware.confirm'),
          showCancelButton:false,
          type: 'warning'
        })
      }
    },
    selectScene(type){
      this.sceneTreeProps.type = type
      if(type == 'scenario'){
        this.sceneTreeProps.ids = this.formInline.tags
      }else{
        this.sceneTreeProps.ids = this.formInline.object_scene_tree_ids
      }
      this.sceneTreeProps.dialogVisible = true
    },
    setSceneIds(ids,names,type){
      if(type == 'scenario'){
        this.formInline.tags = ids
        this.formInline.names = names
      }else{
        this.formInline.object_scene_tree_ids = ids
        this.formInline.objectNames = names
      }
    },
    watchformInline(v){
      if(this.formInline[v].length == 0){
        delete this.formInline[v]
      }
    },
    getSFM(seconds, dateFormat = 'H:i:s') {
      var obj = {};
      obj.H = Number.parseInt(seconds / 3600);
      obj.i = Number.parseInt((seconds - obj.H * 3600) / 60);
      obj.s = Number.parseInt(seconds - obj.H * 3600 - obj.i * 60);
      if (obj.H < 10) {
        obj.H = '0' + obj.H;
      }
      if (obj.i < 10) {
        obj.i = '0' + obj.i;
      }
      if (obj.s < 10) {
        obj.s = '0' + obj.s;
      }

      // 3.解析
      var rs = dateFormat.replace('H', obj.H).replace('i', obj.i).replace('s', obj.s);
      return rs;
    },
    Destroyframe(Boolean){
      this.addPsProp.dialogVisible = false
      if(Boolean){
        this.getPsList()
      }
    },
    getPsList(arg){
      if(arg == 'search'){
        this.formInline.limit = this.limit;
        this.formInline.offset = 0;
      }else{
        this.formInline.limit = this.limit;
        this.formInline.offset = (this.currentPage - 1) * this.limit;
      }
      // perception_object_position_task(this.formInline).then(res=>{
      //   this.tableData = res.results
      //   this.total = res.total
      // }).catch(err=>{
      //   if(err.error_message.indexOf('Enter a number.') == -1){
      //     this.$message({
      //       message: this.$t('aware.query_error'),
      //       type: 'warning'
      //     });
      //   }else{
      //     this.$message({
      //       message: this.$t('aware.perception_ID_input_format_error'),
      //       type: 'warning'
      //     });
      //   }
      // })

      // 新接口
      perception_object_position_task().then(res=>{
        console.log(res,'perception_object_position_task');
        this.tableData = res.results
        this.total = res.total
      }).catch(err=>{
        this.$message({
            message: this.$t(err),
            type: 'warning'
          });
      })

    },
    removePs(){
      if(this.multipleSelection.length !==0){
        let params={
          ids:[]
        }
        this.multipleSelection.forEach((item,index)=>{
          params.ids.push(item.id)
        })
        this.$confirm(`${ this.$t('aware.deleteSetInfo') }${ this.$t('aware.Do_you_want_to_continue') }`, this.$t('aware.Tips'), {
          confirmButtonText: this.$t('aware.confirm'),
          cancelButtonText: this.$t('aware.Cancel'),
          type: 'warning'
        }).then(() => {
          batch_ps(params).then(res=>{
            this.$message({
              type: 'success',
              message: this.$t('aware.Deletion_succeeded')
            });
            this.getPsList()
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: this.$t('aware.Cancel_deletion')
          });
        });
      }else{
        this.$confirm(this.$t('aware.delete_perception_set_tips'), this.$t('aware.Tips'), {
          confirmButtonText: this.$t('aware.confirm'),
          showCancelButton:false,
          type: 'info'
        })
      }

    },
    addTrip(){
      this.addPsProp.dialogVisible = true
    },
    toPsInfo(id){
      this.$router.push({name:'perceptionDetail',params:{id:id}})
    },
    // seeInfo(row){
    //   this.$router.push({name:'collectionTrip_info',params:{id:row.trip_id}})
    // },
    onSubmit() {
      this.getPsList('search')
    },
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
      let ids = []
      this.multipleSelection.forEach(item=>{
        ids.push(item.id)
      })
      this.exportPerceptionSetProps.ids = ids
    },
    handleSizeChange(val) {
      this.tableHeight = 44 * (val+3)
      this.limit = val
      this.getPsList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getPsList()
    }
  }
}
</script>

<style lang="scss">
#collectionTrip{
  width: 100%;
  max-height: calc(100vh - 84px);
  overflow: auto;
  padding: 10px;
  .el-form-item{
    margin-right: 25px!important;
  }
}
</style>
