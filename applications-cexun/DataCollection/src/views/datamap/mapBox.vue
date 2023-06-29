<template>
  <div>
    <div class="map-info">
      <el-button size="mini" icon="el-icon-info"></el-button>
    </div>
    <div class="aqu_statis_info">
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span><span class="area_name">{{TotalObj.area}}</span> 采集统计：</span>
        </div>
        <div>
          <!-- <div style="margin-bottom:7px">
            {{$t('map.statisticalInformation')}} - {{ TotalObj.area }}
          </div> -->
          <div class="cityInfoBox" style="border:none">
            时长：  <span class="TotalTimes">{{ parseFloat(TotalObj.TotalTimes).toFixed(2) }}</span> h
          </div>
          <div class="cityInfoBox">
            {{$t('map.distance')}}：  <span class="TotalMileage">{{ TotalObj.TotalMileage }}</span> km
          </div>
          <div class="cityInfoBox">
            {{$t('map.averageVelocity')}}：  <span class="TotalAverage_speed">{{ TotalObj.TotalAverage_speed.toFixed(2) }}</span> km/h
          </div>

        </div>
      </el-card>
    </div>
    <div id='map'></div>
    <div id='geocoder' class='geocoder'></div>
  </div>
</template>

<script>

// import mapboxgl from 'mapbox-gl'
// import 'mapbox-gl/dist/mapbox-gl.css'
// import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder' ;
// import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css' ;
import { getArea } from '@/api/map'
import MapboxLanguage  from '@mapbox/mapbox-gl-language'
import $ from 'jquery'
import { aqu_statis } from '@/api/dashboard'
// import { GetGPS } from './gps.js'

