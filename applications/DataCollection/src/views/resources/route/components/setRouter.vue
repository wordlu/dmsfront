<template>
  <div id="setRouter">
    <el-dialog
      :title="$t('Resourcemanagement.Created_route')"
      :visible.sync="setRouterTransmit.dialogVisible"
      width="80%"
      top="100px"
      :before-close="handleClose">
      <div>
        <div>
          <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
            <el-form-item :label="$t('KPI_management.Area')" tyle="width:250px">
               <el-select size="mini" v-model="ruleForm.route_cities" :placeholder="$t('Resourcemanagement.Please_select_Area')" v-if="lang === 'zh'">
                  <el-option
                    v-for="item in areaList"
                    :key="item.area_name"
                    :label="item.area_name_cn"
                    :value="item.area_name">
                  </el-option>
                </el-select>

                <el-select size="mini" v-model="ruleForm.route_cities" :placeholder="$t('Resourcemanagement.Please_select_Area')" v-else>
                  <el-option
                    v-for="item in areaList"
                    :key="item.area_name"
                    :label="item.area_name"
                    :value="item.area_name">
                  </el-option>
                </el-select>
            </el-form-item>
            <el-form-item :label="$t('Resourcemanagement.RouteName')" prop="route_name">
              <el-input size="mini" style="width:250px" v-model="ruleForm.route_name" placeholder=""></el-input>
            </el-form-item>

            <!-- <el-form-item :label="$t('Resourcemanagement.SetRoute')" prop="route_desc"> -->
              <!-- <div class="mapContainer" style="height:60vh;margin-bottom:20px"> -->
              <!-- <div class="operation"> -->
                  <!-- Add path point -->
                  <!-- <div style="padding:10px 0">
                    <el-tooltip class="item" effect="dark" :content="$t('Resourcemanagement.Add_path_point')" placement="right">
                      <el-button type="primary" plain @click="setStartMarker">
                        <svg-icon class="svgClass" icon-class="add" />
                      </el-button>
                    </el-tooltip>
                  </div> -->

                  <!-- Generate path -->
                  <!-- <div style="padding:10px 0">
                    <el-tooltip class="item" effect="dark" :content="$t('Resourcemanagement.Generate_Path')" placement="right">
                      <el-button type="primary" plain @click="generateRouter">
                        <svg-icon class="svgClass" icon-class="router2" />
                      </el-button>
                    </el-tooltip>
                  </div> -->

                  <!-- Reset -->
                  <!-- <div style="padding:10px 0">
                    <el-tooltip class="item" effect="dark" :content="$t('Resourcemanagement.Reset')" placement="right">
                      <el-button type="primary" plain @click="resetRouter">
                        <svg-icon class="svgClass" icon-class="chongzhi" />
                      </el-button>
                    </el-tooltip>
                  </div> -->
                <!-- </div> -->
                <!-- 高德地图 -->
                <!-- <div id="container"></div> -->
                <!-- mapBox -->
                <!-- <div id='lockmap'></div> -->
              <!-- </div> -->
            <!-- </el-form-item> -->

            <el-form-item :label="$t('Resourcemanagement.RouteDesc')" prop="route_desc_cn">
              <el-input type="textarea" v-model="ruleForm.route_desc_cn"></el-input>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" size="mini" @click="submitForm('ruleForm')">{{$t('KPI_management.Created')}}</el-button>
              <!-- <el-button size="mini" @click="resetForm('ruleForm')">{{$t('Resourcemanagement.Reset')}}</el-button> -->
              <el-button size="mini" @click="cancel()">{{$t('KPI_management.Cancel')}}</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';

