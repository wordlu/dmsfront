<template>
  <div id="statistics">
    <el-card class="box-card" style="margin-bottom:5px">
      <div class="date-picker">
        <div class="statistics-title">
          <span class="icon-title">
            <i class="el-icon-s-data"></i>
          </span>
          <span class="title">近一月日报统计</span>
        </div>

        <div class="shu"></div>
        <!-- <el-date-picker
          v-model="value2"
          type="daterange"
          align="right"
          unlink-panels
          size="mini"
          readonly
          @change="getChangeValue(value2)"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          :picker-options="pickerOptions">
        </el-date-picker> -->

        <!-- <el-radio-group size="mini" v-model="tabPosition" style="margin-bottom: 30px;">

        <el-radio-group size="mini" v-model="tabPosition" style="margin-bottom: 30px;">
          <el-radio-button @click.native="defaultDate(0)" label="今天"></el-radio-button>
          <el-radio-button @click.native="defaultDate(7)" label="最近一周"></el-radio-button>
          <el-radio-button @click.native="defaultDate(30)" label="最近一月"></el-radio-button>
          <el-radio-button @click.native="defaultDate(60)" label="最近一季度"></el-radio-button>
          <el-radio-button @click.native="defaultDate(183)" label="最近半年"></el-radio-button>
          <el-radio-button @click.native="defaultDate(365)" label="最近一年"></el-radio-button>
        </el-radio-group> -->


        <div style="display: flex;">
          <label style="margin:0px 15px;line-height: 31px;" v-if="tabPositionPage == 'projectlead'">
            项目选择:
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


          <label style="margin:0px 15px;line-height: 31px;" v-if="tabPositionPage == 'department_leader'">
            部门选择:
          </label>
          <el-select v-model="project" size="mini" v-if="tabPositionPage == 'department_leader'" filterable placeholder="请选择部门">
            <el-option
              v-for="item in projects"
              :key="item"
              :label="item"
              :value="item">
            </el-option>
          </el-select>

          <div v-if="tabPositionPage == 'projectlead'">
            <el-button @click="downData('project')" style="margin-left: 10px;" size="mini" type="primary">项目数据导出<i class="el-icon-download el-icon--right"></i></el-button>
            <!-- 售前项目导出 -->
            <el-button @click="downData('pre')" style="margin-left: 10px;" size="mini" type="primary">售前项目数据导出<i class="el-icon-download el-icon--right"></i></el-button>
          </div>

          <div v-if="tabPositionPage == 'department_leader'">
            <el-button @click="downData('department')" style="margin-left: 10px;" size="mini" type="primary">部门数据导出<i class="el-icon-download el-icon--right"></i></el-button>
          </div>

          <div v-if="tabPositionPage == 'rdvp'">
            <el-button @click="downData('all')" style="margin-left: 10px;" size="mini" type="primary">数据导出<i class="el-icon-download el-icon--right"></i></el-button>
          </div>
        </div>
      </div>
    </el-card>
    <el-tabs type="border-card" v-model="tabPositionPage" style="overflow: auto;">
      <el-tab-pane label="项目统计" name="projectlead" v-if="isProjectlead">
        <projectVue :search="search" :activeProject="project" :projectKey="projectKey" @setProjects="getProjects" v-if="tabPositionPage == 'projectlead'"/>
      </el-tab-pane>
      <el-tab-pane label="部门统计" name="department_leader" v-if="isDepartment_leader">
        <department :search="search" :activeProject="project" :projectKey="projectKey" :tabPosition="tabPosition" @setProjects="getProjects" v-if="tabPositionPage == 'department_leader'"/>
      </el-tab-pane>
      <el-tab-pane label="研发中心" name="rdvp" v-if="rdvp">
        <RDCenterVue :search="search" :activeProject="project" :projectKey="projectKey" @setProjects="getProjects" v-if="tabPositionPage == 'rdvp'"/>
      </el-tab-pane>
    </el-tabs>

    <downDataVue :downDataProps="downDataProps" v-if="downDataProps.dialogVisible"/>
  </div>
</template>

<script>
import personalVue from '@/components/dailyStatistics/personal.vue'
// import projectVue from '@/components/dailyStatistics/project.vue';
// import department from '@/components/dailyStatistics/department.vue';
// import RDCenterVue from '@/components/dailyStatistics/RDCenter.vue';
import downDataVue from '@/components/daily/downData.vue'

import projectVue from '@/components/dailyStatisticsNew/project'
import department from '@/components/dailyStatisticsNew/department';
import RDCenterVue from '@/components/dailyStatisticsNew/RDCenter'

import Cookies from 'js-cookie'
export default {
  components:{
    personalVue,
    projectVue,
    department,
    RDCenterVue,
    downDataVue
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
      activeProject:''
    }
  },
  watch:{
    tabPositionPage(newV){
      if(newV == 'projectlead'){
        this.getProjects()
      }
      this.project = this.projects[0].name
      this.projectKey = this.projects[0].projectkey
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
    }

    for(let i=0;i<this.func_reviewers_info.projects.length;i++){
      if(this.func_reviewers_info.projects[i].projectlead == Cookies.get("account")){
        this.isProjectlead = true
      }
    }
  },
  methods:{
    setprojectKey(val){
      this.projects.forEach(item => {
        if(item.name == this.project){
          this.projectKey = item.projectkey;
        }
      });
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

      if(this.tabPositionPage == 'projectlead'){
        let arr = this.func_reviewers_info.projects.filter(item => item.level == 1 && item.name!=='研发中心数据管理事务项目')

        this.projects = arr

        this.projectKey = this.projects[0].projectkey
        this.project = this.projects[0].name
      }else{
        this.projects = e
        this.project = this.projects[0]
      }
    },
    defaultDate(day){
      if(this.clickIdx == 1){
        const end = new Date();
        const start = new Date();
        // start.setTime(start.getTime() - 3600 * 1000 * 24 * day); //30天前

        // 获取当前日期
        var currentDate = new Date();
        // 将日期设置为上个月
        currentDate.setMonth(currentDate.getMonth() - 1);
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
#statistics{
  padding: 10px;
  width: 100%;
  height: calc(100vh - 85px);
  font-size: 14px;
  .date-picker{
    width: 100%;
    display: flex;
    align-items: center;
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
    .title{
      font-family: Poppins;
      font-style: normal;
      font-weight: 600;
      font-size: 16px;
      line-height: 40px;
      color: #2d2f39;
      margin-left: 12px;
    }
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
}
</style>