import { getAmapPathData , getMapBoxPathData , getAmapIPPosition} from '@/api/map'
export default {
  data(){
    return{
      cloneMap:'',
      allArea:[],
      area_info:[],
      TotalObj:{
        TotalMileage:0,
        TotalTimes:0,
        TotalAverage_speed:0,
        area:'All'
      },
      location:[],
      isLocation:false,
      geocoder:{},
      accessToken:'pk.eyJ1IjoibGlhbmdkYW8iLCJhIjoiY2tybG8zNjB6MG84MjJvbDdkd2pmcXVkdyJ9.kZVSrv9vx82-VUD-NiyYQg',
      mapboxglInput:''
    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    }
  },
  watch:{
    geocoder:{
      deep:true,
      handler:function(val){
        console.log(val,'val')

      }
    },
    mapboxglInput(newVal){
      console.log(newVal,'mapboxglInput')
    },
    lang(newVal){
      if(newVal == 'zh'){
        this.geocoder = new MapboxGeocoder({
          accessToken: mapboxgl.accessToken,
          language: newVal,
          mapboxgl: mapboxgl
        });
        document.getElementById('geocoder').removeChild(document.getElementById('geocoder').childNodes[0])
        document.getElementById('geocoder').appendChild(this.geocoder.onAdd(this.cloneMap));

        this.cloneMap.setLayoutProperty('map', 'text-field', ['get', 'name_zh']);
      }else if(newVal == 'ja'){
        this.geocoder = new MapboxGeocoder({
          accessToken: mapboxgl.accessToken,
          language: newVal,
          mapboxgl: mapboxgl
        });
        document.getElementById('geocoder').removeChild(document.getElementById('geocoder').childNodes[0])
        document.getElementById('geocoder').appendChild(this.geocoder.onAdd(this.cloneMap));

        this.cloneMap.setLayoutProperty('map', 'text-field', ['get', 'name_ja']);
      }else{
        this.geocoder = new MapboxGeocoder({
          accessToken: mapboxgl.accessToken,
          language: newVal,
          mapboxgl: mapboxgl
        });
        document.getElementById('geocoder').removeChild(document.getElementById('geocoder').childNodes[0])
        document.getElementById('geocoder').appendChild(this.geocoder.onAdd(this.cloneMap));

        this.cloneMap.setLayoutProperty('map', 'text-field', ['get', 'name_en']);
      }
    },
    isLocation(newVal){
      this.initMap()
    }
  },
  created(){
    let self = this

    // 获取地区
    getArea().then(res=>{
      self.allArea = res.message
    }).catch(err=>{
      console.log(err)
    })

    aqu_statis().then(res=>{
      self.area_info = res.list
      console.log(self.area_info,'self.area_info')
      let timesList = []
      let distanceList = []
      let average_speedList = []
      res.list.forEach(item => {
        distanceList.push(item.distance)
        timesList.push(item.time)
        average_speedList.push(item.average_speed)
      });
      self.TotalObj.TotalMileage = eval(distanceList.join('+'))
      self.TotalObj.TotalTimes = eval(timesList.join('+'))
      self.TotalObj.TotalAverage_speed = eval(average_speedList.join('+')) / average_speedList.length
    })
    this.$nextTick(()=>{
      this.initMap()
    })
    // // var cip = returnCitySN["cip"];
    // let data = {
    //   key:'b7079701ea2a1352624b08f564d8e0b0',
    //   type:4,
    //   // ip:cip
    // }
    // // this.$axios.get('https://restapi.amap.com/v5/ip?parameters&key='+data.key+'&type='+data.type+'&ip='+data.ip).then(res=>{
    // //   self.location = res.location.split(',')
    // //   self.isLocation = true
    // // }).catch(err=>{
    // //   console.log(err)
    // // })
    // getAmapIPPosition(data).then(res=>{
    //   self.location = res.location.split(',')
    //   self.isLocation = true
    // }).catch(err=>{
    //   console.log(err)
    // })
  },
  methods:{
    initMap(){
      let self = this
      mapboxgl.accessToken = self.accessToken;
      var map = new mapboxgl.Map({
        container: 'map', // container id
        style: 'mapbox://styles/mapbox/streets-v10', // stylesheet location
        center: [116.405285, 39.904989], // starting position [lng, lat]
        zoom: 9 // starting zoom
      });
      // // Add geolocate control to the map.
      // map.addControl(new mapboxgl.GeolocateControl({
      //   positionOptions: {
      //     enableHighAccuracy: true
      //   },
      //   trackUserLocation: true
      // }));

      // // 地图导航
      // var nav = new mapboxgl.NavigationControl();
      // map.addControl(nav, "top-left");
      // // 比例尺
      // var scale = new mapboxgl.ScaleControl({
      //   maxWidth: 80,
      //   unit: "imperial"
      // });

      // map.addControl(scale);
      // scale.setUnit("metric");
      // // 全图
      // map.addControl(new mapboxgl.FullscreenControl());

      // // 切换语言
      // if(this.lang == 'zh'){
      //   this.geocoder = new MapboxGeocoder({
      //     accessToken: mapboxgl.accessToken,
      //     language: 'zh',
      //     mapboxgl: mapboxgl
      //   });

      //   map.addControl(new MapboxLanguage({
      //     defaultLanguage: 'zh'
      //   }));
      // }else if(this.lang == 'ja'){
      //   this.geocoder = new MapboxGeocoder({
      //     accessToken: mapboxgl.accessToken,
      //     language: 'ja',
      //     mapboxgl: mapboxgl
      //   });

      //   map.addControl(new MapboxLanguage({
      //     defaultLanguage: 'ja'
      //   }));
      // }else{;
      //   this.geocoder = new MapboxGeocoder({
      //     accessToken: mapboxgl.accessToken,
      //     language: 'en',
      //     mapboxgl: mapboxgl
      //   });

      //   map.addControl(new MapboxLanguage({
      //     defaultLanguage: 'en'
      //   }));
      // }


      // map.on('load', function() {
        // var geojson = {
        //   'type': 'FeatureCollection',
        //   'features': [
        //     {
        //       "type":"Feature",
        //       "properties":{
        //         'color': '#F7455D' // red
        //       },
        //       "geometry":{
        //         "type":"LineString",
        //         "coordinates":[[105.6005859375,30.65681556429287],
        //           [107.95166015624999,31.98944183792288],
        //           [109.3798828125,30.031055426540206],
        //           [107.7978515625,29.935895213372444]]
        //       }
        //     }
        //   ]
        // };


        // const bounds = [
        //   [105.60058, 30.656815],
        //   [107.951660, 31.989441]
        // ];
        // map.setMaxBounds(bounds);

        // const start=[105.60058, 30.656815],end=[107.951660, 31.989441]

        // self.$axios.get(`/directions/v5/mapbox/cycling/${start[0]},${start[1]};${end[0]},${end[1]}?steps=true&geometries=geojson&access_token=${self.accessToken}`).then(res=>{
        //   const router = res.data.routes[0].geometry.coordinates

        //   // const router = GetGPS()

        //   // geojson.features[0].geometry.coordinates = JSON.parse(res.request.response).routes[0].geometry.coordinates
        //   geojson.features[0].geometry.coordinates = router
        //   //绘制路线
        //   map.addSource('path', {
        //     type: 'geojson',
        //     data: geojson
        //   });
        //   map.addSource('points', {
        //     type: 'geojson',
        //     data: geojson
        //   });
        //   //判断路线是否存在?if 存在重置:else 不存在重新绘制
        //   if (map.getSource('route')) {
        //     map.getSource('route').setData(geojson);
        //   }else{
        //     map.addLayer({
        //       id: 'route',
        //       type: 'line',
        //       source: 'path',
        //       layout: {
        //         'line-join': 'round',
        //         'line-cap': 'round'
        //       },
        //       paint: {
        //         'line-color': 'red',
        //         'line-width': 5,
        //         'line-opacity': 0.75
        //       }
        //     });
        //   }

        //   map.addLayer({
        //     id: 'point',
        //     type: 'circle',
        //     source: {
        //       type: 'geojson',
        //       data: {
        //         type: 'FeatureCollection',
        //         features: [
        //           {
        //             type: 'Feature',
        //             properties: {},
        //             geometry: {
        //               type: 'Point',
        //               coordinates: start
        //             }
        //           }
        //         ]
        //       }
        //     },
        //     paint: {
        //       'circle-radius': 10,
        //       'circle-color': '#3887be'
        //     }
        //   });
        // }).catch(err=>{
        //   console.log(err)
        // })
      // })


      // document.getElementById('geocoder').appendChild(this.geocoder.onAdd(map));
      // this.cloneMap = map
      // $('.mapboxgl-ctrl-geocoder--input').attr('v-model',self.mapboxglInput)
      // $('.mapboxgl-ctrl-geocoder--input').change(function(){
      //   let val = $('.mapboxgl-ctrl-geocoder--input').val()
      //   let isok = false
      //   for(let i=0;i<self.allArea.length;i++){
      //     if(val.search(self.allArea[i].area_name) != -1 || val.search(self.allArea[i].area_name_cn) != -1){
      //       for(let j=0;j<self.area_info.length;j++){
      //         if(self.allArea[i].area_name == self.area_info[j].area_name){
      //           // self.TotalObj={
      //           //   TotalMileage:self.area_info[j].distance,
      //           //   TotalTimes:self.area_info[j].time,
      //           //   TotalAverage_speed:self.area_info[j].average_speed,
      //           //   area:self.area_info[j].area_name
      //           // }TotalTimes
      //           $('.area_name').html(self.area_info[j].area_name_cn)
      //           $('.TotalMileage').html(self.area_info[j].distance)
      //           $('.TotalAverage_speed').html(self.area_info[j].average_speed)
      //           $('.TotalTimes').html(self.area_info[j].time)
      //           isok = true
      //         }
      //       }
      //     }
      //   }

      //   if(!isok){
      //     $('.area_name').html(val)
      //     $('.TotalMileage').html(0)
      //     $('.TotalAverage_speed').html(0)
      //     $('.TotalTimes').html(0)
      //   }
      // })
    }
  }
}
</script>

