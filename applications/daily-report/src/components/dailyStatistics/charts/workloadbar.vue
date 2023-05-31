<template>
  <div id="workloadbar">
    <div class="barChart">
      <el-card class="box-card">
        <div class="workloadbar"></div>
      </el-card>
    </div>
    
    <el-card class="box-card" style="height:344.9px">
      <div class="table">
        <el-table
          :data="statisticsData"
          stripe
          height="300"
          style="width: 100%">
          <el-table-column
            v-if="type == 'personal'"
            prop="projectkey"
            label="项目"
            width="100">
          </el-table-column>
          <el-table-column
          v-if="type == 'project'"
            prop="account"
            label="姓名"
            width="100">
          </el-table-column>
          <el-table-column
            prop="sumnortime"
            label="正常工时"
            width="100">
          </el-table-column>
          <el-table-column
            prop="sumovertime"
            label="加班工时"
            width="100">
          </el-table-column>
          <el-table-column
            label="合计"
            width="100">
            <template slot-scope="scope">
              {{ scope.row.sumnortime  + scope.row.sumovertime }}
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>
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
  watch:{
    statisticsData: {
      handler: function (val) {
        this.setData(true) 
      },
      deep: true
    }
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
          lable:"正常工时",
          legendStatus:true
        },{
          lable:"加班工时",
          legendStatus:true
        }
      ],
      matrix:[],
      maxY:0
    }
  },
  mounted(){
    this.$nextTick(()=>{
      this.svgWidth = $('#workloadbar').width() - 500;
      this.setData()
    })
  },
  methods:{
    setData(update){
      let count = {}
      this.projects = []
      this.matrix = []
      this.maxY = 0
      for(let j=0;j<this.workTypes.length;j++){
        if(!this.matrix[j]){
          this.matrix[j] = []
        }
        
        for(let i=0;i<this.statisticsData.length;i++){
          if(this.statisticsData[i].projectkey){
            if(this.projects.filter((item)=>{
              return item == this.statisticsData[i].projectkey
            }).length == 0){
              this.projects.push(this.statisticsData[i].projectkey)
            }
            if(j==0){
              this.matrix[j].push([
                this.statisticsData[i].projectkey,this.workTypes[j].lable,this.statisticsData[i].sumnortime
              ])
            }else{
              this.matrix[j].push([
                this.statisticsData[i].projectkey,this.workTypes[j].lable,this.statisticsData[i].sumovertime
              ])
            }
          }else{
            if(this.projects.filter((item)=>{
              return item == this.statisticsData[i].account
            }).length == 0){
              this.projects.push(this.statisticsData[i].account)
            }
            if(j==0){
              this.matrix[j].push([
                this.statisticsData[i].account,this.workTypes[j].lable,this.statisticsData[i].sumnortime
              ])
            }else{
              this.matrix[j].push([
                this.statisticsData[i].account,this.workTypes[j].lable,this.statisticsData[i].sumovertime
              ])
            }
          }
        }
      }

      for(let i=0;i<this.matrix.length;i++){
        for(let j=0;j<this.matrix[i].length;j++){
          if(this.matrix[i][j][2]){
            if(count[this.matrix[i][j][0]+'_min'] !== undefined){
              count[this.matrix[i][j][0]+'_min'] = count[this.matrix[i][j][0]+'_max']
              this.matrix[i][j][3] = count[this.matrix[i][j][0]+'_max']
            }else{
              count[this.matrix[i][j][0]+'_min'] = 0
              this.matrix[i][j][3] = 0
            }

            if(count[this.matrix[i][j][0]+'_max']){
              count[this.matrix[i][j][0]+'_max'] += this.matrix[i][j][2]
              this.matrix[i][j][4] = count[this.matrix[i][j][0]+'_max']
              if(this.matrix[i][j][4] > this.maxY){
                this.maxY = this.matrix[i][j][4]
              }
            }else{
              count[this.matrix[i][j][0]+'_max'] = this.matrix[i][j][2]
              this.matrix[i][j][4] = count[this.matrix[i][j][0]+'_max']

              if(this.matrix[i][j][4] > this.maxY){
                this.maxY = this.matrix[i][j][4]
              }
            }
          }
        }
      }

      if(typeof update == 'boolean'){
        this.updateDraw()
      }else{
        this.draw()
      }
      
    },
    draw(){
      let self = this
      this.d3 = this.$d3;
      let d3 = this.d3
      //初始化画板
      this.svg = this.d3.select(".workloadbar").append('svg')
      let svg = this.svg

      this.projectsList = []
      this.rangeX = []
      
      this.setxAxis(this.svg,this.d3,this.projectsList,this.rangeX,this.xScale);
      this.setyAxis(this.svg,this.d3,this.yScale);

      this.setBar(this.svg,this.d3,this.projectsList,this.xScale,this.yScale);
      this.setLegend(this.svg,this.d3)

      this.svg.call(
        this.d3.zoom()
          .translateExtent([[0,0], [Infinity, 300]])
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
      
      this.d3.select(".workloadbar").selectAll('*')
      .remove(); 
      this.draw();
      
    },
    setxAxis(svg,d3,projectsList,rangeX){
      svg.selectAll('.r-yAxis .tick')
        .append('line')
        .attr('class', 'row-grid')
        .attr('x1', 0)
        .attr('x2', this.svgWidth - this.paddings.left - this.paddings.right)
        .attr('y1', 0)
        .attr('y2', 0);
      let idx;
      if(this.projects.length > 20 || this.projects.length < 15){
        idx = 12
      }else{
        idx = this.projects.length
      }
      // 设置 x 轴刻度及间距
      let intervalX = this.svgWidth / idx;
      let projects = this.projects
      let newArr = []
      for(let i=0;i<idx;i++){
        newArr.push(i)
      }

      for(let i=0;i<idx;i++){
        this.$set(rangeX,i,this.paddings.left + (i * intervalX))
      }
      
      // 设置 x 轴
      this.xScale = d3.scaleLinear() // 序数比例尺
      .domain(newArr)
			.range(rangeX);
			
      this.xAxis = d3.axisBottom()
			.scale(this.xScale)
			.ticks(idx)
      .tickFormat(function(d){
        if(d > 0){
          if(projects[d - 1]){
            return projects[d - 1]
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
			.attr("transform", "translate(0," + (300 - this.paddings.bottom) + ")")
      .selectAll("text")

    },
    setyAxis(svg,d3){
      // 设置 y 轴
			this.yScale = d3.scaleLinear()
        .domain([0, this.maxY])
        .range([300 - this.paddings.bottom, this.paddings.top]);
			this.yAxis = d3.axisLeft()
        .scale(this.yScale)
        .ticks(10);
			svg.append('g')
        .attr('class', 'r-yAxis')
        .call(this.yAxis)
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
    setBar(svg,d3,projectsList,xScale,yScale){
      let sp = d3.schemePaired;
      let idx;
      if(this.projects.length > 20 || this.projects.length < 15){
        idx = 12
      }else{
        idx = this.projects.length
      }
      let intervalX = this.svgWidth / idx;
      for(let i=0;i<this.workTypes.length;i++){
        let bottom = this.paddings.bottom;
        let bar = svg.selectAll(".bar"+i)
          .data(this.matrix[i])
          .enter().append("g")
          .attr("class", "bar"+i)
          .attr("transform", function(d, idx) {
            if(d[4]){
              return "translate(" + xScale(idx) + "," + yScale(d[4]) + ")";
            }else{
              return 0;
            }
          });
          
        bar.append("rect")
          .attr("x", intervalX - 12.5)
          .attr("width", 25)
          .attr("height", function(d,i) { 
            if(d[4]){
              if(d[3] == 0){
                return 300 - yScale(d[2]) - bottom - .5;
              }else{
                return 300 - yScale(d[2]) - bottom - .5;
              }
            }
          })
          .attr("stroke", sp[i])
          .attr("fill", sp[i]);
          
        bar.append("text")
          .attr("dy", ".75em")
          .attr('class', 'row-text')
          .attr("y", function(d,i) { 
            if(d[4]){
              if(d[3] == 0){
                return (300 - yScale(d[2]) - bottom - .5) / 2 - 6;
              }else{
                return (300 - yScale(d[2]) - bottom - .5) / 2 - 6;
              }
            }
            
          })
          .attr("x", intervalX)
          .attr("text-anchor", "middle")
          .attr("font-size", "14px")
          .attr("fill", "#000000")
          .text(function(d) {
            if(d[2] < 3){
              return '';
            }else{
              return d[2];
            }
          });
      }
    },
    updateBar(svg,d3,projectsList,xScale,yScale){
      for(let i=0;i<this.workTypes.length;i++){
        svg.selectAll(".bar"+i)
          .data(this.matrix[i])
          .enter().append("g")
          .attr("class", "bar"+i)
          .attr("transform", function(d, idx) {
            if(d[4]){
              return "translate(" + xScale(idx * 100) + "," + yScale(d[4]) + ")";
            }
          });
      }
    },
    setLegend(svg,d3){
      let title = svg.append('g');
      title.append('text')
        .attr('class', 'title-label')
        .attr("dy", 13)
        .style("text-anchor", "start")
        .text(this.activeProject?this.activeProject+this.title:'不同项目的工作量投入统计图(工作类型)')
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
          legend.attr("transform", "translate(" + (this.paddings.left*1 + i * 130) + "," +  (this.paddings.top / 2) + ")");
        }
    }
  }
}
</script>

<style lang="scss">
/* 选中垂直滚动条 */
::-webkit-scrollbar {
  height: 5px;
  width: 5px; /* 设置滚动条宽度 */
}

/* 选中滚动条轨道 */
::-webkit-scrollbar-track {
  background: #eee; /* 设置滚动条轨道颜色 */
}

/* 选中滚动条滑块 */
::-webkit-scrollbar-thumb {
  background: #aaa; /* 设置滚动条滑块颜色 */
}

#workloadbar{
  width: 100%;
  height: 340px;
  display: flex;
  
  .table{
    
  }
  .barChart{
    flex: 1;
    height: 300px;
    margin-right: 5px;
  }
  svg{
    width: 100%;
    height: 300px;
  }
}
</style>