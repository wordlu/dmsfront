<template>
  <div id="ergonomicStatistic">
    <el-tabs v-model="activeName" @tab-click="handleClick" class="tabs">
      <el-tab-pane name="first">
        <template #label>
          <span class="custom-tabs-label">
            <img src="/icon/default/kpi/总览.svg" alt="" class="tab-icon">
            <span>{{ $t(`overview['任务进度']`) }}</span>
          </span>
        </template>
      </el-tab-pane>
      <el-tab-pane :name="step.name" v-for="step in stepList" :key="step.id" >
        <template #label>
          <span class="custom-tabs-label">
            <img src="/icon/default/kpi/总览.svg" alt="" class="tab-icon">
            <span>{{ step.name }}</span>
          </span>
        </template>
      </el-tab-pane>
    </el-tabs>
    <div v-show="activeName === 'first'">
      <el-form :inline="true" :model="allForm" class="demo-form-inline">
        <el-form-item>
          <el-date-picker
            v-model="allForm.date"
            type="daterange"
            range-separator="-"
            :start-placeholder="$t(`common['开始日期']`)"
            :end-placeholder="$t(`common['结束日期']`)">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-select v-model="allForm.group" multiple :placeholder="$t(`overview['请选择组']`)" @change="changeUserList(true)" clearable>
            <!-- <el-select v-model="allForm.group" multiple placeholder="请选择组"  clearable> -->
            <el-option v-for="group in groupList" :key="group.groupid" :label="group.groupname" :value="group.groupid"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="allForm.user" multiple :placeholder="$t(`overview['请选择人员']`)" @change="changeGroupList(true)" clearable>
            <!-- <el-select v-model="allForm.user" multiple placeholder="请选择人员" clearable> -->
            <el-option v-for="user in userList" :key="user.operator" :label="user.username" :value="user.operator"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="allForm.tags" multiple :placeholder="$t(`overview['请选择数据集']`)" clearable>
            <el-option v-for="tag in tagsList" :key="tag.id" :label="tag.attributes.name" :value="tag.id"></el-option>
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
        <insightpage :allData="allData1" @doubleClickChart="doubleClickChart"/>
      </div>
    </div>
    <div v-show="activeName !=='first'">
      <el-form :inline="true" :model="stepForm" class="step-form-inline">
        <el-radio-group v-model="stepForm.typeRadio" style="margin-right: 10px;">
          <el-radio-button label="chart">{{ $t(`overview['按统计图查看']`) }}</el-radio-button>
          <el-radio-button label="table">{{ $t(`overview['按表格查看']`) }}</el-radio-button>
        </el-radio-group>
        <el-form-item>
          <el-date-picker
            v-model="stepForm.date"
            type="daterange"
            range-separator="-"
            :start-placeholder="$t(`common['开始日期']`)"
            :end-placeholder="$t(`common['结束日期']`)">
          </el-date-picker> 
        </el-form-item>
        <el-form-item>
          <el-select v-model="stepForm.stepValue" :placeholder="$t(`overview['请选择步骤']`)" @change="getUserList">
            <el-option v-for="item in currentHierarchies" :key="item.id" :label="item.name" :value="item.name"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="stepForm.group" multiple :placeholder="$t(`overview['请选择组']`)" @change="changeUserList" clearable>
            <!-- <el-select v-model="stepForm.group" placeholder="请选择组"  clearable> -->
            <el-option v-for="group in groupList" :key="group.groupid" :label="group.groupname" :value="group.groupid"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="stepForm.user" multiple :placeholder="$t(`overview['请选择人员']`)" @change="changeGroupList" clearable>
          <!-- <el-select v-model="stepForm.user" placeholder="请选择人员"  clearable> -->
            <el-option v-for="user in userList" :key="user.operator" :label="user.username" :value="user.operator"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="stepForm.tags" multiple :placeholder="$t(`overview['请选择数据集']`)" clearable>
            <el-option v-for="tag in tagsList" :key="tag.id" :label="tag.attributes.name" :value="tag.id"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <div class="chart-area" v-if="stepForm.typeRadio === 'chart'">
        <div class="task-area">
          <div class="chart-card rate-card" >
            <div class="card-name">{{ $t(`overview['任务通过率']`) }}</div>
            <div class="card-value">{{ getTaskCardRate(stepChartData.total_data.task_data, "任务通过率") }}</div>
          </div>
          <div class="chart-card-list">
            <div class="chart-card" v-for="(value,keyName) in getTaskCard(stepChartData.total_data.task_data, '任务通过率')" :key="keyName">
              <div class="card-name">{{ keyName }}</div>
              <div class="card-value">{{ value }}</div>
            </div>
          </div>
        </div>
        <div class="all-chart">
          <div class="all-chart-item" style="flex-direction: column;">
            <div class="chart-card rate-card" >
              <div class="card-name">{{ $t(`overview['框数正确率']`) }}</div>
              <div class="card-value">{{ getTaskCardRate(stepChartData.total_data.label_data, "框数正确率") }}</div>
            </div>
            <div class="chart-card-list">
              <div class="chart-card" v-for="(value,keyName) in getTaskCard(stepChartData.total_data.label_data, '框数正确率')" :key="keyName">
                <div class="card-name">{{ keyName }}</div>
                <div class="card-value">{{ value }}</div>
              </div>
            </div>
          </div>
          <div  class="all-chart-item">
            <div class="chart-card" v-for="(value,keyName) in stepChartData.total_data.res" :key="keyName">
              <div class="card-name">{{ keyName }}</div>
              <div class="card-value">{{ value }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="table-area" v-if="stepForm.typeRadio === 'table'">
        <scriptTable  :search="search" :tableData="stepChartData.list_detail" :tableHeadData="stepChartData.head_list" />
      </div>
    </div>
  </div>
</template>

<script>
import jsCookie from 'js-cookie'
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'
import scriptTable from '@/components/script/table.vue'
import { func_collect_data, findAllJsonapiData } from '@/api/script';
 
export default {
  components:{
    insightpage,
    scriptTable
  },
  data(){
    return{
      search: {},
      activeName: 'first',
      projectId: '',
      chartItemWidth: 0,
      isRender: false,
      stepList: [],
      groupList: [],
      userList: [],
      tagsList: [],
      allForm: {
        step: '',
        date: '',
        user: '',
        group: '',
        tags: ''
      },
      stepForm: {
        user: '',
        group: '',
        typeRadio: 'chart',
        stepValue: '',
        tags: ''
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
        initTitle: this.$t(`overview['按项目统计任务进度']`),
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
      stepChartData: {total_data: {}, list_detail: []},
      stepResId: '',
      currentHierarchies: []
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
        this.getStepChartData()
      },
      deep: true
    },
  },
  created() {
    this.getSteps() //获取步骤
    // this.getGroups() //获取组
    this.getUserList(true) //获取用户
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
    getStepChartData() {
      const params = {
        step: this.stepResId, 
        fork: 'workstat'
      }
      if (this.stepForm.group && this.stepForm.group.length > 0 ) params['groupsid'] = this.stepForm.group.join(",")
      if (this.stepForm.user && this.stepForm.user.length > 0 ) params['operator'] = this.stepForm.user.join(",")
      if (this.stepForm.stepValue) params['assignmentname'] = this.stepForm.stepValue
      if (this.stepForm.tags  && this.stepForm.tags.length > 0 ) params['origindataset'] = this.stepForm.tags.join(",")
      if (this.stepForm.date && this.stepForm.date.length > 0) {
        params['startdate'] = new Date(this.stepForm.date[0]).getTime() / 1000
        params['enddate'] = new Date(this.stepForm.date[1]).getTime() / 1000
      }
      func_collect_data(params).then((data) => {
        this.stepChartData = data
      })
      this.getUserList()
    },
    getTaskCard(data, type) {
      if (!data) return '--'
      const obj = JSON.parse(JSON.stringify(data));
      delete obj[type]
      return obj
    },
    getTaskCardRate(data, type) {
      if (!data) return '--'
      return data[type]
    },
    changeGroupList(isTotal=false){
      const params = {
          fork: 'screen'
      }
      if (!isTotal){
        if (this.stepForm.stepValue) params['hierarchiesname'] = this.stepForm.stepValue
        if (this.stepForm.user && this.stepForm.user.length > 0) params['operator'] = this.stepForm.user.join(",")
      }else{
        if (this.allForm.user && this.allForm.user.length > 0) params['operator'] = this.allForm.user.join(",")
      }
      func_collect_data(params).then((data) => {
        var grouparr = Array()
        data.forEach((item) => {
          grouparr.push({"groupname":item.groupname,"groupid":item.groupsid})
        })
        this.groupList = grouparr
      })

    },
    //TODO 调用一次接口，将变量置于内存，changeUserList、getUserList、changeGroupList合并成一个方法
    changeUserList(isTotal=false) {
      const params = {
          fork: 'screen'
      }
      if (!isTotal){
        if (this.stepForm.stepValue) params['hierarchiesname'] = this.stepForm.stepValue
        if (this.stepForm.group && this.stepForm.group.length > 0) params['groupsid'] = this.stepForm.group.join(",")
      }else{
        if (this.allForm.group && this.allForm.group.length > 0) params['groupsid'] = this.allForm.group.join(",")
      }
      func_collect_data(params).then((data) => {
        var userarr = Array()
        data.forEach((item) => {
          userarr.push(...item.user_list)
        })
        const res = new Map()
        this.userList = userarr.filter((item)=> !res.has(item.operator) && res.set(item.operator,1))
      })
    },
    getUserList(isTotal=false) {
      // 添加步骤信息
      const params = {
          fork: 'screen'
      }
      if (!isTotal){
        if (this.stepForm.stepValue) params['hierarchiesname'] = this.stepForm.stepValue
      }
      
      func_collect_data(params).then((data) => {
        var userarr = Array()
        var grouparr = Array()
        data.forEach((item) => {
          grouparr.push({"groupname":item.groupname,"groupid":item.groupsid})
          userarr.push(...item.user_list)
        })
        const res = new Map()
        this.groupList = grouparr
        this.userList = userarr.filter((item)=> !res.has(item.operator) && res.set(item.operator,1))
        // this.userList = res.data
      })
      // const params={
      //   ...data,
      //   'sort':'-created',
      //   'include':'groups'//附加组信息
      // }
      // this.$labelApi['findAll']('users',params).then(res=>{
      //   this.userList = res.data
      // })
    },
    // getGroups() {
    //   this.$labelApi['findAll']('groups',{index:2}).then(res=>{
    //     this.groupList = res.data
    //   })
    // },
    //双击图表跳转事件
    doubleClickChart(data) {
      window.history.pushState(null,'',`/project/taskManage?step=${data}`)
    },
    handleClick(tab, event) {
      const name = tab.name
      if(name === "first") {
        this.getUserList(true) 
        return;
      }
      const tabData = this.stepList.find(it => it.name === name)
      this.stepResId = tabData['res-id']
      this.currentHierarchies = tabData.hierarchies
      this.resetStepForm()
      if (this.currentHierarchies && this.currentHierarchies.length > 0) {
        this.stepForm.stepValue = this.currentHierarchies[0]['name']
      }
      this.getStepChartData()
      this.getTagsList(tabData) //获取数据集批次
    },
    resetStepForm() {
      this.stepForm = {
        user: '',
        group: '',
        typeRadio: 'chart',
        stepValue: ''
      }
    },
    getChartData() {
      const params = {
          // "project.project": jsCookie.get('projectId'),
          "type": 'project', //project, step
          "fork": 'totalstat'
      }
      if (this.allForm.step && this.allForm.step.length > 0) params['project.name'] = this.allForm.step.join(',')
      if (this.allForm.group && this.allForm.group.length > 0) params['project.groupsid'] = this.allForm.group.join(",")
      if (this.allForm.user && this.allForm.user.length>0 ) params['project.operator'] = this.allForm.user.join(",")
      if (this.allForm.tags && this.allForm.tags.length>0) params['step.origindataset'] = this.allForm.tags.join(",")
      if (this.allForm.date && this.allForm.date.length > 0) {
        params['startdate'] = new Date(this.allForm.date[0]).getTime() / 1000
        params['enddate'] = new Date(this.allForm.date[1]).getTime() / 1000
      }
      func_collect_data(params).then(data => {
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
        // 'filter[project]': jsCookie.get('projectId'),
        "include":"hierarchies",
        "sort": "index"
      }).then(res=>{
        this.stepList = res.data.map(step => {
          const hierarchiesIds = step.relationships.hierarchies.data.map(it => it.id)
          const hierarchiesDatas = res.included.filter(it => hierarchiesIds.includes(it.id))
          step.hierarchies = hierarchiesDatas
          return step
        })
        this.getTagsList(this.stepList[0]) //获取数据集批次
      })
    },
    getTagsList(data) {
      const params = {
        'filter[created][min]': '2000-01-01',
        'filter[project]': this.stepList[0]['res-id']
      }
      const sourceuri = `${data.sourceuri}/api/ca_dms/models/datasets`
      findAllJsonapiData(sourceuri, params).then((res) => {
        console.log(res.data)
        this.tagsList = res.data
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

    .chart-area {
      .task-area {
        height: auto;
        padding: 20px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        background: #F9F9FB;

        
      }
      .chart-card-list {
        display: flex;
      }

      

      .all-chart {
        height: auto;
        margin-top: 20px;
        display: flex;

        .all-chart-item {
          height: auto;
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #F9F9FB;
          padding: 20px;
          flex-wrap: wrap;
        }
        
        .all-chart-item:first-child {
          margin-right: 10px;
        }
        .all-chart-item:last-child {
          margin-left: 10px;
        }
      }

      .chart-card {
        margin-bottom: 20px;
        padding: 20px;
        background: #fff;
        width: 200px;
        height: 112px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        box-shadow: 0 2px 12px 0 rgba(0,0,0,.1);
        margin: 10px;
      }

      .rate-card {
        background: #FFBB80;
      }
    }
    

}

</style>