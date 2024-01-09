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
        <!-- 隐藏售前项目搜索 -->
        <span class="from-item"  v-if="false&&searchs.projects =='售前项目'">
          <b>售前项目</b>
          <el-select v-model="projects2pre" filterable placeholder="请选择" size="mini" clearable  @change="projects2preChange">
            <el-option
              v-for="item in projects2"
              :key="item.projectkey"
              :label="item.name"
              :value="item.projectkey"
              >
            </el-option>
          </el-select>
        </span>
        <!-- <span class="from-item">
          <b>部门</b>

          <el-select v-model="searchs.department" filterable placeholder="请选择" size="mini" clearable @change="changeDepartments();searchList()" :disabled="this.listType.name !== 'dailyReview'">
            <el-option
              v-for="item in departments"
              :key="item"
              :label="item"
              :value="item">
            </el-option>
          </el-select>
        </span> -->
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
        <span class="from-item">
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
        <!-- <span class="from-item">
          <el-button @click="searchList" type="primary" size="mini" icon="el-icon-search">
            搜索
          </el-button>
        </span>
        <span class="from-item">
          <el-button size="mini" @click="searchRefresh" icon="el-icon-refresh">搜索重置</el-button>
        </span> -->
        <!-- <el-button v-if="listType.name == 'dailyReview'" style="width: auto;" @click="func_report_bulk_review()" type="primary" size="mini" icon="el-icon-search">
      批量审核通过
      </el-button> -->
      </div>
      <!-- <div>
        <span class="from-item" v-if="listType.name == 'dailyList'">
          <el-button type="primary" size="mini" icon="el-icon-edit" @click="openEditerDaily('write')" plain>填 写 日 报</el-button>
          <el-button type="primary" size="mini" icon="el-icon-upload" @click="updateFile()" plain>日 报 导 入</el-button>
          <el-button v-for="item in not_writeList.slice(0,1)" :key="item" type="danger" size="mini" icon="el-icon-edit-outline" @click="openEditerDaily('writeUp');setCookie('Fill_in_date', item, 7);" plain>
            <span style="font-family:monospace;">  补填 {{item}}</span>
          </el-button>
          <el-dropdown v-if="not_writeList.length && not_writeList.length>1">
            <span class="el-dropdown-link">
              <i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown"  class="btn-wrapper">
              <div >
                <el-dropdown-item  v-for="item in not_writeList.slice(1,6)" :key="item" command="item">  <el-button type="danger" size="mini" icon="el-icon-edit-outline" @click="openEditerDaily('writeUp');setCookie('Fill_in_date', item, 7);" plain>
                  <span  style="font-family:monospace;">  补填 {{item}}</span>
                </el-button><br></el-dropdown-item>
              </div>
            </el-dropdown-menu>
          </el-dropdown>
        </span>
      </div> -->
    </div>
    <uploadFileVue :uploadFileProps="uploadFileProps" @reList="reList" v-if="uploadFileProps.dialogVisible"/>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
import uploadFileVue from '@/components/projectManage/uploadFile2.vue'
//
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
    },
    'searchs.projects': function(newValue, oldValue) {

      // this.members = newValue.users
      // this.members.unshift({ "name": "全部", "cn_name": "全部" })

      const foundObject = this.projects.find(obj => obj.projectkey === newValue);
      console.log(foundObject,'foundObject');
      this.members = [...foundObject.users]
      this.members.unshift({ "name": "全部", "cn_name": "全部" })
      this.searchs.account = '全部'

      // todo  随着项目变更人员
      console.log(newValue, oldValue);

      // 在这里执行你想要的操作
    }
  },
  created() {
    this.getNowTime()
  },
  mounted() {
    this.$nextTick(()=>{


      if(this.listType.name == 'dailyReview'){
        this.searchs.account = '全部'
        this.searchs.status = this.auditStatus[1].value
      }else{
        this.searchs.status = this.auditStatus[0].value
        this.searchs.account = Cookies.get("account")
        this.accounts.push(this.searchs.account)
      }

      this.getDepartments()
      let isSec =  this.isSecDepartments()
      if(this.func_reviewers_info){
        // 取消 默认选中部门
        // this.searchs.department = this.departments[0];
        // if(this.listType.name == 'dailyReview'){
        //   if(!isSec){
        //     //
        //     if(this.func_reviewers_info.user_department.department == "rdvp"){
        //       this.members = JSON.parse(JSON.stringify(this.func_reviewers_info.departments[this.departments[0]].members))
        //     }else{
        //       this.members = JSON.parse(JSON.stringify(this.func_reviewers_info.departments[this.func_reviewers_info.user_department.department].members))
        //     }

        //     // this.members = JSON.parse(JSON.stringify(this.func_reviewers_info.departments[this.departments[0]].members))
        //   }
        //   this.members.unshift('全部')
        // }else{
        //   this.members = [Cookies.get("account")]
        // }
        // console.log(this.members,'this.members');
        // 日
        this.projects = JSON.parse(JSON.stringify(this.func_reviewers_info.projects));
        this.projects2 = this.projects.filter(item => item.level == 2);


        func_user_projects({
          'dailytype':  this.listType.name
        }).then((res)=>{
          console.log(res.data,'对比',JSON.parse(JSON.stringify(this.func_reviewers_info.projects)));
          this.projects = res.data;
          // return
          // if (this.listType.name !== 'dailyReview') {
          //   this.projects = res.data;
          // }else{
          //   this.projects = this.projects.filter(item => item.level == 1);
          // }
          if(this.listType.name == 'dailyReview'){
            // let mergedAndUniqueArray = [...new Set(res.data.flatMap(obj => obj.users))];
            const arr = res.data.map(it => it.users).flat()
            const mergedAndUniqueArray = this.uniqueFunc(arr, 'name')
            this.members = mergedAndUniqueArray
          }


          // this.members.unshift({ "name": "全部", "cn_name": "全部" })
          let members = this.members

          this.projects.unshift({projectkey: "全部",projectlead: "",'users':members})

          //

          //

          // this.projects2 = this.projects.filter(item => item.level == 2);

          // this.projects = this.projects.filter(item => item.level == 1);
        })

        console.log(this.projects,'this.projects');
        // 过滤

      }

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
    changeDepartments(){
      if (this.searchs.department) {
        this.members = JSON.parse(JSON.stringify(this.func_reviewers_info.departments[this.searchs.department].members))
        this.members.unshift('全部')
      }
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
