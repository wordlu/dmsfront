<template>
  <div id="createRTK">
    <el-dialog
      :title="$t('KPI_management.addTask')+' - RTK'"
      :visible.sync="createRTKProps.dialogVisible"
      width="50%"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" size="mini" class="demo-ruleForm">
          <!-- 真值数据选取 -->
          <el-form-item :label="$t('KPI_management.Truth_File')" prop="ground_truth_file">
            <div style="display:flex">
              <!-- 真值地址 -->
              <!-- 请输入真值文件地址 -->
              <el-input style="width:300px" v-model="ruleForm.ground_truth_file" size="mini" :placeholder="$t('KPI_management.Truth_File')"
                @blur="getBagTimeRange(ruleForm.ground_truth_file, 'truth')"></el-input>
              <!-- 真值展示时间范围 -->
              <el-date-picker style="margin-left:15px;width:400px" v-model="ruleForm.ground_truth_time"
                type="datetimerange" align="right" size="mini" readonly unlink-panels range-separator="-"
                :start-placeholder="$t('taskmanagementList.StartDate')"
                :end-placeholder="$t('taskmanagementList.EndDate')" value-format="yyyy-MM-dd HH:mm:ss"
                :default-time="['12:00:00', '08:00:00']">
              </el-date-picker>
            </div>
          </el-form-item>
          <!-- 待测数据 -->
          <el-form-item :label="$t('KPI_management.FilestobeCompared')" prop="evaluated_file">
            <div style="display:flex">
              <!-- 真值输入 -->
              <!-- 请输入待测数据地址 -->
              <el-input style="width:300px" v-model="ruleForm.evaluated_file" size="mini" :placeholder="$t('KPI_management.FilestobeCompared')"
                @blur="getBagTimeRange(ruleForm.evaluated_file, 'evaluate')">
              </el-input>
              <!-- 待测值展示时间范围 -->
              <el-date-picker style="margin-left:15px;width:400px" v-model="ruleForm.evaluated_time"
                type="datetimerange" align="right" size="mini" readonly unlink-panels range-separator="-"
                :start-placeholder="$t('taskmanagementList.StartDate')"
                :end-placeholder="$t('taskmanagementList.EndDate')" value-format="yyyy-MM-dd HH:mm:ss"
                :default-time="['12:00:00', '08:00:00']"></el-date-picker>
            </div>
          </el-form-item>
          <!-- 输入项，算法版本 -->
          <el-form-item :label="$t('KPI_management.EvaluationAlgorithmVersion')" prop="evaluated_version">
            <!-- 算法地址输入 -->
            <el-input placeholder="" style="width:300px" v-model="ruleForm.evaluated_version" size="mini">
            </el-input>
          </el-form-item>
          <!-- 手动指定RTK车辆ID -->
          <div class="rtkClass" style="margin-left:45px;margin-bottom: 15px;">
            <el-checkbox v-model="checked">{{$store.getters.language === 'zh'?'手动指定RTK车辆ID':'Manually specify RTK vehicle ID'}}</el-checkbox>
            <el-input v-model.trim="ruleForm.rtk_ids" placeholder="1,2,3,4" size="mini" :disabled="!checked"></el-input>
          </div>
          <!-- RTK 车辆 -->
          <el-form-item :label="$store.getters.language === 'zh'?'RTK车辆':'RTK vehicle'" prop="rtk_size">
            <span>
              {{$store.getters.language === 'zh'?'长（米）':'Length (m)'}}：<el-input-number v-model.number="car_length" @change="handleChange('car_length')"  :min="0" :max="100" label="描述文字" @blur=" (e, name) => {blurNumber(e, 'car_length'); } "></el-input-number>
            </span>
            <span>
            {{$store.getters.language === 'zh'?'宽（米）':'width (m)'}}：<el-input-number v-model="car_width" @change="handleChange('car_width')" :min="0" :max="100" label="描述文字" @blur=" (e, name) => {blurNumber(e, 'car_width'); } "></el-input-number>
            </span>
            <span>
              {{$store.getters.language === 'zh'?'高（米）':'height (m)'}}：<el-input-number v-model="car_height" @change="handleChange('car_height')" :min="0" :max="100" label="描述文字" @blur=" (e, name) => {blurNumber(e, 'car_height'); } "></el-input-number>
            </span>
          </el-form-item>
          <!-- 切换坐标 -->
          <el-form-item label="'">
            <el-radio-group v-model="ruleForm.roi_type">
            <el-radio-button label="points">{{$store.getters.language === 'zh'?'多边形-相对坐标(米)':'Polygons - relative coordinates (m)'}}</el-radio-button>
            <el-radio-button label="gps">{{$store.getters.language === 'zh'?'多边形-wgs84坐标':'Polygon -wgs84 coordinates'}}</el-radio-button>
          </el-radio-group>
          </el-form-item>

          <!-- ROI -->
          <div class="roiClass">
            <el-form-item :label="$store.getters.language === 'zh'?'多边形':'Polygon' +`${index+1} \n `+$store.getters.language === 'zh'?'顶点坐标序列：':'Vertex coordinate sequence'" :required="index>=1?false:true" v-for="(item,index) in polygon" :key="index">
              <el-input
                type="textarea"
                style="width:90px"
                :rows="10"
                placeholder="请输入内容"
                v-model="polygon[index]">
              </el-input>
            </el-form-item>
          </div>
          <div style="margin-left: 70px;font-size:12px;margin-bottom: 15px;">
            <span style="color:red"><b>*</b> {{$store.getters.language === 'zh'?'顶点坐标序列输入提示：':'Vertex coordinate sequence input prompt:'}}</span>  {{$store.getters.language === 'zh'?'暂不支持特殊符号的录入':'The input of special symbols is not supported:'}}
          </div>
          <!-- 时间段 -->
          <!-- prop='time_interval' -->
          <el-form-item :label="$t('KPI_management.timeRange')" class="mcpFrom">
            <!-- 多个时间段 -->
            <!--  :start-placeholder="$t('taskmanagementList.StartDate')" -->
            <div style="display:flex;margin-bottom: 15px;" v-for="(item, i) in ruleForm.time_interval" :key="item + i">
              <label style="margin-right:15px">{{$t('KPI_management.timeRange2')}}{{ i + 1 }}:</label>
              <el-form-item label="" class="ml0" required :prop="'time_interval.' + i" :rules="time_arr">
                <el-date-picker :disabled="!(startTime && endTime)" v-model="ruleForm.time_interval[i]"
                  type="datetimerange" align="right" size="mini" unlink-panels range-separator="-"
                  :start-placeholder="$t('taskmanagementList.StartDate')" value-format="yyyy-MM-dd HH:mm:ss"
                  :end-placeholder="$t('taskmanagementList.EndDate')" />
              </el-form-item>
              <!-- 删除 -->
              <el-button class="j-btn" circle icon="el-icon-minus" @click="subList(i)"
                v-if="(ruleForm.time_interval.length - 1)"></el-button>
            </div>
            <!-- 增加时间段 -->
            <el-button circle icon="el-icon-plus" v-if="(ruleForm.time_interval.length == 1)" @click="addList()">
            </el-button>
          </el-form-item>
        </el-form>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="createRTKProps.dialogVisible = false">{{$store.getters.language === 'zh'?'取消':'cancel'}}</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">{{$store.getters.language === 'zh'?'确定':'confirm'}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { bagPatgTime , createKpis_rtk ,kpis_rtk_size } from "@/api/kpi.js";
