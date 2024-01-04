<template>
  <div id="searchFromBtn">
    <div class="from-item-btn" v-if="listType.name == 'dailyList'">
      <!-- @click="openEditerDaily('writeUp');setCookie('Fill_in_date', item, 7);" v-for="item in not_writeList.slice(0,1)" :key="item" {{item}}-->
      <el-button  class="button-normal complete-btn" size="mini" icon="el-icon-edit" plain @click="dropdownDropClick" v-for="item in not_writeList.slice(0,1)" :key="item">
        <span style="font-family:monospace;">补填</span>
        <!-- <i class="el-icon-arrow-down el-icon--right"></i> -->
      </el-button>
      <el-dropdown class="drop-btn" v-if="not_writeList.length && not_writeList.length>=1" trigger="click" ref="dropdownDrop">
        <span class="el-dropdown-link">
          <i class="el-icon-arrow-down el-icon--right"></i>
        </span>
        <el-dropdown-menu slot="dropdown"  class="btn-wrapper">
          <div style="overflow-y: scroll; max-height: 500px;">
            <el-dropdown-item  v-for="item in not_writeList" :key="item" command="item">  <el-button type="danger" size="mini" icon="el-icon-edit-outline" @click="openEditerDaily('writeUp');setCookie('Fill_in_date', item, 7);" plain>
              <span  style="font-family:monospace;">补填 {{item}}</span>
            </el-button><br></el-dropdown-item>
          </div>
        </el-dropdown-menu>
      </el-dropdown>
      <el-button size="mini" class="button-normal" icon="el-icon-upload2" @click="updateFile()" plain v-if="accountValue =='alfredyang'">日 报 导 入</el-button>
      <el-button type="primary" size="mini" icon="el-icon-plus" @click="openEditerDaily('write')">填 写 日 报</el-button>
    </div>
    <uploadFileVue :uploadFileProps="uploadFileProps" @reList="reList" v-if="uploadFileProps.dialogVisible"/>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
import uploadFileVue from '@/components/projectManage/uploadFile2.vue'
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
        // {
        //   value:"未审核",
        //   label:"未审核"
        // },
        // {
        //   value:"审核中",
        //   label:"审核中"
        // },
        {
          value:["未审核",'审核中'],
          label:"待审核"
        },
        {
          value:"审核通过",
          label:"审核通过"
        },
        {
          value:"审核不通过",
          label:"审核不通过"
        }
      ],
      searchs:{
        date:[],
        department:"",
        status:"",
        account:"",
        projects:""
      },
      projects2pre:'',
      searchs_bak:{
        date:[],
        department:"",
        status:"",
        account:""
      },
      departments:[],
      accounts:[],
      projects:[],
      projects2:[],
      members:[]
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

      },
      deep: true
    }
  },
  created() {
    this.getNowTime()
  },
  mounted() {
    this.accountValue = this.getCookieValue('account');

    // console.log('Account Value:', this.accountValue);

    this.$nextTick(()=>{
      this.searchs.status = this.auditStatus[0].value
      if(this.listType.name == 'dailyReview'){
        this.searchs.account = '全部'
      }else{
        this.searchs.account = Cookies.get("account")
        this.accounts.push(this.searchs.account)
      }

      this.getDepartments()
      let isSec =  this.isSecDepartments()
      if(this.func_reviewers_info){
        // 取消 默认选中部门
        // this.searchs.department = this.departments[0];
        if(this.listType.name == 'dailyReview'){
          if(!isSec){
            //
            if(this.func_reviewers_info.user_department.department == "rdvp"){
              this.members = JSON.parse(JSON.stringify(this.func_reviewers_info.departments[this.departments[0]].members))
            }else{
              this.members = JSON.parse(JSON.stringify(this.func_reviewers_info.departments[this.func_reviewers_info.user_department.department].members))
            }

            // this.members = JSON.parse(JSON.stringify(this.func_reviewers_info.departments[this.departments[0]].members))
          }
          this.members.unshift('全部')
        }else{
          this.members = [Cookies.get("account")]
        }

        this.projects = JSON.parse(JSON.stringify(this.func_reviewers_info.projects));
        this.projects2 = this.projects.filter(item => item.level == 2);

        this.projects = this.projects.filter(item => item.level == 1);
        console.log(this.projects,'this.projects');
        // 过滤

      }
      this.projects.unshift({projectkey: "全部",projectlead: ""})
      this.searchs.projects = "全部"
      this.searchs_bak = JSON.parse(JSON.stringify(this.searchs))
      this.$emit('setSearchInfo',JSON.parse(JSON.stringify(this.searchs)))
    })
  },
  methods:{
    getCookieValue(cookieName) {
      const cookies = document.cookie.split('; ');

      for (const cookie of cookies) {
        const [name, value] = cookie.split('=');
        if (name === cookieName) {
          return value;
        }
      }

      return null; // 如果找不到指定的Cookie，则返回null或其他默认值
    },
    dropdownDropClick() {
      //开启菜单
      this.$refs.dropdownDrop.show();
    },
    projectsChange(val){
      if (val =='售前项目') {

      }
    },
    changeDepartments(){
      this.members = JSON.parse(JSON.stringify(this.func_reviewers_info.departments[this.searchs.department].members))
      this.members.unshift('全部')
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
    isSecDepartments(){
      if(this.$route.path == '/dailyReport/dailyReview'){
        let arr = this.func_reviewers_info.roles.pre_sale_manager.filter((item)=>{
          return item == Cookies.get("account");
        })
        if(arr.length > 0){
          // this.departments = []
          return true
        }else{
          return false
        }
      }else{
        return false
      }
    },
    getDepartments(){
      if(this.func_reviewers_info.user_department.department == "rdvp"){
        for(let key in this.func_reviewers_info.departments){
          this.departments.push(key)
        }
      }else{
        // 打开限制 不局限于自身部门
        for(let key in this.func_reviewers_info.departments){
          if (key !=='研发中心') {
            this.departments.push(key)
          }
        }
        //this.departments.push(this.func_reviewers_info.user_department.department)
      }
    },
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

#searchFromBtn{
  .from-item-btn{
    // display: inline-block;
    // margin-right: 15px;
    padding: 5px 0;

    .el-button--primary {
      color: #fff;
      border-radius: 4px;
      background-color: #FF7900;
      border-color: #FF7900;
    }

    .button-normal:hover, .button-normal:active, .button-normal:focus {
      color: #FF7900;
      border-radius: 4px;
      border-color: #FF7900;
    }

    .complete-btn {
      width: 100px;
      padding: 7px 30px 7px 15px;
      margin-right: -14px;
    }

    .drop-btn {
      position: relative;
      left: -30px;
      top: 1px;
    }

    .complete-btn:hover + .drop-btn, .complete-btn:active + .drop-btn, .complete-btn:focus + .drop-btn {
      color: #FF7900;
      border-radius: 4px;
      border-color: #FF7900;
    }

  }



}
</style>
