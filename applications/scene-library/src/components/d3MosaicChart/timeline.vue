<template>
  <div class="svg">
	  
  </div>
</template>

<script>
import * as d3 from 'd3'
import i18n from '@/lang'
// import {chart} from "@/assets/js/chart.js"
export default {
    name: 'HelloWorld',
    data () {
        return {
        }
    },
    props: {
      sceneInfo: Object
    },
    mounted() {
        this.getData()
    },
    methods: {
        dealData() {
          if (this.sceneInfo.scene_time_line) {
            const arrs = this.sceneInfo.scene_time_line.map((it, i) => {
              if (it[1] && it[1].length > 0) {
                return it[1].map(item => {
                  let scene = {}
                  scene.x = it[0]
                  scene.y = item.start
                  scene.e = item.end
                  scene.h = item.end - item.start
                  scene.t = i
                  return scene
                })
              }
              return [{x: it[0], y: 0, h: 0, t: i}]
            })
            console.log(arrs.flat())
            return arrs.flat()
          }
          return []
        },
        format(seconds) {
          let hour = Math.floor(seconds / 3600) >= 10 ? Math.floor(seconds / 3600) : '0' + Math.floor(seconds / 3600);
          seconds -= 3600 * hour;
          let min = Math.floor(seconds / 60) >= 10 ? Math.floor(seconds / 60) : '0' + Math.floor(seconds / 60);
          seconds -= 60 * min;
          let sec = seconds >= 10 ? seconds : '0' + seconds;
          return hour + ':' + min + ':' + sec;
        },
        getData() {
            const data1 = this.dealData()
            // const w = 960;
            const w = document.querySelector('.iframe-area').clientWidth - 34*2
            const h = 300;
            const x_scale_num = 15
            const colorData = {}
            const colorsArr = ['#8f00ff', '#00c2ff', '#ced138', '#50bbae', '#ffe380', '#ced138', '#ffbb80', '#ff7900', '#a05412']
            const _colors = d3.scaleOrdinal(colorsArr)
            const config = {
                margins: {top: 10, left: 0, bottom: 90, right: 0},
                textColor: 'black',
                gridColor: 'rgba(255, 255, 255, 0.8)',
                ShowGridX: [1, 2, 3, 4, 5, 6, 7 ,8, 9, 10],
                ShowGridY: [20, 40, 60, 80, 100, 120, 140 ,160, 180, 200],
                title: i18n.global.t(`sceneLib['图表']`),
                pointSize: 5,
                hoverColor: 'white',
                animateDuration: 1000
            }

            const g_width= w - config.margins.left - config.margins.right //g元素(图表的宽度)
            const g_height= h - config.margins.top - config.margins.bottom //g 元素的高

            // y轴
            const scaleY = d3.scaleBand()
                .domain(data1.map((d) => d.x))
                .range([g_height, 0])
            // x轴
            const xMax = d3.max(data1.map((d) => d.e))
            const ava_xMax = xMax / x_scale_num
            const scaleX = d3.scaleLinear()
                .domain([0, Math.ceil(xMax + ava_xMax)])
                .range([0, g_width])

            const svg = d3.select(".svg")
                .append("svg")
                .attr("width", w)
                .attr("height", h)
                .style("background-color", "null")
            const nameArr = data1.map(it => it.x)
            const yArr = Array.from(new Set(nameArr))
            const top = g_height/(yArr.length*2)
           
            const axis = d3.axisBottom(scaleX)
                   .ticks(x_scale_num) //控制坐标轴上的刻度个数
                  //  .tickSize(10) //控制刻度的大小
                   .tickPadding(5) //设置标签数字与坐标轴的距离
                   .tickFormat((d) => this.format(d)) 
            // 画坐标轴
            svg.append("g")
                .attr('transform', 'translate('+ config.margins.left +',' + (parseFloat(config.margins.top) + parseFloat(g_height)) + ')')
                .attr('class', 'xAxis')
                .call(axis)
                .style("color", '#fff')
                
            svg.append("g")
                .attr('transform', 'translate('+ config.margins.left +',' + (parseFloat(config.margins.top)) + ')')
                .attr('class', 'yAxis')
                .call(d3.axisLeft(scaleY))
                .style("color", '#fff')

            svg.append('line')
                .attr('class','grid')
                .attr('stroke', config.gridColor)
                .attr('x1', scaleX(this.sceneInfo.scene_play_starttime) + config.margins.left +1)
                .attr('y1', config.margins.top)
                .attr('x2', scaleX(this.sceneInfo.scene_play_starttime) + config.margins.left +1)
                .attr('y2', g_height + Number(config.margins.top));

            svg.append('line')
                .attr('class','grid')
                .attr('stroke', config.gridColor)
                .attr('x1', scaleX(this.sceneInfo.scene_play_endtime) + config.margins.left)
                .attr('y1', config.margins.top)
                .attr('x2', scaleX(this.sceneInfo.scene_play_endtime) + config.margins.left)
                .attr('y2', g_height + Number(config.margins.top));
            d3.selectAll('.xAxis, .xAxis line, .yAxis').style('display', 'none');

            // d3.selectAll('.xAxis .tick')
            //     .each(function(d, i){
            //             console.log(d)
            //         // if (config.ShowGridX.indexOf(d) > -1){
            //             d3.select(this).append('line')
            //                 .attr('class','grid')
            //                 .attr('stroke', config.gridColor)
            //                 .attr('x1', 0)
            //                 .attr('y1', 0)
            //                 .attr('x2', 0)
            //                 .attr('y2', -g_height);
            //         // }
            //     });
            
            // 画柱状图
            let bars = svg.selectAll('.bar')
                .data(data1);
            bars.enter()
                .append('rect')
                .attr('class','bar')
                .merge(bars)
                .attr('transform', 'translate('+ (Number(config.margins.left)) +','+ (Number(config.margins.top) + top) +')')
                .attr('y', (d) => {
                    return scaleY(d.x) - 5
                })
                .attr('x', (d) => scaleX(d.y))
                .attr('height', top)
                .attr('width', (d) => {
                    return scaleX(d.h)
                })
                .attr('fill', (d, i) => {
                    if (colorData[d.x]) {
                        return colorData[d.x]
                    } else {
                        const len = Object.keys(colorData);
                        const colorVal =  _colors(len.length)
                        colorData[d.x] = colorVal
                        return colorVal
                    }
                })
                .attr('x', (d) => scaleX(d.y))

            
        }
    }
}
</script>

<style>
.box{
    margin: 10% auto;
    width: 600px;
    height: 400px;
    background-color: #ddd;
}

.axisText{
    font-size: 15px;
}

.title{
    font-size: 20px;
}
</style>