import MapboxLanguage  from '@mapbox/mapbox-gl-language'
import { getArea , createRouterList } from '@/api/resources'
import { getAmapPathData } from '@/api/map'
export default {
  props:{
    setRouterTransmit:{
      type:Object
    }
  },
  data(){
    return{
      mapcopy:{},
      openStart:false,
      containerMarker:[],
      containerMarkerData:[],
      index:0,
      areaList:[],
      area:'',
      ruleForm: {
        route_cities: 'Beijing',
        route_name:'',
        route_desc:[],
        route_desc_cn:''
      },
      rules: {
        route_cities: [
          { required: true, trigger: 'change' }
        ],
        route_name:[
          { required: true, trigger: 'blur',message: this.$store.getters.language === 'zh'?'请输入路线名称':'Please enter the route name' },
          { min: 1, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' }
        ],
        route_desc_cn:[
          { min: 0, max: 250, message: this.$store.getters.language === 'zh'?'长度在 0 到 250 个字符':'The value contains 0 to 250 characters', trigger: 'blur' }
        ]
      }
    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
  created(){
    getArea().then(res=>{
      this.areaList=res.message
    }).catch(err=>{
      console.log(err)
    })
  },
  mounted(){
    // this.init()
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
      })
    },
    setStartMarker(){
      let self = this;
      let map = self.mapcopy;
      map.on('click', function(e) {
        if(self.index >= 10){
          self.$notify({
            title: this.$store.getters.language === 'zh'?'警告':'Warning',
            message: '最多可设置十个路径点',
            type: 'warning'
          });
        }else{
          self.index++
          self.containerMarkerData.push({
            gps:new AMap.LngLat(e.lnglat.getLng(),e.lnglat.getLat()),
            index:self.index
          })
          let startIcon = new AMap.Icon({
            size: new AMap.Size(26, 34),
            image: '//a.amap.com/jsapi_demos/static/demo-center/icons/dir-via-marker.png',
            imageSize: new AMap.Size(26, 34)
          });
          let marker = new AMap.Marker({
            size: new AMap.Size(25, 34),
            position: new AMap.LngLat(e.lnglat.getLng(),e.lnglat.getLat()),
            icon: startIcon,
            offset: new AMap.Pixel(-13, -30)
          });
          map.add(marker);
          self.containerMarker.push({marker:marker,index:self.index})
        }
      })
    },
    resetRouter(){
      let self = this;
      let map = this.mapcopy
      map.clearMap();
      self.index = 0
      self.containerMarkerData = []
      self.containerMarker = []
    },
    generateRouter(){
      let self = this;
      let map = this.mapcopy
      map.clearMap();
      map.plugin('AMap.DragRoute', function () {
        var path = []
        self.containerMarkerData.forEach(item => {
          path.push(item.gps)
        });
        var route = new AMap.DragRoute(map, path, AMap.DrivingPolicy.LEAST_FEE)
        route.search()
        self.ruleForm.route_desc = self.containerMarkerData
        self.index = 0
      })
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      let self = this
      self.$refs[formName].validate((valid) => {
        if (valid) {
          self.ruleForm.route_desc = $('.mapbox-directions-origin .mapboxgl-ctrl-geocoder input').val() + ';'+$('.mapbox-directions-destination .mapboxgl-ctrl-geocoder input').val()
          createRouterList(self.ruleForm).then(res=>{
            self.setRouterTransmit.dialogVisible = false
            this.$emit('getNewRouter','ok')
            this.$notify({
              title:  this.$store.getters.language === 'zh'?'成功':'successfully',
              // message: '路线创建成功',
              message: '',
              type: 'success'
            });
          }).catch(err=>{
            if(err.error_message == 'route_name route with this route name already exists.'){
              this.$notify({
                title: this.$store.getters.language === 'zh'?'警告':'Warning',
                message: '路线名称重复',
                type: 'warning'
              });
            }else{
              this.$notify({
                title: this.$store.getters.language === 'zh'?'警告':'Warning',
                message: '路线生成失败',
                type: 'warning'
              });
            }
            console.log(err)
          })
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    cancel(){
      this.setRouterTransmit.dialogVisible = false
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    }
  }
}
</script>

<style lang="scss">
@import url("https://api.tiles.mapbox.com/mapbox-gl-js/v0.51.0/mapbox-gl.css");

#setRouter{
  .el-form-item{
    margin-bottom: 12px!important
  }
  .el-form-item__error{
    padding-top: 0px!important;
  }
  .mapContainer{
    display: flex;
    border-radius: 5px!important;
    overflow: hidden;
    .operation{
      width: 80px;
      height: 100%;
      background: coral;
      display: flex;
      flex-direction: column;
      align-items: center;
      div {
        height:50px
      }
    }
    #container{
      width: 100%;
      height: 100%;
      z-index: 999;
    }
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
