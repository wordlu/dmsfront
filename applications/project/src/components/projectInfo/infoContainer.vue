<template>
  <div class="infoContainer">
    <div class="header">
      <div class="projectSVG">
        <img src="/icon/default/场景挖掘项目.svg" alt="" style="width:96px;height:96px">
      </div>

      <div class="project-desc">
        <span class="project-name">
          {{ projectInfo.name }}
        </span>
        <span class="project-explain">
          {{ projectInfo.description }}
        </span>
      </div>

      <el-button type="primary" @click="toFlow">Flow<i class="el-icon-caret-right el-icon--right"></i></el-button>
    </div>

    <div class="statistics">
      <div class="statistics-item" v-for="(item,index) in statisticsList" @click="toPath(item)" :key="index">
        <div class="White-background"></div>
        <!-- 通过定位升级层级 -->
        <div class="statistics-item-up">
          <img class="projectInfoStatistics" :src="item.icon" alt="" style="width:60px;height:60px">
          <!-- <svg-icon icon-class="projectInfoStatistics" class="projectInfoStatistics" style="width:60px;height:60px"/> -->
          <div class="statistics-project-info">
            <div class="statistics-item-label">
              {{ item.label }}
            </div>
            <div class="statistics-item-number">
              {{ item.Count }}
            </div>
          </div>
        </div>
        <svg-icon icon-class="projectInfoRight" class="projectInfoRight" style="width:40px;height:40px"/>
        <!-- <img :src="item.icon" alt="" style="width:40px;height:40px"> -->
      </div>
    </div>

    <div class="charts">
      <div class="charts-title">
        <span>
          统计数据
        </span>
        <svg-icon icon-class="projectHomeSet" class="projectHomeSet" style="width:18px;height:18px"/>
      </div>
      
      <div class="charts-item">
        <div class="chart-left">
          <barChartVue />
        </div>

        <div class="chart-right">

        </div>
      </div>
    </div>
  </div>
</template>

<script>
import jsCookie from 'js-cookie'
import barChartVue from './charts/barChart.vue'
export default {
  components:{
    barChartVue
  },
  data(){
    return{
      projectInfo:{},
      statisticsList:[
        {
          label:"数据集",
          Count:0,
          icon:'/icon/default/数据集首页图标.svg'
        },{
          label:"算法",
          Count:0,
          icon:'/icon/default/算法首页小图标.svg'
        },{
          label:"连接器",
          Count:0,
          icon:'/icon/default/连接器.svg'
        }
      ],
      flowId:null
    }
  },
  created(){
    this.getprojectInfo()
    this.getDataSet()
    this.getScripts()
    this.getConnectors()
  },
  methods:{
    toFlow(){
      this.$router.push({name:'projectFlow',params:{
        id:this.flowId
      }})
    },
    toPath(item){
      if(item.label == "数据集"){
        this.$router.push(`/dataSet/dataSetList/${this.$route.params.id}`)
      }else if(item.label == "算法"){
        this.$router.push(`/script/scriptList/${this.$route.params.id}`)
      }
    },
    getprojectInfo(){
      this.$api['findItem']('projects',this.$route.params.id).then(res=>{
        this.projectInfo = res.attributes
        this.flowId = res.relationships.flow.data.id
        jsCookie.set('flowId',res.relationships.flow.data.id)
      })
    },
    getDataSet(){
      this.$api['findAll']('datasets',{project:this.$route.params.id}).then(res=>{
        this.statisticsList[0].Count = res.count
      })
    },
    getScripts(){
      this.$api['findAll']('scripts',{project:this.$route.params.id}).then(res=>{
        this.statisticsList[1].Count = res.count
      })
    },
    getConnectors(){
      this.$api['findAll']('connectors',{project:this.$route.params.id}).then(res=>{
        this.statisticsList[2].Count = res.count
      })
    }
  }
}
</script>

