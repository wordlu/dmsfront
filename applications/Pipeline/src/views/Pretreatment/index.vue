<template>
  <div id="Pretreatment">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        {{pipeline_name}}<!-- 前处理任务检索：  -->
        {{$t('sceanrioBank.presearch')}}:
        <!-- <el-button @click="xxx">xxx</el-button> -->
      </div>
      <!-- 检索条件 -->
      <div class="clearfix">
        <div style="display:flex">
          <div class="margin taskVal">
            <el-input placeholder="id" v-model="formInline.task_id" size="mini" :clearable="true"
              @clear="delete formInline.task_id">
              <!-- 任务ID -->
              <template slot="prepend">{{$t('sceanrioBank.Task_id')}}</template>
            </el-input>
          </div>
          <div class="margin file_val">
            <el-input :placeholder="$t('sceanrioBank.filename')" v-model="formInline.filename" size="mini"
              :clearable="true" @clear="delete formInline.filename">
              <template slot="prepend">{{$t('sceanrioBank.filename')}}</template>
            </el-input>
          </div>
        </div>
        <br>
        <div class="margin date_val">
          <div class="date_val_title">{{$t('sceanrioBank.date')}}</div>
          <el-date-picker v-model="formInlinedate" type="daterange" align="right" unlink-panels range-separator="-"
            :start-placeholder="$t('sceanrioBank.StartDate')" :end-placeholder="$t('sceanrioBank.endDate')" size="mini"
            value-format="yyyy-MM-dd" @change="getStartandEndTime(formInlinedate)" :picker-options="pickerOptions">
          </el-date-picker>
          <el-button size="mini" style="margin-left:15px" type="primary" @click="searchProcesstask">
            <!-- 搜索 -->
            {{$t('sceanrioBank.search')}}
          </el-button>
        </div>
        <!-- <br>
        <div style="display:flex">
          <div class="margin taskVal">
            <el-input :placeholder="$t('sceanrioBank.username')" v-model="searchParams.user_name" size="mini">
              <template slot="prepend">{{$t('sceanrioBank.username')}}</template>
            </el-input>
          </div>
          <div class="margin date_val">
            <div class="date_val_title">{{$t('sceanrioBank.taskStatus')}}</div>
            <el-select v-model="searchParams.task_status" clearable :placeholder="$t('sceanrioBank.Pleaseselect')" size="mini">
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value">
              </el-option>
            </el-select>
          </div>
        </div> -->
      </div>
    </el-card>
    <el-card class="box-card">
      <div slot="header">
        <!-- 新建前处理 -->
        <el-button type="primary" size="mini" @click="openCreatedtask">{{$t('sceanrioBank.CreateNewTask')}}</el-button>
      </div>
      <div class="common_sceneList">
        <el-table :data="tableData" style="width: 100%" row-key="pipeline_task_id" border  :height="screenHeight"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          :span-method="arraySpanMethod" lazy :header-row-style="{height:'38px'}" ref="singleTable" :load="load"
          :tree-props="{children: 'children', hasChildren: 'hasChildren'}">
          <el-table-column prop="pipeline_task_id" :label="$t('sceanrioBank.Task_id')" width="75">
          </el-table-column>
          <el-table-column prop="trip_id" label="TripId" width="70">
          </el-table-column>
          <el-table-column :label="$t('sceanrioBank.status')" width="120">
            <template slot-scope="props">
              <!-- 待处理 -->
              <div v-if="props.row.task_status == 'Created'">{{$t('sceanrioBank.Created')}}</div>
              <!-- 处理中 -->
              <div v-if="props.row.task_status == 'Processing'">{{$t('sceanrioBank.Processing')}}</div>
              <!-- 完成 -->
              <div v-if="props.row.task_status == 'Finished'">{{$t('sceanrioBank.Finished')}}</div>
              <!-- 取消 -->
              <div v-if="props.row.task_status == 'Canceled'">{{$t('sceanrioBank.Canceled')}}</div>
              <!-- 异常 -->
              <div v-if="props.row.task_status == 'Exception'">{{$t('sceanrioBank.Exception')}}</div>
            </template>
          </el-table-column>
          <el-table-column :label="$t('sceanrioBank.filename')" sortable width="280">
            <template slot-scope="props">
              <el-form label-position="left" inline class="demo-table-expand">
                <div v-if="props.row.node !== 1">
                  <span v-for="(item,index) in JSON.parse(props.row.desc_str).f" :key="index">
                    {{item}} <a v-clipboard:copy="item" v-clipboard:success="onCopy" v-clipboard:error="onError" ><i id="copy" class="el-icon-document-copy"></i></a> <br />
                  </span>
                </div>
                <div v-if="props.row.node == 1">
                  <span>
                    {{$t('sceanrioBank.file')}}(error/finshed/processing/created)：<span
                      style="color:red">{{props.row.error_items}}</span>/<span
                      style="color:green">{{props.row.done_items}}</span>/<span
                      style="color:orange">{{props.row.processing_items}}</span>/<span
                      style="color:blue">{{props.row.total_items-props.row.done_items-props.row.error_items-props.row.processing_items}}</span>
                  </span>
                  <span style="margin-left:15px">
                    {{$t('sceanrioBank.totalFiles')}}：<span style="">{{props.row.total_items}}</span>
                  </span>
                  <span style="margin-left:15px">
                    {{$t('sceanrioBank.startTime')}}：<span style="">{{formatter(props.row.start_time,"yyyy-MM-dd hh:mm:ss")}}</span>
                  </span>
                  <span style="margin-left:15px" v-if="props.row.task_status == 'Finished'">
                    {{$t('sceanrioBank.cost')}}：
                    <span>{{difference(formatter(props.row.start_time,"yyyy-MM-dd hh:mm:ss"),formatter(props.row.end_time,"yyyy-MM-dd hh:mm:ss"))}}</span>
                  </span>
                  <el-button size="mini" style="margin-left:15px"
                    v-if="props.row.task_status !== 'Finished' && props.row.task_status !== 'Canceled'  && props.row.task_status !== 'Exception'"
                    @click="implement_forced_stop(props.row.pipeline_task_id)" type="danger">
                    {{$t('sceanrioBank.exit')}}</el-button>
                </div>
              </el-form>
            </template>
          </el-table-column>


          <!-- 动态显示-》 激光雷达数据解析 高精定位解析 CAN协议解析 时间戳同步 感知并发切包 感知识别 感知结果封装-->
          <el-table-column v-for="(item,index) in config.step" sortable :label="($store.getters.language=='zh'?config.step[index].name_cn:config.step[index].name)"  width="160" :key="config.step[index].name" >
            <template slot-scope="props" v-if="props.row.node !== 1">
              <div v-if="props.row.level_3[index]">
                <div
                  v-if="props.row.level_3[index].task_status == 'Processing' || props.row.level_3[index].task_status == 'Finished'">
                  <span><!-- 处理时间 -->
                    {{$t('sceanrioBank.Startprocessing')}}：</span>{{formatter(props.row.level_3[index].start_time,"yyyy-MM-dd hh:mm:ss")}}
                </div>
                <div v-if="props.row.level_3[index].task_status == 'Created'">
                  <!-- 待处理 -->
                    {{$t('sceanrioBank.Created')}}
                </div>
                <div v-if="props.row.level_3[index].task_status == 'Canceled'">
                  <!-- 已取消 -->
                  {{$t('sceanrioBank.Canceled')}}
                </div>
                <!--  -->
                <div v-if="props.row.level_3[index].task_status == 'Processing'">
                  <span>{{$t('sceanrioBank.cost')}}：</span>
                  {{difference(formatter(props.row.level_3[0].start_time,"yyyy-MM-dd hh:mm:ss"),formatter(new
                  Date(),"yyyy-MM-dd hh:mm:ss"))}}
                </div>
                <!-- 耗时 -->
                <div v-if="props.row.level_3[index].task_status == 'Finished'">
                  <span>{{$t('sceanrioBank.cost')}}：</span>
                  {{difference(formatter(props.row.level_3[index].start_time,"yyyy-MM-dd hh:mm:ss"),formatter(props.row.level_3[index].end_time,"yyyy-MM-dd hh:mm:ss"))}}
                  <!-- {{props.row.level_3[0].computing_time_s}} -->
                </div>
                <!-- 查看log -->
                <div @click="lookLogs(props.row.parent_task_id,props.row.level_3[index].task_type)"
                  v-if="(props.row.level_3[index].task_status == 'Finished')||(props.row.level_3[index].task_status =='Processing')||(props.row.level_3[index].task_status =='Exception')">
                  <!-- 已完成 -->
                  <span>
                    <span  v-if="props.row.level_3[index].task_status == 'Finished'">
                      {{$store.getters.language === 'zh'?'已完成':'Finished'}}：
                    </span>
                    <span  v-if="props.row.level_3[index].task_status == 'Processing'">
                      {{$store.getters.language === 'zh'?' 进行中':'Processing'}}：
                    </span>
                    <span  v-if="props.row.level_3[index].task_status == 'Exception'">
                      {{$store.getters.language === 'zh'?' 异常':'Exception'}}：
                    </span>
                    <el-button type="text">{{$t('sceanrioBank.viewLog')}}</el-button>
                  </span>
                </div>
                <!-- <div @click="lookErrer(props.row.level_3[index].pipeline_task_id)"
                  v-if="props.row.level_3[index].task_status == 'errer'">
                  <el-button type="text" style="color:red">{{$t('sceanrioBank.Viewerrorlog')}}</el-button>
                </div> -->
              </div>
            </template>
          </el-table-column>

        <!-- 移除非动态的表格 激光雷达数据解析 高精定位解析 CAN协议解析 时间戳同步 感知并发切包 感知识别 感知结果封装 -->
        </el-table>
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[50]" :page-size="formInline.limit" layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>

    <createdPretreatmentTask :propsCreatedComputingTask="propsCreatedComputingTask"
      @getCreatedComputingTaskData="getCreatedComputingTaskData" v-if="propsCreatedComputingTask.dialogVisible" />
  </div>
