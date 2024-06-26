<template>
  <div id="createKpi"  v-loading.fullscreen.lock="fullscreenLoading">
    <!-- 新增KPI任务 -->
      <span>
        <!-- 新建KPI任务form表单 -->
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" size="mini" class="demo-ruleForm">
          <!-- 输入项，算法版本 -->
          <el-form-item label="被测算法版本" prop="evaluated_version">
            <el-input placeholder="" style="width:300px" v-model="ruleForm.evaluated_version" size="mini">
            </el-input>
          </el-form-item>
          
          <el-form-item label="测评类型" prop="classify">
            <el-checkbox 
              :indeterminate="AssessmentTypeisIndeterminate" 
              v-model="AssessmentTypecheckAll"
              style="margin-right: 20px;"
              @change="handleCheckAssessmentTypeAllChange">
               全选 
            </el-checkbox>
            <el-checkbox-group v-model="ruleForm.classify" @change="handlecheckedAssessmentTypeChange">
              <el-checkbox v-for="item in AssessmentTypeOptions" :label="item.value" name="classify" :key="item.name">{{item.name}}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>

          <el-form-item label="MCP设置" prop="mcp_classify">
            <div style="display: flex; margin-bottom: 10px;align-items: center;">
              <span style="margin-right: 10px; font-weight: bold;">MCP1:</span>
              <el-checkbox-group style="display:flex;align-items: center;" v-model="ruleForm.mcp_classify[0]" @change="mcpCheckedChange">
                <el-checkbox v-for="item in AssessmentTypeOptions" :label="item.value" name="classify" :key="item.name">{{item.name}}
                </el-checkbox>
              </el-checkbox-group>
              <el-button 
                icon="el-icon-minus"
                @click="delMcpClassify(0)"
                circle style="margin-left: 20px;" 
                v-if="ruleForm.mcp_classify.length == 2"/>
              <el-button  circle icon="el-icon-plus" size="mini"
                @click="addMcpClassify"
                style="margin-left: 20px;" v-if="ruleForm.mcp_classify.length < 2"/>
            </div>
            <div style="display: flex;margin-bottom: 10px;align-items: center;" v-if="ruleForm.mcp_classify.length == 2">
              <span style="margin-right: 10px; font-weight: bold;">MCP2:</span>
              <el-checkbox-group style="display:flex;align-items: center;" v-model="ruleForm.mcp_classify[1]" @change="mcpCheckedChange">
                <el-checkbox v-for="item in AssessmentTypeOptions" :label="item.value" name="classify" :key="item.name">{{item.name}}
                </el-checkbox>
              </el-checkbox-group>
              <el-button 
                icon="el-icon-minus"
                @click="delMcpClassify(1)"
                circle style="margin-left: 20px;"  />
            </div>
          </el-form-item>

          <el-form-item label="ROI" prop="roi_area">
            <el-checkbox 
              :indeterminate="ROIisIndeterminate" 
              v-model="ROIcheckAll"
              style="margin-right: 20px;"
              @change="ROIhandleCheckAll">
              <!-- 全选 -->
              全选
            </el-checkbox>
            <el-checkbox-group v-model="ruleForm.roi_area" @change="ROICheckedChange">
              <el-checkbox v-for="item in ROIOptions" :label="item.value" name="classify" :key="item.name">{{item.name}}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>

          <el-form-item label="时间段" prop="time_interval" style="width: 600px;">
            <el-date-picker
              v-model="ruleForm.timeInterval"
              type="datetimerange"
              range-separator="-"
              :start-placeholder="$t(`common['开始时间']`)"
              :end-placeholder="$t(`common['结束时间']`)"
              format="yyyy-MM-DD hh:mm:ss"
              value-format="yyyy-MM-DD hh:mm:ss"
              @change="startEndDateChange"
              >
            </el-date-picker>
          </el-form-item>
        </el-form>
      </span>
      <!-- <span slot="footer" class="dialog-footer">
        <el-button @click="createKpi.dialogVisible = false" size="mini">{{getTitle('KPI_management.cancel')}}</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')" size="mini">{{getTitle('KPI_management.create')}}</el-button>
      </span> -->
      <span  class="dialog-footer" style="text-align: right;">
        <el-button @click="closeDialog">{{ $t(`common['取消']`) }}</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">{{ $t(`common['确认']`) }}</el-button>
      </span>
  </div>
