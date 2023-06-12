<template>
  <div class="departmentBar">
    
  </div>
</template>

<script>
export default {
  props:{
    activeData:Object,
    tabPosition:String,
    project:Array
  },
  data() {
    return {
      paddings:{
        left:40,
        right:40,
        top:80,
        bottom:40
      },
      drawData:[],
      xAxisData:[],
      yMax:0
    };
  },
  watch:{
    activeData:{
      handler: function (val) {
        console.log("activeData 更新了",val)
        this.getStatisicsInfo(true) 
      },
      deep: true
    }
  },
  created(){
    this.d3 = this.$d3;
    let d3 = this.d3
    this.sp = d3.schemePaired;
    let schemePaired = d3.schemePaired;
    schemePaired.forEach(item => {
      this.sp.push(item)
    });
    this.sp.splice(5,1)
  },
  mounted(){
    this.$nextTick(()=>{
      this.svgWidth = $('.departmentBar').width();
      this.draw();
    })
  },
  methods: {
    getStatisicsInfo(update){
      this.xAxisData = [];
      this.drawData = []
      this.yMax = 0
      for(let key in this.activeData){
        this.xAxisData.push(key)
        for(let i=0;i<this.activeData[key].length;i++){

          let idx = this.project.filter((item)=>{
            return item.projectkey == this.activeData[key][i].projectkey
          })

          if(idx.length == 0){
            this.project.push({projectkey:this.activeData[key][i].projectkey})
          }
          if(this.drawData[i]){
            this.drawData[i].push(this.activeData[key][i])
          }else{
            this.drawData[i] = []
            this.drawData[i].push(this.activeData[key][i])
            if(this.activeData[key][i].totaltime > this.yMax){
              this.yMax = this.activeData[key][i].totaltime
            }
          }
        }
      }
      
      for(let i=0;i<this.project.length;i++){
        this.project[i].color=this.sp[i]
      }
      
      if(typeof update == 'boolean'){
        this.drawUpDate();
      }else{
        this.draw();
      }
    },
    drawUpDate(){
      this.d3.select(".departmentBar").selectAll('*')
      .remove();
      this.draw();
    },
    draw(){
      let self = this;
      let d3 = this.d3
      //初始化画板
      this.svg = this.d3.select(".departmentBar").append('svg')
      let svg = this.svg;
      this.rangeX = []
      this.setxAxis(this.svg,this.d3,this.rangeX,this.xScale);
      this.setyAxis(this.svg,this.d3,this.yScale);
      
      this.svg.call(
        this.d3.zoom()
          .translateExtent([[0,0], [Infinity, 500]])
          .scaleExtent([1,1])
          .on('zoom',zoomed)
      )
      
      let intervalX = (this.drawData.length * 50) / 2  + 500;
      function zoomed({transform}){
        const scaledX = transform.rescaleX(self.xScale);
        self.xAxis.scale(scaledX);
        d3.select('.r-xAxis').call(self.xAxis)
        .style("font-size","14px")
        .attr("dx", intervalX / 2 + "px");

        let rects = svg.selectAll("rect");
        rects.attr("transform",transform)
        let barText = svg.selectAll(".row-text");
        barText.attr("transform",transform)
      }

      this.setBar(this.svg,this.d3,this.xScale,this.yScale);
    },
    setxAxis(svg,d3,rangeX){
      let xAxisData = JSON.parse(JSON.stringify(this.xAxisData))
      let tabPosition;
      if(this.tabPosition == 'week'){
        tabPosition="周"
      }else if(this.tabPosition == 'month'){
        tabPosition="月"
      }else if(this.tabPosition == 'year'){
        tabPosition="年"
      }
      svg.selectAll('.r-yAxis .tick')
        .append('line')
        .attr('class', 'row-grid')
        .attr('x1', 0)
        .attr('x2', this.svgWidth - this.paddings.left - this.paddings.right)
        .attr('y1', 0)
        .attr('y2', 0)
      // 设置 x 轴刻度及间距
      let intervalX = (this.drawData.length * 50) / 2  + 500;

      for(let i=0;i<5;i++){
        this.$set(rangeX,i,this.paddings.left + (i * intervalX))
      }
      // 设置 x 轴
      this.xScale = d3.scaleLinear() // 序数比例尺 scaleOrdinal  scaleLinear
      .domain([0,1,2,3,4])
			.range(rangeX);
      
      this.xAxis = d3.axisBottom()
			.scale(this.xScale)
      
      .tickFormat(function(d){
        if(xAxisData[d]){
          return xAxisData[d] + tabPosition
        }else{
          return ''
        }
      });
			this.gx = svg.append('g')
      .attr('class', 'r-xAxis')
			.call(this.xAxis)
			.attr("transform", "translate(0," + (500 - this.paddings.bottom) + ")")
      .selectAll("text")
      .style("font-size","14px")
      .attr("dx", intervalX / 2 + "px");
    },
    setyAxis(svg,d3){
      // 设置 y 轴
			this.yScale = d3.scaleLinear()
        .domain([0, this.yMax])
        .range([500 - this.paddings.bottom, this.paddings.top]);
        
			let yAxis = d3.axisLeft()
        .scale(this.yScale)
        .ticks(10);

      this.gy = svg.append('g')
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
    setBar(svg,d3,xScale,yScale){
      let sp = this.sp;
      let paddings = this.paddings
      let xAxisData = this.xAxisData
      let drawData = this.drawData
      let project = this.project

      let idx = 0;
      for(let index=0;index<drawData.length;index++){
        idx++;
        for(let j=0;j<2;j++ ){
          var bar = svg.selectAll(".bar"+`${idx}_` + index)
            .data(drawData[index])
            .enter().append("g")
            .attr("class", "bar" + index)
            .attr("transform", function(d, i) {
              if(d.projectkey){
                var _d = 200 +  (30) * (index);
                if(j == 0){
                  return "translate(" + (xScale(i) + _d) + "," + yScale(d.sumnortime) + ")";
                }else{
                  return "translate(" + (xScale(i) + _d) + "," + yScale(d.totaltime) + ")";
                }
              }else{
                return 0;
              }
            });
          
          // 柱
          bar.append("rect")
            .attr("x", 20 )
            .attr("width", 30)
            .attr("height", function(d) {
              if(j == 0){
                return 500 - yScale(d.sumnortime) - paddings.bottom;
              }else{
                return 500 - yScale(d.sumovertime) - paddings.bottom;
              }
            })
            .attr("stroke", "White")
            .attr("fill", function(d) {
              if(j == 0){
                for(let i=0;i<project.length;i++){
                  if(project[i].projectkey == d.projectkey){
                    return sp[i]
                  }
                }
              }else{
                return 'red'
              }
            });
            
          bar.append("text")
            .attr("dy", ".75em")
            .attr('class' , 'row-text')
            .attr("y", 6)
            .attr("x", 20 + 30 / (1 * 2))
            .attr("text-anchor", "middle")
            .attr("font-size", "12px")
            .attr("fill", "#000000")
            .text(function(d) {
              if(j == 0 && d.sumnortime > 3){
                return d.sumnortime;
              }
              if(j == 1 && d.sumovertime > 3){
                return d.sumovertime;
              }
            });
            if(j==1){
              bar.append("text")
              .attr("dy", ".75em")
              .attr('class', 'row-text')
              .attr("y", function(d) {
                console.log(d.projectkey,'d')
                return - d.projectkey.length * 7 -10
              })
              .attr("x", 20 + 30 / (1 * 2))
              .attr("text-anchor", "middle")
              .style('writing-mode','tb-rl')
              .attr("font-size", "16px")
              .attr("fill","#000000")
              .text(function(d) {
                return d.projectkey;
              });
            }
            
        }
        
      }
    }
  }
}
</script>

<style lang="scss">
.departmentBar{
  width: 100%;
  overflow: auto;
  svg{
    width: 100%;
    height: 500px;
  }
}
</style>