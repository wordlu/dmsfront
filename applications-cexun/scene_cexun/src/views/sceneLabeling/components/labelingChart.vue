<!--
 * @Author: your name
 * @Date: 2021-09-22 18:11:42
 * @LastEditTime: 2021-11-02 11:18:32
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\views\sceneLabeling\components\labelingChart.vue
-->
<template>
  <div class="labelingChart">
    <div id="lineChart" style="width:100%;height:200px"></div>
  </div>
</template>

<script>
export default {
  data(){
    return{

    }
  },
  mounted(){
    this.initChart()
  },
  methods:{
    initChart(){
      let self = this
      this.lineChart = this.$echarts.init(document.getElementById('lineChart'))
      this.lineChart.setOption({
        tooltip: {
          trigger: 'axis'
        },
        legend: {},
        toolbox: {
          show: true,
          feature: {
            dataZoom: {
              yAxisIndex: 'none'
            },
            dataView: { readOnly: false },
            magicType: { type: ['line', 'bar'] },
            restore: {},
            saveAsImage: {}
          }
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: ['10s', '20s', '30s', '40s', '50s', '60s']
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            name: 'ego',
            type: 'line',
            data: [10, 11, 13, 11, 12, 12],
            markLine: {
              data: [
                { type: 'average', name: 'Avg' },
                {
                  symbol: 'circle',
                  xAxis:1,
                  label: {
                    position: 'end',
                    formatter: '当前时间'
                  },
                  type: 'max',
                  name: '当前时间'
                }
              ]
            }
          },
          {
            name: 'obj',
            type: 'line',
            data: [1, 8, 2, 5, 3, 2],
            markPoint: {
              data: [{ name: '周最低', value: -2, xAxis: 1, yAxis: -1.5 }]
            },
            markLine: {
              data: [
                { type: 'average', name: 'Avg' },
                [
                  {
                    symbol: 'none',
                    x: '90%',
                    yAxis: 'max'
                  },
                  {
                    symbol: 'circle',
                    label: {
                      position: 'start',
                      formatter: 'Max'
                    },
                    type: 'max',
                    name: '最高点'
                  }
                ]
              ]
            }
          }
        ]
      })
      window.onresize =function(){
        self.lineChart.resize()
      }
    }
  }
}
</script>

<style lang="scss">
.labelingChart{
  width: 100%;
  height: 100%;
}
</style>
