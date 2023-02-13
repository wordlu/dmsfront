<template>
  <div id="createKpi">
    <!-- 新增KPI任务 -->
    <el-dialog :title="$t('KPI_management.addTask')" :visible.sync="createKpi.dialogVisible" width="900px" :close-on-click-modal="false"  
      :before-close="handleClose">
      <span>
        <!-- 新建KPI任务form表单 -->
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" size="mini" class="demo-ruleForm">
          <!-- 真值数据选取 -->
          <el-form-item :label="$t('KPI_management.Truth_File')" prop="ground_truth_file">
            <div style="display:flex">
              <!-- 真值地址 -->
              <!-- 请输入真值文件地址 -->
              <el-input style="width:300px" ref="ground_truth_file" v-model="ruleForm.ground_truth_file" size="mini" :placeholder="$t('KPI_management.Truth_File')"
                @focus="openFileManager(ruleForm.ground_truth_file,'gt')"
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
              <el-input style="width:300px" ref="evaluated_file" v-model="ruleForm.evaluated_file" size="mini" :placeholder="$t('KPI_management.FilestobeCompared')"
                @focus="openFileManager(ruleForm.ground_truth_file,'dut')"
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
          <!-- 新增多个筛选条 -->
          <el-form-item label="ROI" required>
            <el-radio-group v-model="radio2screening" size="mini">
              <!-- <el-radio-button disabled label="multi_x" v-if="roi_typesList.includes('multi_x')">ROI</el-radio-button>
              <el-radio-button disabled label="rectangle" v-if="roi_typesList.includes('rectangle')">{{$store.getters.language === 'zh'?'矩形':'Rectangle'}}</el-radio-button>
              <el-radio-button disabled label="pole_range" v-if="roi_typesList.includes('pole_range')">{{$store.getters.language === 'zh'?'灯杆x':'Pole x'}}</el-radio-button>
              <el-radio-button disabled label="circle" v-if="roi_typesList.includes('circle')">{{$store.getters.language === 'zh'?'圆形':'Circular'}}</el-radio-button> -->
              <el-radio-button label="x" v-if="roi_typesList.includes('x')">{{$store.getters.language === 'zh'?'X方向距离':'Distance in X direction'}}</el-radio-button>
              <!-- <el-radio-button disabled label="points" v-if="roi_typesList.includes('points')">{{$store.getters.language === 'zh'?'单多边形':'Single polygon'}}</el-radio-button>
              <el-radio-button disabled label="multi_points" v-if="roi_typesList.includes('multi_points')">{{$store.getters.language === 'zh'?'N个多边形重叠面积':'Overlapping area of N polygons'}}</el-radio-button>
              <el-radio-button disabled label="annotation" v-if="roi_typesList.includes('annotation')">Annotion range</el-radio-button> -->
            </el-radio-group>
          </el-form-item>
          <div v-if="radio2screening == 'multi_x'">
          <el-form-item label="ROI" prop="multi_x" >
            <el-input placeholder="30,50" style="width:300px" v-model="ruleForm.multi_x" size="mini">
            </el-input>
          </el-form-item>
          </div>
          <div v-if="radio2screening == 'pole_range'">
            <el-form-item :label="$store.getters.language === 'zh'?'灯杆x':'Pole x'" prop="pole_range"  :required="radio2screening == 'pole_range'?true:false">
              <el-checkbox-group v-model="ruleForm.pole_range"  :min="1">
                <el-checkbox v-for='item in pole_range_pole_ranges' :label="item" :key="item">{{item.name}}</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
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
          <div v-if="radio2screening == 'circle'">
            <!-- 圆形 -->
            <el-form-item :label="$store.getters.language === 'zh'?'中心点坐标':'Center point coordinates'" prop="circle.center"  :required="radio2screening == 'circle'?true:false">
              <el-input :placeholder="$store.getters.language === 'zh'?'0,0(只支持数字、英文符号)':'0,0(Only digits and English symbols)'" style="width:300px" v-model="ruleForm.circle.center" size="mini"></el-input>
            </el-form-item>
            <el-form-item :label="$store.getters.language === 'zh'?'半径（米）':'Radius (m)'"  prop="circle.radius" :required="radio2screening == 'circle'?true:false">
              <el-input placeholder="0" style="width:300px" v-model="ruleForm.circle.radius" size="mini"></el-input>
            </el-form-item>
          </div>
          <div v-if="radio2screening == 'x'" style="margin-left:100px">
            <!-- X方向距离 -->
            <el-form-item  :label="$store.getters.language === 'zh'?'长度（米）':'Length (m)'"  prop="x" :required="radio2screening == 'x'?true:false">
              <el-input placeholder="0,155" style="width:300px" v-model="ruleForm.x" size="mini"></el-input>
            </el-form-item>
          </div>
          <div v-if="radio2screening == 'points'">
            <!-- 单多边形 -->
            <div class="roiClass">
              <el-form-item prop="points" :label="$store.getters.language === 'zh'?'顶点坐标序列：':'Vertex coordinate sequence'" :required="radio2screening == 'points'?true:false">
                <el-input
                  type="textarea"
                  style="width:90px"
                  :rows="10"
                  v-model="ruleForm.points">
                </el-input>
              </el-form-item>
            </div>

          </div>
          <div v-if="radio2screening == 'multi_points'">
            <!-- N个多边形重叠面积 -->
            <div class="roiClass">
              <el-form-item :prop="'multi_points.'+index"  :rules="{required: true, message: $store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields' }" :label="$store.getters.language === 'zh'?'多边形':'Polygon' +`${index+1} \n `+$store.getters.language === 'zh'?'顶点坐标序列：':'Vertex coordinate sequence'"  v-for="(item,index) in ruleForm.multi_points" :key="index">
                <el-input
                  type="textarea"
                  style="width:90px"
                  :rows="10"
                  v-model="ruleForm.multi_points[index]">
                </el-input>
              </el-form-item>
            </div>
          </div>
          <div v-if="radio2screening == 'annotation'">
            <!-- Annotion range -->
            <el-form-item :label="$store.getters.language === 'zh'?'选择状态':'Check'" prop="annotation"  :required="radio2screening == 'annotation'?true:false">
              <el-checkbox v-model="ruleForm.annotation" disabled>annotation range</el-checkbox>
            </el-form-item>
          </div>
        </el-form>
        
      </span>
      
      <span slot="footer" class="dialog-footer">
        <el-button @click="createKpi.dialogVisible = false" size="mini">{{$t('KPI_management.cancel')}}</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')" size="mini">{{$t('KPI_management.create')}}</el-button>
      </span>
    </el-dialog>
    <fileManager @setPath="getPath" :fileManagerProps="fileManagerProps" v-if="fileManagerProps.dialogVisible"/>
  </div>
