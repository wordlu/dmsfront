<template>
  <div id="scenarioData_cutin_display">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('cutIn.display')}}</span>
      </div>
      <div class="scenarioData_cutin_display-container">
        <el-card class="box-card scenarioData_cutin_display-box">
          <!-- icon-class -->
          <!-- order 单号 -->
          <!-- date 时间 -->
          <!-- file 文件 -->
          <svg-icon class-name="size-icon" icon-class="order"  style="font-size:22px" />
          <b>{{$t('cutIn.order')}}：{{information.no_order}}</b>
        </el-card>

        <!-- date 日期 -->
        <el-card class="box-card scenarioData_cutin_display-box">
          <svg-icon class-name="size-icon" icon-class="date"  style="font-size:22px" />
          <b>{{$t('cutIn.dateTime')}}：{{dateFormat('YYYY-mm-dd HH:MM',information.scene_order_time)}}</b>
        </el-card>

        <!-- file 文件 -->
        <el-card class="box-card scenarioData_cutin_display-box">
          <svg-icon class-name="size-icon" icon-class="file"  style="font-size:22px" />
          <b>{{$t('cutIn.Weather')}}：{{information.Weather}}</b>
        </el-card>
      </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix chart-header">
        <span>{{$t('cutIn.Chart_display')}}</span>
        <el-button type="text" @click="Modify_configuration">{{$t('cutIn.Modify_chart_display')}}</el-button>
      </div>
      <div class="tab-box">
        <ul class="tab-box-ul">
          <li class="tab-box-li"
           v-for="(item,index) in tabList"
           :key="index"
           :class="{active_li:item.active_show}"
           @click="tabSwitch(item)">
            {{item.lable}}
          </li>
        </ul>
      </div>
      <div class="chart-container"
        v-loading="loading"
        element-loading-text="Loading"
        element-loading-spinner="el-icon-loading"
        element-loading-background="rgba(0, 0, 0, 0.8)">
        <el-carousel height="300px" v-if="state">
          <el-carousel-item v-for="(item,index) in comprehensive_data" :key="index">
            <div :id="item.name" :style="{width:'100%', height: '300px'}"></div>
          </el-carousel-item>
        </el-carousel>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span>{{$t('cutIn.cutInVideoDisplay')}}</span>
      </div>
      <div class="video_content">
        <div class="video_mp4">
          <video-player  class="video-player vjs-custom-skin"
            ref="videoPlayer"
            :playsinline="true"
            :options="playerOptions"
          ></video-player>
        </div>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span>{{$t('cutIn.cutInList')}}</span>
      </div>
      <div class="list-container">
        <div class="text-box">
          <el-table
            :data="cut_in_objectsData.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
            style="width: 100%">
            <el-table-column
              prop="cut_in_configuration_id"
              label="cut_in_configuration_id"
              width="180">
            </el-table-column>
            <el-table-column
              prop="cut_in_id"
              label="cut_in_id"
              width="180">
            </el-table-column>
            <el-table-column
              prop="cut_in_type"
              label="cut_in_type"
              width="180">
            </el-table-column>
            <el-table-column
              prop="is_front"
              label="is_front"
              width="180">
            </el-table-column>
            <el-table-column
              prop="is_left"
              label="is_left"
              width="180">
            </el-table-column>
            <el-table-column
              prop="lane_change_flag"
              label="lane_change_flag"
              width="180">
            </el-table-column>
            <el-table-column
              prop="lane_change_flag2"
              label="lane_change_flag2"
              width="180">
            </el-table-column>
            <el-table-column
              prop="min_ego_longitudinal_acceleration_m_s2_field"
              label="min_ego_longitudinal_acceleration_m_s2_field"
              width="340">
            </el-table-column>
            <el-table-column
              prop="object_classification.cn"
              label="object_classification"
              width="180">
            </el-table-column>
            <el-table-column
              prop="object_id"
              label="object_id"
              width="180">
            </el-table-column>
            <el-table-column
              prop="object_length"
              label="object_length"
              width="180">
            </el-table-column>
            <el-table-column
              prop="object_width"
              label="object_width"
              width="180">
            </el-table-column>
            <el-table-column
              prop="sub_trip_id"
              label="sub_trip_id"
              width="300">
            </el-table-column>
            <el-table-column
              prop="t1_distance_x_m_field"
              label="t1_distance_x_m_field"
              width="180">
            </el-table-column>
            <el-table-column
              prop="t1_distance_y_m_field"
              label="t1_distance_y_m_field"
              width="180">
            </el-table-column>
            <el-table-column
              prop="t1_ego_course_angle_rad_field"
              label="t1_ego_course_angle_rad_field"
              width="300">
            </el-table-column>
            <el-table-column
              prop="t1_ego_cross_acceleration_m_s2_field"
              label="t1_ego_cross_acceleration_m_s2_field"
              width="300">
            </el-table-column>
            <el-table-column
              prop="t1_ego_heading_angle_rad_field"
              label="t1_ego_heading_angle_rad_field"
              width="300">
            </el-table-column>
            <el-table-column
              prop="t1_ego_longitudinal_acceleration_m_s2_field"
              label="t1_ego_longitudinal_acceleration_m_s2_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t1_ego_velocity_km_h_field"
              label="t1_ego_velocity_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t1_relative_velocity_x_km_h_field"
              label="t1_relative_velocity_x_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t1_relative_velocity_y_km_h_field"
              label="t1_relative_velocity_y_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t1_target_acceleration_x_m_s2_field"
              label="t1_target_acceleration_x_m_s2_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t1_target_acceleration_y_m_s2_field"
              label="t1_target_acceleration_y_m_s2_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t1_target_course_angle_rad_field"
              label="t1_target_course_angle_rad_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t1_timestamp"
              label="t1_timestamp"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t3_distance_x_m_field"
              label="t3_distance_x_m_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t3_distance_y_m_field"
              label="t3_distance_y_m_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t3_ego_velocity_km_h_field"
              label="t3_ego_velocity_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t3_relative_velocity_x_km_h_field"
              label="t3_relative_velocity_x_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t3_relative_velocity_y_km_h_field"
              label="t3_relative_velocity_y_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t3_target_acceleration_x_m_s2_field"
              label="t3_target_acceleration_x_m_s2_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t3_target_acceleration_y_m_s2_field"
              label="t3_target_acceleration_y_m_s2_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t3_target_course_angle_rad_field"
              label="t3_target_course_angle_rad_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t3_timestamp"
              label="t3_timestamp"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_distance_x_m_field"
              label="t4_distance_x_m_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_distance_y_m_field"
              label="t4_distance_y_m_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_ego_course_angle_rad_field"
              label="t4_ego_course_angle_rad_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_ego_cross_acceleration_m_s2_field"
              label="t4_ego_cross_acceleration_m_s2_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_ego_heading_angle_rad_field"
              label="t4_ego_heading_angle_rad_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_ego_longitudinal_acceleration_m_s2_field"
              label="t4_ego_longitudinal_acceleration_m_s2_field"
              width="350">
            </el-table-column>
             <el-table-column
              prop="t4_ego_velocity_km_h_field"
              label="t4_ego_velocity_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_relative_velocity_x_km_h_field"
              label="t4_relative_velocity_x_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_relative_velocity_y_km_h_field"
              label="t4_relative_velocity_y_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_target_acceleration_x_m_s2_field"
              label="t4_target_acceleration_x_m_s2_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_target_acceleration_y_m_s2_field"
              label="t4_target_acceleration_y_m_s2_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_target_course_angle_rad_field"
              label="t4_target_course_angle_rad_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="t4_timestamp"
              label="t4_timestamp"
              width="350">
            </el-table-column>
            <el-table-column
              prop="thw_distance_m_field"
              label="thw_distance_m_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="thw_ego_velocity_km_h_field"
              label="thw_ego_velocity_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="thw_relative_velocity_km_h_field"
              label="thw_relative_velocity_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="thw_s_field"
              label="thw_s_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="thw_timestamp"
              label="thw_timestamp"
              width="350">
            </el-table-column>
            <el-table-column
              prop="ttc1_distance_m_field"
              label="ttc1_distance_m_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="ttc1_ego_velocity_km_h_field"
              label="ttc1_ego_velocity_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="ttc1_relative_velocity_km_h_field"
              label="ttc1_relative_velocity_km_h_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="ttc1_s_field"
              label="ttc1_s_field"
              width="350">
            </el-table-column>
            <el-table-column
              prop="ttc1_timestamp"
              label="ttc1_timestamp"
              width="350">
            </el-table-column>
            <el-table-column
              prop="ttc2_s_field"
              label="ttc2_s_field"
              width="350">
            </el-table-column>
          </el-table>
          <!-- 分页 -->
          <el-pagination
            background
            layout="prev, pager, next"
            page-size: pagesize
            current-page:currentPage
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :total="total">
          </el-pagination>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { cut_in_data_show , cut_in_objects } from '@/api/scenario'