<style lang="scss">

@import url("https://api.tiles.mapbox.com/mapbox-gl-js/v0.51.0/mapbox-gl.css");

body { margin:0; padding:0; }
#map { position:absolute; top:0; bottom:0; width:100%; }
.geocoder {
  position:absolute;
  width:50%;
  left:50%;
  margin-left:-25%;
  top:0;
  .text{
    margin-bottom: 10px;
  }
}
.mapboxgl-ctrl-geocoder input[type='text']{
  padding:0;
  margin-left: 30px;
}
.mapboxgl-ctrl-geocoder { min-width:100%; }
.mapboxgl-ctrl-bottom-left,.mapboxgl-ctrl-bottom-right{
  display: none;
}
.aqu_statis_info{
  position: absolute;
  right: 9px;
  top: 130px;
  z-index: 9999;
  .el-card{
    width: 300px;
    .cityInfoBox{
      font-size:12px;color:#303133;height:48px;line-height:48px;border-top: 1px solid #e6ebf5;
    }
    .el-card__body{
      padding: 5px 15px;
    }
  }
}
.map-info{
  position: absolute;
  right: 9px;
  top: 90px;
  z-index: 9999;
  .el-button--mini{
    font-size: 18px;
    height: 32px;
    width: 32px;
    padding: 5px;
    border-radius: 5px;
    box-shadow: 0px 0px 1px 1px rgb(202, 201, 201);
  }
}
</style>
