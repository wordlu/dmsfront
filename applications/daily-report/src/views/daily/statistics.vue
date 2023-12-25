<template>
  <div id="statisticsD3">
    <el-card class="box-card" style="margin-bottom:5px" shadow="never">
      <div slot="header" class="date-picker clearfix-card">
        <div class="statistics-title left-area">
          <span class="title">日报统计</span>
        </div>
        <div class="form-area">
          <!-- 项目统计 -->
          <label class="label-title" v-if="tabPositionPage == 'projectlead'">
            项目选择
          </label>
          <el-select v-model="project" @change="setprojectKey(project)" size="mini" v-if="tabPositionPage == 'projectlead'" filterable placeholder="请选择项目">
            <el-option-group
              label="进行中">
              <el-option
                v-for="item in projects.filter(item => item.status == '进行中' && item.name!=='研发中心数据管理事务项目')"
                :key="item.projectkey"
                :label="item.name"
                :value="item.name">
              </el-option>
            </el-option-group>
            <el-option-group
              label="延期">
              <el-option
                v-for="item in projects.filter((item)=>{return item.status == '延期'})"
                :key="item.projectkey"
                :label="item.name"
                :value="item.name">
              </el-option>
            </el-option-group>
            <el-option-group
              label="暂停">
              <el-option
                v-for="item in projects.filter((item)=>{return item.status == '暂停'})"
                :key="item.projectkey"
                :label="item.name"
                :value="item.name">
              </el-option>
            </el-option-group>
            <el-option-group
              label="已关闭">
              <el-option
                v-for="item in projects.filter((item)=>{return item.status == '已关闭'})"
                :key="item.projectkey"
                :label="item.name"
                :value="item.name">
              </el-option>
            </el-option-group>
          </el-select>

          <div v-if="tabPositionPage == 'projectlead'">
            <el-button  class="button-normal complete-btn" size="mini" icon="el-icon-download" plain @click="dropdownDropClick">
              <span style="font-family:monospace;">导出</span>
              <!-- <i class="el-icon-arrow-down el-icon--right"></i> -->
            </el-button>
            <el-dropdown class="drop-btn" trigger="click" ref="dropdownDrop" @command="(val) => downData(val)">
              <span class="el-dropdown-link">
                <i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown"  class="btn-wrapper">
                <div >
                  <el-dropdown-item  command="project">项目数据导出</el-dropdown-item>
                  <el-dropdown-item  command="pre">售前项目数据导出</el-dropdown-item>
                </div>
              </el-dropdown-menu>
            </el-dropdown>
            <!-- <el-button @click="downData('project')" style="margin-left: 10px;" size="mini" type="primary">项目数据导出<i class="el-icon-download el-icon--right"></i></el-button> -->
            <!-- 售前项目导出 -->
            <!-- <el-button @click="downData('pre')" style="margin-left: 10px;" size="mini" type="primary">售前项目数据导出<i class="el-icon-download el-icon--right"></i></el-button> -->
          </div>

          <!-- 部门统计 -->
          <label class="label-title" v-if="tabPositionPage == 'department_leader'">
            部门选择
          </label>
          <el-select v-model="departmentVal" @change="setprojectKey1(departmentVal)" size="mini" v-if="tabPositionPage == 'department_leader'" filterable placeholder="请选择部门">
            <el-option
              v-for="item in projects"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>

          <div v-if="tabPositionPage == 'department_leader'">
            <el-button  class="button-normal complete-btn" size="mini" icon="el-icon-download" plain @click="dropdownDropClick">
              <span style="font-family:monospace;">导出</span>
              <!-- <i class="el-icon-arrow-down el-icon--right"></i> -->
            </el-button>
            <el-dropdown class="drop-btn" trigger="click" ref="dropdownDrop" @command="(val) => downData(val)">
              <span class="el-dropdown-link">
                <i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown"  class="btn-wrapper">
                <div >
                  <el-dropdown-item  command='department'>部门数据导出</el-dropdown-item>
                </div>
              </el-dropdown-menu>
            </el-dropdown>

          </div>

          

          <!-- BU统计 -->
          <!-- <label class="label-title" v-if="tabPositionPage == 'rdvp'">
            BU选择
          </label>
          <el-select v-model="BUVal" size="mini" v-if="tabPositionPage == 'rdvp'" filterable placeholder="请选择部门">
            <el-option
              v-for="item in BUArray"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select> -->

          <div v-if="tabPositionPage == 'rdvp'">
            <el-button  class="button-normal complete-btn" size="mini" icon="el-icon-download" plain @click="dropdownDropClick">
              <span style="font-family:monospace;">导出</span>
              <!-- <i class="el-icon-arrow-down el-icon--right"></i> -->
            </el-button>
            <el-dropdown class="drop-btn" trigger="click" ref="dropdownDrop" @command="(val) => downData(val)">
              <span class="el-dropdown-link">
                <i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown"  class="btn-wrapper">
                <div >
                  <el-dropdown-item  command='all'>数据导出</el-dropdown-item>
                </div>
              </el-dropdown-menu>
            </el-dropdown>

          </div>

          <!-- <div v-if="tabPositionPage == 'rdvp'">
            <el-button @click="downData('all')" style="margin-left: 10px;" size="mini" type="primary">数据导出<i class="el-icon-download el-icon--right"></i></el-button>
          </div> -->
        </div>
      </div>
    </el-card>
    <el-tabs type="border-card" v-model="tabPositionPage" style="overflow: auto;">
      <el-tab-pane name="projectlead" v-if="isProjectlead">
        <span slot="label"><i class="el-icon-tickets"></i> 项目统计</span>
        <projectVue :search="search" :activeProject="project" :projectKey="projectKey" @setProjects="getProjects" v-if="tabPositionPage == 'projectlead'"/>
      </el-tab-pane>
      <el-tab-pane name="department_leader" v-if="isDepartment_leader">
        <span slot="label"><i class="el-icon-help"></i> 部门统计</span>
        <department :search="search" :departmentVal="departmentVal" :activeProject="project" :projectKey="projectKey" :tabPosition="tabPosition" @setProjects="getProjects" v-if="tabPositionPage == 'department_leader'"/>
      </el-tab-pane>
      <el-tab-pane name="rdvp" v-if="rdvp">
        <span slot="label"><i class="el-icon-tickets"></i> BU统计</span>
        <RDCenterVue :search="search" :BUVal="BUVal" :activeProject="project" :projectKey="projectKey" @setProjects="getProjects" v-if="tabPositionPage == 'rdvp'"/>
      </el-tab-pane>
    </el-tabs>

    <downDataVue :downDataProps="downDataProps" :BUVal="BUVal" :currentProjectKey="projectKey" :projects="projects" v-if="downDataProps.dialogVisible"/>
  </div>
