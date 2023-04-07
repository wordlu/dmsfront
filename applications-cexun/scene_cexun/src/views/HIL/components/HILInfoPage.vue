<template>
  <div id="HILDeviceInfo">
    <el-card class="box-card">
      <div class="HILTask_header">
        <el-card class="box-card">
          <div>
            <div id="taskTotal" style="width:100%;height:250px"></div>
          </div>
        </el-card>
        <el-card class="box-card">
          <div>
            <div id="taskTotal" style="width:100%;height:250px"></div>
          </div>
        </el-card>
        <el-card class="box-card">
          <div>
            <div id="taskTotal" style="width:100%;height:250px"></div>
          </div>
        </el-card>
      </div>
      <div class="task_list">
        <el-table
          :data="tableData"
          border
          style="width: 100%">
          <el-table-column
            prop="date"
            label="日期"
            width="180">
          </el-table-column>
          <el-table-column
            prop="name"
            label="姓名"
            width="180">
          </el-table-column>
          <el-table-column
            prop="address"
            label="地址">
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  data(){
    return{
      tableData:[]
    }
  },
  mounted(){
    let self = this
    self.$nextTick(()=>{
      self.InittaskTotal()
    })
  },
  methods:{
    InittaskTotal(){
      let taskTotal = this.$echarts.init(document.getElementById('taskTotal'))
      let options = {
        title: {
          text: '任务统计'
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            data: [10, 20, 30 , 10 , 20, 0 , 0],
            type: 'line',
            label: {
              show: true,
              position: 'top'
            },
            lineStyle: {
              normal: {
                width: 4,
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 1, //从左到右
                  y2: 0,
                  colorStops: [{
                      offset: 0,
                      color: 'rgb(255,224,4,1)' // 0% 处的颜色
                  }, {
                      offset: 1,
                      color: 'rgba(255,142,31,1)' // 100% 处的颜色
                  }],
                  globalCoord: false // 缺省为 false
                }
              },
            },
            areaStyle: {
              normal: {
                color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 1, //从左到右，但不能从上到下，需要借助辅助系列
                    y2: 0,
                    colorStops: [{
                        offset: 0,
                        color: 'rgb(255,224,4,.2)' // 0% 处的颜色
                    }, {
                        offset: 1,
                        color: 'rgba(255,142,31,1)' // 100% 处的颜色
                    }],
                    globalCoord: false // 缺省为 false
                }
              }
            }
          }
        ]
      };
      taskTotal.setOption(options)
    }
  }
}
</script>

<style lang="scss">
#HILDeviceInfo{
  width: 100%;
  height: calc(100vh - 50px - 36px);
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);
  .el-card{
    height: 100%;
    .el-card__body{
      padding: 0;
    }
  }
  .HILTask_header{
    padding: 10px;
    border-bottom: 1px solid rgb(238, 234, 234);
    display: flex;
    align-items: center;
    justify-content: space-between;
    .el-card{
      width: 33%;
      .el-card__body{
        padding: 5px;
      }
      #taskTotal{
        width: 100%;
        height: 150px;
      }
    }
  }
  .task_list{
    padding: 10px;
    .el-table--medium th, .el-table--medium td{
      padding: 5px 0;
    }
  }
}
</style>