import moment from 'moment'
// import echarts from "echarts";
import 'echarts/theme/macarons.js'
import 'echarts/theme/dark.js'
import 'echarts/theme/infographic.js'
import 'echarts/theme/roma.js'
import 'echarts/theme/shine.js'
import 'echarts/theme/vintage.js'
import $ from 'jquery'
export default {
  data() {
    return {
      tabList:[
        {
          lable:'Comprehensive data',
          lable_title:'comprehensive_data',
          active_show:true
        },{
          lable:'Cut in start data',
          lable_title:'cut_in_start_data',
          active_show:false
        },{
          lable:'Cut in end data',
          lable_title:'cut_in_end_data',
          active_show:false
        },{
          lable:'T3 data',
          lable_title:'t3_data',
          active_show:false
        },{
          lable:'TTC data',
          lable_title:'ttc_data',
          active_show:false
        },{
          lable:'THW data',
          lable_title:'thw_data',
          active_show:false
        },{
          lable:'ETTC data',
          lable_title:'ettc_data',
          active_show:false
        },
      ],
      information:{},
      comprehensive_data:[],
      cut_in_objectsData:[],
      tabActive:'',
      pagesize:10,
      total:0,
      tableHeight: window.innerHeight * 0.75,
      currentPage:1,
      loading:true,
      state: false,
      playerOptions : {
        playbackRates: [0.7, 1.0, 1.5, 2.0], //播放速度
        autoplay: false, //如果true,浏览器准备好时开始回放。
        muted: false, // 默认情况下将会消除任何音频。
        loop: false, // 导致视频一结束就重新开始。
        preload: 'auto', // 建议浏览器在<video>加载元素后是否应该开始下载视频数据。auto浏览器选择最佳行为,立即开始加载视频（如果浏览器支持）
        language: 'zh-CN',
        aspectRatio: '16:9', // 将播放器置于流畅模式，并在计算播放器的动态大小时使用该值。值应该代表一个比例 - 用冒号分隔的两个数字（例如"16:9"或"4:3"）
        fluid: true, // 当true时，Video.js player将拥有流体大小。换句话说，它将按比例缩放以适应其容器。
        sources: [{
          type: "video/ogg",
          type:"video/webm",
          type: "video/mp4",//这里的种类支持很多种：基本视频格式、直播、流媒体等，具体可以参看git网址项目
          src: require("../../../assets/cut_in.mp4") //url地址
        }],
        // poster: "../../static/images/test.jpg", //你的封面地址
        width: 300, //播放器宽度
        height: "400px",
        notSupportedMessage: '此视频暂无法播放，请稍后再试', //允许覆盖Video.js无法播放媒体源时显示的默认信息。
        controlBar: {
          timeDivider: true,
          durationDisplay: true,
          remainingTimeDisplay: false,
          fullscreenToggle: true  //全屏按钮
        }
      }
    }
  },
  created(){
    this.information = JSON.parse(this.$Base64.decode(this.$route.query.information))

    if(this.$route.query.active == undefined){
      var params = {
        no_order : this.information.no_order,
        show_data : 'comprehensive_data'
      }
    }else{
      var params = {
        no_order : this.information.no_order,
        show_data : this.$Base64.decode(this.$route.query.active)
      }
      this.tabList.forEach(item=>{
        if(item.lable_title == this.$Base64.decode(this.$route.query.active)){
          item.active_show = true;
        }else{
          item.active_show = false;
        }
      })
    }
    cut_in_objects(params).then(res=>{
      this.cut_in_objectsData = res.message.cut_in_objects
      this.total = res.message.cut_in_objects.length
    }).catch(err=>{
      console.log(err)
    })
    cut_in_data_show(params).then(res=>{
      if(params.show_data == 'comprehensive_data'){
        this.comprehensive_data = JSON.parse(res.message[0].comprehensive_data)
      }else if(params.show_data == 'cut_in_start_data'){
        this.comprehensive_data = JSON.parse(res.message[0].cut_in_start_data)
      }else if(params.show_data == 'cut_in_end_data'){
        this.comprehensive_data = JSON.parse(res.message[0].cut_in_end_data)
      }else if(params.show_data == 't3_data'){
        this.comprehensive_data = JSON.parse(res.message[0].t3_data)
      }else if(params.show_data == 'thw_data'){
        this.comprehensive_data = JSON.parse(res.message[0].thw_data)
      }else if(params.show_data == 'ttc_data'){
        this.comprehensive_data = JSON.parse(res.message[0].ttc_data)
      }else if(params.show_data == 'ettc_data'){
        this.comprehensive_data = JSON.parse(res.message[0].ettc_data)
      }
      this.state = true
    }).catch(err=>{
      console.log(err)
    })
  },
  watch:{
    state(newVal,oldVal){
      if(newVal = true){
        setTimeout(()=>{
          this.getEchartsData()
        },500)
      }
    },
    tabActive(newVal,oldVal){
      if(newVal){
        this.comprehensive_data.forEach(item => {
          item.barChart.dispose()
        });
        this.tabList.forEach((item,index)=>{
          if(item.lable_title == newVal){
            item.active_show = true;
            this.$router.push({path:'display',query:{information:this.$route.query.information,active:this.$Base64.encode(item.lable_title)}})
            var params = {
              no_order : this.information.no_order,
              show_data : item.lable_title
            }
            cut_in_data_show(params).then(res=>{
              if(params.show_data == 'comprehensive_data'){
                this.comprehensive_data = JSON.parse(res.message[0].comprehensive_data)
              }else if(params.show_data == 'cut_in_start_data'){
                this.comprehensive_data = JSON.parse(res.message[0].cut_in_start_data)
              }else if(params.show_data == 'cut_in_end_data'){
                this.comprehensive_data = JSON.parse(res.message[0].cut_in_end_data)
              }else if(params.show_data == 't3_data'){
                this.comprehensive_data = JSON.parse(res.message[0].t3_data)
              }else if(params.show_data == 'thw_data'){
                this.comprehensive_data = JSON.parse(res.message[0].thw_data)
              }else if(params.show_data == 'ttc_data'){
                this.comprehensive_data = JSON.parse(res.message[0].ttc_data)
              }else if(params.show_data == 'ettc_data'){
                this.comprehensive_data = JSON.parse(res.message[0].ettc_data)
              }
              this.state = true
            }).catch(err=>{
              console.log(err)
            })
          }else if(newVal !== item.lable_title){
            item.active_show = false;
          }
        })
      }
    }
  },
  methods: {
    Modify_configuration(){
      this.$router.push({path:'ModifyConfiguration',query:{order:this.$Base64.encode(this.information.no_order)}})
    },
    tabSwitch(el){
      this.state = false
      this.tabActive = el.lable_title
    },
    dateFormat(fmt, date) {
      let ret="";
      date = new Date(date);
      const opt = {
        'Y+': date.getFullYear().toString(),
        'm+': (date.getMonth() + 1).toString(),
        'd+': date.getDate().toString(),
        'H+': date.getHours().toString(),
        'M+': date.getMinutes().toString(),
        'S+': date.getSeconds().toString()
      }
      for (let k in opt) {
        ret = new RegExp('(' + k + ')').exec(fmt)
        if (ret) {
          fmt = fmt.replace(
            ret[1],
            ret[1].length == 1 ? opt[k] : opt[k].padStart(ret[1].length, '0')
          )
        }
      }
      return fmt
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
    getEchartsData(){
      let self = this;
      self.$nextTick(() => {
        self.comprehensive_data.forEach(item => {
          item.barChart = self.$echarts.init(document.getElementById(item.name),'dark')
          item.theme = 'dark'
          item.barChart.showLoading();
        });
        self.comprehensive_data.forEach(item => {
          if(item.data.picture_type == 1){
            let arr = []
            var list=item.data.table_legend
            item.data.table_date.forEach(items => {
              arr.push({name:items.city_name,type:'bar',data:items.city_data,markLine:{data:[{type:'average',name:'平均值'}]}})
            })
            item.barChart.setOption({
              title: {
                text: item.data.picture_title,
                x:'center'
              },
              tooltip: {
                trigger: 'axis'
              },
              legend: {
                data: list,
                left: 'left'
              },
              toolbox: {
                show: true,
                feature: {
                  dataView: {show: true, readOnly: false, title:'Data view'},
                  magicType: {show: true, type:['line', 'bar'], title:'Data view'},
                  restore: {show: true, title:'reduction'},
                  saveAsImage: {show: true, title:'download'}
                }
              },
              calculable: true,
              xAxis: [
                {
                  type: 'category',
                  data: item.data.table_legend_x,
                  name: item.data.x_label,
                }
              ],
              yAxis: [
                {
                  type: 'value',
                  name : item.data.y_label,
                }
              ],
              series: arr
            })
          }else if(item.data.picture_type == 2){
            const colorBlueDark = 'rgb(26, 214,214)';
            const colorBlueDark_50 = 'rgba(26, 214,214, 0.5)';
            const colorBlueLight = 'rgb(0, 72, 195)';
            const colorBlueLight_50 = 'rgb(0, 72, 195, 0.5)';
            const colorGreenDark = 'rgba(34,139,34,1)';
            const colorGreenLight = 'rgba(127,250,0,1)';
            const colorYellow = 'rgba(255,255,0,1)';
            const colorOrange = 'rgba(255,128,0,1)';
            const colorRed = 'rgba(255,0,0,1)';
            const colorGrayDark = '#999';
            const colorWhite = '#fff';
            const colorBlack = '#000';
            const colorBlack_40 = 'rgba(0,0,0,0.4)';
            let defaultSetting = {
              title: '',
              title_fontsize: 10,
              subtitle_fontsize: 12,
              legend_fontSize: 12,
              grid: {
                left: 0,
                right: 0,
              },
              pie_data: item.data.pie_data
            }
            let settings = null
            $.extend(defaultSetting, settings);

            defaultSetting.pie_name = Object.keys(defaultSetting.pie_data)
            const one_pie_width = 100 / defaultSetting.pie_name.length;

            item.barChart.setOption({
                tooltip: {
                  trigger: 'axis',
                  axisPointer: {
                    type: 'shadow'
                  }
                },
                title: [
                  {
                    text: item.data.picture_title,
                    padding: [5, 10]
                  }
                ].concat(Array.from({length: defaultSetting.pie_name.length}, (v , i) => {
                  let _title = {
                    text: defaultSetting.pie_name[i],
                    top: '20%',
                    left: one_pie_width * i + '%',
                    textStyle: {
                      color: colorWhite,
                      fontSize: defaultSetting.subtitle_fontsize,
                    },
                  }
                  return _title;
                })),
                legend: [

                ].concat(Array.from({length:defaultSetting.pie_name.length} , (v , i)=>{
                  let cur_pie_name = defaultSetting.pie_name[i];
                  let cur_pie_date = defaultSetting.pie_data[cur_pie_name];
                  return {
                    data: Object.keys(cur_pie_date),
                    orient: 'horizontal',
                    left: "0",
                    top: '10%',
                    textStyle: {
                      color: colorWhite,
                      fontSize: defaultSetting.legend_fontSize,
                    },
                    icon: 'roundRect',
                  };
                })),
                grid: {
                  left: '0%',
                  top: 'center',
                  right: '0%',
                  containLabel: true
                },
                series: [

                ].concat(Array.from({length:defaultSetting.pie_name.length}, (v,i)=>{
                  let cur_pie_name = defaultSetting.pie_name[i];
                  let cur_data = defaultSetting.pie_data[cur_pie_name];
                  let cur_data_keys = Object.keys(cur_data);
                  return {
                    tooltip: {
                      trigger: 'item',
                      formatter: "{b} : {c} ({d}%)"
                    },
                    type: 'pie',
                    center: [one_pie_width*( i + 0.5 )+'%', '50%'],
                    radius: '60%',
                    avoidLabelOverlap: false,
                    label: {
                      normal: {
                        show: true,
                        position: 'outside',
                        formatter: '{b},{d}%'
                      },
                      emphasis: {
                        show: true,
                        textStyle: {
                          fontSize: '20',
                          fontWeight: 'bold'
                        }
                      }
                    },
                    labelLine: {
                      normal: {
                        show: true,
                      }
                    },
                    data: Array.from({length:cur_data_keys.length}, (v,idx)=>{
                      let cur_data_key = cur_data_keys[idx];
                      return {
                        value: cur_data[cur_data_key],
                        name: cur_data_key,
                      }
                    })
                  }
              })),
            })
          }else if(item.data.picture_type == 3){
            let seriesList = []
            let gridList = []
            item.data.table_date.forEach((items,indexs)=>{
              seriesList.push({
                name:'Ego_velocity',
                type: 'scatter',
                data:items.city_data.Ego_velocity,
                markArea: {
                  silent: true,
                  itemStyle: {
                    color: 'transparent',
                    borderWidth: 1,
                    borderType: 'dashed'
                  }
                },
                markPoint: {
                  data: [
                    {type: 'max', name: '最大值'},
                    {type: 'min', name: '最小值'}
                  ]
                },
                markLine: {
                  lineStyle: {
                    type: 'solid'
                  },
                  data: [
                    { xAxis: 160 }
                  ]
                }
              },{
                name:'Relative_velocity',
                type: 'scatter',
                data:items.city_data.Relative_velocity,
                markArea: {
                  silent: true,
                  itemStyle: {
                    color: 'transparent',
                    borderWidth: 1,
                    borderType: 'dashed'
                  }
                },
                markPoint: {
                  data: [
                    {type: 'max', name: '最大值'},
                    {type: 'min', name: '最小值'}
                  ]
                },
                markLine: {
                  lineStyle: {
                    type: 'solid'
                  },
                  data: [
                    { xAxis: 160 }
                  ]
                }
              })
            })
            item.barChart.setOption({
              title: {
                text: item.data.picture_title,
                x:'center',
              },
              grid: {
                left: '5%',
                right: '10%',
                bottom: '10%',
                containLabel: true
              },
              tooltip: {
                showDelay: 0,
                formatter: function (params) {
                  if (params.value.length > 1) {
                    return params.seriesName + ' :<br/>'
                    + params.value[0] + ' '
                    + params.value[1] + ' ';
                  }
                  else {
                    return params.seriesName + ' :<br/>'
                    + params.name + ' : '
                    + params.value + ' ';
                  }
                },
                axisPointer: {
                  show: true,
                  type: 'cross',
                  lineStyle: {
                    type: 'dashed',
                    width: 1
                  }
                }
              },
              toolbox: {
                feature: {
                  dataZoom: {},
                  brush: {
                    type: ['rect', 'polygon', 'clear']
                  }
                }
              },
              brush: {
              },
              legend: {
                data: item.table_legend,
                left: 'left'
              },
              xAxis: [
                {
                  type: 'value',
                  scale: true,
                  name:item.data.x_label,
                  splitLine: {
                    show: false
                  }
                }
              ],
              yAxis: [
                {
                  type: 'value',
                  scale: true,
                  name:item.data.y_label,
                  splitLine: {
                      show: false
                  }
                }
              ],
              series: seriesList
            })
          }else if(item.data.picture_type == 4){
            let seriesList = []
            let gridList = []
            item.data.table_date.forEach((items,indexs)=>{
              seriesList.push({
                name:items.city_name,
                type: 'scatter',
                data:items.city_data,
                markArea: {
                  silent: true,
                  itemStyle: {
                    color: 'transparent',
                    borderWidth: 1,
                    borderType: 'dashed'
                  }
                },
                markPoint: {
                  data: [
                    {type: 'max', name: '最大值'},
                    {type: 'min', name: '最小值'}
                  ]
                },
                markLine: {
                  lineStyle: {
                    type: 'solid'
                  },
                  data: [
                    { xAxis: 160 }
                  ]
                }
              })
            })
            item.barChart.setOption({
              title: {
                text: item.data.picture_title,
                x:'center',
              },
              grid: {
                left: '10%',
                right: '15%',
                bottom: '10%',
                containLabel: true
              },
              tooltip: {
                showDelay: 0,
                formatter: function (params) {
                  if (params.value.length > 1) {
                    return params.seriesName + ' :<br/>'
                    + params.value[0] + ' '
                    + params.value[1] + ' ';
                  }
                  else {
                    return params.seriesName + ' :<br/>'
                    + params.name + ' : '
                    + params.value + ' ';
                  }
                },
                axisPointer: {
                  show: true,
                  type: 'cross',
                  lineStyle: {
                    type: 'dashed',
                    width: 1
                  }
                }
              },
              toolbox: {
                feature: {
                  dataZoom: {},
                  brush: {
                    type: ['rect', 'polygon', 'clear']
                  }
                }
              },
              brush: {
              },
              legend: {
                data: item.table_legend,
                left: 'left'
              },
              xAxis: [
                {
                  type: 'value',
                  scale: true,
                  name:item.data.x_label,
                  splitLine: {
                    show: false
                  }
                }
              ],
              yAxis: [
                {
                  type: 'value',
                  scale: true,
                  name:item.data.y_label,
                  splitLine: {
                      show: false
                  }
                }
              ],
              series: seriesList
            })
          }
          item.barChart.hideLoading();
        })
        window.onresize =function(){
          for(let i = 0; i < self.comprehensive_data.length; i++) {
            self.comprehensive_data[i].barChart.resize()
          }
        }
        self.loading = false
      })
    }
  }
}
</script>

<style lang="scss" scoped>
#scenarioData_cutin_display{
  padding: 5px 10px;
  background-color:rgb(240, 242, 245);
  .video_content{
    display: flex;
    justify-content: center;
    align-items: center;
    background: #000;
    .video_mp4{
      width: 500px;
    }
  }
  .vjs-tech {
    width: auto;
    height: 300px;
    display: block;
  }
  .scenarioData_cutin_display-container{
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
  }
  .scenarioData_cutin_display-box{
    width: 33%;
    .el-card__body{
      display: flex!important;
      align-items: center!important;
      b{
        margin-left: 20px;
      }
    }
  }
  .chart-header{
    position: relative;
    .el-button{
      position: absolute;
      right: 10px;
      top: -10px;
    }
  }
  .tab-box-ul{
    width: 100%;
    background-color:rgb(240, 242, 245);
    border: 1px solid #cccccc;
    margin: 0;
    margin-bottom: 10px;
    padding: 0;
    height: 40px;
    display: flex;
    cursor:pointer;
    .tab-box-li{
      color:rgba(0,0,0,.7);
      font-size: 14px;
      line-height: 40px;
      width: calc(100% / 7);
      text-align: center;
      border-right: 1px solid #cccccc;
      list-style:none;
    }
    .active_li{
      background: #ffffff;
    }

  }
  .tab-box-ul:last-child{
    border-right: 0;
  }
  .chart-container{
    width: 100%;
    overflow: auto;
    height: 300px;
    .chart-box{
      width: 100%;
      height: 300px;
    }
  }
  .list-container{
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    .text-box{
      width: 100%;
      height: 100%;
      overflow: auto;
    }
  }
}

@media (max-width:1224px) {
  .scenarioData_cutin_display-box{
    width: 100%!important;
    margin-bottom: 10px;
  }
  .chart-container{
    height: auto!important;
  }
  .chart-box{
    width: 100%!important;
    margin-bottom: 10px;
  }
}
</style>
