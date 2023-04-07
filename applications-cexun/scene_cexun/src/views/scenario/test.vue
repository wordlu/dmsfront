<!--
 * @Author: your name
 * @Date: 2021-12-24 16:33:05
 * @LastEditTime: 2021-12-30 14:47:43
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \data-management-system\src\views\scenario\test.vue
-->
<template>
  <div class="test">
    <div id="chart" style="width:100%;height:300px"></div>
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
      let lineChart =  this.$echarts.init(document.getElementById('chart'))
      let icon = '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg t="1640571258283" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2100" width="16" height="16" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><style type="text/css"></style></defs><path d="M511.999488 819.413462 72.8374 204.586538 951.1626 204.586538Z" p-id="2101" fill="#d81e06"></path></svg>'
      icon = encodeURIComponent(icon)
      icon = 'data:image/svg+xml;utf8,' + icon
      icon = 'image://' + icon

      let icon2 = '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg t="1640572785855" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2437" xmlns:xlink="http://www.w3.org/1999/xlink" width="16" height="16"><defs><style type="text/css"></style></defs><path d="M951.1626 819.412438 72.8374 819.412438 511.999488 204.586538Z" p-id="2438" fill="#d81e06"></path></svg>'
      icon2 = encodeURIComponent(icon2)
      icon2 = 'data:image/svg+xml;utf8,' + icon2
      icon2 = 'image://' + icon2

      let bicon = '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg t="1640762533203" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1975" xmlns:xlink="http://www.w3.org/1999/xlink" width="16" height="16"><defs><style type="text/css"></style></defs><path d="M511.999488 819.413462 72.8374 204.586538 951.1626 204.586538Z" p-id="1976" fill="#1296db"></path></svg>'
      bicon = encodeURIComponent(bicon)
      bicon = 'data:image/svg+xml;utf8,' + bicon
      bicon = 'image://' + bicon

      let bicon2 = '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg t="1640762566637" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2218" xmlns:xlink="http://www.w3.org/1999/xlink" width="16" height="16"><defs><style type="text/css"></style></defs><path d="M951.1626 819.412438 72.8374 819.412438 511.999488 204.586538Z" p-id="2219" fill="#1296db"></path></svg>'
      bicon2 = encodeURIComponent(bicon2)
      bicon2 = 'data:image/svg+xml;utf8,' + bicon2
      bicon2 = 'image://' + bicon2

      let data=[]
      let pointData = []

      let blueData = []
      let bPointData = []
      for(let i=0;i<400;i++){
        let item = Math.floor(Math.random() * (25 - 75)) + 25
        let obj = {}
        if(item > 23){
          obj.symbol = icon
          obj.symbolSize = 10
          obj.name = '三角'
          obj.xAxis = i
          obj.yAxis = item + 5
        }else if(item < -23){
          obj.symbol = icon2
          obj.symbolSize = 10
          obj.name = '三角'
          obj.xAxis = i
          obj.yAxis = item - 5
        }else{
          obj.symbol='null'
        }
        data.push([i,item])
        pointData.push(obj)

        let bitem = Math.floor(Math.random() * (25 - 75)) + 25
        let bobj = {}

        if(bitem > 23){
          bobj.symbol = bicon
          bobj.symbolSize = 10
          bobj.name = '三角'
          bobj.xAxis = i
          bobj.yAxis = bitem + 5
        }else if(bitem < -23){
          bobj.symbol = bicon2
          bobj.symbolSize = 10
          bobj.name = '三角'
          bobj.xAxis = i
          bobj.yAxis = bitem - 5
        }else{
          bobj.symbol='null'
        }

        blueData.push([i,bitem])
        bPointData.push(bobj)
      }
      lineChart.setOption({
        title: {
          text: 'Beijing AQI',
          left: '1%'
        },
        legend: {
          data: ['LEFT','RIGHT']
        },
        animation: false,
        tooltip: {
          trigger: 'none',
          axisPointer: {
            type: 'cross'
          }
        },
        grid: {
          left: '5%',
          right: '15%',
          bottom: '10%'
        },
        xAxis: {
          type: 'category',
          axisTick: {
            alignWithLabel: true
          },
          axisPointer: {
            label: {
              formatter: function (params) {
                return (
                  '毫秒 ms' +
                  params.value
                );
              }
            }
          },
          data: data.map(function (item) {
            return item[0];
          })
        },
        yAxis: {
          max:60,
          min:-60
        },
        toolbox: {
          right: 10,
          feature: {
            dataZoom: {
              yAxisIndex: 'none'
            },
            restore: {},
            saveAsImage: {}
          }
        },
        dataZoom: [
          {
            startValue: '2014-06-01'
          },
          {
            type: 'inside'
          }
        ],
        series: [
          {
            name: 'RIGHT',
            type: 'line',
            symbol: 'none',
            data: data.map(function (item) {
              return item[1];
            }),
            markPoint: {
              data: pointData,
              tooltip: {
                  trigger: 'item',
                  position: 'top',
                  formatter: function(param) {
                      return param.name;
                  }
              }
            }
          },{
            name: 'LEFT',
            type: 'line',
            symbol: 'none',
            lineStyle:{
              normal:{
                color:'blue'
              }
            },
            data: blueData.map(function (item) {
              return item[1];
            }),
            markPoint: {
              data: bPointData,
              tooltip: {
                  trigger: 'item',
                  position: 'top',
                  formatter: function(param) {
                      return param.name;
                  }
              }
            }
          }
        ]
      })
    }
  }
}
</script>

<style>

</style>
