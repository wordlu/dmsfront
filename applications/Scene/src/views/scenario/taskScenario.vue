<template>
  <div id="taskScenario">
    <header>
      <label for="" style="font-size:13px">{{$t('sceanrioBank.createMethod')}}：</label>
        <el-select v-model="enum_id" placeholder="" @change="cutCreateRoute" size="mini" style="font-size:12px">
        <el-option
          v-for="item in create_routeArr"
          :key="item.id"
          :label="item.enum_key"
          :value="item.enum_key">
        </el-option>
      </el-select>
      <label for="" style="font-size:13px;margin-left:5px">{{$t('sceanrioBank.scenaioSet')}}：</label>
      <el-select v-model="group_Value" placeholder="" @change="cutGroupValue(group_Value)" size="mini" style="font-size:12px">
        <el-option
          v-for="item in groupData"
          :key="item.scene_group_id"
          :label="item.scene_group_name"
          :value="item.scene_group_id">
        </el-option>
      </el-select>
      <label for="" style="font-size:13px;margin-left:5px">Trip Name：</label>
      <el-select v-model="trip_Value" placeholder="" @change="cutTripValue(trip_Value)" size="mini" style="font-size:12px;width:300px">
        <el-option
          v-for="item in tripData"
          :key="item.trip_id"
          :label="item.trip_id"
          :value="item.trip_id">
        </el-option>
      </el-select>
      <!-- <el-button size="mini" type="primary" @click="tatalExport">全部导入</el-button> -->
    </header>
    <div class="conntant-box">
      <div class="chart-box" style="margin-top:2px">
        <el-card class="box-card">
          <!-- <iframe :src="mapPath" frameborder="0" style="width:100%;height:400px;padding:5px 100px"></iframe> -->
          <div v-for="(item,index) in sceneData" :key="index" :id="item.code_name+'_chart'" style="width:100%;height:400px;margin-bottom:10px"></div>
          <!-- <div class="position_class" id="position_class" style="width:100%;height:400px;margin-bottom:10px"></div> -->
        </el-card>
      </div>
    </div>
  </div>
