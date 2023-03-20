<template>
  <div id="datamap">
    <div class="cityOpen">
      <svg-icon class-name="size-icon" icon-class="location" style="margin:0 5px"/>
      <!-- <input v-model="searchCityName" ref="input" type="text" placeholder="地域关键字搜索" @input="searchCity(searchCityName)" @keyup.enter="searchCity(searchCityName)"> -->
      <input v-model="searchCityName" ref="input" type="text" :placeholder="$t('map.Keywordsearch')" @input="keysearchCity(searchCityName)" @keydown="keysearchCity(searchCityName)" @keyup.enter="enterSearchCity()">
      <!-- <span class="searchBtn" @click="searchCity(searchCityName)"> -->
      <span class="searchBtn" @click="keysearchCity(searchCityName)">
        <svg-icon class-name="size-icon" icon-class="search" style="color:#fff;font-size:22px;width:50px;cursor:pointer;"/>
      </span>
      <span class="searchBtn">
        <svg-icon class-name="size-icon" icon-class="router" style="color:#fff;font-size:22px;width:50px;cursor:pointer;border-left:1px solid #ccc"/>
        <!-- <svg-icon class-name="size-icon" icon-class="router" @click="routerTabShow" style="color:#fff;font-size:22px;width:50px;cursor:pointer;border-left:1px solid #ccc"/> -->
      </span>
      <ul class="searchUl" v-if="searchUlShow">
        <li class="searchUl_li" v-for="(item,index) in searchContainer" @click="PositioningGump(item)" :info="JSON.stringify(item)" :key="index">
          <svg-icon class-name="size-icon" icon-class="search" style="font-size:12px;margin:0 15px 0 5px"/>
          <span style="font-size:13px">
            {{item.area_name_cn +'/'+ item.area_name}}
          </span>
        </li>
      </ul>
    </div>

    <div class="routerSearch" v-if="routeTab">
      <div class="startSearch">
        <span>起</span>
        <input v-model="startVal" type="text" @input="getStartValData(startVal)" placeholder="请输入起点">
      </div>

      <div class="EndSearch">
        <span>终</span>
        <input v-model="endVal" type="text" @input="getEndValData(endVal)" placeholder="请输入终点">
      </div>

      <div class="backBtn" @click="BackSearch()">
        <svg-icon class-name="size-icon" icon-class="back" style="font-size:14px"/>
      </div>
      <el-button type="primary" plain disabled size="small" v-if="generate" style="margin-top:7px">生成路线</el-button>
      <el-button plain @click="getRouter" size="small" v-else style="margin-top:7px">生成路线</el-button>
      <ul class="searchUl_router" v-if="routerUlShow">
        <li class="searchUl_li" v-for="(item,index) in searchRouters.tips" @click="setRouter(item,searchRouters.point)" :info="JSON.stringify(item)" :key="index" v-if="item.location.lng !== undefined">
          <svg-icon class-name="size-icon" icon-class="search" style="font-size:12px;margin:0 15px 0 5px"/>
          <span style="font-size:13px">
            {{item.name}}
          </span>
        </li>
      </ul>
    </div>

    <svg-icon class-name="international-icon info-box" icon-class="info" @click="cityInfoShow"/>

    <div class="cityInfo" v-if="cityinfoIs">
      <div style="margin-bottom:7px">
        {{$t('map.statisticalInformation')}} - {{ TotalObj.area }}
      </div>
      <div class="cityInfoBox">
        {{$t('map.distance')}}：  {{ TotalObj.TotalMileage }} km
      </div>
      <div class="cityInfoBox">
        {{$t('map.averageVelocity')}}：  {{ TotalObj.TotalAverage_speed.toFixed(2) }} km/h
      </div>
      <el-collapse v-model="activeNames" @change="handleChange">
        <el-collapse-item :title="$t('map.sceanrio')" name="1">
          <div>
            <el-button type="text" @click="detailsInfo">{{$t('cutIn.details')}}</el-button>
            <!-- <el-button type="text">定义</el-button> -->
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>

    <div id="container"></div>
    <div id="panel"></div>

    <el-dialog
      :title="$t('map.Detailsdisplay')"
      :visible.sync="dialogVisible"
      top="5vh"
      :before-close="handleClose">
      <div style="height:50vh">
        <el-collapse v-model="detailsName" accordion>
          <el-collapse-item :title="$t('cutIn.Weather')" name="1">
            <div>
              {{$t('map.Sceanrio')}}：
              <el-button type="text">{{$t('map.Clear')}}</el-button>
              <el-button type="text">{{$t('map.LightRain')}}</el-button>
              <el-button type="text">{{$t('map.Smog')}}</el-button>
            </div>
          </el-collapse-item>

          <el-collapse-item :title="$t('map.RoadType')" name="4">
            {{$t('map.Sceanrio')}}：
            <el-button type="text">{{$t('map.Highway')}}</el-button>
            <el-button type="text">{{$t('map.Expressway')}}</el-button>
            <el-button type="text">{{$t('map.UrbanRoad')}}</el-button>
          </el-collapse-item>

          <el-collapse-item :title="$t('map.SpecialVehicle')" name="5">
            {{$t('map.Sceanrio')}}：
            <el-button type="text">{{$t('map.PoliceCar')}}</el-button>
            <el-button type="text">{{$t('map.FireFightingTruck')}}</el-button>
            <el-button type="text">{{$t('map.EngineeringVehicle')}}</el-button>
            <el-button type="text">{{$t('map.SanitationVehicle')}}</el-button>
          </el-collapse-item>

          <el-collapse-item :title="$t('map.SurfaceCondition')" name="2">

          </el-collapse-item>
          <el-collapse-item :title="$t('map.Light')" name="3">

          </el-collapse-item>
        </el-collapse>
      </div>

      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogVisible = false">{{$t('KPI_management.close')}}</el-button>
      </span>

    </el-dialog>
  </div>
