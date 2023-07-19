<template>
  <div id="downData">
    <el-dialog
      title="请选择需要导出数据的时间范围"
      :visible.sync="downDataProps.dialogVisible"
      width="500px"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <div style="margin-bottom: 10px;" v-if="downDataProps.type == 'project'">
          <label style="width: 80px;display: inline-block;text-align: right;">项目：</label>
          <el-select v-model="project" size="mini" filterable placeholder="请选择">
            <el-option
              v-for="item in func_reviewers_info.projects"
              :key="item.projectkey"
              :label="item.projectkey"
              :value="item.projectkey">
            </el-option>
          </el-select>
        </div>
        <div style="margin-bottom: 10px;">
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
            :picker-options="pickerOptions">
          </el-date-picker>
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
import { func_report_export } from '@/api/dailyReport'
const { export_json_to_excel } = require('@/excel/Export2Excel');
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
      project:null,
      loading:false
    };
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  created(){
    this.project = this.func_reviewers_info.projects[0].projectkey
    if(this.downDataProps.type !== 'project'){
      this.defaultDate(30)
    }
    
  },
  methods: {
    download(){
      this.loading = true

      let options = {}
      if(this.down.start_date && this.down.start_date !== ''){
        options.start_date = this.down.start_date
        options.end_date = this.down.end_date
      }
      
      if(this.downDataProps.type == 'project'){
        options.projectkey = this.project
      }

      func_report_export(options).then(res=>{
        this.loading = false
        require.ensure([],() => {  
          let data = [];
          for(let i=0;i<res.data.length;i++){
            data.push(res.data[i].attributes)
          }
          export_json_to_excel({
            header:Object.keys(res.meta.excel_header[0]),
            data:this.formatJson(Object.keys(res.meta.excel_header[0]),data),
            filename:this.downDataProps.type == 'project'?`${options.projectkey} 项目日志`:`日志 ${this.value2[0]} 至 ${this.value2[1]}`
          })
        })
      }).catch(()=>{
        this.$message({
          message: '导出失败，请重新导出',
          type: 'warning'
        });
        this.loading = false
      })
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map(v => filterVal.map(j => {
        return v[j]
      }))
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    getChangeValue(val){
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

<style>

</style>