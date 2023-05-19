<template>
  <div id="statistics">
    <el-card class="box-card" style="margin-bottom:5px">
      <div class="date-picker">
        <el-date-picker
          v-model="value2"
          type="daterange"
          align="right"
          unlink-panels
          size="mini"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          :picker-options="pickerOptions">
        </el-date-picker>

        <el-radio-group size="mini" v-model="tabPosition" style="margin-bottom: 30px;">
          <el-radio-button @click.native="defaultDate(7)" label="最近一周"></el-radio-button>
          <el-radio-button @click.native="defaultDate(30)" label="最近一月"></el-radio-button>
          <el-radio-button @click.native="defaultDate(60)" label="最近一季度"></el-radio-button>
          <el-radio-button @click.native="defaultDate(183)" label="最近半年"></el-radio-button>
          <el-radio-button @click.native="defaultDate(365)" label="最近一年"></el-radio-button>
        </el-radio-group>

        <el-select v-model="project" size="mini" v-if="tabPositionPage == 'projectlead' || tabPositionPage == 'department_leader'" filterable placeholder="请选择项目">
          <el-option
            v-for="item in projects"
            :key="item"
            :label="item"
            :value="item">
          </el-option>
        </el-select>
      </div>
    </el-card>
    <el-tabs type="border-card" v-model="tabPositionPage">
      <el-tab-pane label="个人统计" name="member">
        <personalVue :search="search" v-if="tabPositionPage == 'member'" />
      </el-tab-pane>
      <el-tab-pane label="项目统计" name="projectlead">
        <projectVue :search="search" :activeProject="project" @setProjects="getProjects" v-if="tabPositionPage == 'projectlead'"/>
      </el-tab-pane>
      <el-tab-pane label="部门统计" name="department_leader">
        
      </el-tab-pane>
      <el-tab-pane label="统计" name="rdvp">
        
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import personalVue from '@/components/dailyStatistics/personal.vue'
import projectVue from '@/components/dailyStatistics/project.vue';
export default {
  components:{
    personalVue,
    projectVue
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
        stat_type:'member',
        start_date:null,
        end_date:null
      },
      projects:[],
      project:'',
      tabPositionPage:'member'
    }
  },
  watch:{
    tabPositionPage(newV){
      this.search.stat_type = newV
    }
  },
  mounted(){
    this.defaultDate(30)
  },
  methods:{
    getProjects(e){
      this.projects = e
      this.project = this.projects[0]
    },
    defaultDate(day){
      const end = new Date();
      const start = new Date();
      start.setTime(start.getTime() - 3600 * 1000 * 24 * day);
      this.value2 = [this.dateFormat('YYYY-mm-dd',start),this.dateFormat('YYYY-mm-dd',end)] 
      this.search.stat_type = this.tabPositionPage
      this.search.start_date = this.value2[0]
      this.search.end_date = this.value2[1]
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
      .el-tab-pane{
        width: 100%;
        height: 100%;
      }
    }
  }
}
</style>