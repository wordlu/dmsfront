<template>
  <div id="searchFrom">
    <div class="from">
      <span class="from-item">
        <b>日期：</b>
        <el-date-picker
          v-model="searchs.date"
          align="right"
          type="date"
          size="mini"
          placeholder="选择日期"
          :picker-options="pickerOptions">
        </el-date-picker>
      </span>
      <span class="from-item">
        <b>项目：</b>
        <el-select v-model="value" placeholder="请选择" size="mini">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </span>
      <span class="from-item">
        <b>部门：</b>
        <el-select v-model="searchs.department" placeholder="请选择" size="mini">
          <el-option
            v-for="item in func_reviewers_info.departments"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </span>
      <span class="from-item">
        <b>用户名称：</b>
        <el-select v-model="searchs.account" placeholder="请选择" size="mini">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </span>
      <span class="from-item">
        <b>审核状态：</b>
        <el-select v-model="searchs.status" placeholder="请选择" size="mini">
          <el-option
            v-for="item in auditStatus"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </span>
      <span class="from-item">
        <el-button type="primary" size="mini" icon="el-icon-search">
          搜索
        </el-button>
      </span>
      <span class="from-item">
        <el-button size="mini" @click="searchRefresh" icon="el-icon-refresh">重置</el-button>
      </span>
      
      <span class="from-item">
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="openEditerDaily" plain>新 增</el-button>
      </span>
      
    </div>
  </div>
</template>

<script>
import Cookies from 'js-cookie'

export default {
  data(){
    return {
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
      options: [],
      value: '',
      value2:'',
      auditState:"全部",
      auditStatus:[
        {
          value:"全部",
          label:"全部"
        },{
          value:"未审核",
          label:"未审核"
        },{
          value:"审核通过",
          label:"审核通过"
        },{
          value:"审核不通过",
          label:"审核不通过"
        }
      ],
      searchs:{
        date:"",
        department:"",
        status:"",
        account:""
      },
      searchs_bak:{
        date:"",
        department:"",
        status:"",
        account:""
      }
    }
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  watch:{
    func_reviewers_info: {
      handler: function () {
        this.searchs.department = this.func_reviewers_info?this.func_reviewers_info.user_department.department:""
        this.searchs_bak = JSON.parse(JSON.stringify(this.searchs))
      },
      deep: true
    }
  },
  created() {
    this.getNowTime()
    
  },
  mounted() {    
    this.searchs.status = this.auditStatus[0].value
    this.searchs.account = Cookies.get("account")
    this.searchs.department = this.func_reviewers_info?this.func_reviewers_info.user_department.department:""
    this.searchs_bak = JSON.parse(JSON.stringify(this.searchs))
    
  },
  methods:{
    searchRefresh(){
      this.searchs = JSON.parse(JSON.stringify(this.searchs_bak))
    },
    openEditerDaily(){
      this.$emit('openEditerDaily',true)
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
      this.searchs.date = defaultDate
    },
  }
}
</script>

<style lang="scss">
#searchFrom{
  .from-item{
    display: inline-block;
    margin-right: 15px;
    padding: 5px 0;
  }
}
</style>