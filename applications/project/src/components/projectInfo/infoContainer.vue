<template>
  <div class="infoContainer">
    <div class="header">
      <div class="projectSVG"></div>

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
      <div class="statistics-item" v-for="(item, index) in statisticsList" @click="toPath(item)" :key="index">
        <div class="White-background"></div>
        <!-- 通过定位升级层级 -->
        <div class="statistics-item-up">
          <svg-icon icon-class="projectInfoStatistics" class="projectInfoStatistics" style="width:60px;height:60px" />
          <div class="statistics-project-info">
            <div class="statistics-item-label">
              {{ item.label }}
            </div>
            <div class="statistics-item-number">
              {{ item.Count }}
            </div>
          </div>
        </div>
        <svg-icon icon-class="projectInfoRight" class="projectInfoRight" style="width:40px;height:40px" />
      </div>
    </div>

    <div class="charts">
      <div class="charts-title">
        <span>
          统计数据
        </span>
        <svg-icon icon-class="projectHomeSet" class="projectHomeSet" style="width:18px;height:18px" />
      </div>

      <div class="charts-item">
        <div class="chart-left">
          <!-- <barChartVue /> -->
          <div id="bar"></div>
        </div>

        <div class="chart-right">
          <div id="pie" style="display: flex; justify-content: center;">
            <div id="pieLegend"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import jsCookie from 'js-cookie'
