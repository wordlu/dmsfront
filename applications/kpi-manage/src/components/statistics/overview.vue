<template>
  <div class="overview-content">
    <div class="chart-area">
      <div class="chart-item mr">
        <insightpage :allData="allData1" />
      </div>
      <div class="chart-item mr">
        <insightpage :allData="allData2" />
        
      </div>
    </div>
    <div class="chart-area">
      <div class="chart-item mr">
        <insightpage :allData="allData3" />
      </div>
      <div class="chart-item">
        <insightpage :allData="allData4" />
        
      </div>
    </div>
  </div>
</template>
<script>
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'
export default {
  components: {
    insightpage
  },
  data() {
    return {
      allData1: {
        data: [
            {
                "scenes_name": "周围物体密度-大于20",
                "count_num": 36
            },
            {
                "scenes_name": "主车匀速行驶",
                "count_num": 3
            }
        ],
        activeContent: {
          policyName: 'stack',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 600,
        needTitle: true,
        initTitle: "DUT目标按帧统计"
      },
      allData2: {
        data: [
            {
                "scenes_name": "周围物体密度0-5",
                "count_num": 74
            },
            {
                "scenes_name": "物体横穿",
                "count_num": 41
            },
            {
                "scenes_name": "主车转弯",
                "count_num": 37
            },
            {
                "scenes_name": "周围物体密度-大于20",
                "count_num": 36
            },
            {
                "scenes_name": "主车匀速行驶",
                "count_num": 3
            }
        ],
        activeContent: {
          policyName: 'stack',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 600,
        initTitle: 'GT目标按帧统计',
        needTitle: true,
      },
      allData3: {
        data: [
            {
                "scenes_name": "前方无车",
                "count_num": 133
            },
            {
                "scenes_name": "主车停车",
                "count_num": 126
            },
            {
                "scenes_name": "周围物体密度0-5",
                "count_num": 74
            },
            {
                "scenes_name": "物体横穿",
                "count_num": 41
            },
            {
                "scenes_name": "主车转弯",
                "count_num": 37
            },
            {
                "scenes_name": "周围物体密度-大于20",
                "count_num": 36
            },
            {
                "scenes_name": "主车匀速行驶",
                "count_num": 3
            }
        ],
        activeContent: {
          policyName: 'arcPie',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 600,
        initTitle: 'DUT物体个数',
        needTitle: true,
      },
      allData4: {
        data: [
            {
                "scenes_name": "物体车切出",
                "count_num": 648
            },
            {
                "scenes_name": "主车减速",
                "count_num": 615
            },
            {
                "scenes_name": "主车加速",
                "count_num": 598
            },
            {
                "scenes_name": "物体车切入",
                "count_num": 542
            },
            {
                "scenes_name": "主车跟随前车",
                "count_num": 401
            },
            {
                "scenes_name": "周围物体密度11-15",
                "count_num": 248
            },
        ],
        activeContent: {
          policyName: 'arcPie',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 600,
        initTitle: 'GT物体个数',
        needTitle: true,
      },
    }
  }
}
</script>
<style lang="scss">
 .overview-content {
    display: flex;
    overflow: auto;
    margin-right: 24px;
    height: calc(100vh - 430px);;
    .chart-area {
      flex: 1;
      .chart-item {
        height: 400px;
        margin-bottom: 12px;
        border-radius: 12px;
        border: 1px solid var(--01-netural-n-040, #F3F4F7);
        padding: 0 24px 24px;
      }
      .mr {
        margin-right: 24px;
      }
    }
 }
</style>