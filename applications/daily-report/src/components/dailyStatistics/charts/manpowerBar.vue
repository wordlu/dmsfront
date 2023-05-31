<template>
  <div id="manpowerBar">
    <div class="manpowerBar"></div>
    <div class="table">
      <el-table
        :data="tableData"
        border
        :row-style="setRowStyle"
        style="width: 100%">
        <el-table-column
          label="名称"
          width="180">
          <template slot-scope="scope">
            {{ scope.row.account }}
          </template>
        </el-table-column>
        <el-table-column
          
          v-for="(item,index) in projects"
          :key="index"
          :label="item"
          width="180">
          <template slot-scope="scope">
            <span v-if="scope.row[item]">
              {{ parseFloat(parseFloat(scope.row[item]).toFixed(1)) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column
          label="合计"
          fixed="right"
          width="180">
          <template slot-scope="scope">
            <span v-if="scope.row.total">
              {{ parseFloat(parseFloat(scope.row.total).toFixed(1)) }}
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
    legendArr:Array,
    tabPosition:String,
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
      isdraw:false,
      manPowers:[]
    }
  },
  watch:{
    statisticsData: {
      handler: function (val) {
        console.log('获取到新数据了',val)
        this.getStatisicsInfo(true) 
      },
      deep: true
    }
  },
  mounted(){
    this.$nextTick(()=>{
      this.d3 = this.$d3;
      this.sp = this.d3.schemePaired;
      let schemePaired = this.d3.schemePaired;
      schemePaired.forEach(item => {
        this.sp.push(item)
      });


      this.sp.splice(5,1)
      this.svgWidth = $('.manpowerBar').width();
      this.getStatisicsInfo() 
    })
  },
  methods:{
    setRowStyle({row, rowIndex}){
      
      if(this.tabPosition == '今天'){
        console.log(row, rowIndex,'row, rowIndex')
        if(row.total >= 8){
          return{
            "background":"#67C23A",
            "color":"#ffffff"
          }
        }else if((row.total < 8)){
          return{
            "background":"#F56C6C",
            "color":"#ffffff"
          }
        }
      }
    },
    getStatisicsInfo(update){
      this.dataInfo = this.statisticsData;
      this.projects = []
      this.manPowers = []
      let matrix = []
      let count = {}
      let legendArr = []
      for(let i = 0;i<this.dataInfo.length;i++){
        // 获取project 及 人名
        if(this.dataInfo[i].projectkey){
          let project = this.projects.filter((item)=>{
            return item == this.dataInfo[i].projectkey
          })
          if(project.length==0){
            this.projects.push(this.dataInfo[i].projectkey)
            legendArr.push({
              projectkey:this.dataInfo[i].projectkey,
              color:this.sp[i]
            })
          }
        }else{
          let project = this.projects.filter((item)=>{
            return item == this.dataInfo[i].account
          })
          if(project.length==0){
            this.projects.push(this.dataInfo[i].account)
            legendArr.push({
              projectkey:this.dataInfo[i].projectkey,
              color:this.sp[i]
            })
          }
        }

        for(let key in this.dataInfo[i]){
          if(key != 'projectkey' && key != 'sumnortime' && key != 'sumovertime' && key != 'totaltime'){
            let len = this.manPowers.filter((item)=>{
              return item == key
            })
            if(len == 0){
              this.manPowers.push(key)
            }
          }
        }
      }

      this.$emit('setLegendArr',legendArr)
      this.tableData = []
      for(let i=0;i<this.manPowers.length;i++){
        this.tableData.push({
          account:this.manPowers[i],
          total:0
        })
        for(let j=0;j<this.dataInfo.length;j++){
          if(!isNaN(this.dataInfo[j][this.manPowers[i]])){
            this.tableData[i].total += this.dataInfo[j][this.manPowers[i]]
          }
          this.tableData[i][this.dataInfo[j].projectkey] = this.dataInfo[j][this.manPowers[i]]
        }
      }

      for(let j=0;j<this.projects.length;j++){
        matrix.push([])
        for(let k=0;k<this.manPowers.length;k++){{
          matrix[j].push([this.manPowers[k]])
        }}

        for(let i = 0;i<this.dataInfo.length;i++){
          if(this.dataInfo[i].projectkey == this.projects[j]){
            matrix[j].forEach((item,index)=>{
              matrix[j][index].push(this.dataInfo[i].projectkey)
              matrix[j][index].push(this.dataInfo[i][matrix[j][index][0]],j,index)
            })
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
      let d3 = this.d3
      //初始化画板
      this.svg = this.d3.select(".manpowerBar").append('svg')
      let svg = this.svg

      this.xScale = null;
      this.yScale = null;

      this.rangeX = []
      
      this.xScale = this.setxAxis(this.svg,this.d3,this.manPowers,this.rangeX,this.xScale);
      this.yScale = this.setyAxis(this.svg,this.d3,this.yScale);

      this.setBar(this.svg,this.d3,this.manPowers,this.xScale,this.yScale);
      this.setLegend(this.svg,this.d3)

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
      this.d3.select(".manpowerBar").selectAll('*')
      .remove();  
      this.draw();
    },
    setxAxis(svg,d3,projectsList,rangeX,xScale){
      svg.selectAll('.r-yAxis .tick')
        .append('line')
        .attr('x1', 0)
        .attr('x2', this.svgWidth - this.paddings.left - this.paddings.right)
        .attr('y1', 0)
        .attr('y2', 0)
        
      // 设置 x 轴刻度及间距
      let intervalX = this.svgWidth / 20;
      let newArr = []
      let manPowers = this.manPowers
      for(let i=0;i<20;i++){
        newArr.push(i)
      }

      for(let i=0;i<20;i++){
        this.$set(rangeX,i,this.paddings.left + (i * intervalX))
      }
      
      // 设置 x 轴
      xScale = d3.scaleLinear() // 序数比例尺
      .domain(newArr)
			.range(rangeX);
			
      this.xAxis = d3.axisBottom()
			.scale(xScale)
			.ticks(20)
      .tickFormat(function(d){
        if(d > 0){
          if(manPowers[d - 1]){
            return manPowers[d - 1]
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
      // .attr("dx", intervalX / 2 + "px");

      return xScale;

    },
    setyAxis(svg,d3,yScale){
      // 设置 y 轴
			yScale = d3.scaleLinear()
        .domain([0, this.maxY])
        .range([400 - this.paddings.bottom, this.paddings.top]);
			let yAxis = d3.axisLeft()
        .scale(yScale)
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

      return yScale;
    },
    setBar(svg,d3,projectsList,xScale,yScale){
      let sp = this.sp;
      let intervalX = this.svgWidth / 20
      for(let i=0;i<this.projects.length;i++){
        let bottom = this.paddings.bottom;
        let bar = svg.selectAll(".bar"+i)
          .data(this.matrix[i])
          .enter().append("g")
          .attr("class", "bar"+i)
          .attr("transform", function(d, idx) {
            if(d[2]){
              return "translate(" + xScale((idx)) + "," + yScale(d[6]) + ")";
            }else{
              return "translate(" + xScale((idx)) + "," + yScale(0) + ")";
            }
          });
        bar.append("rect")
          .attr("x", intervalX - 25)
          .attr("width", 50)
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
            if(d[2] < 5){
              return '';
            }else{
              if(d[2]){
                return parseFloat(parseFloat(d[2]).toFixed(1));
              }else{
                return ''
              }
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
        .text(this.activeProject?this.activeProject+'项目的工作量投入统计图(人维度)':'不同项目的工作量投入统计图(项目维度)')
        .attr('fill', "Black")
        .attr('font-size', '18')
        .attr('font-weight', '580')
        .attr("transform", "translate(" + ((this.svgWidth / 2)- 171) + "," + 5 + ")");

      // for(let i=0;i<this.projects.length;i++){
      //   let sp = d3.schemePaired;
      //   let legend = svg.append('g');
      //   legend.append('line')
      //     .attr('x1', 0)
      //     .attr('y1', 2)
      //     .attr('x2', 15)
      //     .attr('y2', 2)
      //     .attr('stroke', sp[i])
      //     .attr('stroke-width', 12);
      //   legend.append('text')
      //     .attr('class', 'legend-label')
      //     .attr("dy", -13)
      //     .style("text-anchor", "start")
      //     .text(this.projects[i])
      //     .attr('fill', "Black")
      //     .attr('font-size', '13')
      //     .attr("transform", "translate(" + 18 + "," + 20 + ")");
      //   // 图例对应的点击事件	
      //   legend.attr("transform", "translate(" + (this.paddings.left*2 + i * 130) + "," + this.paddings.top / 2 + ")");
      // }
    }
  }
}
</script>

<style lang="scss">
#manpowerBar{
  .manpowerBar{
    width: 100%;
  }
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
  // .el-table--enable-row-hover .el-table__body tr:hover > td {
  //   // background-color: #ff99004a;
  //   color: #000000!important;
  // }
}
</style>