import barChartVue from './charts/barChart.vue'
import * as d3 from "d3";
export default {
  components: {
    barChartVue
  },
  data() {
    return {
      projectInfo: {},
      statisticsList: [
        {
          label: "数据集",
          Count: 0
        }, {
          label: "算法",
          Count: 0
        }, {
          label: "连接器",
          Count: 0
        }
      ],
      flowId: null
    }
  },
  created() {
    this.getprojectInfo()
    this.getDataSet()
    this.getScripts()
    this.getConnectors()
  },
  mounted() {
    this.getlist()
    this.getPie()
  },
  methods: {
    getPie() {
      this.$api['findAll']('func_project_scene_statistics', { project: this.$route.params.id }).then(res => {
        this.statisticsList[1].Count = res.count
      })
      const res = [
        {
          "scenes_name": "kpi0.2",
          "count_num": 180
        },
        {
          "scenes_name": "李浩东",
          "count_num": 100
        },
        {
          "scenes_name": "晴天2",
          "count_num": 40
        },
        {
          "scenes_name": "kpi0.1",
          "count_num": 15
        },
        {
          "scenes_name": "wodelu",
          "count_num": 13
        },
      ]
      // let dataList = [30, 10, 43, 55, 13, 100];
      const colors = d3.scaleOrdinal(['#4992ff', '#7cffb2', '#fddd60', '#ff6e76', '#58d9f9', '#05c091', '#ff8a45', '#8d48e3', '#dd79ff'])
      const dataList = res.map(it => it.count_num)
      const dataNameList = res.map(it => it.scenes_name)
      // 将源数据转换为可以生成饼图的数据(有起始角度（startAngle）和终止角度（endAngle）)
      let piedata = d3.pie()(dataList);
      // 画布的参数
      let mapWidth = 260;
      let mapHeight = 260;
      let mapPadding = 10
      // 定义画布—— 宽 300 高 300 外边距 10px
      let svgMap = d3.select("#pie").append('svg').attr("width", mapWidth).attr("height", mapHeight).style("margin", "10px")
      let svgLegend = d3.select("#pieLegend").append('svg').attr("width", 140).attr("height", 260).style("margin", "10px")
      //定义弧形生成器
      let innerRadius = 0;//内半径，为0则中间没有空白
      let outerRadius = mapWidth / 2 - mapPadding; //外半径
      let arc_generator = d3.arc()
        .innerRadius(innerRadius)
        .outerRadius(outerRadius);
      // 创建分组
      let groups = svgMap.selectAll("g")
        .data(piedata)
        .enter()
        // 添加分组
        .append("g")
        .attr("transform", "translate(" + (mapWidth / 2) + "," + (mapHeight / 2) + ")")
        // .attr('stroke', 'white')
        // .attr('stroke-width', 1) //分割线

      let colorScale = d3.scaleOrdinal()
            .domain(d3.range(piedata.length))
            .range(d3.schemeSet3);
      // 绘制饼图——添加弧形路径
      groups.append("path")
        // 给路径填充不同的颜色
        .attr("fill", function (d, i) {
          //定义颜色比例尺，让不同的扇形呈现不同的颜色
          return colorScale(i);
        })
        // .attr('fill', colors)
        // 根据饼图数据，绘制弧形路径
        .attr("d", function (d) {
          return arc_generator(d);   //调用弧生成器，得到路径值
        })
      // 添加文字
      groups.append("text")
        .attr("transform", function (d) {//位置设在中心处
          return "translate(" + arc_generator.centroid(d) + ")";
        })
        .attr("text-anchor", "middle")
        .text(function (d, i) {
          // return `${dataNameList[i]} - ${d.data}`;
          return d.data
        })
      
      const tooltip=d3.select("body")
				.append("div")
				.attr("class","tooltip")
				.style("opacity",0.0);
      
      /*
        鼠标移入时，
        （1）通过 selection.html() 来更改提示框的文字
        （2）通过更改样式 left 和 top 来设定提示框的位置
        （3）设定提示框的透明度为1.0（完全不透明）
        */
      groups.on("mouseover",function(event, d){
        d3.select(this)
            .transition()
            .duration(10)
            // .attr("fill","#5070cd")
            .style("opacity",0.8);
        tooltip.html(`${dataNameList[d.index]} - ${d.data}`)
          .style("left",(event.pageX)+"px")
          .style("top",(event.pageY+20)+"px")
          .style("opacity",1.0);
        // tooltip.style("box-shadow","10px 0px 0px"+colorScale(i));//在提示框后添加阴影
        })
        .on("mousemove",function(event, d){
          /* 鼠标移动时，更改样式 left 和 top 来改变提示框的位置 */
          tooltip.style("left",(event.pageX)+"px")
              .style("top",(event.pageY+20)+"px");
        })
        .on("mouseout",function(d){
          d3.select(this)
            .transition()
            .duration(10)
            // .attr("fill","#5070cd")
            .style("opacity",1);
          //鼠标移除 透明度设为0
          tooltip.style("opacity",0.0);
        })

      const legend = svgLegend.append('g').attr('transform', 'translate(40, 50)')

      legend.selectAll('rect').data(dataNameList).enter()
          .append('circle')
          .attr('r', 7)
          .attr('cy', (v, i) => { return i*20+5 })
          // .attr('fill', colors)
          .attr("fill", function (d, i) {
            //定义颜色比例尺，让不同的扇形呈现不同的颜色
            return colorScale(i);
          })

      legend.selectAll('text').data(dataNameList).enter()
          .append('text')
          .text((v, i) => { return v })
          .attr('x', 15)
          .attr('y', (v, i) => { return i*20+10 })
          .attr('font-size', '0.8em')
    },
    getlist() {
      const res = [
        {
          "scenes_name": "sunny",
          "count_num": 60
        },
        {
          "scenes_name": "晴天2",
          "count_num": 40
        },
        {
          "scenes_name": "kpi0.2",
          "count_num": 16
        },
        {
          "scenes_name": "李浩东",
          "count_num": 13
        },
        
      ]
      /* 制作画布 */
      let width = 800;//画布宽度
      let height = 280;//画布高度
      let svg = d3.select("#bar")
        .append("svg")
        .attr("width", width)
        .attr("height", height);
      
      let padding = { left: 30, right: 30, top: 20, bottom: 20 }; //画布周边的空白

      const datas = res.map(it => it.count_num)
      const category = res.map(it => it.scenes_name)

      /* 定义坐标轴比例尺 */
      //x轴比例尺
      let ranges = d3.range(datas.length)//ranges是datas数组下标集合的一个数组
      let xScale = d3.scaleBand()
        .domain(ranges) //这里装的是一个数组
        .range([0, width - padding.left - padding.right])

      //y轴比例尺
      // let min = d3.min(datas);
      let max = d3.max(datas);
      let yScale = d3.scaleLinear()
        .domain([0, max])//值域范围，即y轴的最大最小值
        .range([height - padding.top - padding.bottom, 0]);

      /* 定义坐标轴 */
      //X轴
      let xAxis = d3.axisBottom(xScale);
      //Y轴
      let yAxis = d3.axisLeft(yScale);

      /* rect */
      //矩形之间的空白
      let rectPadding = 16;
      const barWidth = 30;
      //添加矩形元素
      let rects = svg.selectAll(".Rect")
        .data(datas)
        .enter()
        .append("rect")//添加矩形
        .attr("class", "Rect")//添加类名
        .attr("transform", "translate(" + padding.left + "," + padding.top + ")")//矩形的位置
        .attr("x", function (d, i) {//生成的矩形距离画布左侧的距离
          return xScale(i) + rectPadding / 2 + (xScale.bandwidth() - rectPadding - barWidth) / 2;
        })
        .attr("y", function (d, i) {//生成的矩形距离画布顶部的距离
          return yScale(d);
        })
        // .attr("width", xScale.bandwidth() - rectPadding)//根据比例尺来计算出矩形的宽度
        
        .attr("width", barWidth)//根据比例尺来计算出矩形的宽度
        .attr("height", function (d) {
          return height - padding.top - padding.bottom - yScale(d);//画布高度-距离顶部-距离底部-矩形距离顶部的高算出矩形的高度
        })
        .attr("fill", "#4a92ff");//矩形颜色
      //添加文字元素
      let texts = svg.selectAll(".MyText")
        .data(datas)
        .enter()
        .append("text")//添加图形数据
        .attr("class", "MyText")
        .attr("transform", "translate(" + padding.left + "," + padding.top + ")")
        .attr("x", function (d, i) {
          return xScale(i) + rectPadding / 2;
        })
        .attr("y", function (d) {
          return yScale(d);
        })
        .attr("dx", function () {//文字距离矩形左边的距离
          return (xScale.bandwidth() - rectPadding * 2) / 2;
        })
        .attr("dy", function (d) {//文字距离矩形顶部的距离
          return -2;
        })
        .text(function (d) {
          return d;
        })

      //添加坐标轴元素
      //添加X轴
      svg.append("g")
        .attr("class", "axis")
        .attr("transform", "translate(" + padding.left + "," + (height - padding.bottom) + ")")
        .call(xAxis)
        .selectAll('text')
        .text((d, i) => category[i])
        .style('font-size', '12px')//默认字体大小为10px
      //添加Y轴
      svg.append("g")
        .attr("class", "axis")
        .attr("transform", "translate(" + padding.left + "," + padding.top + ")")
        .call(yAxis)

      const tooltip=d3.select("body")
				.append("div")
				.attr("class","tooltip")
				.style("opacity",0.0);
      
      /*
        鼠标移入时，
        （1）通过 selection.html() 来更改提示框的文字
        （2）通过更改样式 left 和 top 来设定提示框的位置
        （3）设定提示框的透明度为1.0（完全不透明）
        */
      svg.selectAll(".Rect")
        .on("mouseover",function(event, d){
          d3.select(this)
            .transition()
            .duration(10)
            // .attr("fill","#5070cd")
            .style("opacity",0.8);
          tooltip.html(`${d}`)
            .style("left",(event.pageX)+"px")
            .style("top",(event.pageY+20)+"px")
            .style("opacity",1.0);
        // tooltip.style("box-shadow","10px 0px 0px"+colorScale(i));//在提示框后添加阴影
        })
        .on("mousemove",function(event, d){
          /* 鼠标移动时，更改样式 left 和 top 来改变提示框的位置 */
          tooltip.style("left",(event.pageX)+"px")
              .style("top",(event.pageY+20)+"px");
        })
        .on("mouseout",function(d){
          d3.select(this)
            .transition()
            .duration(10)
            // .attr("fill","#4a92ff")
            .style("opacity",1);
          //鼠标移除 透明度设为0
          tooltip.style("opacity",0.0);
        })
    },
    toFlow() {
      this.$router.push({
        name: 'projectFlow', params: {
          id: this.flowId
        }
      })
    },
    toPath(item) {
      if (item.label == "数据集") {
        this.$router.push(`/dataSet/dataSetList/${this.$route.params.id}`)
      } else if (item.label == "算法") {
        this.$router.push(`/script/scriptList/${this.$route.params.id}`)
      }
    },
    getprojectInfo() {
      this.$api['findItem']('projects', this.$route.params.id).then(res => {
        console.log(res, 'res')
        this.projectInfo = res.attributes
        this.flowId = res.relationships.flow.data.id
        jsCookie.set('flowId', res.relationships.flow.data.id)
      })
    },
    getDataSet() {
      this.$api['findAll']('datasets', { project: this.$route.params.id }).then(res => {
        this.statisticsList[0].Count = res.count
      })
    },
    getScripts() {
      this.$api['findAll']('scripts', { project: this.$route.params.id }).then(res => {
        this.statisticsList[1].Count = res.count
      })
    },
    getConnectors() {
      this.$api['findAll']('connectors', { project: this.$route.params.id }).then(res => {
        this.statisticsList[2].Count = res.count
      })
    }
  }
}
</script>

