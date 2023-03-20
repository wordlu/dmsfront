<template>
  <div id="renderImg">
    <el-card class="box-card" style="margin-bottom:5px">
      <div id="speedChart" style="height:400px;width:400px"></div>
    </el-card>
    <el-card class="box-card" style="margin-bottom:5px">
      <div id="posChart" style="height:400px;width:400px"></div>
    </el-card>
    <el-card class="box-card" style="margin-bottom:5px">
      <div id="traChart" style="height:400px;width:400px"></div>
    </el-card>
  </div>
</template>

<script>
import { getElement } from 'dropzone'
// import '@/views/scenario/Detailspage/image/chalk'
import { scene_img_info } from '@/api/scenario'
export default {
  props:{
    sceneInfo:{
      type:Object
    }
  },
  data(){
    return{
      testData:{},
      ctx:null,
      //画布大小
      drawingWidth:400,
      drawingHeight:400,
      //画布内边框
      drawingPadding:30,
      //速度 speed (km/h)
      min_spd_y:0,
      max_spd_y:0,
      //相对位置
      min_rel_pos_x:0,
      max_rel_pos_x:0,
      min_rel_pos_y:0,
      max_rel_pos_y:0,
      distance2egoMin:0,

      min_ego_pos_x:0,
      min_ego_pos_y:0,
      min_obj_pos_x:0,
      min_obj_pos_x:0,
      time_list:[],
      ego_velocity_y:[],
      obj_velocity_y:[],
      distance2ego:[],
      rel_pos_x:[],
      rel_pos_y:[],
      ego_lane_left_x:[],
      ego_lane_left_y:[],
      ego_lane_right_x:[],
      ego_lane_right_y:[],
      ego_pos_x:[],
      ego_pos_y:[],
      obj_pos_x:[],
      obj_pos_y:[],
    }
  },
  created(){
    this.$nextTick(()=>{
      scene_img_info(this.sceneInfo.scene_id).then(res=>{
        this.testData = res

        //速度 与 距离
        this.time_list = []
        this.startEgo_speed;
        this.endEgo_speed;
        res.results.speed_img_data.time_list.forEach((item,index)=>{
          this.time_list.push(item)
        })
        this.ego_velocity_y = res.results.speed_img_data.ego_velocity_y
        this.obj_velocity_y = res.results.speed_img_data.obj_velocity_y
        this.distance2ego = res.results.speed_img_data.distance2ego

        this.triggerX = this.testData.results.trajectory_img_data.pos_points.pos_x
        this.triggerY = this.testData.results.trajectory_img_data.pos_points.pos_y

        //相对位置
        this.rel_pos_x = res.results.rel_pos_img_data.rel_pos_x
        this.rel_pos_y = res.results.rel_pos_img_data.rel_pos_y

        //路径显示数据
        this.ego_lane_left_x = res.results.trajectory_img_data.ego_lane_left_x
        this.ego_lane_left_y = res.results.trajectory_img_data.ego_lane_left_y

        this.ego_lane_right_x = res.results.trajectory_img_data.ego_lane_right_x
        this.ego_lane_right_y = res.results.trajectory_img_data.ego_lane_right_y

        this.ego_pos_x = res.results.trajectory_img_data.ego_pos_x
        this.ego_pos_y = res.results.trajectory_img_data.ego_pos_y

        this.obj_pos_x = res.results.trajectory_img_data.obj_pos_x
        this.obj_pos_y = res.results.trajectory_img_data.obj_pos_y

        this.maxM = Math.max(
          ...[
            this.max(this.ego_lane_left_x),
            this.max(this.ego_lane_right_x),
            this.max(this.ego_pos_x),
            this.max(this.obj_pos_x),
          ]
        )

        this.minMX = Math.min(
          ...[
            this.min(this.ego_lane_left_x),
            this.min(this.ego_lane_right_x),
            this.min(this.ego_pos_x),
            this.min(this.obj_pos_x),
          ]
        )

        this.maxMY = Math.max(
          ...[
            this.max(this.ego_lane_left_y),
            this.max(this.ego_lane_right_y),
            this.max(this.ego_pos_y),
            this.max(this.obj_pos_y),
          ]
        )

        this.minMY = Math.min(
          ...[
            this.min(this.ego_lane_left_y),
            this.min(this.ego_lane_right_y),
            this.min(this.ego_pos_y),
            this.min(this.obj_pos_y),
          ]
        )
        console.log(this.maxM,'this.maxM')


        this.drawXY()
        this.initMyChart()
        this.initPosChart()
        this.initTraChart()
      })
    //   this.initCanvas()
        
    })
  },
  methods:{
    initMyChart(){        
        let myChart = this.$echarts.init(document.getElementById('speedChart'))
        myChart.setOption({
            color:['#1784ff','#fb7335','#32f9e2'],
            title:{
              text:`Speed:${this.sceneInfo.code_name}_${this.sceneInfo.scene_id}_${this.sceneInfo.obj_class}_${this.sceneInfo.rel_obj_id}`,
              left:"center",
              textStyle:{
                fontSize:14
              }
            },
            dataZoom:[{
              type: 'inside', // 放大和缩小
              orient: 'vertical',
            },{
              type: 'inside', 
            }],

            // backgroundColor:'#555555',
            tooltip: {
                // trigger: 'axis',
                axisPointer: {
                type: 'cross',
                    crossStyle: {
                        color: '#999'
                    }
                }
            },
            grid:{
                left:'10%',
                right:'15%'
            },
            legend: {
                y:'bottom',
                textStyle:{
                    fontSize:10
                },
                data: ['ego_spd', 'obj_spd', 'distance2ego']
            },
            xAxis: [
              {
                type: 'category',
                data: this.time_list,
                // interval: 10,
                textStyle:{
                    fontSize:10
                },
                axisPointer: {
                    type: 'shadow'
                }
              }
            ],
            yAxis: [
                {
                    type: 'value',
                    name: 'km/h',
                    min: parseInt(this.min_spd_y),
                    max: parseInt(this.max_spd_y)+5,
                    interval: 10,
                    fontSize:8,
                    splitArea:{
                      show:true,
                      areaStyle:{
                        color:'#555555'
                      }
                    },
                    textStyle:{
                        fontSize:10
                    },
                    splitLine:{
                        show:false
                    },
                    axisLabel: {
                        formatter: '{value}'
                    }
                },
                {
                    type: 'value',
                    name: 'm',
                    min:parseInt(this.min(this.distance2ego)),
                    // max:parseInt(this.max(this.distance2ego)),
                    splitArea:{
                      show:true,
                      areaStyle:{
                        color:'#555555'
                      }
                    },
                    splitLine:{
                        show:false
                    },
                    textStyle:{
                        fontSize:10
                    },
                    // max: this.max_spd_y+5,
                    // min:,
                    interval: 5,
                    axisLabel: {
                        formatter: '{value}'
                    }
                }
            ],
            series: [
                {
                  name: 'ego_spd',
                  type: 'line',
                  symbol:'none',
                  tooltip: {
                      valueFormatter: function (value) {
                      return value + ' ml';
                      }
                  },
                  itemStyle:{
                      normal:{
                          lineStyle:{
                              color :'#1784ff'
                          }
                      }
                  },
                  markPoint:{
                    data: [
                      // { name: '周最低', value: -2, xAxis: 1, yAxis: -1.5 },
                      {
                        name: '开始', symbol: 'circle', symbolSize: 7,
                        xAxis: Object.keys(this.testData.results.speed_img_data.pos_points.start_egov_pos), 
                        yAxis: Object.values(this.testData.results.speed_img_data.pos_points.start_egov_pos),
                        itemStyle: {  //设置标记点的样式
                          normal: { color: 'red' }
                        },
                      },{
                        name: '结束', symbol: 'circle', symbolSize: 7,
                        xAxis: Object.keys(this.testData.results.speed_img_data.pos_points.end_egov_pos), 
                        yAxis: Object.values(this.testData.results.speed_img_data.pos_points.end_egov_pos),
                        itemStyle: {  //设置标记点的样式
                          normal: { color: '#ffffff' }
                        },
                      },
                    ],
                  },
                  data: this.ego_velocity_y
                },
                {
                  name: 'obj_spd',
                  type: 'line',
                  symbol:'none',
                  itemStyle:{
                      normal:{
                          lineStyle:{
                              color :'#fb7335'
                          }
                      }
                  },
                  tooltip: {
                      valueFormatter: function (value) {
                      return value + ' ml';
                      }
                  },
                  markPoint:{
                    data: [
                      // { name: '周最低', value: -2, xAxis: 1, yAxis: -1.5 },
                      {
                        name: '开始', symbol: 'circle', symbolSize: 7,
                        xAxis: Object.keys(this.testData.results.speed_img_data.pos_points.start_objv_pos), 
                        yAxis: Object.values(this.testData.results.speed_img_data.pos_points.start_objv_pos),
                        itemStyle: {  //设置标记点的样式
                          normal: { color: 'red' }
                        },
                      },{
                        name: '结束', symbol: 'circle', symbolSize: 7,
                        xAxis: Object.keys(this.testData.results.speed_img_data.pos_points.end_objv_pos), 
                        yAxis: Object.values(this.testData.results.speed_img_data.pos_points.end_objv_pos),
                        itemStyle: {  //设置标记点的样式
                          normal: { color: '#ffffff' }
                        },
                      },
                    ],
                  },
                  data: this.obj_velocity_y
                },
                {
                name: 'distance2ego',
                type: 'line',
                symbol:'none',
                yAxisIndex: 1,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            color:'#32f9e2',
                            type:'dotted'
                        }
                    }
                },
                markPoint:{
                  data: [
                    {
                      name: '开始', symbol: 'circle', symbolSize: 7,
                      xAxis: Object.keys(this.testData.results.speed_img_data.pos_points.start_reldis_pos), 
                      yAxis: Object.values(this.testData.results.speed_img_data.pos_points.start_reldis_pos),
                      itemStyle: {  //设置标记点的样式
                        normal: { color: 'red' }
                      },
                    },{
                      name: '结束', symbol: 'circle', symbolSize: 7,
                      xAxis: Object.keys(this.testData.results.speed_img_data.pos_points.end_reldis_pos), 
                      yAxis: Object.values(this.testData.results.speed_img_data.pos_points.end_reldis_pos),
                      itemStyle: {  //设置标记点的样式
                        normal: { color: '#ffffff' }
                      },
                    },
                  ],
                },
                tooltip: {
                    valueFormatter: function (value) {
                    return parseInt(value);
                    }
                },
                data: this.distance2ego
                }
            ]
        })
    },
    initPosChart(){
        let myChart = this.$echarts.init(document.getElementById('posChart'))
        myChart.setOption({
            color:['#fb7335','#1784ff'],
            title:{
              text:`Relative_Position:${this.sceneInfo.code_name}_${this.sceneInfo.scene_id}_${this.sceneInfo.obj_class}_${this.sceneInfo.rel_obj_id}`,
              left:"center",
              textStyle:{
                fontSize:14
              }
            },
            dataZoom:[{
              type: 'inside', // 放大和缩小
              orient: 'vertical',
            },{
              type: 'inside', 
            }],
            // backgroundColor:'#555555',
            tooltip: {
                // trigger: 'axis',
                axisPointer: {
                type: 'cross',
                    crossStyle: {
                        color: '#999'
                    }
                }
            },
            grid:{
                left:'10%',
                right:'15%'
            },
            legend: {
                y:'bottom',
                textStyle:{
                    fontSize:10
                },
                data: ['rel_pos_x', 'rel_pos_y']
            },
            xAxis: [
                {
                type: 'category',
                data: this.time_list,
                // interval: 10,
                textStyle:{
                    fontSize:10
                },
                axisPointer: {
                    type: 'shadow'
                }
                }
            ],
            yAxis: [
              {
                    type: 'value',
                    name: 'km/h',
                    // min:parseInt(this.min_rel_pos_y),
                    splitArea:{
                      show:true,
                      areaStyle:{
                        color:'#555555'
                      }
                    },
                    splitLine:{
                        show:false
                    },
                    textStyle:{
                        fontSize:10
                    },
                    min: parseInt(this.min(this.rel_pos_y))-1,
                    max: parseInt(this.max(this.rel_pos_y))+1,
                    axisLabel: {
                        formatter: '{value}'
                    }
                },
                {
                    type: 'value',
                    name: 'm',
                    min: parseInt(this.min(this.rel_pos_x)),
                    max: parseInt(this.max(this.rel_pos_x))+5,
                    // interval: 10,
                    splitArea:{
                      show:true,
                      areaStyle:{
                        color:'#555555'
                      }
                    },
                    splitLine:{
                        show:false
                    },
                    fontSize:8,
                    textStyle:{
                        fontSize:10
                    },
                    splitLine:{
                        show:false
                    },
                    axisLabel: {
                        formatter: '{value}'
                    }
                },
                
            ],
            series: [
                {
                name: 'rel_pos_x',
                type: 'line',
                symbol:'none',
                itemStyle:{
                    normal:{
                        lineStyle:{
                            color :'#fb7335'
                        }
                    }
                },
                markPoint:{
                  data: [
                    // { name: '周最低', value: -2, xAxis: 1, yAxis: -1.5 },
                    {
                      name: '开始', symbol: 'circle', symbolSize: 7,
                      xAxis: Object.keys(this.testData.results.rel_pos_img_data.pos_points.start_posx_pos), 
                      yAxis: Object.values(this.testData.results.rel_pos_img_data.pos_points.start_posx_pos),
                      itemStyle: {  //设置标记点的样式
                        normal: { color: 'red' }
                      },
                    },{
                      name: '结束', symbol: 'circle', symbolSize: 7,
                      xAxis: Object.keys(this.testData.results.rel_pos_img_data.pos_points.end_posx_pos), 
                      yAxis: Object.values(this.testData.results.rel_pos_img_data.pos_points.end_posx_pos),
                      itemStyle: {  //设置标记点的样式
                        normal: { color: '#ffffff' }
                      },
                    },
                  ],
                },
                yAxisIndex: 1,
                data: this.rel_pos_x
                },
                {
                name: 'rel_pos_y',
                type: 'line',
                symbol:'none',
                itemStyle:{
                    normal:{
                        lineStyle:{
                            color :'#1784ff'
                        }
                    }
                },
                markPoint:{
                  data: [
                    // { name: '周最低', value: -2, xAxis: 1, yAxis: -1.5 },
                    {
                      name: '开始', symbol: 'circle', symbolSize: 7,
                      xAxis: Object.keys(this.testData.results.rel_pos_img_data.pos_points.start_posy_pos), 
                      yAxis: Object.values(this.testData.results.rel_pos_img_data.pos_points.start_posy_pos),
                      itemStyle: {  //设置标记点的样式
                        normal: { color: 'red' }
                      },
                    },{
                      name: '结束', symbol: 'circle', symbolSize: 7,
                      xAxis: Object.keys(this.testData.results.rel_pos_img_data.pos_points.end_posy_pos), 
                      yAxis: Object.values(this.testData.results.rel_pos_img_data.pos_points.end_posy_pos),
                      itemStyle: {  //设置标记点的样式
                        normal: { color: '#ffffff' }
                      },
                    },
                  ],
                },
                // tooltip: {
                //     valueFormatter: function (value) {
                //     return value + ' ml';
                //     }
                // },
                data: this.rel_pos_y
                },
            ]
        })
    },
    initTraChart(){
        let myChart = this.$echarts.init(document.getElementById('traChart'))
        let x = []
        let leneleft = []
        let leneright = []
        let egoData = []
        let objData = []
        let triggerData=[]
        let triggerstart;
        let triggerend;
        // let 
        for(let i=0;i<this.maxM;i++){
          x.push(i)
          if(i==parseInt(this.min(Object.values(this.triggerX)))){
            triggerData.push(this.min(Object.values(this.triggerY)))
            triggerstart = x[i]
          }else if(i==parseInt(this.max(Object.values(this.triggerX)))){
            triggerData.push(this.max(Object.values(this.triggerY)))
            triggerend = x[i]
          }else{
            triggerData.push(null)
          }
        }
        let oldleftval;
        let leftI = 0
        for(let i=0;i<x.length;i++){
          let iSSwitch = false
          for(let j=0;j<this.ego_lane_left_x.length;j++){
            if(x[i] == parseInt(this.ego_lane_left_x[j])){
              leneleft.push(this.ego_lane_left_y[j])
              iSSwitch = true;
              oldleftval = this.ego_lane_left_y[j]
              leftI++
              break;
            }else{
              iSSwitch = false
            }
          }
          if(!iSSwitch){
            if(x[i] < this.max(this.ego_lane_left_x)){
              leneleft.push(oldleftval)
            }
          }
        }

        let oldrightval;
        let rightI = 0
        for(let i=0;i<x.length;i++){
          let iSSwitch = false
          for(let j=0;j<this.ego_lane_right_x.length;j++){
            if(x[i] == parseInt(this.ego_lane_right_x[j])){
              leneright.push(this.ego_lane_right_y[j])
              iSSwitch = true;
              oldrightval = this.ego_lane_right_y[j]
              rightI++
              break;
            }else{
              iSSwitch = false
            }
          }
          if(!iSSwitch){
            if(x[i] < this.max(this.ego_lane_right_x)){
              leneright.push(oldrightval)
            }
          }
        }

        let oldegoVal;
        let egoI = 0
        let egostart;
        let egostarty;
        let egoend;
        let egoendy;
        for(let i=0;i<x.length;i++){
          let iSSwitch = false
          for(let j=0;j<this.ego_pos_x.length;j++){
            if(x[i] == parseInt(this.ego_pos_x[j])){
              egoData.push(this.ego_pos_y[j])
              iSSwitch = true;
              oldegoVal = this.ego_pos_y[j]
              egoI++
              if(x[i] == parseInt(Object.values(this.testData.results.trajectory_img_data.pos_points.start_egox_pos)[0])){
                egostart = x[i]
                egostarty = this.ego_pos_y[j]
              }else if(x[i] == parseInt(Object.values(this.testData.results.trajectory_img_data.pos_points.end_egox_pos)[0])){
                egoend = x[i]
                egoendy = this.ego_pos_y[j]
              }
              break;
            }else{
              iSSwitch = false
            }
          }
          if(!iSSwitch){
            if(x[i] < this.max(this.ego_pos_x)){
              egoData.push(oldegoVal)
            }
          }
        }        


        let oldobjVal;
        let objI = 0
        let objstart;
        let objstarty;
        let objend;
        let objendy;
        for(let i=0;i<x.length;i++){
          let iSSwitch = false
          for(let j=0;j<this.obj_pos_x.length;j++){
            if(x[i] == parseInt(this.obj_pos_x[j])){
              objData.push(this.obj_pos_y[j])
              iSSwitch = true;
              oldobjVal = this.obj_pos_y[j]
              objI++
              if(x[i] == parseInt(Object.values(this.testData.results.trajectory_img_data.pos_points.start_objx_pos)[0])){
                objstart = x[i]
                objstarty = this.obj_pos_y[j]
              }else if(x[i] == parseInt(Object.values(this.testData.results.trajectory_img_data.pos_points.end_objx_pos)[0])){
                objend = x[i]
                objendy = this.obj_pos_y[j]
              }
              break;
            }else{
              iSSwitch = false
            }
          }
          if(!iSSwitch){
            // console.log(x[i],this.obj_pos_x[0])
            if(x[i] < this.max(this.obj_pos_x)){
              objData.push(oldobjVal)
            }
          }
        }

        myChart.setOption({
            color:['#32f9e2','pink','#fb7335'],
            title:{
              text:`Trajectory:${this.sceneInfo.code_name}_${this.sceneInfo.scene_id}_${this.sceneInfo.obj_class}_${this.sceneInfo.rel_obj_id}`,
              left:"center",
              textStyle:{
                fontSize:14
              }
            },
            dataZoom:[{
              type: 'inside', // 放大和缩小
              orient: 'vertical',
            },{
              type: 'inside', 
            }],
            // backgroundColor:'#555555',
            tooltip: {
                // trigger: 'axis',
                axisPointer: {
                type: 'cross',
                    crossStyle: {
                        color: '#999'
                    }
                }
            },
            grid:{
                left:'10%',
                right:'15%'
            },
            legend: {
                y:'bottom',
                textStyle:{
                    fontSize:10
                },
                data: ['ego_pos', 'obj_pos', 'trigger_pos']
            },
            xAxis: [
                {
                type: 'category',
                data: x,
                // interval: 10000,
                // splitNumber:10,
                splitLine:{
                  show:false,
                  lineStyle:{
                    color:'#555555'
                  }
                },
                min: parseInt(this.minMX) - 5,
                max: parseInt(this.maxM) + 5,
                textStyle:{
                    fontSize:10
                },
                // axisPointer: {
                //     type: 'shadow'
                // }
                }
            ],
            yAxis: [
                {
                    type: 'value',
                    name: 'm',
                    min: parseInt(this.minMY) - 5,
                    max: parseInt(this.maxMY) + 5,
                    splitLine:{
                      show:true,
                      lineStyle:{
                        color:'#555555'
                      }
                    },
                    splitArea:{
                      show:true,
                      areaStyle:{
                        color:'#555555'
                      }
                    },
                    // interval: 10,
                    fontSize:8,
                    textStyle:{
                        fontSize:10
                    },
                    axisLabel: {
                        formatter: '{value}'
                    }
                }
            ],
            series: [
                {
                  name: 'line_left_y',
                  type: 'line',
                  symbol:'none',
                  itemStyle:{
                      normal:{
                          lineStyle:{
                              type:'dotted',
                              color:'#cccccc'
                          }
                      }
                  },
                  data: leneleft
                },
                {
                  name: 'line_right_y',
                  type: 'line',
                  symbol:'none',
                  itemStyle:{
                      normal:{
                          lineStyle:{
                              type:'dotted',
                              color:'#cccccc'
                          }
                      }
                  },
                  data: leneright
                },
                {
                  name: 'ego_pos',
                  type: 'line',
                  symbol:'none',
                  markPoint:{
                    data: [
                      // { name: '周最低', value: -2, xAxis: 1, yAxis: -1.5 },
                      {
                        name: '开始', symbol: 'circle', symbolSize: 7,
                        xAxis:egostart, 
                        yAxis: egostarty,
                        itemStyle: {  //设置标记点的样式
                          normal: { color: 'red' }
                        },
                      },{
                        name: '结束', symbol: 'circle', symbolSize: 7,
                        xAxis: egoend, 
                        yAxis: egoendy,
                        itemStyle: {  //设置标记点的样式
                          normal: { color: '#ffffff' }
                        },
                      },
                    ],
                  },
                  data: egoData
                },
                {
                  name: 'obj_pos',
                  type: 'line',
                  symbol:'none',
                  markPoint:{
                    data: [
                      // { name: '周最低', value: -2, xAxis: 1, yAxis: -1.5 },
                      {
                        name: '开始', symbol: 'circle', symbolSize: 7,
                        xAxis:objstart, 
                        yAxis: objstarty,
                        itemStyle: {  //设置标记点的样式
                          normal: { color: 'red' }
                        },
                      },{
                        name: '结束', symbol: 'circle', symbolSize: 7,
                        xAxis: objend, 
                        yAxis: objendy,
                        itemStyle: {  //设置标记点的样式
                          normal: { color: '#ffffff' }
                        },
                      },
                    ],
                  },
                  data: objData
                },
                {
                  name: 'trigger_pos',
                  type: 'line',
                  symbol:'none',
                  markLine: {
                    symbol:'none',
                    data: [
                      [
                        {
                            "coord": [
                                triggerstart,
                                this.min(Object.values(this.triggerY))
                            ]
                        },
                        {
                            "coord": [
                                triggerend,
                                this.max(Object.values(this.triggerY))
                            ]
                        }
                      ]
                    ],
                    lineStyle: {
                      type: "solid",
                      width: 2
                    }
                  },
                  data: triggerData
                },

            ]
        })
    },
    max(arr){
      arr = arr.filter(item => !isNaN(item))
      return arr.length ? Math.max.apply(null,arr) : undefined
    },
    min(arr){
      arr = arr.filter(item => !isNaN(item))
      return arr.length ? Math.min.apply(null,arr) : undefined
    },
    initCanvas(){
      // init
      let drawing = this.$refs.SpeedCanvas
      drawing.width = this.drawingWidth
      drawing.height = this.drawingHeight
      this.ctx = drawing.getContext('2d')
      this.drawTitle(this.ctx)
      this.drawRect(this.ctx)
      this.drawXY(this.ctx)
    },
    //绘制标头文字
    drawTitle(ctx){
      ctx.beginPath();
      ctx.font = `normal bold 12px Arial,sans-serif `;
      ctx.fillStyle = "#000";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText('speed:cut-in 2084 Car 520',this.drawingWidth / 2, 15);
      ctx.closePath();
    },
    drawRect(ctx){
      ctx.fillStyle = '#555555'
      ctx.fillRect(this.drawingPadding,this.drawingPadding,this.drawingHeight - (this.drawingPadding * 2),this.drawingHeight - (this.drawingPadding * 2))
    },
    //绘制x y 轴
    drawXY(ctx){
      // 删除对象中的NAN字段
      this.testData.results.speed_img_data.ego_velocity_y = this.delNaN(this.testData.results.speed_img_data.ego_velocity_y)
      this.testData.results.speed_img_data.obj_velocity_y = this.delNaN(this.testData.results.speed_img_data.obj_velocity_y)

      //取最小值与最大值
      this.min_spd_y = Math.min(...[
        Math.min(...Object.values(this.testData.results.speed_img_data.ego_velocity_y)),
        Math.min(...Object.values(this.testData.results.speed_img_data.obj_velocity_y))
      ])
      this.max_spd_y = Math.max(...[
        Math.max(...Object.values(this.testData.results.speed_img_data.ego_velocity_y)),
        Math.max(...Object.values(this.testData.results.speed_img_data.obj_velocity_y))
      ])



      //取时间最小值与最大值
      this.min_time = Math.min(...[
        Math.min(...Object.values(this.testData.results.speed_img_data.time_list))
      ])
      this.max_time = Math.max(...[
        Math.max(...Object.values(this.testData.results.speed_img_data.time_list))
      ])
      

      // let range_value=this.max_time-this.min_time
      // let ax_min=this.min_time-range_value/18
      // let ax_max=this.max_time+range_value/18

      // console.log('时间范围',ax_min,ax_max)

      // //计算 相对位置最大值与最小值
      // // min_rel_pos_x=data_result_i['rel_pos_x'].min()
      // // max_rel_pos_x=data_result_i['rel_pos_x'].max()
      // // min_rel_pos_y=data_result_i['rel_pos_y'].min()
      // // max_rel_pos_y=data_result_i['rel_pos_y'].max()
      // // ax_min_relx,ax_max_relx=ax_range(min_rel_pos_x,max_rel_pos_x) 
      // // ax_min_rely,ax_max_rely=ax_range(min_rel_pos_y,max_rel_pos_y) 
      // // 删除对象中的NAN字段
      // this.testData.results.data_result.rel_pos_x = this.delNaN(this.testData.results.data_result.rel_pos_x)
      // this.testData.results.data_result.rel_pos_y = this.delNaN(this.testData.results.data_result.rel_pos_y)

      // this.min_rel_pos_x = Math.min(...Object.values(this.testData.results.data_result.rel_pos_x))
      // this.max_rel_pos_x = Math.max(...Object.values(this.testData.results.data_result.rel_pos_x))
      // this.min_rel_pos_y = Math.min(...Object.values(this.testData.results.data_result.rel_pos_y))
      // this.max_rel_pos_y = Math.max(...Object.values(this.testData.results.data_result.rel_pos_y))


      // //计算distance2ego最小值与最大值
      // this.testData.results.data_result.distance2ego = this.delNaN(this.testData.results.data_result.distance2ego)
      
      // this.distance2egoMin = Math.min(...Object.values(this.testData.results.data_result.distance2ego))

      // //车辆轨迹的最大值最小值计算
      // this.testData.results.data_result.ego_pos_x = this.delNaN(this.testData.results.data_result.ego_pos_x)
      // this.testData.results.data_result.ego_pos_y = this.delNaN(this.testData.results.data_result.ego_pos_y)

      // this.testData.results.data_result.obj_pos_x = this.delNaN(this.testData.results.data_result.obj_pos_x)
      // this.testData.results.data_result.obj_pos_y = this.delNaN(this.testData.results.data_result.obj_pos_y)

      // //车道线数据
      // let totalLength = Object.values(this.testData.results.data_result.ego_pos_x).length
      // let ego_pos = []
      // for(let i=0;i<totalLength;i++){
      //   for(let j=0;j<totalLength;j++){
      //     if(i==j){
      //       ego_pos.push({
      //         x:this.testData.results.data_result.ego_pos_x[i] - Math.min(...Object.values(this.testData.results.data_result.ego_pos_x)),
      //         y:this.testData.results.data_result.ego_pos_y[j] - Math.min(...Object.values(this.testData.results.data_result.ego_pos_y)),
      //         label:'ego'
      //       })
      //     }
      //   }
      // }
      // let obj_pos = []
      // for(let i=0;i<totalLength;i++){
      //   for(let j=0;j<totalLength;j++){
      //     if(i==j){
      //       obj_pos.push({
      //         x:this.testData.results.data_result.obj_pos_x[i] - Math.min(...Object.values(this.testData.results.data_result.obj_pos_x)),
      //         y:this.testData.results.data_result.obj_pos_y[j] - Math.min(...Object.values(this.testData.results.data_result.obj_pos_y)),
      //         label:'obj'
      //       })
      //     }
      //   }
      // }
      // let leftLine = []
      // for(let i=0;i<totalLength;i++){
      //   for(let j=0;j<totalLength;j++){
      //     if(i==j){
      //       leftLine.push({
      //         x:this.testData.results.data_result.ego_lane_left_x[i] - Math.min(...Object.values(this.testData.results.data_result.ego_lane_left_x)),
      //         y:this.testData.results.data_result.ego_lane_left_y[j] - Math.min(...Object.values(this.testData.results.data_result.ego_lane_left_y)),
      //         label:'leftLine'
      //       })
      //     }
      //   }
      // }

      // let rightLine = []
      // for(let i=0;i<totalLength;i++){
      //   for(let j=0;j<totalLength;j++){
      //     if(i==j){
      //       rightLine.push({
      //         x:this.testData.results.data_result.ego_lane_right_x[i] - Math.min(...Object.values(this.testData.results.data_result.ego_lane_right_x)),
      //         y:this.testData.results.data_result.ego_lane_right_y[j] - Math.min(...Object.values(this.testData.results.data_result.ego_lane_right_y)),
      //         label:'leftLine'
      //       })
      //     }
      //   }
      // }


      // let pos_x = ego_pos.concat(obj_pos).concat(rightLine).concat(leftLine)
      // // console.log(pos_xm,'pos_x')
      // pos_x.sort((a,b)=>{
      //   return a.x - b.x;
      // })
      // this.pos_x = []
      // pos_x.forEach((item,index)=>{
      //   this.pos_x.push(item.x)
      // })
      

      // this.ego_y = []
      // this.obj_y = []

      // this.line_left_y = []
      // this.line_right_y = []
      // let oldegoVal = 0
      // let oldobjVal = 0
      // let oldleftVal = 0
      // let oldrightVal = 0
      // for(let i=0;i<this.pos_x.length;i++){
      //   let isEgo = true
      //   for(let j=0;j<ego_pos.length;j++){
      //     if(this.pos_x[i] == ego_pos[j].x){
      //       this.ego_y.push(ego_pos[j].y)
      //       oldegoVal = ego_pos[j].y
      //       isEgo = true
      //       break;
      //     }else{
      //       isEgo = false
      //     }
      //   }

      //   if(!isEgo){
      //     this.ego_y.push(oldegoVal)
      //   }
      // }

      // for(let i=0;i<this.pos_x.length;i++){
      //   let isObj = true
      //   for(let j=0;j<obj_pos.length;j++){
      //     if(this.pos_x[i] == obj_pos[j].x){
      //       this.obj_y.push(obj_pos[j].y)
      //       oldobjVal = obj_pos[j].y
      //       isObj = true
      //       break;
      //     }else{
      //       isObj = false
      //     }
      //   }

      //   if(!isObj){
      //     this.obj_y.push(oldobjVal)
      //   }
      // }

      // for(let i=0;i<this.pos_x.length;i++){
      //   let isleft = true
      //   for(let j=0;j<leftLine.length;j++){
      //     if(this.pos_x[i] == leftLine[j].x){
      //       this.line_left_y.push(leftLine[j].y + 2 )
      //       oldleftVal = leftLine[j].y + 2
      //       isleft = true
      //       break;
      //     }else{
      //       isleft = false
      //     }
      //   }

      //   if(!isleft){
      //     this.line_left_y.push(oldleftVal)
      //   }
      // }

      // for(let i=0;i<this.pos_x.length;i++){
      //   let isleft = true
      //   for(let j=0;j<rightLine.length;j++){
      //     if(this.pos_x[i] == rightLine[j].x){
      //       this.line_right_y.push(rightLine[j].y - 2)
      //       oldrightVal = rightLine[j].y - 2
      //       isleft = true
      //       break;
      //     }else{
      //       isleft = false
      //     }
      //   }

      //   if(!isleft){
      //     this.line_right_y.push(oldrightVal)
      //   }
      // }
    },
    
    sortArr(a,b){
      return a.x-b.x
    },
    delNaN(object){
      let obj = object
      for(let key in object){
        if(isNaN(object[key]) || object[key] == null || object[key] == 'None'){
          delete object[key]
        }else{
            // object[key] = parseInt(object[key])
        }
      }
      return obj;
    }
  }
}
</script>

<style lang="scss">
#renderImg{
  width: 100%;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  #SpeedCanvas{
    // width: 300px;
    // height: 300px;
  }
}
</style>