</template>
<!-- <script setup>
import {
  Plus,
  Minus
} from '@element-plus/icons-vue'</script> -->
<script>
import { func_kpi_pdf_create, func_kpi_pdf, bagPatgTime, createdKpiTask ,roi_types,pole_ranges} from "@/api/scene";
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
    },
    createKpiVisible: Boolean,
    sceneInfo: Object,
    ip: String
  },
  data() {
    return {
      fullscreenLoading: false,
      startEndDate:[],
      dagRunId: '',
      // 可选时间 交集
      startTime: "",
      endTime: "",
      AssessmentTypeOptions: AssessmentTypeOptions, //车辆类别列表
      ruleForm: {
        //被测算法版本
        evaluated_file: "", 
        // 测评类型
        // classify: this.checkedAssessmentType,
        classify: ["Car", "Van", "Truck", "Motorcycle", "Cyclist", "Pedestrian"],
        mcp_classify: [
          ["Motorcycle", "Cyclist", "Pedestrian"]
        ],
        // time_interval: [["", ""]],//时间段
        roi_area: [200],
        evaluated_version: "",//算法版本
        timeInterval: ['', ''],
      },
      rules: {
        classify: [
          { type: 'array', required: true, message: '请至少选择一个测评类型', trigger: 'change' }
        ],
        mcp_classify: [
          { type: 'array', required: true, message: '请至少选择一个mcp测评类型', trigger: 'change' },
        ],
        time_arr: [
          { required: true, message: "请选择时间", trigger: ["blur", "change"] },
        ],
      },
      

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

      nowRoiTaboldV:null,
    };
  },
  mounted() {

  },

  methods: {
    startEndDateChange(value) {
      this.startEndDate = value
    },
    addMcpClassify() {
      this.ruleForm.mcp_classify.push([])
    },
    delMcpClassify(i) {
      if (i === 0) {
        this.ruleForm.mcp_classify = [this.ruleForm.mcp_classify[1]]
      } else {
        this.ruleForm.mcp_classify = [this.ruleForm.mcp_classify[0]]
      }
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
    closeDialog() {
      this.$emit('closeDialog')
    },
    // 提交
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          const formData = this.ruleForm
          if(formData.mcp_classify.length < 1 || formData.mcp_classify[0].length < 1 || (formData.mcp_classify[1] && formData.mcp_classify[1].length < 1)) {
            this.$message.error('请选择MCP设置');
            return;
          }
          const roi_area_arr = this.ruleForm.roi_area.map(it => [0, it])
          const params = {
            "evaluated_version": formData.evaluated_version,
            "classify": formData.classify,
            "mcp_classify": formData.mcp_classify,
            "roi_area": roi_area_arr,
            "time_interval": [formData.timeInterval],
            "execution_id": this.sceneInfo.id
          }
          this.fullscreenLoading = true;
          func_kpi_pdf_create(this.ip, params).then(res => {
            this.dagRunId = res.data.dag_run_id
            this.fullscreenLoading = false
            if (this.dagRunId) {
              this.$notify.closeAll();
              this.$notify.info({
                title: '提示',
                message: '正在创建报告，请稍候...',
                position: 'bottom-right',
                duration: 0
              });
              this.closeDialog()
              this.getListRefresh()
            } else {
              this.$message.error('创建报告失败');
            }
          }).catch(err => {
            this.fullscreenLoading = false
            this.$message.error('创建报告失败');
          })
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    downLoadFile (url){
      let fileName = url.slice(url.lastIndexOf('/') + 1); // 这里是通过从后端获取到的 url  地址中截出来原本的文件名
      fetch(`${this.ip}${url}`)
        .then((res) => res.blob())
        .then((blob) => {
          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          // 下载文件的名称及文件类型后缀
          link.download = fileName;
          document.body.appendChild(link);
          link.click();
          //在资源下载完成后 清除 占用的缓存资源
          window.URL.revokeObjectURL(link.href);
          document.body.removeChild(link);
        });
    },
    getListRefresh() {
      //延时刷新
      window.setTimeoutID =  setTimeout(() => {
        func_kpi_pdf(this.ip, {dag_run_id: this.dagRunId}).then(res => {
          if (res.data.status === "running") {
            console.log("this is running")
            this.getListRefresh()
          } else if (res.data.status === "success") {
            const path = res.data.pdf_path
            this.downLoadFile(path)
            // 更新完毕清除
            this.clearTime()
            this.$notify.closeAll();
          } else {
            this.$notify.closeAll();
            this.$confirm("创建报告失败","系统提示", {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            })
            .then(_ => {
              this.clearTime()
            })
            .catch(_ => {this.clearTime()});
          }
        }).catch(err => {
          this.$notify.closeAll();
          this.$confirm("创建报告失败","系统提示", {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
          .then(_ => {
          })
          .catch(_ => {});
        })
      }, 3000);
      },
    // 销毁计时器
    clearTime(){
      window.clearTimeout(window.setTimeoutID);
      window.setTimeoutID = null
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
    },
  },
  watch:{
    sceneInfo:{
      handler(newV, oldV){
        if (newV.kpi_start_ts && newV.kpi_end_ts) {
          this.ruleForm.timeInterval = [newV.kpi_start_ts, newV.kpi_end_ts]
        }
      },
      deep: true,
      immediate: true
    }

  },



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

.el-form-item__label {
  font-weight: bold;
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
#createRTK{
  .roiClass{
    display: flex;
    flex-wrap: wrap;
  }
}

#createKpi label.el-radio-button.el-radio-button--medium.is-active {
    margin: 3px 0;
}

.dialog-footer {
  text-align: right;
  width: 100%;
  display: inline-block;
}

</style>
