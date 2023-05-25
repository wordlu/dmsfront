<template>
  <div id="displayRoute">
    <el-dialog
      :title="setDisplayTransmit.data.route_name"
      :visible.sync="setDisplayTransmit.dialogVisible"
      width="60%"
      top="10px"
      :before-close="handleClose">
      <div style="height:60vh">
        <!-- 高德地图 -->
        <!-- <div id="container"></div> -->
        <!-- mapBox -->
        <div id='lockmap'></div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="setDisplayTransmit.dialogVisible = false" size="mini">{{$t('KPI_management.Cancel')}}</el-button>
        <el-button type="primary" @click="setDisplayTransmit.dialogVisible = false" size="mini">{{$t('KPI_management.Created')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
// import mapboxgl from 'mapbox-gl'
// import 'mapbox-gl/dist/mapbox-gl.css'
// import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder' ;
// import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css' ;

import MapboxLanguage  from '@mapbox/mapbox-gl-language'
import $ from 'jquery'

import { getAmapPathData } from '@/api/map'
export default {
  props:{
    setDisplayTransmit:{
      type:Object
    }
  },
  data(){
    return{
      mapcopy:{},
      cloneMap:''
    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
  mounted(){
    this.$nextTick(()=>{
      this.initMap()
    })
  },
  methods:{
    initMap(){
      mapboxgl.accessToken = 'pk.eyJ1IjoibGlhbmdkYW8iLCJhIjoiY2tybG8zNjB6MG84MjJvbDdkd2pmcXVkdyJ9.kZVSrv9vx82-VUD-NiyYQg';
      var map = new mapboxgl.Map({
        container: 'lockmap', // container id
        style: 'mapbox://styles/mapbox/streets-v10', // stylesheet location
        center: [116.405285, 39.904989], // starting position [lng, lat]
        zoom: 9 // starting zoom
      });
      // 地图导航
      var nav = new mapboxgl.NavigationControl();
      map.addControl(nav, "bottom-left");
      // 比例尺
      var scale = new mapboxgl.ScaleControl({
        maxWidth: 80,
        unit: "imperial"
      });
      map.addControl(scale);
      scale.setUnit("metric");
      // 全图
      map.addControl(new mapboxgl.FullscreenControl());
      // 搜索框
      var geocoder = new MapboxGeocoder({
        accessToken: mapboxgl.accessToken,
        language: this.lang,
        mapboxgl: mapboxgl
      });
      //路线规划
      map.addControl(new MapboxDirections({
        accessToken: mapboxgl.accessToken,
        defaultLanguage: this.lang
      }), 'top-left');
      let cityName = this.setDisplayTransmit.data.route_desc.split(';')
      $('.mapbox-directions-origin .mapboxgl-ctrl-geocoder input').attr('value',cityName[0])
      // $('.mapbox-directions-origin .mapboxgl-ctrl-geocoder input').change()
      $('.mapbox-directions-destination .mapboxgl-ctrl-geocoder input').attr('value',cityName[1])
      $('.mapbox-directions-destination .mapboxgl-ctrl-geocoder input').trigger("change")

      //获取 路径 api
      // this.$axios.get('https://api.mapbox.com/geocoding/v5/mapbox.places/%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%9F%8E%20(Nagoya%20Castle)%2C%20%E4%B8%AD%E5%8C%BA%E6%9C%AC%E4%B8%B81-1%2C%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82%2C%20Aichi%20460-0031%2C%20Japa.json?access_token=pk.eyJ1IjoibGlhbmdkYW8iLCJhIjoiY2tybG8zNjB6MG84MjJvbDdkd2pmcXVkdyJ9.kZVSrv9vx82-VUD-NiyYQg')
      //设置语言
      map.addControl(new MapboxLanguage({
        defaultLanguage: this.lang
      }));
      map.on('load', function() {
        var geojson = {
          'type': 'FeatureCollection',
          'features': []
        };
        map.addSource('path', {
          type: 'geojson',
          data: geojson
        });
        map.addSource('points', {
          type: 'geojson',
          data: geojson
        });
        map.addLayer({
          id: 'path',
          type: 'line',
          source: 'path',
          'paint': {
            'line-color': '#4ddc26',
            'line-width': 5
          }
        });
        map.addLayer({
          id: 'points',
          type: 'circle',
          source: 'points',
          'paint': {
            'circle-color': [
              'match',
              ['get', 'type'],
              '起', '#62b500',
              '#f54336' // 无匹配值
            ],
            'circle-radius': 13
          }
        });
        map.addLayer({
          'id': 'label',
          'type': 'symbol',
          'source': 'points',
          'layout': {
            'text-field': ['get', 'type'],
            "text-size": 12
          },
          paint: {
            'text-color': '#ffffff'
          }
        })
        let params = {
          key:'b7079701ea2a1352624b08f564d8e0b0',
          origin:'116.45925,39.910031',
          destination:'116.587922,40.081577',
          AlternativeRoute:1
        }
        getAmapPathData(params).then(res=>{
          console.log(res,'res')
        }).catch(err=>{
          console.log(err)
        })
        // console.log(map.getStyle().layers,'map')
        this.points = [];
        map.getCanvas().style.cursor = 'crosshair';
        var geojson = {
          'type': 'FeatureCollection',
          'features': []
        };
        // map.getSource('path').setData(geojson);
        // map.getSource('points').setData(geojson);
        console.log(map.getSource('path'),'map.getSource')
      })
      map.on('click',e=>{
        console.log(e,'eeeee ')
      })
      this.cloneMap = map

      var evt = $.Event('keydown', {keyCode: 13});

      $('.mapbox-directions-origin .mapboxgl-ctrl-geocoder input').trigger(evt);
    },
    init:function(){
      this.$nextTick(() => {
        let self = this;
        //创建地图
        var map = new AMap.Map('container',{
          resizeEnable: true,
          expandZoomRange:true,
          zoom:11,
          showIndoorMap: false,
          // mapStyle: 'amap://styles/d2ea3c2938741f131b74afab17cd22ee'
        });
        self.mapcopy = map
        self.mapcopy.setLang(this.lang)
        // map.setMapStyle('amap://styles/d2ea3c2938741f131b74afab17cd22ee');
        this.generateRouter()
      })
    },
    generateRouter(){
      let self = this;
      let map = this.mapcopy
      map.clearMap();
      map.plugin('AMap.DragRoute', function () {
        var path = []
        let routeList = JSON.parse(self.setDisplayTransmit.data.route_desc)
        routeList.forEach(item => {
          path.push(new AMap.LngLat(item.gps.lng,item.gps.lat))
        });
        var route = new AMap.DragRoute(map, path, AMap.DrivingPolicy.LEAST_FEE)
        route.search()
      })
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    }
  }
}
</script>

<style lang="scss">
@import url("https://api.tiles.mapbox.com/mapbox-gl-js/v0.51.0/mapbox-gl.css");
#displayRoute{
  #container{
    width: 100%;
    height: 100%;
    z-index: 999;
  }
}

body { margin:0; padding:0; }
#lockmap { width:100%;height: 100%; }
.lockgeocoder {
  position:absolute;
  z-index:1;
  width:50%;
  left:50%;
  margin-left:-25%;
  top:10px
}
.mapboxgl-ctrl-bottom-left,.mapboxgl-ctrl-bottom-right{
  display: none;
}

</style>
