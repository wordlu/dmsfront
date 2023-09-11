<template>
  <div id="ergonomicStatistic">
    <el-tabs v-model="activeName" @tab-click="handleClick" class="tabs">
      <el-tab-pane name="first">
        <template #label>
          <span class="custom-tabs-label">
            <img src="/icon/default/kpi/总览.svg" alt="" class="tab-icon">
            <span>任务进度</span>
          </span>
        </template>
      </el-tab-pane>
      <el-tab-pane :name="step.name" v-for="step in stepList" :key="step.id">
        <template #label>
          <span class="custom-tabs-label">
            <img src="/icon/default/kpi/总览.svg" alt="" class="tab-icon">
            <span>{{ step.name }}</span>
          </span>
        </template>
      </el-tab-pane>
      <!-- <el-tab-pane name="second">
        <template #label>
          <span class="custom-tabs-label">
            <img src="/icon/default/kpi/误差统计.svg" alt="" class="tab-icon">
            <span>人员产出</span>
          </span>
        </template>
        <el-form :inline="true" :model="allForm" class="demo-form-inline">
          <el-form-item label="步骤">
            <el-select v-model="allForm.step" placeholder="步骤">
              <el-option v-for="step in stepList" :key="step.id" :label="step.name" :value="step.id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="类型">
            <el-select v-model="allForm.type" placeholder="类型">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="时间">
            <el-date-picker
              v-model="allForm.date"
              type="daterange"
              range-separator="-"
              start-placeholder="开始日期"
              end-placeholder="结束日期">
            </el-date-picker>
          </el-form-item>
        </el-form>
        <div class="chart-item chart-item-max-height">
          <insightpage  :allData="allData2" @doubleClickChart="doubleClickChart"/>
        </div>
      </el-tab-pane> -->
    </el-tabs>
    <div v-show="activeName === 'first'">
      <el-form :inline="true" :model="allForm" class="demo-form-inline">
        <el-form-item>
          <el-date-picker
            v-model="allForm.date"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <!-- <el-form-item>
          <el-select v-model="allForm.step" placeholder="请选择步骤" multiple collapse-tags>
            <el-option v-for="step in stepList" :key="step.id" :label="step.name" :value="step.name"></el-option>
          </el-select>
        </el-form-item> -->
        <el-form-item>
          <el-select v-model="allForm.group" placeholder="请选择组" @change="changeUserList" clearable>
            <el-option v-for="group in groupList" :key="group.id" :label="group.name" :value="group.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="allForm.user" placeholder="请选择人员" clearable>
            <el-option v-for="user in userList" :key="user.id" :label="user.name" :value="user.id"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <el-row :gutter="12">
        <el-col :span="3" v-for="(value,keyName) in cardArray" :key="keyName" style="margin-bottom: 20px;">
          <el-card shadow="always" :body-style="{ 'text-align':'center' }">
            <div class="card-name">{{ keyName }}</div>
            <div class="card-value">{{ value }}</div>
          </el-card>
        </el-col>
      </el-row>
      <div class="chart-item" ref="chartAreaItem">
        <insightpage  :allData="allData1" @doubleClickChart="doubleClickChart"/>
      </div>
    </div>
    <div v-show="activeName !=='first'">
      <el-form :inline="true" :model="stepForm" class="step-form-inline">
        <el-radio-group v-model="stepForm.typeRadio" style="margin-right: 10px;">
          <el-radio-button label="chart">按统计图查看</el-radio-button>
          <el-radio-button label="table">按表格查看</el-radio-button>
        </el-radio-group>
        <!-- <el-form-item>
          <el-date-picker
            v-model="stepForm.date"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-select v-model="stepForm.step" placeholder="请选择步骤" multiple collapse-tags>
            <el-option v-for="step in stepList" :key="step.id" :label="step.name" :value="step.name"></el-option>
          </el-select>
        </el-form-item> -->
        <el-form-item>
          <el-select v-model="stepForm.group" placeholder="请选择组" @change="changeUserList" clearable>
            <el-option v-for="group in groupList" :key="group.id" :label="group.name" :value="group.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="stepForm.user" placeholder="请选择人员" clearable>
            <el-option v-for="user in userList" :key="user.id" :label="user.name" :value="user.id"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <div class="chart-area" v-show="stepForm.typeRadio === 'chart'">

      </div>
      <div class="chart-area" v-show="stepForm.typeRadio === 'table'">

      </div>
    </div>
  </div>
</template>

<script>
import jsCookie from 'js-cookie'
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'

import { func_collect_data } from '@/api/script';
 
