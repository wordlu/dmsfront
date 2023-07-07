<template>
  <div class="svg">
	  
  </div>
</template>

<script>
import * as d3 from 'd3'
// import {chart} from "@/assets/js/chart.js"
export default {
    name: 'HelloWorld',
    data () {
        return {
            // arr: [1,2,3,4,5]
        }
    },
    mounted() {
        this.getData()
    },
    methods: {
        getData() {
            var w = 960;
            var h = 484;
            const colorData = {}
            console.log(d3.schemeCategory10)
            const colorsArr = ['#8f00ff', '#00c2ff', '#ced138', '#50bbae', '#ffe380', '#ced138', '#ffbb80', '#ff7900', '#a05412']
            const _colors = d3.scaleOrdinal(colorsArr)
            const config = {
                margins: {top: 80, left: 80, bottom: 50, right: 80},
                textColor: 'black',
                gridColor: 'gray',
                ShowGridX: [1, 2, 3, 4, 5, 6, 7 ,8, 9, 10],
                ShowGridY: [20, 40, 60, 80, 100, 120, 140 ,160, 180, 200],
                title: '图表',
                pointSize: 5,
                hoverColor: 'white',
                animateDuration: 1000
            }
            // 点数据
            // const data = [{"x":"测试1","y":119,"t":1},{"x":"测试1","y":100,"t":1},{"x":"测试1","y":74,"t":2},{"x":"测试1","y":60,"t":2},{"x":"测试1","y":40,"t":3},{"x":"测试1","y":20,"t":3},
            //     {"x":"测试2","y":122,"t":1},{"x":"测试2","y":110,"t":1},{"x":"测试2","y":82,"t":2},{"x":"测试2","y":67,"t":2},{"x":"测试3","y":120,"t":1},{"x":"测试3","y":120,"t":1},{"x":"测试3","y":78,"t":2},{"x":"测试3","y":78,"t":2},{"x":"2021-12-23","y":120,"t":1},{"x":"2021-12-23","y":100,"t":1},{"x":"2021-12-23","y":86,"t":2},{"x":"2021-12-23","y":65,"t":2},{"x":"2021-12-24","y":124,"t":1},{"x":"2021-12-24","y":121,"t":1},{"x":"2021-12-24","y":77,"t":2},{"x":"2021-12-24","y":75,"t":2},{"x":"2021-12-25","y":109,"t":1},{"x":"2021-12-25","y":103,"t":1},{"x":"2021-12-25","y":91,"t":2},{"x":"2021-12-25","y":80,"t":2}]
            // 柱状图数据
            const data1 = [
              {
                  "x": "测试1",
                  "y": 120,
                  "h": 20,
                  "t": 1
              },
              {
                  "x": "测试1",
                  "y": 74,
                  "h": 14,
                  "t": 2
              },
              {
                  "x": "测试1",
                  "y": 40,
                  "h": 20,
                  "t": 2
              },
              {
                  "x": "测试2",
                  "y": 122,
                  "h": 12,
                  "t": 1
              },
              {
                  "x": "测试2",
                  "y": 82,
                  "h": 15,
                  "t": 2
              },
              {
                  "x": "测试3",
                  "y": 120,
                  "h": 10,
                  "t": 1
              },
              {
                  "x": "测试3",
                  "y": 0,
                  "h": 10,
                  "t": 1
              },
              {
                  "x": "测试4",
                  "y": 0,
                  "h": 40,
                  "t": 1
              },
            ]

            const g_width= w - config.margins.left - config.margins.right //g元素(图表的宽度)
            const g_height= h - config.margins.top - config.margins.bottom //g 元素的高

            // var scaleY = d3.scaleLinear()
            //     .domain([0, Math.ceil(d3.max(config.ShowGridY, (d) => d)/10)*10])
            //     .range([g_height, 0])

            // y轴
            const scaleY = d3.scaleBand()
                .domain(data1.map((d) => d.x))
                .range([g_height, 0])
            // x轴
            const scaleX = d3.scaleLinear()
                .domain([0, Math.ceil(d3.max(data1.map((d) => d.y))+40)])
                .range([0, g_width])

            const svg = d3.select(".svg")
                .append("svg")
                .attr("width", w)
                .attr("height", h)
                .style("background-color", "null")
								
            
            const nameArr = data1.map(it => it.x)
            const yArr = Array.from(new Set(nameArr))
            const left = g_width/(data1.length/2)
            const top = g_height/(yArr.length*2)
            //画点
            // let points = svg.selectAll('.point')
            //     .data(data);
            // points.enter()
            //     .append('circle')
            //     .classed('point', true)
            //     .merge(points)
            //     .attr('transform', 'translate('+ (config.margins.left+left-12.5) +',' + config.margins.top + ')')
            //     .attr('cx', (d) => scaleX(d.y))
            //     .attr('cy', (d) => scaleY(d.x))
            //     .attr('r', 0)
            //     .attr('fill', (d, i) => {
            //         if (colorData[d.x]) {
            //             return colorData[d.x]
            //         } else {
            //             const len = Object.keys(colorData);
            //             const colorVal =  _colors(len.length)
            //             colorData[d.x] = colorVal
            //             return colorVal
            //         }
            //     })
            //     .transition().duration(config.animateDuration)
            //     .attr('r', config.pointSize)
						
            const axis = d3.axisBottom(scaleX)
                   .ticks(15) //控制坐标轴上的刻度个数
                  //  .tickSize(10) //控制刻度的大小
                   .tickPadding(5) //设置标签数字与坐标轴的距离
            //画坐标轴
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
            // svg.append("g")
            //     .attr('transform', 'translate('+ config.margins.left +',' + (parseFloat(config.margins.top) + parseFloat(g_height)) + ')')
            //     .attr('class', 'xAxis')
            //     .call(d3.axisBottom(scaleX));
            // svg.append("g")
            //     .attr('transform', 'translate('+ config.margins.left +',' + config.margins.top + ')')
            //     .attr('class', 'yAxis')
            //     .call(d3.axisLeft(scaleY));
            //画线
            // d3.selectAll('.yAxis .tick')
            //     .each(function(d, i){
            //         if (config.ShowGridY.indexOf(d) > -1){
            //             d3.select(this).append('line')
            //                 .attr('class','grid')
            //                 .attr('stroke', config.gridColor)
            //                 .attr('x1', 0)
            //                 .attr('y1', 0)
            //                 .attr('x2', g_width)
            //                 .attr('y2', 0);
            //         }
            //     });
          
            // d3.selectAll('.xAxis .tick')
            //     .each(function(d, i){
            //         if (config.ShowGridX.indexOf(d) > -1){
            //             d3.select(this).append('line')
            //                 .attr('class','grid')
            //                 .attr('stroke', config.gridColor)
            //                 .attr('x1', 0)
            //                 .attr('y1', 0)
            //                 .attr('x2', 0)
            //                 .attr('y2', -g_height);
            //         }
            //     });
            // parseFloat(top)
            //画柱状图
            let bars = svg.selectAll('.bar')
                .data(data1);
            bars.enter()
                .append('rect')
                .attr('class','bar')
                .merge(bars)
                .attr('transform', 'translate('+ (Number(config.margins.left)) +','+ (Number(config.margins.top) + top - 11) +')')
                .attr('y', (d) => {
                    return scaleY(d.x) - 5
                })
                .attr('x', (d) => scaleX(d.y))
                .attr('height', 32)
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
                // .attr('fill', (d) => {
                //     return colorData[d.x]
                // })
                // .transition().duration(config.animateDuration)
                // .attr('width', (d) => {
                //     debugger
                //     return g_height - scaleX(d.h)
                // })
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

