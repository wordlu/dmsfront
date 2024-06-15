<template>
  <div id="editerDaily">
    <el-dialog
      :visible.sync="reViewDailyProps.dialogVisible"
      width="85%"
      top="50px"
      :title="`${reViewDailyProps.row.account} - ${dateFormat('YYYY-mm-dd',reViewDailyProps.row.date)} 日报详情`"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :inline="true" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm" size="mini"
          v-loading="loading"
          element-loading-text="自动拉取日报"
          element-loading-spinner="el-icon-loading"
          element-loading-background="rgba(0, 0, 0, 0.8)">

          <div style="padding:7px 45px">
            <el-table
              :data="tableData"
              style="width: 100%"
              :default-sort = "{prop: 'date', order: 'descending'}"
              >
              <el-table-column
                type="index"
                label="序号"
                sortable
                fixed
                width="70">
              </el-table-column>
              <el-table-column
                label="项目"
                width="120">
                <template slot-scope="scope">
                  <span>{{ filterName(scope.row.projectkey) }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="任务"
                width="180">
                <template slot-scope="scope">
                  <span>{{ scope.row.summary }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="timeType"
                label="工时类型"
                width="180">
                <template slot-scope="scope">
                  {{ scope.row.worktype }}
                </template>
              </el-table-column>
              <el-table-column
                label="正常工时(小时)"
                width="180">
                <template slot-scope="scope">
                  {{ scope.row.normaltime }}
                </template>
              </el-table-column>
              <el-table-column
                prop="overtime"
                label="加班工时(小时)"
                width="180">
                <template slot-scope="scope">
                  {{ scope.row.overtime }}
                </template>
              </el-table-column>
              <el-table-column
                label="状态"
                width="120">
                <template slot-scope="scope">
                  <span>{{ scope.row.status }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="进展描述"
                width="350">
                <template slot-scope="scope">
                  {{ scope.row.comments }}
                </template>
              </el-table-column>
            </el-table>
          </div>

          <div class="submitForm">
            <el-button size="mini" type="primary" @click="backList">返回</el-button>
          </div>
        </el-form>
      </span>
    </el-dialog>
  </div>
</template>

<script>

import { getJiraTasks } from '@/api/dailyReport'
import Cookies from 'js-cookie'

export default {
  props:{
    reViewDailyProps:Object
  },
  data(){
    return{
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
        shortcuts: [{
          text: '今天',
          onClick(picker) {
            picker.$emit('pick', new Date());
          }
        }, {
          text: '昨天',
          onClick(picker) {
            const date = new Date();
            date.setTime(date.getTime() - 3600 * 1000 * 24);
            picker.$emit('pick', date);
          }
        }, {
          text: '一周前',
          onClick(picker) {
            const date = new Date();
            date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', date);
          }
        }]
      },
      options:{
        limit:10,
        offset:0
      },
      ruleForm: {
        name: '',
        region: '',
        date1: '',
        date2: '',
        delivery: false,
        type: [],
        resource: '',
        desc: '',
        department:""
      },
      rules: {
        name: [
          { required: true, message: '请输入活动名称', trigger: 'blur' },
          { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
        ],
        region: [
          { required: true, message: '请选择活动区域', trigger: 'change' }
        ],
        date1: [
          { type: 'date', required: true, message: '请选择日期', trigger: 'change' }
        ],
        type: [
          { type: 'array', required: true, message: '请至少选择一个活动性质', trigger: 'change' }
        ],
        resource: [
          { required: true, message: '请选择活动资源', trigger: 'change' }
        ],
        desc: [
          { required: true, message: '请填写活动形式', trigger: 'blur' }
        ]
      },
      tableData:[],
      currentPage: 1,
      loading: false,
      workTypes:[
        "项目管理","售前支持","需求分析","架构及详细设计","编码及实现","测试设计及执行","上线部署","验收与售后"
      ],
      taskStatus:[
        "待开始","进行中（正常）","进行中（延期）","已完成"
      ],
      projects1:[],
    }
  },
  computed: {
    // func_reviewers_info() {
    //   return this.$store.getters.func_reviewers_info
    // }
  },
  created(){
    this.getNowTime()
    this.getList()
    this.ruleForm.region = Cookies.get('account')
    this.ruleForm.department = this.func_reviewers_info.user_department.department
    this.$api['findAll']('projects',{level:1}).then(res=>{
        this.projects1 = res.data;
      })
  },
  methods:{
    filterName(projectkey){
      let arr =  this.func_reviewers_info.projects.filter(item=>{
        return item.projectkey == projectkey
      })

      if(arr.length>0){
        return arr[0].name
      }else{

        let arr2 = this.projects1.filter(item=>{
          return item.shortname == projectkey
        })
        if(arr2.length>0){
          return arr2[0].name
        }else{
          return projectkey
        }

      }
    },
    dateFormat(fmt, date) {
      let ret="";
      date = new Date(date);
      const opt = {
        'Y+': date.getFullYear().toString(),
        'm+': (date.getMonth() + 1).toString(),
        'd+': date.getDate().toString(),
        'H+': date.getHours().toString(),
        'M+': date.getMinutes().toString(),
        'S+': date.getSeconds().toString()
      }
      for (let k in opt) {
        ret = new RegExp('(' + k + ')').exec(fmt)
        if (ret) {
          fmt = fmt.replace(
            ret[1],
            ret[1].length == 1 ? opt[k] : opt[k].padStart(ret[1].length, '0')
          )
        }
      }
      return fmt
    },
    getNowTime() {
      var now = new Date();
      var year = now.getFullYear(); //得到年份
      var month = now.getMonth(); //得到月份
      var date = now.getDate(); //得到日期
      month = month + 1;
      month = month.toString().padStart(2, "0");
      date = date.toString().padStart(2, "0");
      var defaultDate = `${year}-${month}-${date}`;
      this.defaultDate = defaultDate
      this.ruleForm.date1 = defaultDate
    },
    backList(){
      this.reViewDailyProps.dialogVisible = false;
    },
    getList(){
      this.$api['findAll'](`tasks`,{
        report:this.reViewDailyProps.row.id
      }).then(res=>{
        this.tableData = res.data;
      })

    },
    handleClose(){
      this.reViewDailyProps.dialogVisible = false;
    },
    formatter(row, column) {
      return row.address;
    },
    closeDialog(){
      this.reViewDailyProps.dialogVisible = false;
    }
  }
}
</script>

<style lang="scss">
#editerDaily{
  .el-form-item__label{
    width: 60px !important;
  }
  .submitForm{
    width: 100%;
    display: flex;
    justify-content: right;
  }
}

</style>