</template>

<script>
  import $ from 'jquery'
  import { get_tagging_state } from '@/api/tagging';
  import { aqu_statis } from '@/api/dashboard'
  import { getArea } from '@/api/map'
  export default {
    name: 'amap',
    data() {
      return {
        mapcopy:{},
        marker:{},
        cityShow:false,
        cityinfoIs:true,
        area_info:[],
        searchUlShow:true,
        routerUlShow:true,
        searchCityName:'',
        activeNames: ['1'],
        detailsName: ['1'],
        dialogVisible: false,
        searchContainer:[],
        searchRouters:[],
        setPath:[
          // [116.303843, 39.983412] 格式
        ],
        routeTab:false,
        startVal:'',
        endVal:'',
        starttips:false,
        endtips:false,
        generate:true,
        GpsTimeout:false,
        GPSmarker:{},
        polyline:{},
        passedPolyline:{},
        TotalObj:{
          TotalMileage:0,
          TotalTimes:0,
          TotalAverage_speed:0,
          area:'All'
        },
        allArea:[],
        polygons:[],
        linePath: [[116.478935,39.997761],[116.478939,39.997825],[116.478912,39.998549],[116.478912,39.998549],[116.478998,39.998555],[116.478998,39.998555],[116.479282,39.99856],[116.479658,39.998528],[116.480151,39.998453],[116.480784,39.998302],[116.480784,39.998302],[116.481149,39.998184],[116.481573,39.997997],[116.481863,39.997846],[116.482072,39.997718],[116.482362,39.997718],[116.483633,39.998935],[116.48367,39.998968],[116.484648,39.999861]]
      }
    },
    computed:{
      lang() {
        return this.$store.getters.language
      },
    },
    watch:{
      lang(newVal){
        this.init()
      }
    },
    created(){
      let self = this

      if(this.lang === 'zh'){
        this.TotalObj.area = '所有地区'
      }else if(this.lang === 'ja'){
        this.TotalObj.area = '全ての地域'
      }else{
        this.TotalObj.area = 'All'
      }
      // 获取地区
      getArea().then(res=>{
        self.allArea = res.message
      }).catch(err=>{
        console.log(err)
      })
      // 获取采集任务
      get_tagging_state().then(res=>{
        // console.log(res)
      }).catch(err=>{
        console.log(err)
      })
      // 获取已有城市的采集信息--总里程 总时间 平均速度等...
      aqu_statis().then(res=>{
        self.area_info = res.list
        // console.log(self.area_info)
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
      }).catch(err=>{
        console.log(err)
      })
    },
    mounted(){
      this.init()
      // this.getGPSInfo()
    },
    methods: {
      handleChange(val) {
        console.log(val);
      },
      onOpenCitySelect(){
        if(this.cityShow){
          this.cityShow = false
        }else{
          this.cityShow = true
        }
      },
      cityInfoShow(){
        if(this.cityinfoIs == true){
          this.cityinfoIs = false
        }else{
          this.cityinfoIs = true
        }
      },
      init:function () {
        let self = this;
        //创建地图
        var map = new AMap.Map('container', {
          resizeEnable: true,
          expandZoomRange:true,
          zoom:11,
          showIndoorMap: false,
          // mapStyle: 'amap://styles/d2ea3c2938741f131b74afab17cd22ee'
        });
        self.mapcopy = map

        self.mapcopy.setLang(this.lang)
        self.setGpsRoute()
      },
      // 根据gps生成路线并校正
      setGpsRoute(){
        let self = this;
        let map = self.mapcopy
        AMap.plugin([
          'AMap.ToolBar',
        ], function(){
          // 在图面添加工具条控件，工具条控件集成了缩放、平移、定位等功能按钮在内的组合控件
          map.addControl(new AMap.ToolBar({
            // 简易缩放模式，默认为 false
            liteStyle: true
          }));
        });
      },
      setRouter(e,p){
        let self = this
        let map = self.mapcopy
        if(p == 'start'){
          self.searchRouters = []
          self.startVal = e.name
        }else if(p == 'end'){
          self.searchRouters = []
          self.endVal = e.name
        }
      },
      getRouter(){
        let self = this
        let map = self.mapcopy
        map.clearMap();
        if(self.startVal != '' && self.endVal != ''){
          AMap.plugin('AMap.Driving', function() {
            var driving = new AMap.Driving({
              map: map,
              panel: "panel"
            });
            driving.search([
              {keyword: self.startVal,city:'北京'},
              {keyword: self.endVal,city:'北京'}
            ], function(status, result){
              if(status === 'complete'){
                console.log(result)
              }else{
                console.log('失败')
              }
            })
          })
        }
      },
      //搜索时检索关键字匹配的城市
      keysearchCity(e){
        let self = this;
        // 模糊搜索
        self.searchContainer = []
        if(e != ''){
          e = e.replace(/\s+/g,"")
          for(let i = 0;i<self.allArea.length;i++){
            if(self.allArea[i].area_name_cn.indexOf(e) != -1){
              self.searchContainer.push(self.allArea[i])
            }
            if(self.allArea[i].area_name.toLowerCase().indexOf(e.toLowerCase()) != -1){
              self.searchContainer.push(self.allArea[i])
            }

          }
        }
      },
      // 回车时跳转到检索到的城市的第一条数据
      enterSearchCity(){
        let self = this
        if(self.searchContainer.length != 0){
          self.searchCityName = self.searchContainer[0].area_name_cn +'/'+self.searchContainer[0].area_name;
          console.log(self.searchContainer[0])
          self.PositioningGump(self.searchContainer[0]);
        }
      },
      searchCity(e){
        let self = this
        let map = self.mapcopy
        self.searchUlShow = true
        if(e == '' || e == null){
          self.searchContainer = []
          map.remove(this.marker);
        }else{
          var keywords = e;
          AMap.plugin('AMap.Autocomplete', function(){
            // 实例化Autocomplete
            var autoOptions = {
              city: ''
            }
            var autoComplete = new AMap.Autocomplete(autoOptions);
            autoComplete.search(keywords, function(status, result) {
              if(result.info === 'OK'){
                self.searchContainer = result.tips
              }
            })
          })
        }
      },
      getStartValData(e){
        let self = this
        let map = self.mapcopy
        if(e == '' || e == null){
          self.searchRouters = []
          map.remove(this.marker);
        }else{
          var keywords = e;
          AMap.plugin('AMap.Autocomplete', function(){
            // 实例化Autocomplete
            var autoOptions = {
              city: '010'
            }
            var autoComplete = new AMap.Autocomplete(autoOptions);
            autoComplete.search(keywords, function(status, result) {
              if(result.info === 'OK'){
                result.point = 'start'
                self.searchRouters = result
                if(self.startVal != '' && self.endVal != ''){
                  self.generate = false
                }else{
                  self.generate = true
                }
              }
            })
          })
        }
      },
      getEndValData(e){
        let self = this
        let map = self.mapcopy
        if(e == '' || e == null){
          self.searchRouters = []
          map.remove(this.marker);
        }else{
          var keywords = e;
          AMap.plugin('AMap.Autocomplete', function(){
            // 实例化Autocomplete
            var autoOptions = {
              city: '010'
            }
            var autoComplete = new AMap.Autocomplete(autoOptions);
            autoComplete.search(keywords, function(status, result){
              if(result.info === 'OK'){
                result.point = 'end'
                self.searchRouters = result
                if(self.startVal != '' && self.endVal != ''){
                  self.generate = false
                }else{
                  self.generate = true
                }
              }
            })
          })
        }
      },
      PositioningGump(v){
        let self = this
        let map = this.mapcopy
        AMap.plugin('AMap.DistrictSearch', function () {
          // 创建行政区查询对象
          var district = new AMap.DistrictSearch({
            // 返回行政区边界坐标等具体信息
            extensions: 'all',
            // 设置查询行政区级别为 区
            level: 'district'
          })

          district.search(v.area_name_cn, function(status, result) {
              // 获取朝阳区的边界信息
              var bounds = result.districtList[0].boundaries
              map.remove(self.polygons)//清除上次结果
              if (bounds) {
                for (var i = 0, l = bounds.length; i < l; i++) {
                //生成行政区划polygon
                var polygon = new AMap.Polygon({
                  map: map,
                  strokeWeight: 1,
                  path: bounds[i],
                  fillOpacity: 0.7,
                  fillColor: '#CCF3FF',
                  strokeColor: '#CC66CC'
                })
                self.polygons.push(polygon)
              }
              // 地图自适应
              map.setFitView()
            }
          })
        })



        this.searchContainer = [];
        if(this.lang === 'zh'){
          this.searchCityName = v.area_name_cn;
          this.TotalObj.area = v.area_name_cn;
          this.$message(this.$t('map.Switchto')+` ${v.area_name_cn}`);
        }else{
          this.searchCityName = v.area_name;
          this.TotalObj.area = v.area_name;
          this.$message(this.$t('map.Switchto')+` ${v.area_name}`);
        }

        this.TotalObj.TotalMileage = 0
        this.TotalObj.TotalTimes = 0
        this.TotalObj.TotalAverage_speed = 0
        for(let i=0;i<this.area_info.length;i++){
          if(v.area_name_cn == this.area_info[i].area_name_cn || v.area_name == this.area_info[i].area_name){
            this.TotalObj.TotalMileage = this.area_info[i].distance
            this.TotalObj.TotalTimes = this.area_info[i].time
            this.TotalObj.TotalAverage_speed = this.area_info[i].average_speed
          }
        }
      },
      setGPSMarker(GPSInfo){
        let self = this
        let map = this.mapcopy
        window.clearTimeout(GPSInfo)
        self.polyline = new AMap.Polyline({
            map: map,
            path: self.linePath,
            showDir:true,
            strokeColor: "#28F",
            strokeWeight: 6
        });
        var passedPolyline = new AMap.Polyline({
            map: map,
            strokeColor: "#AF5",  //线颜色
            strokeWeight: 6,      //线宽
        });
        self.GPSmarker.on('moving', function (e) {
            passedPolyline.setPath(e.passedPath);
        });
        map.setFitView();
        self.GPSmarker.moveAlong(self.linePath, 200);
        // self.moveGPSMarker()
      },
      moveGPSMarker(){
        let self = this
        if(self.GpsTimeout) return;
        let GPSInfo = setTimeout(()=>{
          let map = self.mapcopy
          self.$axios.get('/users/trip/car/gps').then(res=>{
            let gps = JSON.parse(res.data.list[0].gps)
            AMap.convertFrom([gps.longitude,gps.latitude],'gps', function (status, result) {
              if (result.info === 'ok') {
                var resLnglat = result.locations[0];
                // self.linePath.push(resLnglat)
                // console.log(self.linePath,'1')
                self.setGPSMarker(GPSInfo)
              }
            });
          }).catch(err=>{
            console.log(err)
          })
        },1000);
      },
      getGPSInfo(){
        let self = this
        self.$axios.get('/users/trip/car/gps').then(res=>{
          if(res.data.message == "GPS信息获取成功"){
            let map = self.mapcopy
            let gps = JSON.parse(res.data.list[0].gps)
            AMap.convertFrom([gps.longitude,gps.latitude],'gps', function (status, result) {
              if (result.info === 'ok') {
                var resLnglat = result.locations[0];
                self.GPSmarker = new AMap.Marker({
                  map: map,
                  position: resLnglat,
                  icon: "https://webapi.amap.com/images/car.png",
                  offset: new AMap.Pixel(-26, -13),
                  autoRotation: true,
                  angle:-90,
                });
              }
            });
            // self.moveGPSMarker()
          }
        }).catch(err=>{
          console.log(err)
        })
      },
      handleClose(done) {
        this.$confirm(this.$t('Labelling.Confirmclosing'))
          .then(_ => {
            done();
          })
          .catch(_ => {});
      },
      detailsInfo(){
        this.dialogVisible = true
      },
      routerTabShow(){
        this.routeTab = true
        this.searchUlShow = false;
      },
      BackSearch(){
        this.routeTab = false
        this.searchUlShow = true;
      }
    }
  }
