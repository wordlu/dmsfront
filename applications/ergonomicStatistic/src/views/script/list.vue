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
        <el-row :gutter="12">
          <el-col :span="3" v-for="card in cardArray" :key="card.name" style="margin-bottom: 20px;">
            <el-card shadow="always" :body-style="{ 'text-align':'center' }">
              <div class="card-name">{{ card.name }}</div>
              <div class="card-value">{{ card.value }}</div>
            </el-card>
          </el-col>
        </el-row>
        <el-form :inline="true" :model="formInline" class="demo-form-inline">
          <el-form-item label="步骤">
            <el-select v-model="formInline.step" placeholder="步骤">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="类型">
            <el-select v-model="formInline.type" placeholder="类型">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="时间">
            <el-date-picker
              v-model="formInline.date"
              type="daterange"
              range-separator="-"
              start-placeholder="开始日期"
              end-placeholder="结束日期">
            </el-date-picker>
          </el-form-item>
        </el-form>
        <div class="chart-item" ref="chartAreaItem">
          <insightpage  :allData="allData1" @doubleClickChart="doubleClickChart"/>
        </div>
      </el-tab-pane>
      <el-tab-pane name="second">
        <template #label>
          <span class="custom-tabs-label">
            <img src="/icon/default/kpi/误差统计.svg" alt="" class="tab-icon">
            <span>人员产出</span>
          </span>
        </template>
        <el-form :inline="true" :model="formInline" class="demo-form-inline">
          <el-form-item label="步骤">
            <el-select v-model="formInline.step" placeholder="步骤">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="类型">
            <el-select v-model="formInline.type" placeholder="类型">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="时间">
            <el-date-picker
              v-model="formInline.date"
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
      </el-tab-pane>
    </el-tabs>
    
  </div>
</template>

<script>
import jsCookie from 'js-cookie'
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'

import { func_create_label_task } from '@/api/datasetStep';
 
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
      formInline: {
        step: '',
        type: '',
        date: ''
      },
      cardArray: [{
        name: "任务总量",
        prop: 'prop1',
        value: '29'
      },{
        name: "任务总量2",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量3",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量4",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量5",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量6",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量7",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量8",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量9",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量10",
        prop: 'prop1',
        value: '292'
      },{
        name: "任务总量11",
        prop: 'prop1',
        value: '292'
      }],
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
        initTitle: 'DUT物体个数',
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
  created() {
    // this.getSteps()
  },
  mounted(){
    // document.domain='10.86.14.200.nip.io'
    this.chartItemWidth = this.$refs.chartAreaItem.offsetWidth - 24 * 4
    this.allData1.initWidth = this.chartItemWidth
    this.allData2.initWidth = this.chartItemWidth
    this.allData1.data = [
        {
            "x": "博世标注质检",
            "y": 32,
            "z": "测试1"
        },
        {
            "x": "博世标注质检",
            "y": 55,
            "z": "测试2"
        },
        {
            "x": "博世标注质检",
            "y": 100,
            "z": "测试3"
        },
        {
            "x": "物体车切出",
            "y": 10,
            "z": "测试1"
        },
        {
            "x": "物体车切出",
            "y": 34,
            "z": "测试2"
        },
        {
            "x": "主车减速",
            "y": 60,
            "z": "测试1"
        },
        {
            "x": "主车减速",
            "y": 90,
            "z": "测试2"
        },
        {
            "x": "物体车切入",
            "y": 32,
            "z": "测试1"
        },
        {
            "x": "物体车切入",
            "y": 55,
            "z": "测试2"
        },
    ]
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

  },
  methods:{
    doubleClickChart(data) {
      window.history.pushState(null,'',`/project/taskManage?step=${data}`)
    },
    handleClick(tab, event) {
      console.log(tab, event);
    },
    createTaskSubmit(data) {
      func_create_label_task({ 
        "step_id": this.currentStep.id,
        "owner": jsCookie.get('account'),
        "input_dataset": data[0].id
      }).then(data => {
        this.$message({
          type: 'success',
          message: '创建任务成功'
        });
      }).catch(_ => {
        this.$message({
          type: 'error',
          message: '创建任务失败'
        });
      })
    },
    next(i, data) {
      this.active = i;
      this.projectId = data['res-id']
      this.getUrl(data)
    },
    getUrl(data) {
      this.currentStep = data
      this.url = this.iframeSrc + this.projectId
    },
    getSteps() {
      this.$labelApi['findAll']('steps', {
        "include":"hierarchies",
        'filter[project]': jsCookie.get('projectId')
      })
      .then(res=>{
        this.steplist = res.data
        if (this.steplist[0]) {
          this.projectId = this.steplist[0]['res-id']
          this.getUrl(this.steplist[0])
        }
      })
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    }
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

}

</style>