export default {
  props:{
    createRTKProps:{
      type:Object
    }
  },
  data() {
    //时间校验
    var validatePass = (rule, value, callback) => {
      if (!(this.startTime && this.endTime)) {
        callback(new Error(this.$store.getters.language === 'zh'?'请先选择真值地址然后选择待测地址':'Select the true address first and then the address to be tested'));
      }
      if (this.ruleForm.time_interval[1] && this.ruleForm.time_interval[1][0] && this.ruleForm.time_interval[1][1]) {

        if (this.ruleForm.time_interval[1][1] != '' && this.ruleForm.time_interval[1][1] == this.ruleForm.time_interval[0][1] &&this.ruleForm.time_interval[1][0] != '' && this.ruleForm.time_interval[1][0] == this.ruleForm.time_interval[0][0]) {
          callback(new Error(this.$store.getters.language === 'zh'?'时间段不能相同':'Different time periods'));
        }
      }

      if (new Date(value[0]) < new Date(this.startTime)) {
        callback(new Error(this.$store.getters.language === 'zh'?'开始时间早于真值和待测数据交集时间':'The start time is earlier than the intersection time of truth value and data to be measured'));
      } else if (new Date(value[1]) > new Date(this.endTime)) {
        return callback(new Error(this.$store.getters.language === 'zh'?'结束时间晚于真值和待测数据交集时间':'The end time is later than the intersection time of truth value and data to be measured'));
      }
      callback();
    };

    var validateCheck = (rule, value, callback) => {
      if (!value || value == undefined || !value.length || value.length == 0) {
        callback(new Error(this.$store.getters.language === 'zh'?'值为必选':'The value is mandatory'));
      }
      callback();
    };
    return {
      startTime: "",
      endTime: "",
      checked:false,
      car_length:0,
      car_width:0,
      car_height:0,
      polygon:[
      `0  0
      0  0
      0  0
      0  0
      0  0
      0  0`,
            `0  0
      0  0
      0  0
      0  0
      0  0
      0  0`,
            `0  0
      0  0
      0  0
      0  0
      0  0
      0  0`
      ],
      textarea:null,
      roicheck:[false,false,false],
      ruleForm: {
        // 真值时间范围
        ground_truth_time: [],
        //等待测试时间
        evaluated_time: [],
        ground_truth_file: "",//真值地址
        evaluated_file: "", //待测地址
        time_interval: [["", ""]],//时间段
        evaluated_version: "",
        rtk_size:[0,0,0],
        roi_area:[[],[],[]],
        rtk_ids:'',
        roi_type:'points'
      },
      rules: {
        // 请输入真值文件地址
        ground_truth_file: [
          { required: true, message: this.$t('KPI_management.message1'), trigger: "blur" }
        ],
        // 请输入被测评文件地址
        evaluated_file: [
          { required: true, message: this.$t('KPI_management.message2'), trigger: "blur" }
        ],
        rtk_size: [
          { required: true, message: this.$t('KPI_management.message1'), trigger: ["blur"] }
        ],
        roi_area: [
          { required: true, message: this.$t('KPI_management.message1'), trigger: "blur" }
        ],
        // 请输入算法版本
        evaluated_version: [{required: true, message:this.$t('KPI_management.message3'), trigger: "blur" }]
      },
      time_arr: [
        { required: true, message: this.$store.getters.language === 'zh'?'请选择时间':'Please select the time', trigger: ["blur", "change"] },
        {
          validator: validatePass,
          trigger: ["blur", "change"]
        }
      ],
    };
  },
  watch:{
    polygon: {
      handler:function(newVal, oldVal) {
        this.setrtkVal()
      },
      deep: true
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  created () {

  },
  mounted() {
    this.seturl()
    this.setrtkVal()
    this.set_rtk_size()
  },
  methods: {
    blurNumber(e, name) {
      if (!e.target.value) {
        if(name == 'car_length'){
          this.car_length = 0;
        }else if(name == 'car_width'){
          this.car_width = 0;
        }else if(name == 'car_height'){
          this.car_height = 0;
        }
      }
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let ruleForm = JSON.parse(JSON.stringify(this.ruleForm))
          let arr = []
          this.roicheck.forEach((item,index) => {
            if(item){
              arr.push(index + 1)
            }
          });
          if(this.car_length == 0 || this.car_width == 0 || this.car_height == 0){
            this.$message({
              message: this.$store.getters.language === 'zh'?'车辆长、宽、高数值不能为0':'The length, width and height of the vehicle cannot be 0',
              type: 'warning'
            });
            return;
          }
          if(arr.length > 0){
            this.$message({
              message:  this.$store.getters.language === 'zh'?`多边形 ${arr} 格式输入有误`:`polygon ${arr} Incorrect format input` ,
              type: 'warning'
            });
            return;
          }
          if(!this.checked){
            delete ruleForm.rtk_ids
          }else{
            if(this.ruleForm.rtk_ids.length ==  0){
              this.$message({
                message:  this.$store.getters.language === 'zh'?`您未输入车辆ID`:`You did not enter the vehicle ID` ,
                type: 'warning'
              });
              return;
            }
          }
          delete ruleForm.ground_truth_time
          delete ruleForm.evaluated_time
          createKpis_rtk(ruleForm).then(res=>{
            // 刷新列表页 加入轮询
            this.$emit("getListRefresh");
            this.$message({
              message: this.$store.getters.language === 'zh'?'创建成功':'Successfully created',
              type: 'success'
            });

            this.createRTKProps.dialogVisible = false
          }).catch(err=>{
            this.$message({
              message:this.lang == 'zh' ?err.error_message_cn:err.error_message,
              type: 'warning'
            });
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    setrtkVal(){
      for(let k=0;k<this.polygon.length;k++){
        let str = this.polygon[k].replace(/\s+/g, ',')
        let arr = str.split(',')
        arr = arr .filter(item=> item)
        let is_even = ((arr.length%2)===0)?true:false;
        let matrix = []
        if(!is_even){
          this.roicheck[k] = true
        }else{
          this.roicheck[k] = false
        }
        for(let i=0;i<(arr.length / 2);i++){
          let one = parseInt(arr[(i+i)])
          let two = parseInt(arr[(i+i+1)])
          if(typeof one !== 'number' || typeof two !== 'number'){
            this.$message({
              message: this.$t('new.Format_error'),
              type: 'warning'
            });
            return;
          }
          matrix.push([
            one,
            two
          ])
        }
        this.ruleForm.roi_area[k] = matrix
      }
    },
    handleChange(value) {
      if(value == 'car_length'){
        this.ruleForm.rtk_size[0] = this.car_length
      }else if(value == 'car_width'){
        this.ruleForm.rtk_size[1] = this.car_width
      }else if(value == 'car_height'){
        this.ruleForm.rtk_size[2] = this.car_height
      }
    },
    // 获取真值和待测值
    getBagTimeRange(bag_file, type) {
      let _this = this;
      // if(!(this.ruleForm.ground_truth_file&&this.ruleForm.evaluated_file&&this.ruleForm.evaluated_file !=''&&this.ruleForm.ground_truth_file!='')) return
      bagPatgTime(bag_file, type, _this)
        .then(res => {
          // console.log(res, "res");
          // 获取到了时间范围
          if (
            res &&
            res.status_code == 200 &&
            res.data &&
            res.data.start_time &&
            res.data.end_time
          ) {
            //真值类型
            if (type == "truth") {
              //获取真值开始结束时间
              _this.ruleForm.ground_truth_time = [
                res.data.start_time,
                res.data.end_time
              ];
              //获取测试和真值的交集（开始真值小于待测，用待测）---真值判断开始
              if (
                _this.ruleForm.evaluated_time[0] &&
                new Date(res.data.start_time) >
                new Date(_this.ruleForm.evaluated_time[0])
              ) {
                _this.startTime = res.data.start_time;
              } else {
                // 真值赋值 开始时间-------------------startTime
                _this.startTime = _this.ruleForm.evaluated_time[0]; //不存在待 或者开始时间 大于待测 用真值
              }

              //获取测试和真值的交集（结束真值大于待测，用待测）---真值判断结束
              if (
                _this.ruleForm.evaluated_time[1] &&
                new Date(res.data.end_time) <
                new Date(_this.ruleForm.evaluated_time[1])
              ) {
                _this.endTime = res.data.start_time;
              } else {
                _this.endTime = _this.ruleForm.evaluated_time[1]; //不存在待 或者开始时间 大于待测 用真值
              }
            } else if (type == "evaluate") {
              //待测
              _this.ruleForm.evaluated_time = [
                res.data.start_time,
                res.data.end_time
              ];

              //测试和真值的交集开始的时间 待测和真比较 ----待测值
              if (
                _this.ruleForm.ground_truth_time[0] &&
                new Date(res.data.start_time) >
                new Date(_this.ruleForm.ground_truth_time[0])
              ) {
                _this.startTime = res.data.start_time;
              } else {
                _this.startTime = _this.ruleForm.ground_truth_time[0];
              }

              if (
                _this.ruleForm.ground_truth_time[1] &&
                new Date(res.data.start_time) <
                new Date(_this.ruleForm.ground_truth_time[1])
              ) {
                _this.endTime = res.data.end_time;
              } else {
                //
                _this.endTime = _this.ruleForm.ground_truth_time[1];
              }

            }
          } else {
            this.$message({
              message: "输入内容没有获取到对应时间范围",
              type: "warning"
            });
          }
          _this.time_interval_limit(); //触发时间限制，写入时间段选择框默认值

          // return [start_time,end_time]
        })
        .catch(err => {
          console.log(err);
        });
    },
    //时段设置（针对时间段的选择范围 预设一个 真值和待测值的交集）
    time_interval_limit() {
      if (this.startTime && this.endTime) {
        console.log("this.startTime && this.endTime");
      } else {
        console.log('开始结束没有同时存在');
        return
      }
      if (!this.ruleForm.time_interval.length) return;

      for (let i = 0; i < this.ruleForm.time_interval.length; i++) {
        this.ruleForm.time_interval[i] = [this.startTime, this.endTime];
      }
    },
    //增加时间段选项
    addList() {
      //time_interval 时间段数组
      this.ruleForm.time_interval.push([
        this.startTime || "",
        this.endTime || ""
      ]);
    },
    //减号 减少时间段项
    subList(index) {
      // console.log(index, '当前');
      if (this.ruleForm.time_interval && this.ruleForm.time_interval.length == 1) {
        return
      }
      this.ruleForm.time_interval.splice(index, 1);
    },
    seturl() {
      console.log('创建');
      if (window.location.hostname == 'localhost') {

        this.ruleForm.ground_truth_file = "/data/kpi_data/ref.bag";
        this.ruleForm.evaluated_file = "/data/kpi_data/dut.bag";
      }
    },
    handleClose(done) {
      this.$confirm(this.$store.getters.language === 'zh'?'确认关闭':'Confirm close')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    //请求车辆长宽高
    set_rtk_size(){
      kpis_rtk_size().then(res=>{
            this.$nextTick(() => {
              this.ruleForm.rtk_size = []
              this.ruleForm.rtk_size = res.rtk_size
              let length = res.rtk_size[0]||0
              let width = res.rtk_size[1]||0
              let height = res.rtk_size[2]||0

              this.car_length = parseFloat(length)
              this.car_width = parseFloat(width)
              this.car_height = parseFloat(height)
              console.log(length,width,height,'ckg');


              console.log(this.ruleForm.rtk_size,'this.ruleForm.rtk_size',res.rtk_size);
            })

      })
    }
  }
}
</script>

<style lang="scss">
#createRTK{
  .rtkClass{
    display: flex;
    align-items: center;
    .el-input{
      margin-left: 7px;
      width: 250px;
    }
  }
  .roiClass{
    display: flex;
    flex-wrap: wrap;
  }
  .el-form-item__label{
    white-space: pre-line!important;
  }
  .j-btn {
    width: 28px;
    height: 28px;
  }
}
</style>
