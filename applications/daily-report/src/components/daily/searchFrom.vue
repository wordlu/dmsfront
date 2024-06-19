<template>
  <div id="searchFrom">
    <div class="from">
      <div class="form-area">
        <span class="from-item">
          <b>项目</b>
          <el-select v-model="searchs.projects" filterable placeholder="请选择" size="mini" @change="projectsChange();searchList()" >
            <el-option
              v-for="item in projects"
              :key="item.projectkey"
              :label="item.name"
              :value="item.projectkey">
            </el-option>
          </el-select>
        </span>
        <span class="from-item" v-if="this.listType.name == 'dailyReview'">
          <b>项目成员</b>
          <el-select v-model="searchs.account" filterable placeholder="请选择" size="mini"  @change="changeAccount" :disabled="this.listType.name !== 'dailyReview'" >
            <el-option
              v-for="item in members"
              :key="item.name"
              :label="item.cn_name"
              :value="item.name">
            </el-option>
          </el-select>
        </span>
        <span class="from-item" v-if="this.listType.name == 'dailyList'">
          <b>审核状态</b>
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
          value:"待提交",
          label:"待提交"
        },
        {
          value:"审核中",
          label:"审核中"
        },
        {
          value:"审核通过",
          label:"审核通过"
        },
      ],
      searchs:{
        date:[],
        status:"",
        // account:"",
        projects:""
      },
      projects2pre:'',
      searchs_bak:{
        date:[],
        status:"",
        // account:"",
        projects:""
      },
      departments:[],
      accounts:[],
      projects:[],
      projects2:[],
      members:[]
    }
  },
  computed: {
    // func_reviewers_info() {
    //   return this.$store.getters.func_reviewers_info
    // }
  },
  watch:{
    'searchs.projects': function(newValue, oldValue) {
      const foundObject = this.projects.find(obj => obj.projectkey === newValue);
      const params2 = {
        'filter[projectkey]': newValue,
        'filter[user-isdeleted]': false,
      }
      this.$api['findAll']('user-projects', params2).then(res=>{
        this.members = res.data.map(it => {
          const item = {
            name: it['user-account'],
            cn_name: it['user-name']
          }
          return item
        })
        this.members.unshift({ "name": "全部", "cn_name": "全部" })
        this.searchs.account = '全部'
      })
      
    }
  },
  created() {
    this.getNowTime()
  },
  mounted() {
    this.$nextTick(()=>{

      if(this.listType.name == 'dailyReview'){
        // this.searchs.account = '全部'
        this.searchs.status = "审核中"
      }else{
        this.searchs.status = this.auditStatus[0].value
        // this.searchs.account = Cookies.get("account")
        this.accounts.push(this.searchs.account)
      }

      //@wodelu
      // this.getDepartments()
      // let isSec =  this.isSecDepartments()
      // this.projects = JSON.parse(JSON.stringify(this.func_reviewers_info.projects));
      // this.projects2 = this.projects.filter(item => item.level == 2);
      // func_user_projects({
      //   'dailytype':  this.listType.name
      // }).then((res)=>{
      //   this.projects = res.data;
      //   if(this.listType.name == 'dailyReview'){
      //     const arr = res.data.map(it => it.users).flat()
      //     const mergedAndUniqueArray = this.uniqueFunc(arr, 'name')
      //     this.members = mergedAndUniqueArray
      //   }

      //   let members = this.members

      //   this.projects.unshift({projectkey: "全部",projectlead: "",'users':members})
      // })

      const params2 = {
        'filter[level]': 2,
        'filter[status]': '实施',
      }
      this.$api['findAll']('user-projects', params2).then(res=>{
        this.projects2 = res.data;
      })

      const params1 = {
        'filter[level]': 1,
        'filter[status]': '实施',
        'filter[user-account]': Cookies.get("account")
      }
      this.$api['findAll']('user-projects', params1).then(res=>{
        this.projects = res.data;
        if(this.listType.name == 'dailyReview'){
          const arr = res.data.map(it => it.users).flat()
          const mergedAndUniqueArray = this.uniqueFunc(arr, 'name')
          this.members = mergedAndUniqueArray
        }

        let members = this.members

        this.projects.unshift({projectkey: "全部",projectlead: "",'users':members})
      })

      this.searchs.projects = "全部"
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
      if (this.searchs.projects =='售前项目'&&this.projects2pre) {
        data.projects = [this.searchs.projects,this.projects2pre]
      }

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