</script>

<style scoped>
#datamap{
  width: 100%;
  height: calc(100vh - 100px);
  position: relative;
}
#container{
  width: 100%;
  height: 100%;
  margin: 0px;
}
#cityTab{
  position: absolute;
  width:40%;
  height: 30vh;
  top:40px;
  left: 10px;
  background: rgba(39, 39, 39, 0.5);
  z-index: 999;
}
.info-box{
  width: 45px;
  height: 45px;
  position:absolute;
  top:10px;
  right: 10px;
  z-index: 9999;
  cursor:pointer;
}
.cityOpen{
  position:absolute;
  top:10px;
  left: 10px;
  z-index: 999;
  background: #fff;
  height: 37px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,.1);
  display: flex;
  align-items: center;
}
.cityOpen input{
  width: 200px;
  border: none;
  outline: none;
  font-size: 13px;
  border-right: 1px solid #cccccc;
  padding: 10px 0;
}
.cityOpen input::placeholder{
  color: #969494;
}
.searchBtn{
  width: 50px;
  height: 100%;
  display:inline-block;
  background: rgba(68, 86, 245, 0.8);
  display: flex;
  align-items: center;
}
.searchBtn:hover{
  background: rgba(39, 58, 233,.9);
}
.searchUl{
  background:#fff;
  width: 226px;
  position: absolute;
  top: 37px;
  left: 0px;
  margin: 0;
  padding: 0;
  border-top: 1px solid rgba(207, 206, 206,.5);
}
.searchUl_router{
  background:#fff;
  margin: 0;
  padding: 0;
  margin-top: 7px;
}
.searchUl li,.searchUl_router li{
  width: 100%;
  padding: 10px 5px;
  z-index: 999;
  list-style: none;
  color:rgba(87, 87, 87,.8);
}
.searchUl li:hover,.searchUl_router li:hover{
  background: #ccc;
  cursor:pointer;
}
.cityInfo{
  position: absolute;
  right: 60px;
  top:10px;
  z-index: 999;
  background: #fff;
  width: 250px;
  box-shadow: 2px 2px 12px 2px rgba(0,0,0,.6);
  padding: 10px;
}
.cityInfoBox{
  font-size:13px;color:#303133;height:48px;line-height:48px;border-top: 1px solid #e6ebf5;
}
.routerSearch{
  position: absolute;
  width: 330px;
  top: 10px;
  left: 10px;
  background: #3d93fd;
  z-index: 999;
  border-radius: 3px;
  padding: 15px;

}
.backBtn{
  width: 30px;
  height: 30px;
  background: chocolate;
  position: absolute;
  text-align: center;
  line-height: 30px;
  border-radius: 50%;
  right: -10px;
  top:-10px;
  cursor:pointer;
}
.startSearch{
  margin-bottom: 7px;
}
.startSearch,.EndSearch{
  background: #3587eb;
  color:#acd7ff;
  padding: 7px;
  display: flex;
  align-items: center;
  font-size: 14px;
}
.startSearch input,.EndSearch input {
  background: #3587eb;
  color:#acd7ff;
  border: none;
  outline: none;
  width: 100%;
}
.startSearch input::-webkit-input-placeholder,.EndSearch input::-webkit-input-placeholder{
  color:#acd7ff;
  transform: translate(0, -1px);
  font-size: 14px;
}
.startSearch span,.EndSearch span{
  margin-right: 7px;
}
</style>
