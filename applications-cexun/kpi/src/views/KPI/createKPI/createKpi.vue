<template>
  <div id="createKpi">
    <!-- 新增KPI任务 -->
    <el-dialog :title="$t('KPI_management.addTask')" 
      :visible.sync="createKpi.dialogVisible" width="900px"
      :close-on-click-modal="false" 
      v-dialogDrag
      top="50px"
      :before-close="handleClose">
      <span>
        <!-- 新建KPI任务form表单 -->
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" size="mini" class="demo-ruleForm">
          <!-- 真值数据选取 -->
          <el-form-item :label="createKpi.type == 'file'?$t('KPI_management.Truth_File'):$t('KPI_management.Truth_dir')" prop="ground_truth_file">
            <div style="display:flex">
              <!-- 真值地址 -->
              <!-- 请输入真值文件地址 -->
              <el-input style="width:300px" v-model="ruleForm.ground_truth_file" size="mini" @input="ruleForm.ground_truth_file = createKpi.type == 'file'?ruleForm.ground_truth_file:ruleForm.ground_truth_file.replace(/\./g, '')" :placeholder="createKpi.type == 'file'?$t('KPI_management.Truth_File'):$t('KPI_management.Truth_dir')"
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
          <el-form-item :label="createKpi.type == 'file'?$t('KPI_management.FilestobeCompared'):$t('KPI_management.DirstobeCompared')" prop="evaluated_file">
            <div style="display:flex">
              <!-- 真值输入 -->
              <!-- 请输入待测数据地址 -->
              <el-input style="width:300px" v-model="ruleForm.evaluated_file" size="mini" @input="ruleForm.evaluated_file = createKpi.type == 'file'?ruleForm.evaluated_file:ruleForm.evaluated_file.replace(/\./g, '')" :placeholder="createKpi.type == 'file'?$t('KPI_management.FilestobeCompared'):$t('KPI_management.DirstobeCompared')"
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
          <!-- 测评类型多选  classify 校验-->
          <el-form-item :label="$t('KPI_management.EvalustionType')" prop="classify">
            <el-checkbox :indeterminate="AssessmentTypeisIndeterminate" v-model="AssessmentTypecheckAll"
              @change="handleCheckAssessmentTypeAllChange">
              <!-- 全选 -->
              {{$t('KPI_management.selectAll')}}
            </el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="ruleForm.classify" @change="handlecheckedAssessmentTypeChange">
              <el-checkbox v-for="item in AssessmentTypeOptions" :label="item.value" name="classify" :key="item.name">{{($store.getters.language=='en') ?  item.value : item.name

              }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
          <!-- mcp -->
          <el-form-item :label="$t('KPI_management.mcpSet')">
            <div v-for="(item, i) in ruleForm.mcp_classify" class="mcpFrom" style="margin-right:5px" :key="i">
              <span style="display:flex;">
                <label style="margin-right:15px">MCP{{ i + 1 }}:</label>
                <!-- mcp多选框 -->
                <el-checkbox-group style="margin-right:15px" :min="1" v-model="ruleForm.mcp_classify[i]"
                  @change="mcpCheckedChange">
                  <el-checkbox v-for="city in AssessmentTypeOptions" :label="city.value" :key="city.name">{{ ($store.getters.language=='en') ?  city.value : city.name
                  }}
                  </el-checkbox>
                </el-checkbox-group>
                <!-- 此处为删除mcp项按钮 -->
                <el-button class="j-btn" circle icon="el-icon-minus" v-if="(ruleForm.mcp_classify.length - 1)"
                  @click="mcpsubList(i)"></el-button>
              </span>
              <!-- 此处为增加mcp项按钮 -->
              <el-button circle icon="el-icon-plus" v-if="(ruleForm.mcp_classify.length == 1)" @click="mcpaddList()">
              </el-button>
            </div>
          </el-form-item>
          <!-- roi -->
          <el-form-item label="ROI:" prop="roi_area">
            <el-checkbox :indeterminate="ROIisIndeterminate" v-model="ROIcheckAll" @change="ROIhandleCheckAll">
             <!-- 全选 -->
              {{$t('KPI_management.selectAll')}}
            </el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="ruleForm.roi_area" @change="ROICheckedChange">
              <el-checkbox v-for="city in ROIOptions" name="roi_area" :label="city.value" :key="city.name">{{
                  city.name
              }}</el-checkbox>

            </el-checkbox-group>
          </el-form-item>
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
            <!-- <el-button circle icon="el-icon-plus" v-if="(ruleForm.time_interval.length == 1) && createKpi.type == 'file'" @click="addList()"> -->
            <!-- </el-button> -->
          </el-form-item>

          <div style="margin: 0 0 15px 50px">
            <el-radio-group v-model="radio2screening" size="medium">
              <el-radio-button label="all">全部</el-radio-button>
              <el-radio-button label="rectangle">{{$store.getters.language === 'zh'?'矩形':'Rectangle'}}</el-radio-button>
            </el-radio-group>
          </div>

          <div v-if="radio2screening == 'rectangle'">
            <!-- 矩形 -->
            <el-form-item :label="$store.getters.language === 'zh'?'中心点坐标':'Center point coordinates'" prop="rectangle.center"   >
              <el-input :placeholder="$store.getters.language === 'zh'?'0,0(只支持数字、英文符号)':'0,0(Only digits and English symbols)'" style="width:300px" v-model="ruleForm.rectangle.center" size="mini"></el-input>
            </el-form-item>
            <el-form-item :label="$store.getters.language === 'zh'?'长（米）':'Length (m)'" prop="rectangle.length" >
              <el-input placeholder="0" style="width:300px" v-model="ruleForm.rectangle.length" size="mini"></el-input>
            </el-form-item>
            <el-form-item :label="$store.getters.language === 'zh'?'宽（米）':'width (m)'" prop="rectangle.width" >
              <el-input placeholder="0" style="width:300px" v-model="ruleForm.rectangle.width" size="mini"></el-input>
            </el-form-item>
          </div>
        </el-form>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="createKpi.dialogVisible = false" size="mini">{{$t('KPI_management.cancel')}}</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')" size="mini">{{$t('KPI_management.create')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { bagPatgTime, createdKpiTask } from "@/api/kpi.js";
const AssessmentTypeOptions = [
  { name: "轿车", value: "Car" },
  { name: "箱货", value: "Van" },
  { name: "卡车", value: "Truck" },
  { name: "行人", value: "Pedestrian" },
  { name: "摩托", value: "Motorcycle" },
  { name: "自行车", value: "Cyclist" }
];

const ROIOptions = [
  { name: 30, value: 30 },
  { name: 50, value: 50 },
  { name: 100, value: 100 },
  { name: 150, value: 150 },
  { name: 200, value: 200 }
];

export default {
  props: {
    createKpi: {
      type: Object
    }
  },
  data() {
    //时间校验
    var validatePass = (rule, value, callback) => {
      if (!(this.startTime && this.endTime)) {
        callback(new Error("请先选择真值地址然后选择待测地址"));
      }
      if (this.ruleForm.time_interval[1] && this.ruleForm.time_interval[1][0] && this.ruleForm.time_interval[1][1]) {

        if (this.ruleForm.time_interval[1][1] != '' && this.ruleForm.time_interval[1][1] == this.ruleForm.time_interval[0][1] &&this.ruleForm.time_interval[1][0] != '' && this.ruleForm.time_interval[1][0] == this.ruleForm.time_interval[0][0]) {
          callback(new Error("时间段不能相同"));
        }
      }

      if (new Date(value[0]) < new Date(this.startTime)) {
        callback(new Error("开始时间早于真值和待测数据交集时间"));
      } else if (new Date(value[1]) > new Date(this.endTime)) {
        return callback(new Error("结束时间晚于真值和待测数据交集时间"));
      }
      callback();
    };

    var validateCheck = (rule, value, callback) => {
      if (!value || value == undefined || !value.length || value.length == 0) {
        callback(new Error("值为必选"));
      }
      callback();
    };

    var valueCheck = (rule, value, callback) => {
      if (!value || value == undefined || !value.length || value.length <= 0||value <= 0) {
        callback(new Error(this.$store.getters.language === 'zh'?'值需要为大于零的数字':'Value needs to be a number greater than zero'));
      }
      callback();
    };

    return {
      radio2screening:'all',
      // 可选时间 交集
      startTime: "",
      endTime: "",
      AssessmentTypeOptions: AssessmentTypeOptions, //车辆类别列表
      ruleForm: {
        // 真值时间范围
        ground_truth_time: [],
        //等待测试时间
        evaluated_time: [],
        ground_truth_file: "",//真值地址
        evaluated_file: "", //待测地址
        // 测评类型
        // classify: this.checkedAssessmentType,
        classify: ["Car", "Van", "Truck", "Motorcycle", "Cyclist", "Pedestrian"],
        mcp_classify: [
          ["Motorcycle", "Cyclist", "Pedestrian"]
        ],
        time_interval: [["", ""]],//时间段
        roi_area: [200],
        evaluated_version: "",
        rectangle: { // 矩形
          center: "",
          length: '',
          width: ''
        },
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
        // 请输入参数文件地址
        // cfg_file: [
        //   { required: true, message: "请输入参数文件地址", trigger: "blur" }
        // ],
        // 请选择比较类型
        // compare_method: [
        //   { required: true, message: "请选择比较类型", trigger: "change" }
        // ],
        // 请输入算法版本
        evaluated_version: [{ message:this.$t('KPI_management.message3'), trigger: "blur" }],
        //
        classify: [
          { type: 'array', required: true, message: '请至少选择一个测评类型', trigger: 'change' }
        ],
        roi_area: [
          { type: 'array', required: true, message: '请至少选择一个类型', trigger: 'change' }
        ],
        'rectangle.center': [{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" }],//矩形
        'rectangle.length':[{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" },{validator: valueCheck,trigger: ["blur", "change"]}],//矩形
        'rectangle.width':[{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" },{validator: valueCheck,trigger: ["blur", "change"]}],//矩形
      },
      mcp_classify: [
        { type: 'array', required: true, message: '请至少选择一个mcp测评类型', trigger: 'change' },
        {
          validator: validateCheck,
          trigger: ["blur", "change"]
        }
      ],
      time_arr: [
        { required: true, message: "请选择时间", trigger: ["blur", "change"] },
        {
          validator: validatePass,
          trigger: ["blur", "change"]
        }
      ],

      // 测评类型
      AssessmentTypecheckAll: true,
      AssessmentTypeisIndeterminate: false,
      //checkedAssessmentType: ["Car","Van", "Truck", "Motorcycle","Cyclist", "Pedestrian"],//ruleForm.classify
      // ROI
      ROIcheckAll: false,
      ROIisIndeterminate: true,
      ROIOptions: ROIOptions,
      checkAll: false,
      mcpcheckAll: false,
      mcpcheckAll2: false,
      // checkedCities:["轿车", "箱货", "卡车", "行人", "摩托", "自行车"],
      cities: AssessmentTypeOptions,
      mcpcities: AssessmentTypeOptions,
      mcpcities2: AssessmentTypeOptions,
      mcpisIndeterminate: true,
      mcpisIndeterminate2: true,
    };
  },
  mounted() {
    // 调试自动加载地址
    this.seturl()
    console.log(this.$store.getters.language,'语言-----');

  },

  methods: {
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
    // mcp增加项
    mcpaddList() {
      this.ruleForm.mcp_classify.push(["Motorcycle", "Cyclist", "Pedestrian"]);
    },
    // mcp增加项
    mcpsubList(index) {
      if (this.ruleForm.mcp_classify && this.ruleForm.mcp_classify.length == 1) {
        return
      }
      this.ruleForm.mcp_classify.splice(index, 1);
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
              _this.startTime = res.data.start_time
              _this.endTime = res.data.end_time
              //获取测试和真值的交集（开始真值小于待测，用待测）---真值判断开始
              // if (
              //   _this.ruleForm.evaluated_time[0] &&
              //   new Date(res.data.start_time) >
              //   new Date(_this.ruleForm.evaluated_time[0])
              // ) {
              //   _this.startTime = res.data.start_time;
              // } else {
              //   // 真值赋值 开始时间-------------------startTime
              //   _this.startTime = _this.ruleForm.evaluated_time[0]; //不存在待 或者开始时间 大于待测 用真值
              // }

              //获取测试和真值的交集（结束真值大于待测，用待测）---真值判断结束
              // if (
              //   _this.ruleForm.evaluated_time[1] &&
              //   new Date(res.data.end_time) <
              //   new Date(_this.ruleForm.evaluated_time[1])
              // ) {
              //   _this.endTime = res.data.start_time;
              // } else {
              //   _this.endTime = _this.ruleForm.evaluated_time[1]; //不存在待 或者开始时间 大于待测 用真值
              // }
            } else if (type == "evaluate") {
              //待测
              _this.ruleForm.evaluated_time = [
                res.data.start_time,
                res.data.end_time
              ];

              // //测试和真值的交集开始的时间 待测和真比较 ----待测值
              // if (
              //   _this.ruleForm.ground_truth_time[0] &&
              //   new Date(res.data.start_time) >
              //   new Date(_this.ruleForm.ground_truth_time[0])
              // ) {
              //   _this.startTime = res.data.start_time;
              // } else {
              //   _this.startTime = _this.ruleForm.ground_truth_time[0];
              // }

              // if (
              //   _this.ruleForm.ground_truth_time[1] &&
              //   new Date(res.data.start_time) <
              //   new Date(_this.ruleForm.ground_truth_time[1])
              // ) {
              //   _this.endTime = res.data.end_time;
              // } else {
              //   //
              //   _this.endTime = _this.ruleForm.ground_truth_time[1];
              // }

              // console.log(_this.startTime, _this.endTime, "开始结束赋值");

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
    // 提交
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          // 对ROI进行格式处理
          let arr = [];
          if (this.ruleForm.roi_area[0][0] == 0) {

          } else {
            this.ruleForm.roi_area.forEach(e => {
              // 后端要求的格式[[0,30,...]]
              arr.push([0, e])
              this.ruleForm.roi_area = arr;
            })
          }

          this.ruleForm.type = this.createKpi.type;
          let ruleForm = JSON.parse(JSON.stringify(this.ruleForm))
          if(this.radio2screening == 'all'){
            delete ruleForm.rectangle;
          }
          createdKpiTask(ruleForm)
            .then(res => {
              // 刷新列表页
              this.$emit("getListRefresh");
              this.createKpi.dialogVisible = false;
              this.ruleForm.roi_area = [200]
            })
            .catch(err => {
              console.log(err);
              this.$message({
                message: err.message,
                type: 'warning'
              });
            });
        } else {
          console.log("error submit!!");
          this.ruleForm.roi_area = [200]
          return false;
        }
      });
    },
    handleClose() {
      this.createKpi.dialogVisible = false;
    },
    // roi 全选
    ROIhandleCheckAll(val) {
      console.log(val);
      let arr = [];
      ROIOptions.forEach(e => {
        arr.push(e.value)
      })
      console.log(arr);
      this.ruleForm.roi_area = val ? arr : [200]; //默认选中200 取消全选依旧增加 200
      this.ROIisIndeterminate = false;
    },
    // ROI 点选
    ROICheckedChange(value) {
      console.log(value);
      let checkedCount = value.length;
      this.ROIcheckAll = checkedCount === this.ROIOptions.length;
      this.ROIisIndeterminate =
        checkedCount > 0 && checkedCount < this.ROIOptions.length;
    },
    // mcp
    mcpCheckedChange(value) {
      let checkedCount = value.length;
      this.mcpcheckAll = checkedCount === this.AssessmentTypeOptions.length;
      this.mcpisIndeterminate =
        checkedCount > 0 && checkedCount < this.AssessmentTypeOptions.length;
    },

    // 类型选择
    handleCheckAssessmentTypeAllChange(val) {
      let arr = [];
      AssessmentTypeOptions.forEach(e => {
        arr.push(e.value)
      })

      this.ruleForm.classify = val ? arr : []
      this.AssessmentTypeisIndeterminate = false
      // console.log(this.ruleForm.classify, val,'handleCheckAssessmentTypeAllChange');
    },
    handlecheckedAssessmentTypeChange(value) {
      let checkedCount = value.length
      this.checkAll = checkedCount === this.AssessmentTypeOptions.length
      this.AssessmentTypeisIndeterminate =
        checkedCount > 0 && checkedCount < this.AssessmentTypeOptions.length
    },
    seturl() {
      console.log('创建');
      if (window.location.hostname == 'localhost') {

        this.ruleForm.ground_truth_file = "/data/kpi_data/ref.bag";
        this.ruleForm.evaluated_file = "/data/kpi_data/dut.bag";
      }
    }
  }


};
</script>

<style lang="scss">
#KPIList {
  .ml0 {
    .el-form-item__content {
      margin-left: 0 !important;
    }
  }
}

#createKpi {
  .mcpFrom {
    position: relative;
  }

  .j-btn {
    width: 28px;
    height: 28px;
  }
}
</style>