</template>

<script>
import { forced_stop , task_log } from '@/api/scenario'
import { getPretreatmentTask_parent , getPretreatmentTask_sub,getPipelines_config,getRoute_key_map,downloadLog} from '@/api/Pretreatment'
import createdPretreatmentTask from './createdPretreatmentTask/index'

export default {
  components:{ createdPretreatmentTask },
  data(){
    return{
      // 流水线名称
      pipeline_name:'',
      // 配置文件
      config:{
        step:[],
        pipeline_name:'',//innoviz 获取配置返回的流水线名称

      },
      formInline: {
        limit: 50,
        offset: 0,
       // pipeline_name: this.config.pipeline_name,//获取流水线名称
      },
      searchParams:{

      },
      // tableHeight:(window.innerHeight - 30 - 180 - 49 - 20 - 32 - 86)<400?400: window.innerHeight - 30 - 180 - 49 - 20 - 32 - 86,
      screenHeight:window.innerHeight - 50,
      propsCreatedComputingTask:{
        dialogVisible: false,
        //pipeline_name:this.config.pipeline_name //流水线名称
      },
      pickerOptions: {
        shortcuts: [{
          text: this.$t('Resourcemanagement.lastWeek'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: this.$t('Resourcemanagement.lastMonth'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: this.$t('Resourcemanagement.lastThreeMonth'),
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      options:[],
      value2: '',
      statusVal:'',
      tableData: [],
      pagesize:50,
      total:0,
      currentPage:1,
      formInlinedate:null,
    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    },
    pipelineUrl(){
      return this.$store.getters.pipeline
    }
  },
  watch:{
    '$route'(newVal) {
      // console.log('路由qqq',newVal, oldVal)
      // console.log('当前路由q:',newVal);
      // newVal.fullPath

      // 重新初始化
      this.inincommonCompass(newVal)
      this.updateScreenHeight();

    },
    // lang(newVal){
    //   console.log(newVal,'newVal')
    // },
    // pipelineUrl(newVal){

    //   console.log(newVal,'newValpip')
    // },
    //监听 查询兑现的变化 并改变task列表的数据
    searchParams:{
      deep:true,
      handler:function(val){
        // this.$nextTick(()=>{
        //   let params={
        //     computing_task_id:val.computing_task_id,
        //     start_time:val.date_val[0],
        //     end_time:val.date_val[1],
        //     task_status:val.task_status
        //   }
        //   for(var key in params) {
        //     if(params[key] === '' || params[key] === undefined || params[key] === null || params[key] === 'null' || params[key] === 'undefined') {
        //       delete params[key]
        //     }
        //   }
        //   parent_task_param(params).then(res=>{
        //     if(res.message.length !== 0){
        //       res.message.forEach(item => {
        //         item.hasChildren = true
        //         item.children = []
        //         item.node = 1
        //       });
        //     }
        //     this.tableData = res.message
        //     this.total = res.count
        //     this.$set(this.tableData)

        //   }).catch(err=>{
        //     console.log(err)
        //   })
        // })
      }
    }
  },
  mounted(){
    this.$nextTick(() => {
      this.$refs.singleTable.doLayout();// 解决表格错位
    });

    this.updateScreenHeight();
    window.addEventListener("resize", this.updateScreenHeight);
    this.timer = setTimeout(() => {
      // this.screenHeight++;
      this.screenHeight = window.innerHeight-41;
      console.log(this.screenHeight);
    }, 1000);
  },
  destroyed() {
    window.removeEventListener("resize", this.updateScreenHeight);
    clearInterval(this.timer);
  },
  methods:{
    updateScreenHeight() {
      console.log(this.screenHeight);
      this.screenHeight = window.innerHeight-40;

    },
    onCopy(e) {  // 复制成功
      this.$message({
        message: '复制成功！',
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
            message: '复制成功',
            type: 'success'
          });
          console.log(e)
        }, function (e) {
          // alert('Can not copy')
          console.log(e)
        })
      }, 0);

    },

    searchProcesstask(){
      this.currentPage = 1
      this.formInline.offset = 0
      this.getparent_task_param()
    },
		handleSizeChange(val) {
      this.formInline.limit = val
      // this.getPlanList()
      this.getCreatedComputingTaskData()
    },
    handleCurrentChange(val) {
      this.formInline.offset = (val - 1) * this.formInline.limit
      // this.getPlanList()
      this.getCreatedComputingTaskData()
    },
		selectList(el){
			let self = this
			// let params = {
			// 	params:el+'?page='+self.currentPage+'&size='+self.pagesize
			// }
			// self.getparent_task_param(params)
		},
    getStartandEndTime(date){
      if(date == null){
        delete this.formInline.start_time
        delete this.formInline.end_time
      }else{
        this.formInline.start_time = date[0]
        this.formInline.end_time = date[1]
      }
    },
    // 父任务列表
    getparent_task_param(){
      this.updateScreenHeight();
      // pipeline_name
      this.formInline.pipeline_name = this.pipeline_name
      getPretreatmentTask_parent(this.formInline).then(res=>{

        res.results.forEach(item => {
          item.hasChildren = true
          item.children = []
          item.node = 1
        });
        this.total = res.total
        this.tableData = res.results
      }).catch(err=>{
        console.log(err)
      })
    },
    // 懒加载
    load(tree, treeNode, resolve) {
      this.updateScreenHeight();
      console.log(tree,tree,'getPretreatmentTask_sub');
      getPretreatmentTask_sub(tree.pipeline_task_id,this.config.pipeline_name).then(res=>{
        console.log(res.results,'子任务')
        resolve(res.results)
      }).catch(err=>{
        console.log(err)
      })
    },
    //查看日志
    lookLogs(task_id,task_step){



      // task_log(e).then(res=>{
      //   this.$confirm(res.message[0].log_str, 'logs', {
      //     confirmButtonText: this.$t('sceanrioBank.confirm'),
      //     type: 'info'
      //   })
      // }).catch(err=>{
      //   console.log(err)
      // })
      let params={
        'task_id':task_id,
        'task_step':task_step
      }
      downloadLog(params).then(res=>{
        // this.$confirm(res.message[0].log_str, 'logs', {
        //   confirmButtonText: this.$t('sceanrioBank.confirm'),
        //   type: 'info'
        // })
        // console.log(res);
        let name = task_id+task_step+'.log'
        // 针对新登录兼容老系统site1 site2
        let log_url = (process.env.VUE_APP_BASE_API == '/site1' || process.env.VUE_APP_BASE_API == '/site2' ? process.env.VUE_APP_BASE_API :'')+'/ld_pipeline_statics/'+res.log_path

        const a = document.createElement('a')
        // 这里是将url转成blob地址，
        fetch(log_url).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
          a.href = URL.createObjectURL(blob)
          a.download = name || '' // 下载文件的名字
          document.body.appendChild(a)
          a.click()
        })

        //


      }).catch(err=>{
        console.log(err)
      })

      // return

      //
      // log文件名


      //
    },
    //查看错误日志
    lookErrer(e){
      task_log(e).then(res=>{
        this.$confirm(res.message[0].log_str, 'error logs', {
          confirmButtonText: this.$t('sceanrioBank.confirm'),
          type: 'warning'
        })
      }).catch(err=>{
        console.log(err)
      })
    },
    getCurrentTime() {
        //获取当前时间并打印
        var _this = this;
        let yy = new Date().getFullYear();
        let mm = new Date().getMonth()+1;
        let dd = new Date().getDate();
        let hh = new Date().getHours();
        let mf = new Date().getMinutes()<10 ? '0'+new Date().getMinutes() : new Date().getMinutes();
        let ss = new Date().getSeconds()<10 ? '0'+new Date().getSeconds() : new Date().getSeconds();
        _this.gettime = yy+'/'+mm+'/'+dd+' '+hh+':'+mf+':'+ss;
    },
    formatter(thistime, fmt) {
      if(thistime == null){
        return ''
      }else{
        let test = new Date()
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
      }
    },
    difference(beginTime, endTime){
      if (beginTime== null||endTime ==null||beginTime ==''||endTime =='') {
        return '';
      }
        var dateBegin = new Date(beginTime);
        var dateEnd = new Date(endTime);
        var dateDiff = dateEnd.getTime() - dateBegin.getTime();//时间差的毫秒数
        var dayDiff = Math.floor(dateDiff / (24 * 3600 * 1000));//计算出相差天数
        var leave1 = dateDiff % (24 * 3600 * 1000);    //计算天数后剩余的毫秒数
        var hours = Math.floor(leave1 / (3600 * 1000));//计算出小时数
        if(hours < 10){
          hours = '0'+hours
        }
        //计算相差分钟数
        var leave2 = leave1 % (3600 * 1000);   //计算小时数后剩余的毫秒数
        var minutes = Math.floor(leave2 / (60 * 1000)); //计算相差分钟数
        if(minutes < 10){
          minutes = '0'+minutes
        }
        //计算相差秒数
        var leave3 = leave2 % (60 * 1000);     //计算分钟数后剩余的毫秒数
        var seconds = Math.round(leave3 / 1000);
        if(seconds < 10){
          seconds = '0'+seconds
        }
        let diff
        if (dayDiff>=1) {
          diff =dayDiff +'day'+  hours +':'+ minutes +':'+ seconds //兼容超过24小时情况
        }else{
          diff = hours +':'+ minutes +':'+ seconds
        }
        if (seconds==NaN) {
          return ''
        }
        return diff;
        // document.getElementById("show").innerHTML = "<h1>" + "相差" + dayDiff + "天" + hours + "小时" + minutes + "分钟" + seconds + "秒" + "</h1>";
    },
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 3) {
        if(row.hasChildren){
          return [1, 8];
        }
      }

    },
    implement_forced_stop(e){
      // 强制终止
      forced_stop(e).then(res => {
        // console.log(res)
        this.$message({
          message: (this.$store.getters.language === 'zh') ? '操作成功' : 'Operation succeeded',
          type: 'success'
        });
        // 获取父任务 列表
        this.getparent_task_param()
      }).catch(err=>{
        console.log(err)
      })
    },
    openCreatedtask(){
      this.propsCreatedComputingTask.dialogVisible = true
    },
    getCreatedComputingTaskData(e){
      this.formInline.pipeline_name = this.pipeline_name
      this.$nextTick(() => {

        // let currentPage = this.currentPage - 1
        // let limit = this.formInline.limit
        // let offset = currentPage * limit
        getPretreatmentTask_parent(this.formInline).then(res=>{
          res.results.forEach(item => {
            item.hasChildren = true
            item.children = []
            item.node = 1
          });
          console.log(res,'触发res');
          this.tableData = res.results
          this.total = res.total
          this.$set(this.tableData)
          this.propsCreatedComputingTask.dialogVisible = false
          console.log(this.tableData)
        }).catch(err=>{
          console.log(err)
        })
      })
    },
     // 获取流水线配置信息
    getPipelinesConfig(name){

      this.updateScreenHeight();

      let  _this =this
      getPipelines_config(name).then(res => {
        console.log(res.results[0],'获取流水线配置信息')
        _this.config = res.results[0]
        // 给参数增加 pipeline_name 流水线名称（this.pipeline_name与config.pipeline_name 一致）
        _this.formInline.pipeline_name = _this.pipeline_name
        // 组件传参用
        _this.propsCreatedComputingTask.pipeline_name = _this.config.pipeline_name

        // Object.values(obj)
      }).catch(err=>{
        console.log(err)
      })
    },
    // 初始化
    inincommonCompass(){
      let url = window.document.location.pathname

      getRoute_key_map().then(res=>{
        // console.log(res.route_to_key_list,111);
        res.route_to_key_list.forEach((v, i) => {
          // console.log(i,res.route_to_key_list.length-1,'11');
          if (url.split("pipelineManage/")[1] ==v.router_name) {

            console.log(v.pipeline_key,'v.pipeline_key');
            this.pipeline_name = v.pipeline_key
            // 获取流水线配置信息
            this.getPipelinesConfig(this.pipeline_name) //只需要传入参数就可以
            // 获取父任务 列表
            this.getparent_task_param()
            return
          }else if(!this.pipeline_name&&i==res.route_to_key_list.length-1){
            this.$message({
                message: 'pipeline_name is underfine',
                type: 'warning'
              });
              return
          }
        });
      }).catch(err=>{

      })








    },

  },

  created() {

    // 初始化获取pipeline_name
    this.inincommonCompass()

  },
}
</script>
<style>
  .cell{
    font-size: 13px;
  }
  .el-table th, .el-table td{
    padding: 9px 0;
  }
  .el-card__header{
    padding: 10px 20px;
  }
  .el-card__body{
    padding: 10px 20px;
  }
  body .el-table th.gutter{
    display: table-cell!important;
  }


  </style>
  <style lang="scss">

  // html body   .el-table__body-wrapper.is-scrolling-none {
  //     min-height: 100% !important;
  // }
  html body .el-table__body-wrapper {
      // height: 100%!important;   //具体百分比可以根据自身情况调整
    }
  #Pretreatment{
    width: 100%;
    overflow: hidden;
    padding: 10px;
    background-color: rgb(240, 242, 245);
    .taskVal{
      .el-input__inner{
        width: 70px;
      }
    }
    .file_val{
      .el-input__inner{
        width: 250px;
      }
    }
    .el-tooltip{
      width:100%!important
    }


    .date_val{
      display: flex;
      .date_val_title{
        width: 100px;
        font-size: 13px;
        color: #909399;
        background-color: #F5F7FA;
        display: flex;
        justify-content: center;
        align-items: center;
        border: 1px solid #DCDFE6;
        border-right: none;
        border-radius: 4px 0 0 4px;
      }
      .el-input__inner{
        border-radius: 0px 4px 4px 0px!important;
      }
    }
  }
  .margin{
    margin-right: 10px;
  }
  .cell{
    font-size: 13px;
    .el-table__indent{
      padding-left:0!important
    }
  }
  .el-table th, .el-table td{
    padding: 9px 0;
  }
  .el-card__header{
    padding: 10px 20px;
  }
  body .el-table th.gutter{
    display: table-cell!important;
  }
  // .el-icon-circle-close::before{
  //   color:red!important;
  //   background: red!important;
  // }
  #copy:hover{
    color:blue;
  }
/* 设置滚动条宽度和高度 */
/deep/ .el-table__body-wrapper::-webkit-scrollbar {
    width: 8px; /* 横向滚动条 */
    height: 8px; /* 纵向滚动条 必写 */
}
/* 设置滚动条样式 */
/deep/ .el-table__body-wrapper::-webkit-scrollbar-thumb {
    background-color: #dde;
    border-radius: 3px;
}

</style>