<style lang="scss">

.tooltip{
	position: absolute;
	width: 120px;
	height: auto;
  padding: 10px;
	font-family: simsun;
	font-size: 14px;
	text-align: center;
	color: #fff;
  // border: 2px solid #FF7900;
	// background-color: #fff;
	border-radius: 5px;

  box-shadow: 0px 8px 16px 0px #00000014;
  background: #0B0C0EBF;
}
 
// .tooltip:after{ 
// 	content: '';
// 	position: absolute;
// 	bottom: 100%;
// 	left: 20%;
// 	margin-left: -8px;
// 	width: 0;
// 	height: 0;
// 	border-bottom: 12px solid #fff;
// 	border-right: 12px solid transparent;
// 	border-left: 12px solid transparent;
// }
.infoContainer {
  width: 77%;
  padding-right: 24px;

  .header {
    width: 100%;
    display: flex;
    position: relative;
    margin-left: 20px;

    .projectSVG {
      width: 96px;
      height: 96px;
      background: #F3F4F7;
      border-radius: 8px;
    }

    .project-desc {
      margin-left: 16px;
      display: flex;
      flex-direction: column;

      .project-name {
        font-family: 'Poppins';
        font-style: normal;
        font-weight: 600;
        font-size: 28px;
        line-height: 40px;
        color: #2D2F39;
      }

      .project-explain {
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

    .el-button--primary {
      width: 120px !important;
      height: 40px !important;
      background: #FF7900;
      border-color: #FF7900;
      position: absolute;
      right: 24px;
      top: 10px;
    }
  }

  .statistics {
    margin-top: 40px;
    display: flex;
    flex-wrap: wrap;

    .statistics-item {
      cursor: pointer;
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

      .White-background {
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
      .statistics-item-up {
        position: absolute;
        left: 24px;
        top: 32px;
        display: flex;
        align-items: center;

        .statistics-project-info {
          height: 60px;
          margin-left: 24px;

          .statistics-item-label {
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

          .statistics-item-number {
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

      .projectInfoRight {
        position: absolute;
        right: 24px;
        top: 44px;
      }
    }
  }

  .charts {
    margin-top: 40px;

    .charts-title {
      margin-bottom: 24px;
      padding: 0 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;

      span {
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

    .charts-item {
      width: 100%;
      display: flex;
      margin-bottom: 10px;

      .chart-left {
        width: 60%;
        height: 283px;
        // background: rgba($color: #000000, $alpha: .1);
        /* 01 Netural/N040 */

        border: 1px solid #F3F4F7;
        /* Light/Depth-Z100 */

        box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 2px 4px rgba(0, 0, 0, 0.04);
        border-radius: 12px;
        margin-left: 24px;

      }

      .chart-right {
        width: calc(40% - 24px);
        height: 283px;
        // background: rgba($color: #000000, $alpha: .3);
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
  .statistics-item {
    margin-bottom: 10px;
  }
}</style>