export default {
  components:{
    insightpage,
  },
  data(){
    return{
      activeName: 'first',
      projectId: '',
      chartItemWidth: 0,
      isRender: false,
      stepList: [],
      groupList: [],
      userList: [],
      allForm: {
        step: '',
        date: '',
        user: '',
        group: ''
      },
      stepForm: {
        user: '',
        group: '',
        typeRadio: 'chart'
      },
      cardArray: {},
      allData1: {
        data: [],
        activeContent: {
          policyName: 'stack',
          index: 1,
          x: 'x',
          y: 'y',
          z: 'z'
        },
        initHeight: 280,
        initWidth: 0,
        initTitle: '按项目统计任务进度',
        needTitle: true,
      },
      allData2: {
        data: [],
        activeContent: {
          policyName: 'bar',
          index: 1,
          x: 'x',
          y: 'y1'
        },
        initHeight: 280,
        initWidth: 0,
        initTitle: '人员产出',
        needTitle: true,
      },
    }
  },
  watch: {
    allForm:{
      handler(newVal){
        this.getChartData()
      },
      deep: true
    },
    stepForm: {
      handler(newVal){
        this.getChartData()
      },
      deep: true
    },
  },
  created() {
    this.getSteps() //获取步骤
    this.getGroups() //获取组
    this.getUserList() //获取用户
  },
  mounted(){
    this.chartItemWidth = this.$refs.chartAreaItem.offsetWidth - 24 * 4
    this.allData1.initWidth = this.chartItemWidth
    this.allData2.initWidth = this.chartItemWidth
    this.allData2.data = [
        {
            "x": "物体车切出",
            "y1": 800,
        },
        {
            "x": "物体车切入1",
            "y1": 800,
        },
        {
            "x": "物体车切入2",
            "y1": 800,
        },
        {
            "x": "物体车切入3",
            "y1": 800,
        },
        {
            "x": "物体车切入4",
            "y1": 800,
        },
        {
            "x": "物体车切入5",
            "y1": 800,
        },
    ]
    this.getChartData()
  },
  methods:{
    changeUserList() {
      let params = {}
      if (this.allForm.group) {
        this.allForm.user = ''
        params['filter[groups]'] = this.allForm.group
      }
      this.getUserList(params)
    },
    getUserList(data) {
      const params={
        ...data,
        'sort':'-created',
        'include':'groups'//附加组信息
      }
      this.$labelApi['findAll']('users',params).then(res=>{
        this.userList = res.data
      })
    },
    getGroups() {
      this.$labelApi['findAll']('groups',{index:2}).then(res=>{
        this.groupList = res.data
      })
    },
    //双击图表跳转事件
    doubleClickChart(data) {
      window.history.pushState(null,'',`/project/taskManage?step=${data}`)
    },
    handleClick(tab, event) {
      console.log(tab, event);
    },
    getChartData() {
      const params = {
          "project.project": jsCookie.get('projectId'),
          "type": 'project', //project, step
      }
      if (this.allForm.step.length > 0) params['project.name'] = this.allForm.step.join(',')
      if (this.allForm.group) params['project.groupsid'] = this.allForm.group
      if (this.allForm.user) params['project.operator'] = this.allForm.user
      if (this.allForm.date.length > 0) {
        params['startdate'] = new Date(this.allForm.date[0]).getTime() / 1000
        params['enddate'] = new Date(this.allForm.date[1]).getTime() / 1000
      }
      func_collect_data(params).then(data => {
        console.log(data)
        //图表数据
        this.allData1.activeContent.x = 'x'
        this.allData1.activeContent.y = 'y'
        this.allData1.activeContent.z = 'z'
        this.allData1.data = data.char_list
        //卡片数据
        this.cardArray = Object.keys(data)
          .filter((key) => key !== 'char_list')
          .reduce((obj, key) => {
            return Object.assign(obj, {
              [key]: data[key]
            });
          }, {});
        }).catch(_ => {
          console.log(_)
        })
    },
    getSteps() {
      this.$labelApi['findAll']('steps', {
        'filter[project]': jsCookie.get('projectId')
      }).then(res=>{
        this.stepList = res.data
      })
    },
  }
}
</script>

<style lang="scss">
#ergonomicStatistic{
  height: 100%;
  overflow: auto;
  padding: 0 24px;
  // display: flex;
  padding: 20px;

  .card-name {
    color: var(--01-netural-n-700, #2D2F39);
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 24px; /* 150% */
  }

  .card-value {
    color: var(--01-netural-n-700, #2D2F39);
    font-size: 32px;
    font-style: normal;
    font-weight: 600;
    line-height: 48px; /* 150% */
  }

  .chart-item {
    height: 330px;
    margin: 10px 0;
    border-radius: 12px;
    border: 1px solid var(--01-netural-n-040, #F3F4F7);
    padding: 0 24px 24px;
    width: 100%;
  }

  .chart-item-max-height {
    height: 400px;
  }

  .tabs {
    flex: 1;
  }

  .el-tabs__item {
      border-radius: 12px;
      border: 1px solid var(--01-netural-n-080, #E1E3EB);
      background: var(--01-netural-n-000, #FFF);
      // width: 156px;
      height: 70px;
      margin-right: 16px;
      padding: 16px;
      font-weight: 600;
      font-size: 20px;
      color: #5A5E72;

      .custom-tabs-label {
        display: flex;
        align-items: center;

        .tab-icon {
          width:32px;
          height:32px;
          margin-right: 12px;
        }
      }
    }
    
    .el-tabs__nav-wrap::after {
      display: none;
    }

    .el-tabs__active-bar.is-top {
      display: none;
    }
    .el-tabs__item.is-active {
      background: #FF7900;
      color: #fff;
      font-weight: bold;
    }

    .step-form-inline {
      .el-radio-button__orig-radio:checked+.el-radio-button__inner {
        color: #FFF;
        background-color: #FF7900;
        border-color: #FF7900;
      }
    }

}

</style>