<template>
  <div :id="chartId" class="pieChart2">
    <el-card class="box-card" style="height: 100%;">
      <span style="font-size:18px;margin-bottom: 30px;">
        {{title}}
      </span>
      <div class="chart-box">
        <div :class="chartId"></div>
        <div class="legends">
          <span class="legends-item" v-for="(item,index) in legend" :key="index">
            <div class="colorBox" :style="{'background':item.color}"></div>
            <span>
              {{ item.lable }}
            </span>
          </span>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  props:{
    pieData:Array,
    legend:Array,
    activeProject:String,
    chartId:String,
    title:String
  },
  watch:{
    pieData:{
      handler: function (val) {
        this.updateDraw()
      },
      deep: true
    }
  },
  data(){
    return{
      color:[
        '#ED7D31',
        '#50BBAE'
      ],
      isWorkingHours:false
    }
  },
  created(){
    this.d3 = this.$d3;
    let colors = ['#C7EDCC' ,'#FFFFFF' ,'#FAF9DE' ,'#FFF2E2' ,'#FDE6E0','#E3EDCD','#DCE2F1','#E9EBFE','#EAEAEF','#B7E8BD','#CCE8CF']
    let color = [...this.d3.schemePaired, ...colors];
    for(let i=0;i<this.legend.length;i++){
      if(this.legend[i].lable == '正常工时'){
        this.$set(this.legend[i],'color',this.color[0])
        this.isWorkingHours = true
      }else if(this.legend[i].lable == '加班工时'){
        this.$set(this.legend[i],'color',this.color[1])
      }else{  
        this.$set(this.legend[i],'color',color[i])
      }
    }
  },
  mounted(){
    this.$nextTick(()=>{
      this.draw()
    })  
  },
  methods:{
    draw(){
      this.d3 = this.$d3;
      let self = this;
      let colors  = ['#C7EDCC' ,'#FFFFFF' ,'#FAF9DE' ,'#FFF2E2' ,'#FDE6E0','#E3EDCD','#DCE2F1','#E9EBFE','#EAEAEF','#B7E8BD','#CCE8CF']
      let color = [...this.d3.schemePaired, ...colors];
      for(let i=0;i<this.legend.length;i++){
        // this.$set(this.legend[i],'color',color[i])
      }
      //初始化画板
      this.svg = this.d3.select(`.${this.chartId}`).append('svg');
      // 这样的值是不能直接绘制图形的，例如绘制饼图的一部分，需要知道一段弧度的起始位置和终止角度，这些值都不存在于数组的dataset中，因此需要用到布局
      // 布局的作用就是：计算出适合于作图的数据
      let pie = this.d3.pie();
      let piedata = pie(this.pieData)
      // 绘制图形
      // 为了根据转换后的piedata绘图，还需要一样工具：生成器
      // 弧生成器
      let outerRadius = 100;
      let innerRadius = 0;
      let arc = this.d3.arc()//弧生成器；
        .innerRadius(innerRadius)//设置内半径
        .outerRadius(outerRadius)//设置外半径
      // 先添加g，再添加path
      let arcs = this.svg.selectAll('g')
        .data(piedata)
        .enter()
        .append('g')
        .attr("transform", "translate(200,200)");
      // 接下来给每个g添加path
      arcs.append('path')
        .attr('fill', function (d, i) {
          return self.isWorkingHours?self.color[i]:color[i]
        })
        .attr('d', function (d) {
          return arc(d)
        })
      // 添加文本
      // arcs.append("text")
      //   .attr("transform", function (d) {
      //     return "translate(" + arc.centroid(d) + ")";
      //   })
      //   .attr("text-anchor", "middle")//水平居中；
      //   .text(function (d) {
      //     if(d.data !== 0){
      //       return parseFloat(parseFloat(d.data).toFixed(1));
      //     }
      //   });

        arcs.append('text')
          .attr('transform', function(d, i){
            var x = arc.centroid(d)[0] * 2.8;
            var y = arc.centroid(d)[1] * 2.8;
            return 'translate(' + x + ', ' + y + ')';
          })
          .attr('text-anchor', 'middle')
          .text(function(d){
            var percent = Number(d.value) / self.d3.sum(piedata, function(d){
              return d.data;
            }) * 100;
            if(percent > 1){
              return d.data;
            }
          })

        arcs.append('text')
        .attr('transform', function(d, i){
          var x = arc.centroid(d)[0] * 2.8;
          var y = arc.centroid(d)[1] * 2.8 + 15;
          return 'translate(' + x + ', ' + y + ')';
        })
        .attr('text-anchor', 'middle')
        .text(function(d){
          var percent = Number(d.value) / self.d3.sum(piedata, function(d){
            return d.data;
          }) * 100;
          if(percent > 1){
            return percent.toFixed(1) + '%';
          }
        })


        arcs.append('line')
          .attr('stroke', 'black')
          .attr('x1', function(d){ 
            var percent = Number(d.value) / self.d3.sum(piedata, function(d){
              return d.data;
            }) * 100;
            if(percent > 1){
              return arc.centroid(d)[0] * 2; 
            }else{
              return 0
            }
          })
          .attr('y1', function(d){ 
            var percent = Number(d.value) / self.d3.sum(piedata, function(d){
              return d.data;
            }) * 100;

            if(percent > 1){
              return arc.centroid(d)[1] * 2; 
            }else{
              return 0
            }
          })
          .attr('x2', function(d, i){
            var percent = Number(d.value) / self.d3.sum(piedata, function(d){
              return d.data;
            }) * 100;
            if(percent > 1){
              return arc.centroid(d)[0] * 2.5;
            }else{
              return 0
            }
            
          })
          .attr('y2', function(d, i){
            var percent = Number(d.value) / self.d3.sum(piedata, function(d){
              return d.data;
            }) * 100;
            if(percent > 1){
              return arc.centroid(d)[1] * 2.5;
            }else{
              return 0
            }
          });

      let title = this.svg.append('g');
      title.append('text')
        .attr('class', 'title-label')
        .attr("dy", 13)
        .style("text-anchor", "start")
        .attr('fill', "Black")
        .attr('font-size', '18')
        .attr('font-weight', '580')
        .attr("transform", "translate(" + ((300 / 2)- ( ((this.activeProject.length+6) * 18) / 2 )) + "," + 5 + ")");

      // this.setLegend(this.svg,this.d3)
    },
    updateDraw(){
      this.d3.select(`.${this.chartId}`).selectAll('*')
      .remove(); 
      this.draw();
    },
    setLegend(svg,d3){
      for(let i=0;i<this.legend.length;i++){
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
          .text(this.legend[i].lable)
          .attr('fill', "Black")
          .attr('font-size', '13')
          .attr("transform", "translate(" + 18 + "," + 20 + ")");
        // 图例对应的点击事件	
        legend.attr("transform", "translate(" + (i * 120 + 10) + "," + 280 + ")")
      }
    }
  }
}
</script>

<style lang="scss">
.pieChart2{
  width: 50%;
  box-sizing: border-box;
  margin-right: 5px;
  .legends{
    width: 200px;
    height: 400px;
    overflow: auto;
    margin-left: 10px;
  }
  .legends-item{
      display: flex;
      margin-right: 8px;
      margin-bottom: 10px;
      .colorBox{
        width: 25px;
        height: 15px;
        margin-right: 3px;
      }
    }

  .chart-box{
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .el-card__body{
    height: 100%;
  }
  .dep-pie{
    width: 400px;
    height: 400px;
  }
  svg{
    width: 400px;
    height: 400px;
  }
  .el-card__body{
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}
</style>