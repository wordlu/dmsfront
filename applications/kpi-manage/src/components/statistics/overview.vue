<template>
  <div class="overview-content">
    <div class="chart-area" ref="chartAreaItem">
      <div class="chart-item mr" >
        <insightpage :allData="allData1" />
      </div>
      <div class="chart-item mr">
        <insightpage  :allData="allData2" />
      </div>
    </div>
    <div class="chart-area">
      <div class="chart-item mr">
        <insightpage  :allData="allData3" />
      </div>
      <div class="chart-item">
        <insightpage  :allData="allData4" />
      </div>
    </div>
  </div>
</template>
<script>
import insightpage from '@/components/d3BaseChartFilter/insightpage.vue'
import { func_charts_adapter } from '@/api/scene'

export default {
  components: {
    insightpage
  },
  data() {
    return {
      chartItemWidth: 0,
      isRender: false,
      allData1: {
        data: [],
        activeContent: {
          policyName: 'stack',
          index: 1,
          x: 'scenes_name',
          y: 'count_num',
          z: ''
        },
        initHeight: 280,
        initWidth: 0,
        needTitle: true,
        initTitle: "DUT目标按帧统计"
      },
      allData2: {
        data: [
        ],
        activeContent: {
          policyName: 'stack',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 0,
        initTitle: 'GT目标按帧统计',
        needTitle: true,
      },
      allData3: {
        data: [],
        activeContent: {
          policyName: 'arcPie',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 0,
        initTitle: 'DUT物体个数',
        needTitle: true,
      },
      allData4: {
        data: [ ],
        activeContent: {
          policyName: 'arcPie',
          index: 1,
          x: 'scenes_name',
          y: 'count_num'
        },
        initHeight: 280,
        initWidth: 0,
        initTitle: 'GT物体个数',
        needTitle: true,
      },
    }
  },
  mounted() {
    this.getChart()
    this.chartItemWidth = this.$refs.chartAreaItem.offsetWidth - 24 * 4
    this.$emit("getChartWidth", this.chartItemWidth)
    this.allData1.initWidth = this.chartItemWidth
    this.allData2.initWidth = this.chartItemWidth
    this.allData3.initWidth = this.chartItemWidth
    this.allData4.initWidth = this.chartItemWidth
  },
  methods: {
    getChart() {
      this.allData1.activeContent.x = "time_bins"
      this.allData1.activeContent.y = "obj_count"
      this.allData1.activeContent.z = "obj_class_dut"
      func_charts_adapter({
          "dataSource": {"db_type": "mongo", "table_name": "matching_df"},
          "chartsType": "normal_chart",
          "xAxisLabels": ["obj_class_dut", "time_bins"],
          "yAxisLabels": [{"column": "obj_count", "agg": "count"}],
          "customParams": {"match": [{"runid": "sensorkpi_pipeline_v1__2023-08-03__09:44:27__j3xD59pq4WCKM8mCkrH4hM"}]}
      }).then(res=>{
        res.data.forEach(it => {it.time_bins = String(it.time_bins)})
        this.allData1.data = res.data
      })

      this.allData2.activeContent.x = "time_bins"
      this.allData2.activeContent.y = "obj_count"
      this.allData2.activeContent.z = "obj_class_ref"
      func_charts_adapter({
          "dataSource": {"db_type": "mongo", "table_name": "matching_df"},
          "chartsType": "normal_chart",
          "xAxisLabels": ["obj_class_ref", "time_bins"],
          "yAxisLabels": [{"column": "obj_count", "agg": "count"}],
          "customParams": {"match": [{"runid": "sensorkpi_pipeline_v1__2023-08-03__09:44:27__j3xD59pq4WCKM8mCkrH4hM"}]}
      }).then(res=>{
        res.data.forEach(it => {it.time_bins = String(it.time_bins)})
        this.allData2.data = res.data
      })

      this.allData3.activeContent.x = "obj_class_dut"
      this.allData3.activeContent.y = "obj_count"
      func_charts_adapter({
        "dataSource": {"db_type": "mongo", "table_name": "matching_df"},
        "chartsType": "normal_chart",
        "xAxisLabels": ["obj_class_dut"],
        "yAxisLabels": [{"column": "obj_count", "agg": "count"}],
        "customParams": {"match": [{"runid": "sensorkpi_pipeline_v1__2023-08-03__09:44:27__j3xD59pq4WCKM8mCkrH4hM"}]}
      }).then(res=>{
        this.allData3.data = res.data
      })

      this.allData4.activeContent.x = "obj_class_ref"
      this.allData4.activeContent.y = "obj_count"
      func_charts_adapter({
          "dataSource": {"db_type": "mongo", "table_name": "matching_df"},
          "chartsType": "normal_chart",
          "xAxisLabels": ["obj_class_ref"],
          "yAxisLabels": [{"column": "obj_count", "agg": "count"}],
          "customParams": {"match": [{"runid": "sensorkpi_pipeline_v1__2023-08-03__09:44:27__j3xD59pq4WCKM8mCkrH4hM"}]}
      }).then(res=>{
        this.allData4.data = res.data
      })
    },
  }
}
</script>
<style lang="scss">
 .overview-content {
    display: flex;
    overflow: auto;
    margin-right: 24px;
    height: calc(100vh - 430px);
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