</template>
<script>
import 'video.js/dist/video-js.css'
import 'videojs-contrib-hls.js/src/videojs.hlsjs'
import { magna_scene_info_in , magna_scene_info_type , magna_scene_info , get_video , enum_route , route_groups , group_trips } from '@/api/scenario'
export default {
  data(){
    return{
      create_routeArr:[],
      taskList:[
        {
          task_id:1,
          taskname:'Liangdao-collection'
        }
      ],
      fileName:[
        {
          file_id:1,
          filename:'Liangdao-Passata2873-202104-6'
        }
      ],
      sceneData:[],
      isrander:false,
      groupData:[],
      enum_id:'Auto',
      group_Value:'',
      tripData:[],
      trip_Value:'',
      mapPath:'/map/default.html'
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    },
    player() {
      return this.$refs.videoPlayer.player
    }
  },
	watch:{
    playtimes(val, oldVal){//普通的watch监听
        this.playerReadied(this.$refs.videoPlayer.player,val);
    },
    gklog(newVal,oldVal){
      if(newVal >= this.endTimes){
        this.$refs.videoPlayer.player.pause()
        this.playerReadied(this.$refs.videoPlayer.player,this.playtimes);
        this.$refs.videoPlayer.player.play()
      }
    },
    lang(val){
			// let option = this.mycharts.getOption()
			// if(val == 'zh'){
			// 	option.title[0].text = '场景类型Top10'
			// 	this.mycharts.setOption(option)
			// }else{
			// 	option.title[0].text = 'Top 10 scene types'
			// 	this.mycharts.setOption(option)
			// }

      $('.appednDom').remove() //移除不可操作dom
      this.initChart() //重新加入新语言
		}
	},
  created(){
    enum_route('scene_group').then(res=>{
      this.create_routeArr = res.message
      route_groups(this.enum_id).then(res=>{
        if(res.message.length !== 0){
          this.groupData = res.message
          this.group_Value = res.message[0].scene_group_id
          group_trips(res.message[0].scene_group_id).then(res=>{
            res.message.forEach(item=>{
              this.tripData.push({trip_id:item.trip_id,tripLabel:item.trip_id})
            })
            this.trip_Value = res.message[0].trip_id
            this.mapPath = `/map/${this.trip_Value}/default.html`
            this.initEcharts()
          }).catch(err=>{
            console.log(err)
          })
        }
      }).catch(err=>{
        console.log(err)
      })
    }).catch(err=>{
      console.log(err)
    })
  },
  mounted(){

  },
  methods:{
    initEcharts(){
      this.$nextTick(()=>{
        magna_scene_info_type().then(async res=>{
          for(let i=0;i<res.message.length;i++){
            let promise = {
              trip_id:this.trip_Value,
              scene_group_id:this.group_Value,
              scene_tree_id:res.message[i].scene_node_id,
              create_route:this.enum_id
            }
            await magna_scene_info(promise).then(info_res=>{
              if(info_res.data.length !== 0){
                if(info_res.type == 1){
                  info_res.code_name = res.message[i].code_name
                  info_res.display_name = res.message[i].display_name
                  info_res.GanttChart_id = res.message[i].code_name+'_chart'
                  info_res.type = res.message[i].time_overlayed
                  info_res.scene_node_id = res.message[i].scene_node_id
                  this.sceneData.push(info_res)
                }else{
                  info_res.code_name = res.message[i].code_name
                  info_res.display_name = res.message[i].display_name
                  info_res.GanttChart_id = res.message[i].code_name+'_chart'
                  info_res.type = res.message[i].time_overlayed
                  info_res.scene_node_id = res.message[i].scene_node_id
                  this.sceneData.push(info_res)
                }
                if(res.message[i].enum_list){
                  info_res.enum_list = res.message[i].enum_list
                }
              }
              if(i == res.message.length - 1){
                  self.isrander = true
                  if(self.isrander){
                    setTimeout(()=>{
                      this.initChart()
                    },100)
                  }
                }
            }).catch(err=>{
              console.log(err)
            })
          }
        }).catch(err=>{
          console.log(err)
        })
      })
    },
    initPositionClasssChart(){
      let self = this
      self.$nextTick(()=>{
        let positionChart =  this.$echarts.init(document.getElementById('position_class'))
        positionChart.setOption({
          tooltip: {
            formatter: function (params) {
              return params.marker + params.name + ': ' + params.value[3] + ' ms';
            }
          },
          title: {
            text: '单物体行为大类',
            left: 'center'
          },
          dataZoom: [
            {
              type: 'slider',
              filterMode: 'weakFilter',
              showDataShadow: false,
              top: 400,
              labelFormatter: ''
            },
            {
              type: 'inside',
              filterMode: 'weakFilter'
            }
          ],
          grid: {
            height: 300
          },
          xAxis: {
            min: startTime,
            scale: true,
            axisLabel: {
              formatter: function (val) {
                return this.formatSecondsNew(Math.max(0, val - 0));
              }
            }
          },
          yAxis: {
            data: categories
          },
          series: [
            {
              type: 'custom',
              renderItem: renderItem,
              itemStyle: {
                opacity: 0.8
              },
              encode: {
                x: [1, 2],
                y: 0
              },
              data: data
            }
          ]
        })
      })
    },
    cutCreateRoute(){
      this.groupData = []
      this.tripData = []
      this.sceneData = []
      this.group_Value = ''
      this.trip_Value = ''
      route_groups(this.enum_id).then(res=>{
        if(res.message.length !== 0){
          this.groupData = res.message
          this.group_Value = res.message[0].scene_group_id
          group_trips(res.message[0].scene_group_id).then(res=>{
            res.message.forEach(item=>{
              this.tripData.push({trip_id:item.trip_id,tripLabel:item.trip_id})
            })
            this.trip_Value = res.message[0].trip_id
            this.initEcharts()
          }).catch(err=>{
            console.log(err)
          })
        }
      }).catch(err=>{
        console.log(err)
      })
    },
    cutGroupValue(e){
      this.sceneData = []
      this.tripData = []
      this.trip_Value = ''
      group_trips(e).then(res=>{
        res.message.forEach(item=>{
          this.tripData.push({trip_id:item.trip_id,tripLabel:item.trip_id})
        })
        this.trip_Value = res.message[0].trip_id
        this.mapPath = `/map/${this.trip_Value}/default.html`
        this.initEcharts()
      }).catch(err=>{
        console.log(err)
      })
    },
    // 针对切换trip视图更新
    cutTripValue(e) {
      this.sceneData = [] //清空数组
      this.mapPath = `/map/${this.trip_Value}/default.html`
      this.initEcharts()
    },
    handleClose(done) {
      this.dialogVisible = false
    },
    tatalExport(){
      let promise={
        trip_id:6,
        group_id:8
      }
      magna_scene_info_in(promise).then(res=>{
        // console.log(res,'magna_scene_info_in')
      }).catch(err=>{
        console.log(err)
      })
    },
    // 有数据后进行初始化
    initChart(){
      let self = this
      self.$nextTick(()=>{
        for(let i=0;i<self.sceneData.length;i++){ //数据已经存在进行渲染
          if(self.sceneData[i].data.length !==0){
            if(self.sceneData[i].type == 'Y'){
              if(self.sceneData[i].enum_list !== undefined){
                this.sceneData[i].GanttChart = this.$echarts.init(document.getElementById(self.sceneData[i].GanttChart_id))
                let data = [];
                let types = [
                  { color: '#7b9ce1'},
                  { color: '#bd6d6c'},
                  { color: '#75d874'},
                  { color: '#e0bc78'},
                  { color: '#dc77dc'},
                  { color: '#72b362'},
                  { color: '#00FF99'},
                  { color: '#FF6600'},
                  { color: '#9900FF'},
                  { color: '#33FFFF'},
                  { color: '#FFCC99'},
                  { color: '#99CC99'},
                  { color: '#CCCC99'},
                  { color: '#CC6666'}
                ];
                let appednDom = ''
                self.sceneData[i].enum_list.forEach((item,index)=>{
                  item.color = types[index].color
                  // 写入图例标注
                  appednDom+=`<div class="appednDom_item">
                    <span style="background:${types[index].color};width:45px;height:20px;display: inline-block;margin-right:5px"></span>
                    <span>${this.lang == 'zh'? item.display_name:item.code_name}</span>
                  </div>`
                })

                $('#'+self.sceneData[i].GanttChart_id).append(`
                  <div class="appednDom ">
                    ${
                      appednDom
                    }
                  </div>
                `)
                $('.appednDom').css('marginLeft',-$('.appednDom').width() / 2)
                let objList = []
                this.sceneData[i].data = this.sceneData[i].data.sort(this.compare)
                this.sceneData[i].data.forEach((item,index)=>{
                  if(item.obj_id == 0){
                    objList.push('ego')
                  }else{
                    objList.push('Obj' + ((!item.obj_id || item.obj_id == null || item.obj_id == 'null') ? '' : item.obj_id))//tagtool不要显示null 尝试
                  }
                })
                // Generate mock data
                this.sceneData[i].data.forEach(function (category, index) {
                  for (let j = 0; j < category.scene_info.length; j++) {
                    if(self.sceneData[i].enum_list !== undefined){
                      self.sceneData[i].enum_list.forEach((enumItem,enumIndex)=>{
                        if(category.scene_info[j].tree_info.code_name == enumItem.code_name){
                          data.push({
                            name: "Obj" + ((!category.obj_id || category.obj_id == null || category.obj_id == 'null') ? '' : category.obj_id),//tagtool不要显示null 尝试
                            Obj_id:category.obj_id,
                            value: [
                              index,
                              parseInt(category.scene_info[j].start_t),
                              parseInt(category.scene_info[j].end_t),
                              parseInt(category.scene_info[j].duration_s),
                              parseInt(category.scene_info[j].scene_id),
                              parseInt(category.obj_id),
                              category.scene_info[j].tree_info.display_name,
                            ],
                            itemStyle: {
                              normal: {
                                  color: enumItem.color
                              }
                            }
                          });
                        }
                      })
                    }
                  }
                });
                // console.log(data,'this.sceneData[i].data')
                this.sceneData[i].GanttChart.setOption({
                  tooltip: {
                      formatter: function (params) {
                        let str = '<div style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;left:5px;background-color:'+params.data.itemStyle.color+'"></div>' + params.data.name + "<br />"+
                        'scene id : '+ params.data.value[4] +' <br />'+
                        'start time : '+ params.data.value[1] +' s <br />'+
                        'end time : '+ params.data.value[2] +' s <br />'+
                        'duration : '+ params.data.value[3] +' s <br />'+
                        'type : '+ params.data.value[6] +' <br />'
                        return str
                      }
                  },
                  title: {
                      text: this.lang == 'zh'?this.sceneData[i].display_name:this.sceneData[i].code_name,
                      left: 'center'
                  },
                  dataZoom: [{
                      type: 'slider',
                      filterMode: 'weakFilter',
                      showDataShadow: false,
                      bottom: 0,
                      labelFormatter: ''
                  }, {
                      type: 'inside',
                      filterMode: 'weakFilter',
                      yAxisIndex:[0],
                      showDataShadow: false,
                      right: -300,
                      labelFormatter: ''
                  }],
                  xAxis: {
                    min: 0,
                    minInterval: 1,
                    scale: true,
                    axisLabel: {
                      formatter: function (val) {
                        return self.formatSecondsNew(Math.max(0, val - 0));
                      }
                    }
                  },
                  yAxis: {
                      data: objList
                  },
                  series: [{
                      type: 'custom',
                      renderItem: this.renderItem,
                      itemStyle: {
                          opacity: 0.8
                      },
                      encode: {
                          x: [1, 2],
                          y: 0
                      },
                      data: data
                  }]
                })
                self.sceneData[i].GanttChart.on('click', function(param) {
                  let params={
                    scene_id:param.data.value[4],
                    obj_id:param.data.value[5]
                  }
                  let routeUrl = self.$router.resolve({
                    name:'Detailspage',
                    params:{
                      id:self.$Base64.encode(JSON.stringify(params))
                    }
                  })
                  window.open(routeUrl.href, '_blank');
                });
              }else{
                this.sceneData[i].GanttChart = this.$echarts.init(document.getElementById(self.sceneData[i].GanttChart_id))
                let data = [];
                let types = [
                  { color: '#7b9ce1'},
                  { color: '#bd6d6c'},
                  { color: '#75d874'},
                  { color: '#e0bc78'},
                  { color: '#dc77dc'},
                  { color: '#72b362'},
                  { color: '#00FF99'},
                  { color: '#FF6600'},
                  { color: '#9900FF'},
                  { color: '#33FFFF'},
                  { color: '#FFCC99'},
                  { color: '#99CC99'},
                  { color: '#CCCC99'},
                  { color: '#CC6666'}
                ];
                let objList = []
                this.sceneData[i].data = this.sceneData[i].data.sort(this.compare)
                this.sceneData[i].data.forEach((item,index)=>{
                  if(item.obj_id == 0){
                    objList.push('ego')
                  }else{
                    objList.push('Obj' + ((!item.obj_id || item.obj_id == null || item.obj_id == 'null') ? '' : item.obj_id))//tagtool不要显示null 尝试
                  }

                })
                let colorIdx = 0
                // Generate mock data
                this.sceneData[i].data.forEach(function (category, index) {
                  for (let j = 0; j < category.scene_info.length; j++) {
                    let typeItem = types[colorIdx];
                    data.push({
                      name: "Obj" + ((!category.obj_id || category.obj_id == null || category.obj_id == 'null') ? '' : category.obj_id),//tagtool不要显示null 尝试
                      Obj_id:category.obj_id,
                      value: [
                        index,
                        parseInt(category.scene_info[j].start_t),
                        parseInt(category.scene_info[j].end_t),
                        parseInt(category.scene_info[j].duration_s),
                        parseInt(category.scene_info[j].scene_id),
                        parseInt(category.obj_id)
                      ],
                      itemStyle: {
                        normal: {
                          color: typeItem.color
                        }
                      }
                    });
                    if(colorIdx == types.length-1){
                      colorIdx = 0
                    }else{
                      colorIdx++
                    }
                  }
                });
                this.sceneData[i].GanttChart.setOption({
                  tooltip: {
                      formatter: function (params) {
                        let str = '<div style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;left:5px;background-color:'+params.data.itemStyle.color+'"></div>' + params.data.name + "<br />"+
                        'scene id : '+ params.data.value[4] +' <br />'+
                        'start time : '+ params.data.value[1] +' s <br />'+
                        'end time : '+ params.data.value[2] +' s <br />'+
                        'duration : '+ params.data.value[3] +' s <br />'
                        return str
                      }
                  },
                  title: {
                      text: this.lang == 'zh'?this.sceneData[i].display_name:this.sceneData[i].code_name,
                      left: 'center'
                  },
                  dataZoom: [{
                      type: 'slider',
                      filterMode: 'weakFilter',
                      showDataShadow: false,
                      bottom: 0,
                      labelFormatter: ''
                  }, {
                      type: 'inside',
                      filterMode: 'weakFilter',
                      yAxisIndex:[0],
                      showDataShadow: false,
                      right: -300,
                      labelFormatter: ''
                  }],
                  xAxis: {
                    min: 0,
                    minInterval: 1,
                    scale: true,
                    axisLabel: {
                      formatter: function (val) {
                        return self.formatSecondsNew(Math.max(0, val - 0));
                      }
                    }
                  },
                  yAxis: {
                      data: objList
                  },
                  series: [{
                      type: 'custom',
                      renderItem: this.renderItem,
                      itemStyle: {
                          opacity: 0.8
                      },
                      encode: {
                          x: [1, 2],
                          y: 0
                      },
                      data: data
                  }]
                })
                self.sceneData[i].GanttChart.on('click', function(param) {
                  let params={
                    scene_id:param.data.value[4],
                    obj_id:param.data.value[5]
                  }
                  let routeUrl = self.$router.resolve({
                    name:'Detailspage',
                    params:{
                      id:self.$Base64.encode(JSON.stringify(params))
                    }
                  })
                  window.open(routeUrl.href, '_blank');
                });
              }

            }else{
              this.sceneData[i].GanttChart = this.$echarts.init(document.getElementById(self.sceneData[i].GanttChart_id))
              let data = [];
              let types = [
                { color: '#7b9ce1'},
                { color: '#bd6d6c'},
                { color: '#75d874'},
                { color: '#e0bc78'},
                { color: '#dc77dc'},
                { color: '#72b362'},
                { color: '#00FF99'},
                { color: '#FF6600'},
                { color: '#9900FF'},
                { color: '#33FFFF'},
                { color: '#FFCC99'},
                { color: '#99CC99'},
                { color: '#CCCC99'},
                { color: '#CC6666'}
              ];
              let objList = []
              objList.push(this.sceneData[i].code_name)
              let colorIdx = 0
              // Generate mock data
              this.sceneData[i].data.forEach(function (category, index) {
                for (let i = 0; i < category.scene_info.length; i++) {
                  let typeItem = types[colorIdx];
                  data.push({
                      name: "Obj" + ((!category.obj_id || category.obj_id == null || category.obj_id == 'null') ? '' : category.obj_id),//tagtool不要显示null 尝试
                      value: [
                        0,
                        parseInt(category.scene_info[i].start_t),
                        parseInt(category.scene_info[i].end_t),
                        parseInt(category.scene_info[i].duration_s),
                        parseInt(category.scene_info[i].scene_id),
                        parseInt(category.obj_id)
                      ],
                      itemStyle: {
                        normal: {
                            color: typeItem.color
                        }
                      }
                  });
                  if(colorIdx == types.length-1){
                    colorIdx = 0
                  }else{
                    colorIdx++
                  }
                }
              });
              if(this.sceneData[i].scene_node_id == 10){
                this.sceneData[i].GanttChart.setOption({
                  tooltip: {
                    formatter: function (params) {
                      let str = '<div style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;left:5px;background-color:'+params.data.itemStyle.color+'"></div>' + 'ego' + "<br />"+
                      'scene id : '+ params.data.value[4] +' <br />'+
                      'start time : '+ params.data.value[1] +' s <br />'+
                      'end time : '+ params.data.value[2] +' s <br />'+
                      'duration : '+ params.data.value[3] +' s <br />'
                      return str
                    }
                  },
                  title: {
                    text: this.lang == 'zh'?this.sceneData[i].display_name:this.sceneData[i].code_name,
                    left: 'center'
                  },
                  dataZoom: [{
                    type: 'slider'
                  }, {
                    type: 'slider'
                  }],
                  xAxis: {
                    min: 0,
                    minInterval: 1,
                    scale: true,
                    axisLabel: {
                      formatter: function (val) {
                        return self.formatSecondsNew(Math.max(0, val - 0));
                      }
                    }
                  },
                  yAxis: {
                    data: objList
                  },
                  series: [{
                    type: 'custom',
                    renderItem: this.type2renderItem,
                    itemStyle: {
                      opacity: 0.8
                    },
                    encode: {
                      x: [1, 2],
                      y: 0
                    },
                    data: data
                  }]
                })
              }else{
                this.sceneData[i].GanttChart.setOption({
                  tooltip: {
                    formatter: function (params) {
                      let str = '<div style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;left:5px;background-color:'+params.data.itemStyle.color+'"></div>' +  params.data.name + "<br />"+
                      'scene id : '+ params.data.value[4] +' <br />'+
                      'start time : '+ params.data.value[1] +' s <br />'+
                      'end time : '+ params.data.value[2] +' s <br />'+
                      'duration : '+ params.data.value[3] +' s <br />'
                      return str
                    }
                  },
                  title: {
                    text: this.lang == 'zh'?this.sceneData[i].display_name:this.sceneData[i].code_name,
                    left: 'center'
                  },
                  dataZoom: [{
                    type: 'slider'
                  }, {
                    type: 'slider'
                  }],
                  xAxis: {
                    min: 0,
                    minInterval: 1,
                    scale: true,
                    axisLabel: {
                      formatter: function (val) {
                        return self.formatSecondsNew(Math.max(0, val - 0));
                      }
                    }
                  },
                  yAxis: {
                      data: objList
                  },
                  series: [{
                      type: 'custom',
                      renderItem: this.type2renderItem,
                      itemStyle: {
                        opacity: 0.8
                      },
                      encode: {
                        x: [1, 2],
                        y: 0
                      },
                      data: data
                  }]
                })
              }
              //点击跳转至详情页
              self.sceneData[i].GanttChart.on('click',  function(param) {
                let params={
                  scene_id:param.data.value[4],
                  obj_id:param.data.value[5]
                }
                let routeUrl = self.$router.resolve({
                  name:'Detailspage',
                  params:{
                    id:self.$Base64.encode(JSON.stringify(params))
                  }
                })
                window.open(routeUrl.href, '_blank');
              });
            }
          }
        }
        window.onresize =function(){
          for(let i=0;i<self.sceneData.length;i++){
            self.sceneData[i].GanttChart.resize()
          }
        }
      })
    },
    formatSecondsNew(value) {
      let result = parseInt(value)
      let h = Math.floor(result / 3600) < 10 ? '0' + Math.floor(result / 3600) : Math.floor(result / 3600);
      let m = Math.floor((result / 60 % 60)) < 10 ? '0' + Math.floor((result / 60 % 60)) : Math.floor((result / 60 % 60));
      let s = Math.floor((result % 60)) < 10 ? '0' + Math.floor((result % 60)) : Math.floor((result % 60));

      let res = '';
      if(h !== '00') res += `${h}h`;
      if(m !== '00') res += `${m}min`;
      res += `${s}s`;
      return res;
    },
    compare(a,b){
      return b.obj_id - a.obj_id
    },
    formatSeconds(value) {
      var secondTime = parseInt(value); // 秒
      var minuteTime = 0; // 分
      var hourTime = 0; // 小时
      if (secondTime > 60) {
        minuteTime = parseInt(secondTime / 60);
        secondTime = parseInt(secondTime % 60);
        if (minuteTime > 60) {
          hourTime = parseInt(minuteTime / 60);
          minuteTime = parseInt(minuteTime % 60);
        }
      }
      var result ="" +(parseInt(secondTime) < 10? "0" + parseInt(secondTime): parseInt(secondTime));

      result ="" + (parseInt(minuteTime) < 10? "0" + parseInt(minuteTime) : parseInt(minuteTime)) + ":" + result;

      result ="" + (parseInt(hourTime) < 10 ? "0" + parseInt(hourTime): parseInt(hourTime)) +":" + result;

      return result;
    },
    renderItem(params, api) {
      var categoryIndex = api.value(0);
      var start = api.coord([api.value(1), categoryIndex]);
      var end = api.coord([api.value(2), categoryIndex]);
      var height = api.size([0, 1])[1] * .8;

      var rectShape = this.$echarts.graphic.clipRectByRect({
        x: start[0],
        y: start[1] - height / 2,
        width: end[0] - start[0],
        height: height
      }, {
        x: params.coordSys.x,
        y: params.coordSys.y,
        width: params.coordSys.width,
        height: params.coordSys.height
      });

      return rectShape && {
        type: 'rect',
        transition: ['shape'],
        shape: rectShape,
        style: api.style()
      };
    },
    type2renderItem(params, api) {
      var categoryIndex = api.value(0);
      var start = api.coord([api.value(1), categoryIndex]);
      var end = api.coord([api.value(2), categoryIndex]);
      var height = api.size([0, 1])[1] * .2;

      var rectShape = this.$echarts.graphic.clipRectByRect({
          x: start[0],
          y: start[1] - height / 2,
          width: end[0] - start[0],
          height: height
      }, {
          x: params.coordSys.x,
          y: params.coordSys.y,
          width: params.coordSys.width,
          height: params.coordSys.height
      });

      return rectShape && {
        type: 'rect',
        transition: ['shape'],
        shape: rectShape,
        style: api.style()
      };
    }
  }
}
</script>

<style lang="scss">
#taskScenario{
  width: 100%;
  height: calc(100vh - 50px - 36px);
  display: flex;
  flex-direction: column;
  .appednDom{
    display: flex;
    position: absolute;
    left: 50%;
    top: 30px;
    .appednDom_item{
      display: flex;
      align-items: center;
      margin-left: 20px;
      font-size: 14px;
    }
  }
  header{
    padding: 3px 5px;
    background: #ffffff;
  }
  .conntant-box{
    overflow: auto;
  }
  .el-card__body{
    padding: 5px!important;
  }
  // .el-input__inner{
    // height: 30px!important;
  // }
  .foot-box{
    display: flex;
    justify-content: space-between;
    .left-box{
      width: 70%;
    }
    .right-box{
      width: calc(30% - 5px);
    }
  }
}
.vjs-progress-control{
  visibility:hidden!important;
}
</style>
