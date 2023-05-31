<template>
  <div class="infoContainer">
    <div class="header">
      <div class="projectSVG"></div>

      <div class="project-desc">
        <span class="project-name">
          {{ $route.params.id }}
        </span>
        <span class="project-explain">
          君不见，黄河之水天上来，奔流到海不复回。君不见，高堂明镜悲白发，朝如青丝暮成雪。人生得意须尽欢，莫使金樽空对月。
        </span>
      </div>

      <el-button type="primary">Flow<i class="el-icon-caret-right el-icon--right"></i></el-button>
    </div>

    <div class="statistics">
      <div class="statistics-item" v-for="(item,index) in statisticsList" :key="index">
        <div class="White-background"></div>
        <!-- 通过定位升级层级 -->
        <div class="statistics-item-up">
          <svg-icon icon-class="projectInfoStatistics" class="projectInfoStatistics" style="width:60px;height:60px"/>
          <div class="statistics-project-info">
            <div class="statistics-item-label">
              {{ item.label }}
            </div>

            <div class="statistics-item-number">
              {{ item.number }}
            </div>
          </div>
        </div>
        <svg-icon icon-class="projectInfoRight" class="projectInfoRight" style="width:40px;height:40px"/>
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

        </div>

        <div class="chart-right">

        </div>
      </div>

      <div class="charts-item">
        <div class="chart-right">

        </div>

        <div class="chart-left">

        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data(){
    return{
      statisticsList:[
        {
          label:"数据集",
          number:23
        },{
          label:"算法",
          number:23
        },{
          label:"连接器",
          number:23
        }
      ]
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