<template>
  <div id="downData">
    <el-dialog
      title="项目人员借调导出"
      :visible.sync="downDataProps.dialogVisible"
      width="500px"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <span class="prange">导出数据时间范围</span>

        <div style="margin-bottom: 10px;margin-top: 10px;">
          <label style="width: 80px;display: inline-block;text-align: right;">起止日期：</label>
          <el-date-picker
            v-model="value2"
            type="daterange"
            align="right"
            unlink-panels
            size="mini"
            @change="getChangeValue(value2)"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
            :picker-options="pickerOptions"
            :clearable="false">
          </el-date-picker>
        </div>
        <span class="prange">请导出数据人员范围</span>
        <div style="margin-top: 20px; margin-left: 20px;">
          <el-radio v-model="issecond" :label="true">借调人员导出</el-radio>
          <el-radio v-model="issecond" :label="false">全部人员导出</el-radio>
        </div>
        <span style="font-size: 12px;color: red;margin-left: 80px;" v-if="downDataProps.type == 'project'">* 不选择起止时间: 默认导出全部数据</span>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="downDataProps.dialogVisible = false">取 消</el-button>
        <el-button size="mini" type="primary" @click="download" :loading="loading">确 认 导 出</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
// import { func_report_export,func_report_department_export,func_report_presale_export,func_reviewers} from '@/api/dailyReport'
import { func_projectuserlog_export  } from '@/api/dailyReport'
const { export_json_to_excel } = require('@/excel/Export2Excel');
import jsCookie from 'js-cookie'
export default {
  props:{
    downDataProps:{
      type:Object
    }
  },
  data() {
    return {
      down:{
        start_date:null,
        end_date:null
      },
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      value2:[],
      issecond:true,
      project:'',
      department:'数据解决方案',
      // departmentsList:['数据解决方案', '场端智能感知解决方案', '车端智能感知解决方案', '售前部门'],
      departmentsList:[{nme:'数据解决方案'},{nme:'场端智能感知解决方案'},{nme:'车端智能感知解决方案'},{nme:'售前部门'}],

      loading:false
    };
  },
  computed: {
    func_reviewers_info() {
      console.log(this.$store.getters.func_reviewers_info,'this.$store.getters.func_reviewers_info');
      return this.$store.getters.func_reviewers_info
    }
  },
  created(){
    if (this.downDataProps.type == 'project') {
      this.project = this.func_reviewers_info.projects[0].projectkey
    }

    if(this.downDataProps.type !== 'project'){
      this.defaultDate(30)
    }
  },
  mounted () {
    console.log(this.downDataProps,'downDataProps');
    console.log(this.departmentsList);
  },
  methods: {
    getCookie(name) {
      const cookieName = encodeURIComponent(name) + '=';
      const cookieArray = document.cookie.split(';');

      for (let i = 0; i < cookieArray.length; i++) {
        let cookie = cookieArray[i].trim();
        if (cookie.indexOf(cookieName) === 0) {
          return decodeURIComponent(cookie.substring(cookieName.length));
        }
      }

      return null; // 未找到对应的 Cookie
    },
    getCurrentTime() {
      const currentDate = new Date();
      const year = currentDate.getFullYear(); // 获取年份
      const month = (currentDate.getMonth() + 1).toString().padStart(2, '0'); // 获取月份，并确保是两位数
      const day = currentDate.getDate().toString().padStart(2, '0'); // 获取日期，并确保是两位数
      const hours = currentDate.getHours().toString().padStart(2, '0'); // 获取小时，并确保是两位数
      const minutes = currentDate.getMinutes().toString().padStart(2, '0'); // 获取分钟，并确保是两位数
      const seconds = currentDate.getSeconds().toString().padStart(2, '0'); // 获取秒钟，并确保是两位数
      const milliseconds = currentDate.getMilliseconds().toString().padStart(3, '0'); // 获取毫秒，并确保是三位数

      const currentDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
      return currentDateTime;
    },
    download(){
      let options
      if (this.value2) {
        options = {
        start_date:this.value2[0],
        end_date:this.value2[1]
      }
      }else{
        options ={}
      }
      if (!options.issecond) {
        options.issecond = this.issecond
      }

      // if(this.down.start_date && this.down.start_date !== ''){
      //   options.start_date = this.down.start_date
      //   options.end_date = this.down.end_date
      // }

      this.loading = true
      const account = jsCookie.get('account')
      options.account = account
      func_projectuserlog_export(options)
      .then(res=>{
        this.loading = false
        console.log(res.data,'data');
        if(res.data[1]&&res.data[1].length > 0){
          export_json_to_excel({
            header:res.data[0],
            data:res.data.slice(1),
            filename: options.start_date+options.end_date+`人员借调导出`+this.getCurrentTime()
          })
          this.downDataProps.dialogVisible = false
        }else{
          this.$notify({
            title: '警告',
            message: '列表中没有可导出的项目',
            type: 'warning'
          });
        }
      }).catch(err=>{
        this.loading = false
      })





    },
    formatJson(filterVal, jsonData) {
      return jsonData.map(v => filterVal.map(j => {
        return v[j]
      }))
    },
    handleClose(done) {
      done();
      // this.$confirm('确认关闭？')
      //   .then(_ => {
      //     done();
      //   })
      //   .catch(_ => {});
    },
    getChangeValue(val){
      console.log(val,'时间');
      this.down.start_date = [val[0]]
      this.down.end_date = [val[1]]
    },
    defaultDate(day){

      const end = new Date();
      const start = new Date();
      start.setTime(start.getTime() - 3600 * 1000 * 24 * day);
      this.value2 = [this.dateFormat('YYYY-mm-dd',start),this.dateFormat('YYYY-mm-dd',end)]
      this.down = {
        start_date:this.value2[0],
        end_date:this.value2[1]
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
  }
}
</script>

<style lang="scss" scoped>
  .el-dialog{
    border-radius: 12px;
  }
.prange{
font-family: PingFang SC;
font-size: 14px;
font-weight: 400;
line-height: 22px;
letter-spacing: 0em;
text-align: left;
margin-bottom: 10px;

color: rgba(90, 94, 114, 1);
}

</style>
<style lang="scss" scoped>
//修改单选的颜色
/deep/ {
  .el-radio {
    //添加边框
    // border: 1px solid rgb(207, 204, 204);
    //选中时边框的颜色
    &.is-checked {
      // border: 1px solid rgba(255, 121, 0, 1) !important;
    }
    //鼠标滑过改变字体和小圆圈边框的样式
    &:hover {
      border-color: rgba(255, 121, 0, 1) !important;
      color: rgba(255, 121, 0, 1) !important;
      //鼠标滑过时小圆点边框显示
      .el-radio__inner {
        border-color: rgba(255, 121, 0, 1);
      }
    }
    .el-radio__input {
      margin-bottom: px(5);
      //选中时的样式
      &.is-checked {
        .el-radio__inner {
          //选中时小圆圈的的颜色
          background-color: rgba(255, 121, 0, 1);
          border-color: rgba(255, 121, 0, 1);
        }
        + .el-radio__label {
          //选中时字体的颜色
          color: rgba(255, 121, 0, 1) !important;
        }
      }
      .el-radio__inner {
        // 鼠标滑过小圆点时的样式
        &:hover {
          border-color: rgba(255, 121, 0, 1);
        }
      }
    }
  }
}
</style>
