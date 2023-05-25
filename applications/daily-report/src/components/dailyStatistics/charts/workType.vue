<template>
  <div id="workType">
    <div class="chart"></div>
    <div class="table">
      <el-table
        :data="statisticsData"
        border
        style="width: 100%">
        <el-table-column
          v-if="type == 'personal'"
          label="项目"
          width="180">
          <template slot-scope="scope">
            {{ scope.row.projectkey }}
          </template>
        </el-table-column>

        <el-table-column
          v-if="type == 'project'"
          label="姓名"
          width="180">
          <template slot-scope="scope">
            {{ scope.row.account }}
          </template>
        </el-table-column>

        <el-table-column
          v-for="(item,index) in workTypes"
          :key="index"
          :label="item.lable">
          <template slot-scope="scope">
            <span v-if="scope.row[item.lable]">
              {{ parseFloat(parseFloat(scope.row[item.lable]).toFixed(1)) }}
            </span>
          </template>
        </el-table-column>

        <el-table-column
          label="合计"
          fixed="right"
          width="180">
          <template slot-scope="scope">
            <span v-if="scope.row.totaltime">
              {{ parseFloat(parseFloat(scope.row.totaltime).toFixed(1)) }}
            </span>
            
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
export default {
  props:{
    search:Object,
    statisticsData:Array,
    type:String,
    activeProject:String,
    title:String
  },
  data(){
    return{
      tableData:[],
      projects:[],
      paddings:{
        left:40,
        right:40,
        top:80,
        bottom:40
      },
      svgWidth:0,
      workTypes:[
        {
          lable:"项目管理",
          legendStatus:true
        },{
          lable:"售前支持",
          legendStatus:true
        },{
          lable:"需求分析",
          legendStatus:true
        },{
          lable:"编码及实现",
          legendStatus:true
        },{
          lable:"上线部署",
          legendStatus:true
        },{
          lable:"验收与售后",
          legendStatus:true
        },{
          lable:"架构及详细设计",
          legendStatus:true
        },{
          lable:"测试设计及执行",
          legendStatus:true
        }
      ],
      dataInfo: [],
      matrix:[],
      maxY:0,
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      isdraw:false
    }
  },
  watch:{
    statisticsData: {
      handler: function (val) {
        this.getStatisicsInfo(true) 
      },
      deep: true
    }
  },
  mounted(){
    this.$nextTick(()=>{
      this.svgWidth = $('#workType').width();
      this.getStatisicsInfo() 
    })
  },
  methods:{
    getStatisicsInfo(update){
      this.dataInfo = this.statisticsData;
      this.projects = []
      let matrix = []
      let count = {}
      for(let i = 0;i<this.dataInfo.length;i++){
        // 获取project
        if(this.dataInfo[i].projectkey){
          let project = this.projects.filter((item)=>{
            return item == this.dataInfo[i].projectkey
          })
          if(project.length==0){
            this.projects.push(this.dataInfo[i].projectkey)
          }
        }else{
          let project = this.projects.filter((item)=>{
            return item == this.dataInfo[i].account
          })
          if(project.length==0){
            this.projects.push(this.dataInfo[i].account)
          }
        }
      }
      for(let j=0;j<this.workTypes.length;j++){
        matrix.push([])
        for(let k=0;k<this.projects.length;k++){{
          matrix[j].push([this.projects[k]])
        }}

        for(let i = 0;i<this.dataInfo.length;i++){
          for(let key in this.dataInfo[i]){
            if(key == this.workTypes[j].lable){
              matrix[j].forEach((item,index)=>{
                if(this.dataInfo[i].projectkey){
                  if(item[0] == this.dataInfo[i].projectkey){
                    matrix[j][index].push(key)
                    matrix[j][index].push(this.dataInfo[i][key],j,index)
                  }
                }else{
                  if(item[0] == this.dataInfo[i].account){
                    matrix[j][index].push(key)
                    matrix[j][index].push(this.dataInfo[i][key],j,index)
                  }
                }
              })
            }
          }
        }
      }
      for(let i=0;i<matrix.length;i++){
        for(let j=0;j<matrix[i].length;j++){
          if(matrix[i][j][2]){

            if(count[matrix[i][j][0]+"_min"] == undefined){
              count[matrix[i][j][0]+"_min"] = 0
            }else{
              count[matrix[i][j][0]+"_min"] = count[matrix[i][j][0]+"_max"]
            }

            if(count[matrix[i][j][0]+"_max"] == undefined){
              count[matrix[i][j][0]+"_max"] = matrix[i][j][2]
            }else{
              count[matrix[i][j][0]+"_max"] += matrix[i][j][2]
            }

            if(count[matrix[i][j][0]+"_max"] > this.maxY){
              this.maxY = count[matrix[i][j][0]+"_max"]
            }

            matrix[i][j][5] = count[matrix[i][j][0]+"_min"]
            matrix[i][j][6] = count[matrix[i][j][0]+"_max"]

          }
        }
      }

      this.matrix = matrix;
      
      if(typeof update == 'boolean'){
        this.updateDraw();
      }else{
        this.draw();
      }

    },
    draw(){
      let self = this
      this.d3 = this.$d3;
      let d3 = this.d3
      //初始化画板
      this.svg = this.d3.select(".chart").append('svg')
      let svg = this.svg


      this.projectsList = []
      this.rangeX = []
      
      this.setxAxis(this.svg,this.d3,this.projectsList,this.rangeX,this.xScale);
      this.setyAxis(this.svg,this.d3,this.yScale);

      this.setBar(this.svg,this.d3,this.projectsList,this.xScale,this.yScale,this.workTypes);
      this.setLegend(this.svg,this.d3,this.workTypes)

      this.svg.call(
        this.d3.zoom()
          .translateExtent([[0,0], [Infinity, 400]])
          .scaleExtent([1,1])
          .on('zoom',zoomed)
      )

      function zoomed({transform}){
        const scaledX = transform.rescaleX(self.xScale);
        self.xAxis.scale(scaledX);
        d3.select(this).select('.r-xAxis').call(self.xAxis);

        let rects = svg.selectAll("rect");
        rects.attr("transform",transform)
        let barText = svg.selectAll(".row-text");
        barText.attr("transform",transform)
      }
      
    },
    updateDraw(){   
      this.d3.select(".chart").selectAll('*')
      .remove();  
      this.draw();
    },
    setxAxis(svg,d3,projectsList,rangeX,xScale){
      svg.selectAll('.r-yAxis .tick')
        .append('line')
        .attr('class', 'row-grid')
        .attr('x1', 0)
        .attr('x2', this.svgWidth - this.paddings.left - this.paddings.right)
        .attr('y1', 0)
        .attr('y2', 0)
        
      // 设置 x 轴刻度及间距
      projectsList = this.projects
      // let intervalX = (this.svgWidth - (this.paddings.left + this.paddings.right)) / (this.projects.length);
      // for(let i=0;i<this.projects.length;i++){
      //   this.$set(projectsList,i,this.projects[i])
      // }

      // projectsList.push('')

      // for(let i=0;i<projectsList.length;i++){
      //   this.$set(rangeX,i,this.paddings.left + (i * intervalX))
      // }
      
      let intervalX = this.svgWidth / 10;
      let newArr = []
      for(let i=0;i<10;i++){
        newArr.push(i)
      }

      for(let i=0;i<10;i++){
        this.$set(rangeX,i,this.paddings.left + (i * intervalX))
      }

      // 设置 x 轴
      this.xScale = d3.scaleLinear() // 序数比例尺
      .domain(newArr)
			.range(rangeX);
			
      this.xAxis = d3.axisBottom()
			.scale(this.xScale)
			.ticks(10)
      .tickFormat(function(d){
        if(d > 0){
          if(projectsList[d - 1]){
            return projectsList[d - 1]
          }else{
            return ''
          }
        }else{
          return ''
        }
      });
			svg.append('g')
      .attr('class', 'r-xAxis')
			.call(this.xAxis)
			.attr("transform", "translate(0," + (400 - this.paddings.bottom) + ")")
      .selectAll("text")


    },
    setyAxis(svg,d3,yScale){
      // 设置 y 轴
			this.yScale = d3.scaleLinear()
        .domain([0, this.maxY])
        .range([400 - this.paddings.bottom, this.paddings.top]);
			let yAxis = d3.axisLeft()
        .scale(this.yScale)
        .ticks(10);
			svg.append('g')
        .attr('class', 'r-yAxis')
        .call(yAxis)
        .attr("transform", "translate(" + this.paddings.left + ",0)");

      // 添加横向网格线
      svg.selectAll('.r-yAxis .tick')
        .append('line')
        .attr('class', 'row-grid')
        .attr('x1', 0)
        .attr('x2', this.svgWidth - this.paddings.left - this.paddings.right)
        .attr('y1', 0)
        .attr('y2', 0);

    },
    setBar(svg,d3,projectsList,xScale,yScale,workTypes){
      let sp = d3.schemePaired;
      let intervalX = this.svgWidth / 10;
      
      for(let i=0;i<workTypes.length;i++){
        let bottom = this.paddings.bottom;
        let bar = svg.selectAll(".bar"+i)
          .data(this.matrix[i])
          .enter().append("g")
          .attr("class", "bar"+i)
          .attr("transform", function(d, idx) {
            if(d[2]){
              return "translate(" + xScale(idx) + "," + yScale(d[6]) + ")";
            }else{
              return "translate(" + xScale(idx) + "," + yScale(0) + ")"
            }
          });
          
        bar.append("rect")
          .attr("x", intervalX - 30)
          .attr("width", 60)
          .attr("height", function(d,i) { 
            if(d[2]){
              if(d[3] == 0){
                return 400 - yScale(d[6]) - bottom - .5;
              }else{
                return 400 - yScale(d[2]) - bottom - .5;
              }
            }else{
              return 0
            }
          })
          .attr("stroke", sp[i])
          .attr("fill", sp[i]);
          
        bar.append("text")
          .attr("dy", ".75em")
          .attr('class', 'row-text')
          .attr("y", function(d,i) { 
            if(d[2]){
              if(d[3] == 0){
                return (400 - yScale(d[6]) - bottom - .5) / 2 - 6;
              }else{
                return (400 - yScale(d[2]) - bottom - .5) / 2 - 6;
              }
            }else{
              return 0
            }
          })
          .attr("x", intervalX)
          .attr("text-anchor", "middle")
          .attr("font-size", "14px")
          .attr("fill", "#000000")
          .text(function(d) {
            if(d[2] < 2){
              return '';
            }else{
              if(d[2]){
                return parseFloat(parseFloat(d[2]).toFixed(1));
              }else{
                return '';
              }
              
            }
          });
      }
    },
    setLegend(svg,d3,workTypes){
      let title = svg.append('g');
      title.append('text')
        .attr('class', 'title-label')
        .attr("dy", 13)
        .style("text-anchor", "start")
        .text(this.activeProject?this.activeProject+`工作量投入统计图(${this.title?this.title:"项目维度"})`:'不同项目的工作量投入统计图(项目维度)')
        .attr('fill', "Black")
        .attr('font-size', '18')
        .attr('font-weight', '580')
        .attr("transform", "translate(" + ((this.svgWidth / 2)- 171) + "," + 5 + ")");

      for(let i=0;i<this.workTypes.length;i++){
        let sp = d3.schemePaired;
        let legend = svg.append('g');
        legend.append('line')
          .attr('x1', 0)
          .attr('y1', 2)
          .attr('x2', 15)
          .attr('y2', 2)
          .attr('stroke', sp[i])
          .attr('stroke-width', 12);
        legend.append('text')
          .attr('class', 'legend-label')
          .attr("dy", -13)
          .style("text-anchor", "start")
          .text(this.workTypes[i].lable)
          .attr('fill', "Black")
          .attr('font-size', '13')
          .attr("transform", "translate(" + 18 + "," + 20 + ")");
        // 图例对应的点击事件	
        legend.attr("transform", "translate(" + (this.paddings.left*2 + i * 130) + "," + this.paddings.top / 2 + ")")
        .on("click", function() {
          let _this = d3.select(this);
          let active = _this.select("text").text().split("data")[0]
          let active_i = workTypes.findIndex((item=>{
            return item.lable == active;
          }));
          if(workTypes[active_i].legendStatus) {
            _this.selectAll("line").attr("stroke", "#d3d3d3");
            _this.selectAll("text").attr("fill", "#d3d3d3");

            svg.selectAll(".bar" + active_i)
              .attr("display", "none");
          } else {
            _this.selectAll("line").attr("stroke", sp[active_i]);
            _this.selectAll("text").attr("fill", "#Black");

            svg.selectAll(".bar" + active_i)
              .attr("display", "show");
          }

          workTypes[active_i].legendStatus = !workTypes[active_i].legendStatus;
        });
      }
    }
  }
}
</script>

<style lang="scss">
#workType{
  svg{
    width: 100%;
    height: 400px;
  }
  .row-grid {
    display: block;
    stroke: #b4b5b5;
    /* shape-rendering: crispedges;*/
    stroke-width: 1;
    opacity: 0.7;
  }
}
</style>