</template>

<script>
// import personalVue from '@/components/dailyStatistics/personal.vue'
// import projectVue from '@/components/dailyStatistics/project.vue';
// import department from '@/components/dailyStatistics/department.vue';
// import RDCenterVue from '@/components/dailyStatistics/RDCenter.vue';
import downDataVue from '@/components/daily/downData.vue'

import projectVue from '@/components/dailyStatisticsD3/project'
import department from '@/components/dailyStatisticsD3/department';
import RDCenterVue from '@/components/dailyStatisticsD3/RDCenter'
import { func_users_bu, func_user_projects } from '@/api/dailyReport'

import Cookies from 'js-cookie'
export default {
  components:{
    // personalVue,
    projectVue,
    department,
    RDCenterVue,
    downDataVue,
  },
  data(){
    return{
      tabPosition:"最近一月",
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
      value2: [],
      search:{
        stat_type:'projectlead',
        start_date:null,
        end_date:null
      },
      projects:[],
      project:'',
      projectKey:'',
      tabPositionPage:'projectlead',
      isProjectlead:false,
      isDepartment_leader:false,
      rdvp:false,
      clickIdx:1,
      downDataProps:{
        dialogVisible: false
      },
      projectOptions:{
        level:1
      },
      activeProject:'',
      departmentVal: '',
      BUArray: [],
      BUVal: ''
    }
  },
  watch:{
    async tabPositionPage(newV){
      if(newV == 'projectlead'){
        await this.getProjects()
      }
      if (this.projects[0]) {
        this.project = this.projects[0].name
        this.projectKey = this.projects[0].projectkey
      }
      this.search.stat_type = newV
    }
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  created(){
    this.getProjects()
    this.defaultDate(30)
    if(this.func_reviewers_info.user_department.leader ==  Cookies.get("account")){
      this.isProjectlead = true
      this.isDepartment_leader = true
    }

    if(this.filterRdvp()){
      this.isProjectlead = true
      this.isDepartment_leader = true
      this.rdvp = true
      this.getBUData()
    }

    for(let i=0;i<this.func_reviewers_info.projects.length;i++){
      if(this.func_reviewers_info.projects[i].projectlead == Cookies.get("account")){
        this.isProjectlead = true
      }
    }

    if (this.isDepartment_leader === true) {
      this.tabPositionPage = 'department_leader'
    }
  },
  methods:{
    getBUData() {
      func_users_bu().then(res=>{
        this.BUVal = res.data ? res.data.structureid : ''
      })
      // let options={
      //   'filter[level]': 1
      // }
      // this.$api['findAll']('structures',options).then(async res=>{
      //   this.BUArray = res.data
      //   this.BUVal = res.data[0] ? res.data[0]['id'] : ''
      // })
    },
    dropdownDropClick() {
      //开启菜单
      this.$refs.dropdownDrop.show();
    },
    setprojectKey(val){
      this.projects.forEach(item => {
        if(item.name == this.project){
          this.projectKey = item.projectkey;
        }
      });
      // 将当前筛选的项目字段传递到导出数据时间范围页面，用户不需要重新选择项目
      this.downDataProps.project = this.projectKey
    },
    setprojectKey1(val) {
      this.projectKey = val
      this.downDataProps.project = val
    },
    filterRdvp(){
      let arr = this.func_reviewers_info.rdvp.filter((item)=>{
        return item == Cookies.get("account")
      })
      if(arr.length > 0){
        return true
      }else{
        return false
      }
    },
    downData(type){
      this.downDataProps.dialogVisible = true;
      this.downDataProps.type = type
    },
    getChangeValue(val){
      this.search.start_date = [val[0]]
      this.search.end_date = [val[1]]
    },
    getProjects(e){
      func_user_projects({
          'dailytype':  'dailyStatistics'
      }).then(res=>{
        if(this.tabPositionPage == 'projectlead'){
          // 项目
          // let arr = this.func_reviewers_info.projects.filter(item => item.level == 1 && item.name!=='研发中心数据管理事务项目')
          this.projects = res.data.projects
          this.projects.forEach(it => it.projectkey = it.shortname)
          this.projectKey = this.projects[0].projectkey
          this.project = this.projects[0].name
          this.setprojectKey(this.project)
        }else{
          // 部门
          this.projects = res.data.departments.filter(it => it.level === 2)
          this.project = this.projects[0]['id']
          this.projectKey = this.project
          this.departmentVal = this.project
          this.setprojectKey1(this.project)
        }
      })
      // if(this.tabPositionPage == 'projectlead'){
      //   // 项目
      //   let arr = this.func_reviewers_info.projects.filter(item => item.level == 1 && item.name!=='研发中心数据管理事务项目')

      //   this.projects = arr

      //   this.projectKey = this.projects[0].projectkey
      //   this.project = this.projects[0].name
      // }else{
      //   // 部门
      //   this.projects = e
      //   this.project = this.projects[0]['id']
      //   this.departmentVal = this.project
      // }
    },
    defaultDate(day){
      if(this.clickIdx == 1){
        const end = new Date();
        const start = new Date();
        // start.setTime(start.getTime() - 3600 * 1000 * 24 * day); //30天前

        // 获取当前日期
        var currentDate = new Date();
        // 将日期设置为上个月
        // currentDate.setMonth(currentDate.getMonth() - 1);
        // 将日期设置为1号
        currentDate.setDate(1);
        start.setTime(currentDate) // 修改为上月1号开始


        this.value2 = [this.dateFormat('YYYY-mm-dd',start),this.dateFormat('YYYY-mm-dd',end)]
        this.search = {
          stat_type:this.tabPositionPage,
          start_date:this.value2[0],
          end_date:this.value2[1]
        }
        this.clickIdx = 0
      }else{
        this.clickIdx++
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

<style lang="scss">
.el-dropdown-menu__item:not(.is-disabled):hover, .el-dropdown-menu__item:focus {
  background-color: #FFF1E5;
  color: #FF7900;
}
#statisticsD3{
  padding: 10px;
  width: 100%;
  height: calc(100vh - 85px);
  font-size: 14px;
  background-color: #fff;

  .el-card__body {
    padding: 6px;
  }

  .el-tabs--border-card {
    border: none;
    box-shadow: none;
  }

  .el-tabs--border-card>.el-tabs__header {
    background-color: #fff;
    border-bottom: 1px solid #F3F4F7;
  }

  .el-tabs--border-card>.el-tabs__header .el-tabs__item.is-active {
    color: #2D2F39;
    background-color: #fff;
    border-right-color: #FFF;
    border-left-color: #FFF;
    border-bottom: 1PX solid #FF7900;
    font-weight: bold;
  }

  .el-tabs--border-card>.el-tabs__header .el-tabs__item:hover {
    font-weight: bold;
    color: #2D2F39;
  }

  .el-card {
    width: 100%;
    border: none;

    .el-card__header {
      padding: 8px 20px;
      border: none;

      .clearfix-card {
        display: flex;
        justify-content: space-between;
        // flex-direction: column;
        align-items: center;

        .left-area {
          display: flex;
          align-items: center;
        }

        .title {
          font-family: Poppins;
          font-style: normal;
          font-weight: 600;
          // font-size: 16px;
          font-size: 28px;
          line-height: 40px;
          color: #2d2f39;
          margin-left: 12px;
        }

        .icon-title {
          width: 28px;
          height: 28px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #ff7900;
          color: aliceblue;
          border-radius: 5px;
          font-size: 16px;
        }
      }
    }
  }

  .date-picker{
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .shu{
      height: 15px;
      width: 2px;
      background: #808083;
      margin: 0 20px 0 25px;
      border-radius: 1px;
    }
    // justify-content: space-between;
    .el-radio-group{
      margin-left: 10px;
      margin-bottom: 0px!important;
    }
  }
  .el-tabs{
    width: 100%;
    height: calc(100% - 70px);
    display: flex;
    flex-direction: column;
    .el-tabs__content{
      height: 100%;
      overflow: auto;
      .el-tab-pane{
        width: 100%;
        height: 100%;
      }
    }
  }

  .statistics-title{
    display: flex;
    align-items: center;
    // .title{
    //   font-family: Poppins;
    //   font-style: normal;
    //   font-weight: 600;
    //   font-size: 16px;
    //   line-height: 40px;
    //   color: #2d2f39;
    //   margin-left: 12px;
    // }
    .icon-title{
      width: 28px;
      height: 28px;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #ff7900;
      color: aliceblue;
      border-radius: 5px;
      font-size: 16px;
    }
  }

  .form-area {
    display: flex;

    .label-title {
      margin:0px 6px;
      line-height: 31px;
      font-weight: normal;
      color: #8D91A5;
      font-size: 14px;
    }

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
      // margin-right: -14px;
      margin-left: 10px;
    }

    .drop-btn {
      position: relative;
      left: -30px;
      top: 1px;
    }
  }
}
</style>