<style lang="scss">
.infoContainer{
  width: 77%;
  padding-right: 24px;
  .header{
    width: 100%;
    display: flex;
    position: relative;
    margin-left: 20px;
    .projectSVG{
      width: 96px;
      height: 96px;
      background: #F3F4F7;
      border-radius: 8px;
    }

    .project-desc{
      margin-left: 16px;
      display: flex;
      flex-direction: column;
      .project-name{
        font-family: 'Poppins';
        font-style: normal;
        font-weight: 600;
        font-size: 28px;
        line-height: 40px;
        color: #2D2F39;
      }
      .project-explain{
        width: 480px;
        margin-top: 12px;
        font-family: 'Noto Sans SC';
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 22px;
        /* or 157% */


        /* 01 Netural/N500 */

        color: #5A5E72;

      }
    }

    .el-button--primary{
      width: 120px!important;
      height: 40px!important;
      background: #FF7900;
      border-color:#FF7900;
      position: absolute;
      right: 24px;
      top: 10px;
    }
  }
  .statistics{
    margin-top: 40px;
    display: flex;
    flex-wrap: wrap;

    .statistics-item{
      cursor:pointer;
      position: relative;
      display: flex;
      align-items: center;
      width: 330px;
      height: 128px;
      padding: 32px 24px;
      margin-left: 24px;
      /* 01 Netural/N020 */

      background: #F9F9FB;
      /* 01 Netural/N040 */

      border: 1px solid #F3F4F7;
      /* Light/Depth-Z200 */

      box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.08);
      border-radius: 16px;

      .White-background{
        position: absolute;
        left: 64px;
        top: 8px;
        width: 258px;
        height: 112px;
        /* 01 Netural/N000 */
        
        background: #FFFFFF;
        /* Light/Depth-Z100 */

        box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 2px 4px rgba(0, 0, 0, 0.04);
        border-radius: 12px;
      }

      // 升级层级
      .statistics-item-up{
        position: absolute;
        left: 24px;
        top: 32px;
        display: flex;
        align-items: center;
        .statistics-project-info{
          height: 60px;
          margin-left: 24px;
          .statistics-item-label{
            text-align: center;
            font-family: 'Noto Sans SC';
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 24px;
            /* identical to box height, or 150% */


            /* 01 Netural/N700 */

            color: #2D2F39;
          }
          .statistics-item-number{
            /* Header/text-4xl/I-EL-Medium */

            font-family: 'Poppins';
            font-style: normal;
            font-weight: 600;
            font-size: 32px;
            line-height: 48px;
            /* identical to box height, or 150% */


            /* 01 Netural/N700 */

            color: #2D2F39;
          }
        }
      }

      .projectInfoRight{
        position: absolute;
        right:24px;
        top: 44px;
      }
    }
  }
  .charts{
    margin-top: 40px;
    .charts-title{
      margin-bottom: 24px;
      padding: 0 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      span{
        font-family: 'Noto Sans SC';
        font-style: normal;
        font-weight: 600;
        font-size: 20px;
        line-height: 28px;
        /* identical to box height, or 140% */


        /* 01 Netural/N700 */

        color: #2D2F39;
      }
    }

    .charts-item{
      width: 100%;
      display: flex;
      margin-bottom: 10px;
      .chart-left{
        width: 60%;
        height: 283px;
        background: rgba($color: #000000, $alpha: .1);
        /* 01 Netural/N040 */

        border: 1px solid #F3F4F7;
        /* Light/Depth-Z100 */

        box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 2px 4px rgba(0, 0, 0, 0.04);
        border-radius: 12px;
        margin-left: 24px;
        
      }
      .chart-right{
        width: calc(40% - 24px);
        height: 283px;
        background: rgba($color: #000000, $alpha: .3);
        /* 01 Netural/N040 */

        border: 1px solid #F3F4F7;
        /* Light/Depth-Z100 */

        box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 2px 4px rgba(0, 0, 0, 0.04);
        border-radius: 12px;
        margin-left: 24px;
      }
    }
  }
}

@media (max-width:1439px) {
  .statistics-item{
    margin-bottom: 10px;
  }
}
</style>