</template>

<script>
import { bagPatgTime, createdKpiTask ,roi_types,pole_ranges} from "@/api/kpi.js";
import fileManager from '@/components/fileManager/index.vue'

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
  components:{
    fileManager
  },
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
        callback(new Error((this.$store.getters.language === 'zh'?'值为必选':'The value is mandatory')));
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
      fileManagerProps:{
        dialogVisible:false
      },
      // 可选时间 交集
      startTime: "",
      endTime: "",
      AssessmentTypeOptions: AssessmentTypeOptions, //车辆类别列表
      ruleForm: {
        // 真值时间范围
        // ground_truth_time: [],
        //等待测试时间
        // evaluated_time: [],
        ground_truth_file: "",//真值地址
        evaluated_file: "", //待测地址
        // 测评类型
        // classify: this.checkedAssessmentType,
        classify: ["Car", "Van", "Truck", "Motorcycle", "Cyclist", "Pedestrian"],
        // mcp_classify: [
        //   ["Motorcycle", "Cyclist", "Pedestrian"]
        // ],
        // time_interval: [["", ""]],//时间段
        // roi_area: [200],
        evaluated_version: "",//算法版本
        multi_x:'',//ROI
        pole_range:[],//灯杆数据
        rectangle: { // 矩形
          center: "",
          length: '',
          width: ''
        },
        // rectangle_center:'',
        circle: {// 圆形
          "center": "",
          "radius": ''
        },
        // x方向距离
        "x": "",
        // 单多边形
        "points": "0,20\n155,20\n155,-20\n0,-20",
        // N个多边形重叠面积
        "multi_points": [
          "0,20\n155,20\n155,-20\n0,-20",
          "0,20\n155,20\n155,-20\n0,-20",
          "0,20\n155,20\n155,-20\n0,-20"
        ],
        //Annotation range
        "annotation": true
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
        evaluated_version: [{required: true, message:this.$t('KPI_management.message3'), trigger: "blur" }],
        //
        classify: [
          { type: 'array', required: true, message: this.$store.getters.language === 'zh'?'请至少选择一个测评类型':'Please select at least one assessment type', trigger: 'change' }
        ],
        roi_area: [
          { type: 'array', required: true, message: this.$store.getters.language === 'zh'?'请至少选择一个类型':'Please select at least one type', trigger: 'change' }
        ],
        'multi_x': [{required: true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" },{validator: valueCheck,trigger: ["blur", "change"]}],//roi
        'pole_range': [{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" }],//灯杆
        // rectangle: [{required:true, message:'请输入矩形', trigger: "blur" }],//矩形
        'rectangle.center': [{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" }],//矩形
        'rectangle.length':[{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" },{validator: valueCheck,trigger: ["blur", "change"]}],//矩形
        'rectangle.width':[{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" },{validator: valueCheck,trigger: ["blur", "change"]}],//矩形
        // circle: [{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" }],//
        'circle.center':[{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" }],
        'circle.radius':[{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" },{validator: valueCheck,trigger: ["blur", "change"]}],
        'x': [{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" }],
        'points': [{required:true, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" }],//单多边形
        //'multi_points': [{required:true, message:'必填字段请填写0', trigger: "blur" }],//n个额多边形 写在行内
        'annotation': [{required:false, message: this.$store.getters.language === 'zh'?'必填字段请填写':'Please fill in the required fields', trigger: "blur" }],//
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
      roi_typesList:[],//roi_types选项卡列表
      pole_range_pole_ranges:[],//灯杆数据 网络获取渲染页面
      radio2screening:'',//选中 当前选项卡 nowRoiTab
      nowRoiTaboldV:null,
    };
  },
  mounted() {
    // 调试自动加载地址
    this.seturl()

    // 获取选项卡列表
    this.get_roi_types()
  },
  methods: {
    getPath(path,type){
      if(type == 'gt'){
        this.ruleForm.ground_truth_file = path
        this.$refs.ground_truth_file.focus();
        this.$refs.ground_truth_file.blur()
        this.getBagTimeRange(this.ruleForm.ground_truth_file, 'truth')
      }else{
        this.ruleForm.evaluated_file = path
        this.$refs.evaluated_file.focus();
        this.$refs.evaluated_file.blur()
        this.getBagTimeRange(this.ruleForm.evaluated_file, 'evaluate')
      }
    },
    openFileManager(FilePath,type){
      this.fileManagerProps.type = type
      this.fileManagerProps.dialogVisible = true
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
      bagPatgTime(bag_file, type, _this)
        .then(res => {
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
        })
        .catch(err => {
          console.log(err);
        });
    },
    // 提交
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {

          // 多边形 第二个非必填
          if (this.ruleForm.multi_points&&this.ruleForm.multi_points[2]=='') {
            this.ruleForm.multi_points.pop()
          }

          let clone_ruleForm = Object.assign({}, this.ruleForm)
          // clone_ruleForm = {
          //   'ground_truth_file':this.ruleForm.ground_truth_file,
          //   'evaluated_file':this.ruleForm.evaluated_file,
          //   'classify':this.ruleForm.classify,
          //   'evaluated_version':this.ruleForm.evaluated_version,
          // }
          //深拷贝
            let array1 = [
              "multi_x",
              "pole_range",
              "rectangle",
              "circle",
              "x",
              "points",
              "multi_points",
              "annotation"
          ]

          array1.forEach(item=>{
            if (item !== this.radio2screening) {
              if (clone_ruleForm[item]||clone_ruleForm[item] =='') {
                delete clone_ruleForm[item]
                console.log(item,'删除的item');
              }
            }
          })

          createdKpiTask(clone_ruleForm)
            .then(res => {
              // 刷新列表页
              this.$emit("getListRefresh");
              this.createKpi.dialogVisible = false;
              // this.ruleForm.roi_area = [200]
            })
            .catch(err => {
              this.$message.error(this.$store.getters.language === 'en'?err.error_message:err.error_message_cn||err.error_message);
            });
        } else {
          console.log("error submit!!");
          // this.ruleForm.roi_area = [200]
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
    },
    handlecheckedAssessmentTypeChange(value) {
      let checkedCount = value.length
      this.checkAll = checkedCount === this.AssessmentTypeOptions.length
      this.AssessmentTypeisIndeterminate =
        checkedCount > 0 && checkedCount < this.AssessmentTypeOptions.length
    },
    seturl() {
      if (window.location.hostname == 'localhost') {
        // this.ruleForm.ground_truth_file = "/data/kpi_data/ref.bag";
        // this.ruleForm.evaluated_file = "/data/kpi_data/dut.bag";
      }
    },
    // get
    get_roi_types(){
      roi_types().then(res=>{
        this.roi_typesList = res
        console.log(this.roi_typesList,'this.roi_typesList')
        if (this.roi_typesList.length) {
          this.radio2screening = this.roi_typesList[3] //默认选择第一个
        }
      })
    }
  },
  watch:{
    radio2screening(newV,oldV){
      this.nowRoiTaboldV = oldV
      this.radio2screening = newV
      if (newV =='pole_range') {//请求灯杆
        pole_ranges().then(res=>{
          console.log(res,'deng');
          this.pole_range_pole_ranges = res
          this.ruleForm.pole_range = this.pole_range_pole_ranges
        })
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
  
  .el-form-item__label {
    width: 150px !important;
  }
}
#createRTK{
  .roiClass{
    display: flex;
    flex-wrap: wrap;
  }
}

</style>
