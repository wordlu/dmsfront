<template>
  <div id="searchFrom">
    <div class="from">
      <div class="form-area">
        <span class="from-item">
          <b>工作流类型</b>
          <el-select v-model="searchs.flow" filterable placeholder="请选择" size="mini" @change="projectsChange();searchList()" >
            <el-option
              v-for="item in flowNames"
              :key="item.name"
              :label="item.cat"
              :value="item.name">
            </el-option>
          </el-select>
        </span>
        <span class="from-item" v-if="this.listType.name == 'dailyList'">
          <b>工作流状态</b>
          <el-select v-model="searchs.status" placeholder="请选择" size="mini" @change="changeStatus">
            <el-option
              v-for="item in auditStatus"
              :key="item.value"
              :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>
        </span>
      </div>
    </div>
    <uploadFileVue :uploadFileProps="uploadFileProps" @reList="reList" v-if="uploadFileProps.dialogVisible"/>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
import uploadFileVue from '@/components/projectManage/uploadFile2.vue'
import { func_user_projects } from '@/api/dailyReport'
export default {
  components:{
    uploadFileVue
  },
  props:{
    listType:Object,
    not_writeList:Array,
  },
  data(){
    return {
      uploadFileProps:{
        dialogVisible:false
      },
      flowNames: [],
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
      date:{
        startDate:'',
        endDate:''
      },
      options: [],
      value: '',
      value2:'',
      auditState:"全部",
      auditStatus:[
        {
          value:"全部",
          label:"全部"
        },
        {
          value:"审核中",
          label:"审核中"
        },
        {
          value:"审核通过",
          label:"审核通过"
        },
        {
          value:"已取消",
          label:"已取消"
        },
      ],
      searchs:{
        date:[],
        status:"",
        // account:"",
        flow:""
      },
      projects2pre:'',
      searchs_bak:{
        date:[],
        status:"",
        // account:"",
        flow:""
      },
      departments:[],
      accounts:[],
      projects:[],
      projects2:[],
      members:[]
    }
  },
  computed: {
  },
  watch:{
  },
  created() {
    this.getNowTime()
  },
  mounted() {
    this.$nextTick(()=>{

      if(this.listType.name == 'dailyReview'){
        // this.searchs.account = '全部'
        this.searchs.status = "未审核"
      }else{
        this.searchs.status = this.auditStatus[0].value
        // this.searchs.account = Cookies.get("account")
        this.accounts.push(this.searchs.account)
      }
      this.$api['findAll']('flow-templates').then(res=>{
        this.flowNames = res.data.filter(it => it.name !== 'flow-report-review')
        this.flowNames.unshift({name: '全部', cat: '全部'})
      })

      this.searchs.flow = "全部"
      this.searchs_bak = JSON.parse(JSON.stringify(this.searchs))
      this.$emit('setSearchInfo',JSON.parse(JSON.stringify(this.searchs)))
    })
  },
  methods:{
    uniqueFunc(arr, uniId) {
      const res = new Map();
      return arr.filter((item) => !res.has(item[uniId]) && res.set(item[uniId], 1));
    },
    projectsChange() {
      this.searchList()
    },
    projects2preChange() {
      this.searchList()
    },
    changeAccount() {
      this.searchList()
    },
    changeStatus() {
      this.searchList()
    },
    func_report_bulk_review(){
      // alert(1)
      this.$emit('func_report_bulk_review');
    },
    reList(){
      // this.getList()
      //
      this.searchList()

    },
    updateFile(){
      this.uploadFileProps.dialogVisible = true;
    },
    setCookie(name, value, days) {
      let expires = '';
      if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = '; expires=' + date.toUTCString();
      }
      document.cookie = name + '=' + encodeURIComponent(value) + expires + '; path=/';
    },
    searchList(){

      let data = JSON.parse(JSON.stringify(this.searchs));
      // if (this.searchs.projects =='售前项目'&&this.projects2pre) {
      //   data.projects = [this.searchs.projects,this.projects2pre]
      // }

      this.$emit('setSearchInfo',JSON.parse(JSON.stringify(data)))
    },
    //是否售前
    // isSecDepartments(){
    //   if(this.$route.path == '/dailyReport/dailyReview'){
    //     let arr = this.func_reviewers_info.roles.pre_sale_manager.filter((item)=>{
    //       return item == Cookies.get("account");
    //     })
    //     if(arr.length > 0){
    //       // this.departments = []
    //       return true
    //     }else{
    //       return false
    //     }
    //   }else{
    //     return false
    //   }
    // },
    // getDepartments(){
    //   if(this.func_reviewers_info.user_department.department == "rdvp"){
    //     for(let key in this.func_reviewers_info.departments){
    //       this.departments.push(key)
    //     }
    //   }else{
    //     // 打开限制 不局限于自身部门
    //     for(let key in this.func_reviewers_info.departments){
    //       if (key !=='研发中心') {
    //         this.departments.push(key)
    //       }
    //     }
    //   }
    // },
    searchRefresh(){
      this.searchs = JSON.parse(JSON.stringify(this.searchs_bak))
    },
    openEditerDaily(type){
      this.$emit('openEditerDaily',true,type)
    },
    getNowTime() {
      let now = new Date();
      let year = now.getFullYear(); //得到年份
      let month = now.getMonth(); //得到月份
      let date = now.getDate(); //得到日期
      month = month + 1;
      month = month.toString().padStart(2, "0");
      date = date.toString().padStart(2, "0");

      // 上月一号开始
        // 获取当前日期
      var currentDate = new Date();
      // 将日期设置为上个月
      currentDate.setMonth(currentDate.getMonth() - 1);
      // 将日期设置为1号
      currentDate.setDate(1);
      //endDate.setTime(currentDate) // 修改为上月1号开始
      let endDate = now.setTime(currentDate);

      // 原时间 30天
      // let endDate = now.setTime(now.getTime() - 3600 * 1000 * 24 * 30);
      let defaultDate = `${year}-${month}-${date}`;
      this.defaultDate = defaultDate

      this.searchs.date = [this.dateFormat('YYYY-mm-dd',endDate),defaultDate]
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

<style lang="scss">
.btn-wrapper {
  display: inline-block;
  margin: 5px;
}

#searchFrom{
  border-radius: 12px;
  background: #F9F9FB;
  padding: 12px;

  .form-area {
    display: flex;

    .from-item{
      // display: inline-block;
      display: flex;
      flex-direction: column;
      margin-right: 15px;
      padding: 5px 0;

       b {
        color: #8D91A5;
        font-size: 12px;
        margin-bottom: 4px;
       }
    }
  }

}
</style>
