<template>
  <div id="ergonomicStatistic">
    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="任务进度" name="first">
        <el-row :gutter="12">
          <el-col :span="3" v-for="card in cardArray" :key="card.name" style="margin-bottom: 20px;">
            <el-card shadow="always" :body-style="{ 'text-align':'center' }">
              <div class="card-name">{{ card.name }}</div>
              <div class="card-value">{{ card.value }}</div>
            </el-card>
          </el-col>
        </el-row>
        <div class="chart-item" ref="chartAreaItem">
          <insightpage  :allData="allData" />
        </div>
      </el-tab-pane>
      <el-tab-pane label="人员产出" name="second">配置管理</el-tab-pane>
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
      allData: {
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
    }
  },
  created() {
    // this.getSteps()
  },
  mounted(){
    // document.domain='10.86.14.200.nip.io'
    this.chartItemWidth = this.$refs.chartAreaItem.offsetWidth - 24 * 4
    this.allData.initWidth = this.chartItemWidth
    this.allData.data = [
      {
          "x": "人工挑选",
          "y": 32,
          "z": "测试1"
      },
      {
          "x": "人工挑选",
          "y": 55,
          "z": "测试2"
      },
      {
          "x": "人工挑选",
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

  },
  methods:{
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
    height: 400px;
    margin: 12px 0;
    border-radius: 12px;
    border: 1px solid var(--01-netural-n-040, #F3F4F7);
    padding: 0 24px 24px;
    width: 100%;
  }

}

</style>