<template>
  <div id="screenConfiguration_cutin">
    <div class="left-box">
      <!-- 点击选择默认配置 -->
      <div class="configRight">
        <el-button type="success" @click="defaultBtn" plain>default</el-button>
      </div>

      <!-- 总体信息配置 -->
      <el-card class="box-card" id="General" style="margin-top:5px">
        <div slot="header" class="clearfix">
          <span>总体信息配置/General information related parameters</span>
        </div>
        <div class="configBox">
          <!-- ROI -->
          <el-card shadow="hover" class="generalInformation"  style="margin-bottom:5px">
            <div class="container-box">
              <div class="left-container">
                <div class="left-container-title">
                  <label class="lable_title">兴趣区域/Region of interest(ROI):</label>
                  <el-tooltip placement="bottom">
                    <div slot="content">
                      cut in ROI默认值是根据cut in开始时刻本车速度变化的ROI：
                      <br> 如果cut in开始时刻本车速度 &lt;= 20km/h,则cut in开始时刻前后相对距离在20m以内,如果cut in开始时刻本车速度在20km/h以上每增加1km/h, ROI增加0.5m
                      <br> (100km/h：（100-20）*0.5+20=60m)
                      <br> The default value of cut in ROI corresponds to the ROI of speed changes of the ego-vehicle in the beginning of cut in:
                      <br>If the speed of the ego-vehicle in the beginning of a cut in amounts to &lt;= 20km/h, the relative distance front and behind will be within 20m at the same time
                      <br> If the speed of the ego-vehicle in the beginning of cut in amounts to more than 20km/h, the ROI will increase by 0.5m (100km / h: (100-20) * 0.5 + 20 = 60m)
                      <br>for every additional 1km/h.
                      <br>width:3m
                      <br>height:5m
                      <!-- <br>Long default:200
                      <br>Width default:35
                      <br>High default:000 -->
                    </div>
                    <i class="el-icon-question i_hover"></i>
                  </el-tooltip>
                </div>
                <div class="left-container-select">
                  ROI长度/Length：<el-input type="number" size="mini" v-model="ROI.ROIinput1" @input="ROIchange1(ROI.ROIinput1)" style="margin:0 10px;width:200px"></el-input>m
                  <el-tooltip placement="bottom" style="margin-left:10px">
                    <div slot="content">以本车后轴中心到地面的投影为参考点，纵向前后方距离范围 <br> /Consider the projection of the center of the rear axle of ego vehicle to the ground as the reference point,  <br>  the length is the distance range in X direction</div>
                    <i class="el-icon-question i_hover"></i>
                  </el-tooltip>
                </div>
                <div class="left-container-select">
                  ROI宽度/Width:<el-input type="number" v-model="ROI.ROIinput2" @input="ROIchange2(ROI.ROIinput2)" style="margin:0 10px;width:200px"></el-input>m
                  <el-tooltip placement="bottom" style="margin-left:10px">
                    <div slot="content">以本车后轴中心到地面的投影为参考点，横向左右方距离范围 <br> /Consider the projection of the center of the rear axle of ego vehicle to the ground as the reference point, <br>  the width is the distance range in Y direction</div>
                    <i class="el-icon-question i_hover"></i>
                  </el-tooltip>
                </div>
                <div class="left-container-select">
                  ROI高度/Height:<el-input type="number" v-model="ROI.ROIinput3" @input="ROIchange3(ROI.ROIinput3)" style="margin:0 10px;width:200px"></el-input>m
                  <el-tooltip placement="bottom" style="margin-left:10px">
                    <div slot="content">以本车后轴中心到地面的投影为参考点，垂直向上距离范围 <br> / Consider the projection of the center of the rear axle of ego vehicle to the ground as the reference point, <br>  the height is the distance range in Z direction</div>
                    <i class="el-icon-question i_hover"></i>
                  </el-tooltip>
                </div>
                <div class="left-container-select">
                  ROI 中心坐标x值/Center X:<el-input type="number" v-model="ROI.ROIinput4" @input="ROIchange4(ROI.ROIinput4)" style="margin:0 10px;width:200px"></el-input>
                </div>
                <div class="left-container-select">
                  ROI 中心坐标y值/Center Y:<el-input type="number" v-model="ROI.ROIinput5" @input="ROIchange5(ROI.ROIinput5)" style="margin:0 10px;width:200px"></el-input>
                </div>
                <div class="left-container-select">
                  ROI 中心坐标z值/Center Z:<el-input type="number" v-model="ROI.ROIinput6" @input="ROIchange6(ROI.ROIinput6)" style="margin:0 10px;width:200px"></el-input>
                </div>
              </div>
              <div class="rigth-container">
                <img src="@/assets/ROI.png" alt="" style="width:100%" draggable="false">
              </div>
            </div>
          </el-card>

          <!-- EgoVelocityClass -->
          <el-card shadow="hover" style="margin-bottom:5px">
            <label class="lable_title"> 本车速度区间/Ego velocity class(km/h):</label>
            <el-checkbox :indeterminate="EgoVelocityClass.isIndeterminate" v-model="EgoVelocityClass.checkAll" @change="EgoVelocityClasshandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="EgoVelocityClass.checkedCities" @change="EgoVelocityClasshandleCheckedCitiesChange">
              <label class="lable_val">请选择：</label>
              <el-checkbox v-for="city in EgoVelocityClass.list" :label="city" :key="city">{{city}}</el-checkbox>
            </el-checkbox-group>
          </el-card>

          <!-- RelativeVelocityClass -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 相对速度区间/Relative velocity class(km/h):</label>
            <el-checkbox :indeterminate="RelativeVelocityClass.isIndeterminate" v-model="RelativeVelocityClass.checkAll" @change="RelativeVelocityClasshandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="RelativeVelocityClass.checkedCities" @change="RelativeVelocityClasshandleCheckedCitiesChange">
              <label class="lable_val">请选择：</label>
              <el-checkbox v-for="city in RelativeVelocityClass.list" :label="city" :key="city">{{city}}</el-checkbox>
            </el-checkbox-group>
          </el-card>
        </div>
      </el-card>

      <!-- 危险物体相关配置 -->
      <el-card class="box-card" id="Critical" style="margin-top:5px">
        <div slot="header" class="clearfix">
          <span>危险物体相关配置/Critical object related parameters</span>
        </div>
        <div class="configBox">
          <!-- CriticalObjectClass -->
          <el-card shadow="hover" style="margin-bottom:5px">
            <label class="lable_title"> 危险物体等级/Critical object class:</label>
            <el-checkbox :indeterminate="CriticalObjectClass.isIndeterminate" v-model="CriticalObjectClass.checkAll" @change="CriticalObjectClasshandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="CriticalObjectClass.checkedCities" @change="CriticalObjectClasshandleCheckedCitiesChange">
              <label class="lable_val">请选择：</label>
              <el-checkbox v-for="city in CriticalObjectClass.list" :label="city" :key="city">{{city}}</el-checkbox>
            </el-checkbox-group>
          </el-card>

          <!-- CriticalObjectROI -->
          <el-card shadow="hover" class="generalInformation"  style="margin-bottom:5px">
            <div class="container-box">
              <div class="left-container">
                <div class="left-container-title">
                  <label class="lable_title">危险物体检测范围/ROI for critical object:</label>
                </div>
                <div class="left-container-select">
                  ROI长度/Length：<el-input type="number" size="mini" v-model="CriticalObject.ROIinput1" @input="CriticalObjectROIchange1(CriticalObject.ROIinput1)" style="margin:0 10px;width:200px"></el-input>m
                  <el-tooltip placement="bottom" style="margin-left:10px">
                    <div slot="content">以本车后轴中心到地面的投影为参考点，纵向前后方距离范围 <br> /Consider the projection of the center of the rear axle of ego vehicle to the ground as the reference point,  <br>  the length is the distance range in X direction</div>
                    <i class="el-icon-question i_hover"></i>
                  </el-tooltip>
                </div>
                <div class="left-container-select">
                  ROI宽度/Width:<el-input type="number" v-model="CriticalObject.ROIinput2" @input="CriticalObjectchange2(CriticalObject.ROIinput2)" style="margin:0 10px;width:200px"></el-input>m
                  <el-tooltip placement="bottom" style="margin-left:10px">
                    <div slot="content">以本车后轴中心到地面的投影为参考点，横向左右方距离范围 <br> /Consider the projection of the center of the rear axle of ego vehicle to the ground as the reference point, <br>  the width is the distance range in Y direction</div>
                    <i class="el-icon-question i_hover"></i>
                  </el-tooltip>
                </div>
                <div class="left-container-select">
                  ROI高度/Height:<el-input type="number" v-model="CriticalObject.ROIinput3" @input="CriticalObjectchange3(CriticalObject.ROIinput3)" style="margin:0 10px;width:200px"></el-input>m
                  <el-tooltip placement="bottom" style="margin-left:10px">
                    <div slot="content">以本车后轴中心到地面的投影为参考点，垂直向上距离范围 <br> / Consider the projection of the center of the rear axle of ego vehicle to the ground as the reference point, <br>  the height is the distance range in Z direction</div>
                    <i class="el-icon-question i_hover"></i>
                  </el-tooltip>
                </div>
                <div class="left-container-select">
                  ROI 中心坐标x值/Center X:<el-input type="number" v-model="CriticalObject.ROIinput4" @input="CriticalObjectchange4(CriticalObject.ROIinput4)" style="margin:0 10px;width:200px"></el-input>
                </div>
                <div class="left-container-select">
                  ROI 中心坐标y值/Center Y:<el-input type="number" v-model="CriticalObject.ROIinput5" @input="CriticalObjectchange5(CriticalObject.ROIinput5)" style="margin:0 10px;width:200px"></el-input>
                </div>
                <div class="left-container-select">
                  ROI 中心坐标z值/Center Z:<el-input type="number" v-model="CriticalObject.ROIinput6" @input="CriticalObjectchange6(CriticalObject.ROIinput6)" style="margin:0 10px;width:200px"></el-input>
                </div>
              </div>
            </div>
          </el-card>

          <!-- DecelerateClass -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 减速等级/Decelerate class(m/s²):</label>
            <el-checkbox :indeterminate="DecelerateClass.isIndeterminate" v-model="DecelerateClass.checkAll" @change="DecelerateClasshandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="DecelerateClass.checkedCities" @change="DecelerateClasshandleCheckedCitiesChange">
              <label class="lable_val">请选择：</label>
              <el-checkbox v-for="city in DecelerateClass.list" :label="city" :key="city">{{city}}</el-checkbox>
              <el-tooltip placement="bottom"  style="margin-left:10px">
                <div slot="content">
                  <span v-for="(item,index) in decel_datas" :key="index">{{item}}<br></span>
                </div>
                <i class="el-icon-question i_hover" style="font-size:13px"></i>
              </el-tooltip>
            </el-checkbox-group>
          </el-card>

        </div>
      </el-card>

      <!-- 最近目标相关配置 -->
      <el-card class="box-card" id="Nearest" style="margin-top:5px">
        <div slot="header" class="clearfix">
          <span>最近目标相关配置/Nearest object related parameters</span>
        </div>
        <div class="configBox">
          <!-- FrontDistanceClassForNearestObject -->
          <el-card shadow="hover" style="margin-bottom:5px">
            <label class="lable_title"> 前方最近目标距离等级/Front distance class for nearest object(m):</label>
            <el-checkbox :indeterminate="FrontDistanceClassForNearestObject.isIndeterminate" v-model="FrontDistanceClassForNearestObject.checkAll" @change="FrontDistanceClassForNearestObjecthandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="FrontDistanceClassForNearestObject.checkedCities" @change="FrontDistanceClassForNearestObjecthandleCheckedCitiesChange">
                <label class="lable_val">请选择：</label>
                <el-checkbox v-for="city in FrontDistanceClassForNearestObject.list" :label="city" :key="city">{{city}}</el-checkbox>
            </el-checkbox-group>
          </el-card>

          <!-- FrontTimeToCollisionClass -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 前方最近目标碰撞时间等级/Front time to collision class(s):</label>
            <el-checkbox :indeterminate="FrontTimeToCollisionClass.isIndeterminate" v-model="FrontTimeToCollisionClass.checkAll" @change="FrontTimeToCollisionClasshandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="FrontTimeToCollisionClass.checkedCities" @change="FrontTimeToCollisionClasshandleCheckedCitiesChange">
                <label class="lable_val">请选择：</label>
                <el-checkbox v-for="city in FrontTimeToCollisionClass.list" :label="city" :key="city">{{city}}</el-checkbox>
            </el-checkbox-group>
          </el-card>

          <!-- FrontTimeToTargetClass -->
          <el-card shadow="hover" style="margin-bottom:5px">
            <label class="lable_title"> 前方最近目标跟车时距等级/Front time to target class(s):</label>
            <el-checkbox :indeterminate="FrontTimeToTargetClass.isIndeterminate" v-model="FrontTimeToTargetClass.checkAll" @change="FrontTimeToTargetClasshandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="FrontTimeToTargetClass.checkedCities" @change="FrontTimeToTargetClasshandleCheckedCitiesChange">
                <label class="lable_val">请选择：</label>
                <el-checkbox v-for="city in FrontTimeToTargetClass.list" :label="city" :key="city">{{city}}</el-checkbox>
                <el-tooltip placement="bottom" style="margin-left:10px">
                    <div slot="content">前方最近目标跟车时距，仅考虑速度 <br> /Time class of front time to target based on constant velocity</div>
                    <i class="el-icon-question i_hover"  style="font-size:13px"></i>
                </el-tooltip>
            </el-checkbox-group>
          </el-card>

          <!-- RearDistanceClassForNearestObject -->
          <el-card shadow="hover" style="margin-bottom:5px">
            <label class="lable_title"> 后方最近目标距离等级/Rear distance class for nearest object(m):</label>
            <el-checkbox :indeterminate="RearDistanceClassForNearestObject.isIndeterminate" v-model="RearDistanceClassForNearestObject.checkAll" @change="RearDistanceClassForNearestObjecthandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="RearDistanceClassForNearestObject.checkedCities" @change="RearDistanceClassForNearestObjecthandleCheckedCitiesChange">
                <label class="lable_val">请选择：</label>
                <el-checkbox v-for="city in RearDistanceClassForNearestObject.list" :label="city" :key="city">{{city}}</el-checkbox>
                <el-tooltip placement="bottom" style="margin-left:10px">
                    <div slot="content">前方最近目标跟车时距，仅考虑速度 <br> /Time class of front time to target based on constant velocity</div>
                    <i class="el-icon-question i_hover"  style="font-size:13px"></i>
                </el-tooltip>
            </el-checkbox-group>
          </el-card>

          <!-- RearTimeToCollisionClass -->
          <el-card shadow="hover" style="margin-bottom:5px">
            <label class="lable_title"> 后方最近目标距离等级/Rear distance class for nearest object(m):</label>
            <el-checkbox :indeterminate="RearTimeToCollisionClass.isIndeterminate" v-model="RearTimeToCollisionClass.checkAll" @change="RearTimeToCollisionClasshandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="RearTimeToCollisionClass.checkedCities" @change="RearTimeToCollisionClasshandleCheckedCitiesChange">
                <label class="lable_val">请选择：</label>
                <el-checkbox v-for="city in RearTimeToCollisionClass.list" :label="city" :key="city">{{city}}</el-checkbox>
            </el-checkbox-group>
          </el-card>

          <!-- RearTimeToTargetClass -->
          <el-card shadow="hover" style="margin-bottom:5px">
            <label class="lable_title"> 后方最近目标跟车时距等级/Rear time to target class(s):</label>
            <el-checkbox :indeterminate="RearTimeToTargetClass.isIndeterminate" v-model="RearTimeToTargetClass.checkAll" @change="RearTimeToTargetClasshandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="RearTimeToTargetClass.checkedCities" @change="RearTimeToTargetClasshandleCheckedCitiesChange">
                <label class="lable_val">请选择：</label>
                <el-checkbox v-for="city in RearTimeToTargetClass.list" :label="city" :key="city">{{city}}</el-checkbox>
            </el-checkbox-group>
          </el-card>
        </div>
      </el-card>
      
      <!-- 切入相关配置 -->
      <el-card class="box-card" id="parameters" style="margin-top:5px">
        <div slot="header" class="clearfix">
          <span>切入相关配置/Cut-in related parameters</span>
        </div>
        <div class="configBox">
          <!-- CutinThresholdArea -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 切入面积占比阈值/Cut-in area threshold:</label>
            <div class="left-container-select">
              请选择：
              <el-input type="number" size="mini" v-model="CutinThresholdArea.num" max="10" step="0.01" style="width:200px"></el-input>
              <el-tooltip placement="bottom" style="margin-left:10px">
                  <div slot="content">根据目标车辆切入面积对自身的占比确定探测切入事件的阈值 <br> /The threshold to detect a new cut-in according to the area of the target object inside the tube</div>
                  <i class="el-icon-question i_hover"></i>
              </el-tooltip>
            </div>
          </el-card>

          <!-- CutinThresholdYDistance -->
          <el-card shadow="hover" style="margin-bottom:5px">
            <label class="lable_title"> 横向切入距离占比阈值/Cut-in distance threshold in Y direction:</label>
            <div class="left-container-select">
              请选择：
              <el-input type="number" size="mini" v-model="CutinThresholdYDistance.num" max="10" step="0.01" style="width:200px"></el-input>
              <el-tooltip placement="bottom" style="margin-left:10px">
                  <div slot="content">根剧目标车辆进入车道的横向距离占比确定探测切入事件的阈值 <br> /The threshold to detect a new cut-in according to the proportion of width <br> of target object with respect to the width of ego driving tube </div>
                  <i class="el-icon-question i_hover"></i>
              </el-tooltip>
            </div>
          </el-card>

          <!-- DrivingTubeWidth -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 本车虚拟车道线宽度/ Driving tube width:</label>
            <div class="left-container-select">
              请选择：
              <el-input type="number" size="mini" v-model="DrivingTubeWidth.num" max="10" step="0.01" style="width:200px"></el-input>
            </div>
          </el-card>

          <!-- FullCutInThresholdTypel -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 第一类完全切入面积占比阈值/Cut-in area threshold for type 1 full cut-in:</label>
            <div class="left-container-select">
              请选择：
              <el-input type="number" size="mini" v-model="FullCutInThresholdTypel.num" max="10" step="0.01" style="width:200px"></el-input>
            </div>
          </el-card>

          <!-- FullCutInThresholdType2 -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 第二类完全切入面积占比阈值/Cut-in area threshold for type 2 full cut-in:</label>
            <div class="left-container-select">
              请选择：
              <el-input type="number" size="mini" v-model="FullCutInThresholdType2.num" max="10" step="0.01" style="width:200px"></el-input>
            </div>
          </el-card>

          <!-- FullCutInThresholdType3Area -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 第三类完全切入面积占比阈值/Cut-in area threshold for type 3 full cut-in:</label>
            <div class="left-container-select">
              请选择：
              <el-input type="number" size="mini" v-model="FullCutInThresholdType3Area.num" max="10" step="0.01" style="width:200px"></el-input>
            </div>
          </el-card>

          <!-- FullCutInThresholdType3Time -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 第三类完全切入时长阈值/Cut-in time threshold for type 3 full cut-in:</label>
            <div class="left-container-select">
              请选择：
              <el-input type="number" size="mini" v-model="FullCutInThresholdType3Time.num" max="10" step="0.01" style="width:200px"></el-input>
            </div>
          </el-card>

          <!-- FullCutInThresholdType4Area -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 第四类完全切入面积占比阈值/ The area threshold to detect a Type4 full cut-in:</label>
            <div class="left-container-select">
              请选择：
              <el-input type="number" size="mini" v-model="FullCutInThresholdType4Area.num" max="10" step="0.01" style="width:200px"></el-input>
            </div>
          </el-card>

          <!-- FullCutInThresholdType4Time -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 第四类完全切入时长阈值/ The duration threshold to detect a Type4 full cut-in:</label>
            <div class="left-container-select">
              请选择：
              <el-input type="number" size="mini" v-model="FullCutInThresholdType4Time.num" max="10" step="0.01" style="width:200px"></el-input>
            </div>
          </el-card>

          <!-- FullCutInTimeClass -->
          <el-card shadow="hover"  style="margin-bottom:5px">
            <label class="lable_title"> 相对速度区间/Relative velocity class(km/h):</label>
            <el-checkbox :indeterminate="FullCutInTimeClass.isIndeterminate" v-model="FullCutInTimeClass.checkAll" @change="FullCutInTimeClasshandleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="FullCutInTimeClass.checkedCities" @change="FullCutInTimeClasshandleCheckedCitiesChange">
              <label class="lable_val">请选择：</label>
              <el-checkbox v-for="city in FullCutInTimeClass.list" :label="city" :key="city">{{city}}</el-checkbox>
            </el-checkbox-group>
          </el-card>

        </div>
      </el-card>

      <div id="Submit">
        <el-button @click="subCutinConfig()" size="small" type="success">Next</el-button>
      </div>
    </div>

    <div class="right-box">
      <el-steps direction="vertical" :active="active">
        <el-step title="General information related parameters" @click.native="Jump('General')"></el-step>
        <el-step title="Critical object related parameters" @click.native="Jump('Critical')"></el-step>
        <el-step title="Nearest object related parameters" @click.native="Jump('Nearest')"></el-step>
        <el-step title="Cut-in related parameters" @click.native="Jump('parameters')"></el-step>
        <el-step title="Next" @click.native="Jump('Submit')"></el-step>
      </el-steps>
    </div>

  </div>
</template>

<script>
  import { scenarioConfig , postCutin_data_analysis} from '@/api/scenario'
  import { config } from '@vue/test-utils'
  export default {
    name: 'screenConfiguration_cutin',
    data() {
      return {
        defaultis:false,
        currentComponent:'cutin',
        active:0,
        pickerOptions: {
          disabledDate(time) {
            return time.getTime() > Date.now();
          },
          shortcuts: [{
            text: '今天',
            onClick(picker) {
              picker.$emit('pick', new Date());
            }
          }, {
            text: '昨天',
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24);
              picker.$emit('pick', date);
            }
          }, {
            text: '一周前',
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', date);
            }
          }]
        },
        subData:{
          ROI:[],
          CriticalObject:[],
          EgoVelocityClass:[],
          RelativeVelocityClass:[],
          CriticalObjectClass:[]
        },
        ROI:{
          ROIinput1:80,
          ROIinput2:20,
          ROIinput3:10,
          ROIinput4:0,
          ROIinput5:0,
          ROIinput6:0,
          ROIdata:[]
        },
        CriticalObject:{
          ROIinput1:40,
          ROIinput2:20,
          ROIinput3:10,
          ROIinput4:0,
          ROIinput5:0,
          ROIinput6:0,
          CriticalObjectdata:[]
        },
        EgoVelocityClass:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          EgoVelocityClassVal:[]
        },
        RelativeVelocityClass:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          RelativeVelocityClassVal:[]
        },
        CriticalObjectClass:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          CriticalObjectClassVal:[]
        },
        DecelerateClass:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          DecelerateClassVal:[]
        },
        FrontDistanceClassForNearestObject:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          FrontDistanceClassForNearestObjectVal:[]
        },
        FrontTimeToCollisionClass:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          FrontTimeToCollisionClassVal:[]
        },
        FrontTimeToTargetClass:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          FrontTimeToTargetClassVal:[]
        },
        RearDistanceClassForNearestObject:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          RearDistanceClassForNearestObjectVal:[]
        },
        RearTimeToCollisionClass:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          RearTimeToCollisionClassVal:[]
        },
        RearTimeToTargetClass:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          RearTimeToTargetClassVal:[]
        },
        CutinThresholdArea:{
          num:0
        },
        CutinThresholdYDistance:{
          num:0
        },
        DrivingTubeWidth:{
          num:0
        },
        FullCutInThresholdTypel:{
          num:0
        },
        FullCutInThresholdType2:{
          num:0
        },
        FullCutInThresholdType3Area:{
          num:0
        },
        FullCutInThresholdType3Time:{
          num:0
        },
        FullCutInThresholdType4Area:{
          num:0
        },
        FullCutInThresholdType4Time:{
          num:0
        },
        FullCutInTimeClass:{
          list:[],
          checkAll: false,
          checkedCities: [],
          isIndeterminate: true,
          zhuangtai:false,
          FullCutInTimeClassVal:[]
        },
        decel_datas:[
          'a<Level 4 : High critical threshold',
          'Level 4<a<Level 3: Critical threshold',
          'Level3<a<Level 2: Low critical threshold',
          'Level 2<a<Level 1: Uncritical threshold'
        ],
        pushAllConfig:{},
        config_of_main:{}
      }
    },
    created() {
      // 调取cut-in config 
      scenarioConfig().then(res=>{
        let data = JSON.parse(res.message[0].configuration_json_data)
        this.EgoVelocityClass.list = data.EgoVelocityClass
        this.RelativeVelocityClass.list = data.RelativeVelocityClass
        this.CriticalObjectClass.list = data.CriticalObjectClass
        this.DecelerateClass.list = data.DecelerateClass
        this.FrontDistanceClassForNearestObject.list = data.FrontDistanceClassForNearestObject
        this.FrontTimeToCollisionClass.list = data.FrontTimeToCollisionClass
        this.FrontTimeToTargetClass.list = data.FrontTimeToTargetClass
        this.RearDistanceClassForNearestObject.list = data.RearDistanceClassForNearestObject
        this.RearTimeToCollisionClass.list = data.RearTimeToCollisionClass
        this.RearTimeToTargetClass.list = data.RearTimeToTargetClass
        this.FullCutInTimeClass.list = data.FullCutInTimeClass
      }).catch(err=>{
        console.log(err)
      })
    },
    mounted(){
      let box = document.getElementById('screenConfiguration_cutin');
      // 监听页面滚动条滚动高度
      box.addEventListener('scroll', this.windowScroll)
      this.ROIdatas()
      this.CriticalObjectdatas()
    },
    methods: {
      // 提交cut-in config
      subCutinConfig(){
        let configuration_json_data = {
          ROI:this.ROI.ROIdata,
          CriticalObject:this.CriticalObject.CriticalObjectdata,
          CutinThresholdArea:this.CutinThresholdArea.num,
          CutinThresholdYDistance:this.CutinThresholdYDistance.num,
          DrivingTubeWidth:this.DrivingTubeWidth.num,
          FullCutInThresholdTypel:this.FullCutInThresholdTypel.num,
          FullCutInThresholdType2:this.FullCutInThresholdType2.num,
          FullCutInThresholdType3Area:this.FullCutInThresholdType3Area.num,
          FullCutInThresholdType3Time:this.FullCutInThresholdType3Time.num,
          FullCutInThresholdType4Area:this.FullCutInThresholdType4Area.num,
          FullCutInThresholdType4Time:this.FullCutInThresholdType4Time.num
        }
        if(this.EgoVelocityClass.EgoVelocityClassVal.length !==0){
          configuration_json_data.EgoVelocityClass = this.EgoVelocityClass.EgoVelocityClassVal
        }
        if(this.RelativeVelocityClass.RelativeVelocityClassVal.length !==0){
          configuration_json_data.RelativeVelocityClass = this.RelativeVelocityClass.RelativeVelocityClassVal
        }
        if(this.CriticalObjectClass.CriticalObjectClassVal.length !==0){
          configuration_json_data.CriticalObjectClass = this.CriticalObjectClass.CriticalObjectClassVal
        }
        if(this.DecelerateClass.DecelerateClassVal.length !==0){
          configuration_json_data.DecelerateClass = this.DecelerateClass.DecelerateClassVal
        }
        if(this.FrontDistanceClassForNearestObject.FrontDistanceClassForNearestObjectVal.length !==0){
          configuration_json_data.FrontDistanceClassForNearestObject = this.FrontDistanceClassForNearestObject.FrontDistanceClassForNearestObjectVal
        }
        if(this.FrontTimeToCollisionClass.FrontTimeToCollisionClassVal.length !==0){
          configuration_json_data.FrontTimeToCollisionClass = this.FrontTimeToCollisionClass.FrontTimeToCollisionClassVal
        }
        if(this.FrontTimeToTargetClass.FrontTimeToTargetClassVal.length !==0){
          configuration_json_data.FrontTimeToTargetClass = this.FrontTimeToTargetClass.FrontTimeToTargetClassVal
        }
        if(this.RearDistanceClassForNearestObject.RearDistanceClassForNearestObjectVal.length !==0){
          configuration_json_data.RearDistanceClassForNearestObject = this.RearDistanceClassForNearestObject.RearDistanceClassForNearestObjectVal
        }
        if(this.RearTimeToCollisionClass.RearTimeToCollisionClassVal.length !==0){
          configuration_json_data.RearTimeToCollisionClass = this.RearTimeToCollisionClass.RearTimeToCollisionClassVal
        }
        if(this.RearTimeToTargetClass.RearTimeToTargetClassVal.length !==0){
          configuration_json_data.RearTimeToTargetClass = this.RearTimeToTargetClass.RearTimeToTargetClassVal
        }
        if(this.FullCutInTimeClass.FullCutInTimeClassVal.length !==0){
          configuration_json_data.FullCutInTimeClass = this.FullCutInTimeClass.FullCutInTimeClassVal
        }
        let config_of_main = [
          {
            name:'city_list',
            data:this.$Base64.decode(this.$route.query.area).split(",")
          },{
            name:'Weather',
            data:parseInt(this.$Base64.decode(this.$route.query.Weather))
          },{
            name:'special Case',
            data:parseInt(this.$Base64.decode(this.$route.query.special))
          }
        ]
        let params = {
          scenario_config:JSON.stringify(configuration_json_data),
          config_of_main:config_of_main,
          scene_type:'Cut-in',
          file_list:JSON.stringify(this.$Base64.decode(this.$route.query.file).split(","))
        }
        console.log(params)
        postCutin_data_analysis(params).then(res=>{
          if(res.status_code == 200){
            this.$notify({
              title: '成功',
              message: res.message,
              type: 'success'
            });
            this.$router.push({path:'/taskmanagement/scenarioDetection',query:{active:this.$Base64.encode('wait'),order:res.no_order}})
          }else{
            this.$notify.error({
              title: '失败',
              message: res.message
            });
          }
        }).catch(err=>{
          this.$notify({
            title: '警告',
            message: err,
            type: 'warning'
          });
          console.log(err)
        })
      },
      // 默认值选择
      defaultBtn(){
        if(this.defaultis == false){
          this.defaultis = true
          this.RelativeVelocityClass.checkedCities = [-200,-150,-130,-120,-110,-100,-90,-80,-70,-60,-50,-40,-30,-20,-10,200,150,130,120,110,100,90,80,70,60,50,40,30,20,10,0]
          this.FullCutInTimeClass.checkedCities = [0,5]
          this.EgoVelocityClass.checkedCities = [0,10,20,30,40,50,60,70,80,90,100,110,120,130,140,150,160]
          this.RelativeVelocityClass.RelativeVelocityClassVal = [-200,-150,-130,-120,-110,-100,-90,-80,-70,-60,-50,-40,-30,-20,-10,200,150,130,120,110,100,90,80,70,60,50,40,30,20,10,0]
          this.FullCutInTimeClass.FullCutInTimeClassVal = [0,5]
          this.EgoVelocityClass.EgoVelocityClassVal = [0,10,20,30,40,50,60,70,80,90,100,110,120,130,140,150,160]
        }else{
          this.defaultis = false
          this.RelativeVelocityClass.checkedCities = []
          this.FullCutInTimeClass.checkedCities = []
          this.EgoVelocityClass.checkedCities = []
          this.RelativeVelocityClass.RelativeVelocityClassVal = []
          this.FullCutInTimeClass.FullCutInTimeClassVal = []
          this.EgoVelocityClass.EgoVelocityClassVal = []
        }
      },
      // 锚点跳转 -- 滚动
      windowScroll() {
        let box = document.getElementById('screenConfiguration_cutin');
        let General = document.getElementById('General');
        let Critical = document.getElementById('Critical');
        let Nearest = document.getElementById('Nearest');
        let parameters = document.getElementById('parameters');
        let scrollTop = box.scrollTop;
        let scrollHeight = box.scrollHeight;
        let GeneralTop = General.offsetTop;
        let GeneralHeight = General.offsetHeight;

        let CriticalTop = Critical.offsetTop;
        let CriticalHeight = Critical.offsetHeight;

        let NearestTop = Nearest.offsetTop;
        let NearestHeight = Nearest.offsetHeight;

        let parametersTop = parameters.offsetTop;
        let parametersHeight = parameters.offsetHeight;

        if(scrollTop >= 0 && scrollTop <= GeneralTop + GeneralHeight){
          this.active = 0;
        }else if(scrollTop > GeneralTop + GeneralHeight && scrollTop <= CriticalTop + CriticalHeight){
          this.active = 1;
        }else if(scrollTop > CriticalTop + CriticalHeight && scrollTop <= NearestTop + NearestHeight){
          this.active = 2;
        }else if(scrollTop > NearestTop && scrollTop <= NearestTop + NearestHeight){
          this.active = 3;
        }else if(scrollTop >= NearestTop + NearestHeight){
          this.active = 4;
        }
      },
      // 锚点跳转 -- 点击
      Jump(ID){
        let box = document.getElementById('screenConfiguration_cutin');
        let height =  box.scrollTop
        let dom = document.getElementById(ID);
        let domoffsetHeight = dom.offsetHeight
        let domHeight = dom.offsetTop + 5;
        var distance = Number(height) - Number(domHeight);
        if(distance<0){
          distance = Math.abs(distance);
          box.scrollBy({ top: distance, behavior: "smooth" });
        }else if(distance==0){
          box.scrollBy({ top: 0, behavior: "smooth" });
        }else{
          distance = -distance
          box.scrollBy({ top: distance, behavior: "smooth" });
        }
      },
      ROIchange1(ROIinput1){
        let self = this;
        self.ROIinput1 = ROIinput1;
        self.ROIdatas();
      },
      ROIchange2(ROIinput2){
        let self = this;
        self.ROIinput2 = ROIinput2;
        self.ROIdatas();
      },
      ROIchange3(ROIinput3){
        let self = this;
        self.ROIinput3 = ROIinput3;
        self.ROIdatas();
      },
      ROIchange4(ROIinput4){
        let self = this;
        self.ROIinput4 = ROIinput4;
        self.ROIdatas();
      },
      ROIchange5(ROIinput5){
        let self = this;
        self.ROIinput5 = ROIinput5;
        self.ROIdatas();
      },
      ROIchange6(ROIinput6){
        let self = this;
        self.ROIinput6 = ROIinput6;
        self.ROIdatas();
      },
      ROIdatas(){
        let self = this;
        self.ROI.ROIdata = [];
        self.ROI.ROIdata.push(parseFloat(self.ROI.ROIinput1),parseFloat(self.ROI.ROIinput2),parseFloat(self.ROI.ROIinput3),parseFloat(self.ROI.ROIinput4),parseFloat(self.ROI.ROIinput5),parseFloat(self.ROI.ROIinput6))
      },
      CriticalObjectchange1(ROIinput1){
        let self = this;
        self.ROIinput1 = ROIinput1;
        self.CriticalObjectdatas();
      },
      CriticalObjectchange2(ROIinput2){
        let self = this;
        self.ROIinput2 = ROIinput2;
        self.CriticalObjectdatas();
      },
      CriticalObjectchange3(ROIinput3){
        let self = this;
        self.ROIinput3 = ROIinput3;
        self.CriticalObjectdatas();
      },
      CriticalObjectchange4(ROIinput4){
        let self = this;
        self.ROIinput4 = ROIinput4;
        self.CriticalObjectdatas();
      },
      CriticalObjectchange5(ROIinput5){
        let self = this;
        self.ROIinput5 = ROIinput5;
        self.CriticalObjectdatas();
      },
      CriticalObjectchange6(ROIinput6){
        let self = this;
        self.ROIinput6 = ROIinput6;
        self.CriticalObjectdatas();
      },
      CriticalObjectdatas(){
        let self = this;
        self.CriticalObject.CriticalObjectdata = [];
        self.CriticalObject.CriticalObjectdata.push(parseFloat(self.CriticalObject.ROIinput1),parseFloat(self.CriticalObject.ROIinput2),parseFloat(self.CriticalObject.ROIinput3),parseFloat(self.CriticalObject.ROIinput4),parseFloat(self.CriticalObject.ROIinput5),parseFloat(self.CriticalObject.ROIinput6))
      },
      //   EgoVelocityClass
      EgoVelocityClasshandleCheckAllChange(val) {
        this.EgoVelocityClass.checkedCities = val ? this.EgoVelocityClass.list : [];
        this.EgoVelocityClass.isIndeterminate = false;
        this.EgoVelocityClass.zhuangtai = val
        if(val == true){
          this.EgoVelocityClass.EgoVelocityClassVal = this.EgoVelocityClass.list
        }
      },
      EgoVelocityClasshandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.EgoVelocityClass.checkAll = checkedCount === this.EgoVelocityClass.length;
        this.EgoVelocityClass.isIndeterminate = checkedCount > 0 && checkedCount < this.EgoVelocityClass.list.length;
        this.EgoVelocityClass.zhuangtai = false;
        this.EgoVelocityClass.EgoVelocityClassVal = value;
      },
      //   RelativeVelocityClass
      RelativeVelocityClasshandleCheckAllChange(val) {
        this.RelativeVelocityClass.checkedCities = val ? this.RelativeVelocityClass.list : [];
        this.RelativeVelocityClass.isIndeterminate = false;
        this.RelativeVelocityClass.zhuangtai = val;
        if(val == true){
            this.RelativeVelocityClass.RelativeVelocityClassVal = this.RelativeVelocityClass.list;
        }
      },
      RelativeVelocityClasshandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.RelativeVelocityClass.checkAll = checkedCount === this.RelativeVelocityClass.length;
        this.RelativeVelocityClass.isIndeterminate = checkedCount > 0 && checkedCount < this.RelativeVelocityClass.list.length;
        this.RelativeVelocityClass.zhuangtai = false;
        this.RelativeVelocityClass.RelativeVelocityClassVal = value;
      },
      //   CriticalObjectClass
      CriticalObjectClasshandleCheckAllChange(val) {
        this.CriticalObjectClass.checkedCities = val ? this.CriticalObjectClass.list : [];
        this.CriticalObjectClass.isIndeterminate = false;
        this.CriticalObjectClass.zhuangtai = val
        if(val == true){
            this.CriticalObjectClass.CriticalObjectClassVal = this.CriticalObjectClass.list
        }
      },
      CriticalObjectClasshandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.CriticalObjectClass.checkAll = checkedCount === this.CriticalObjectClass.length;
        this.CriticalObjectClass.isIndeterminate = checkedCount > 0 && checkedCount < this.CriticalObjectClass.list.length;
        this.CriticalObjectClass.zhuangtai = false;
        this.CriticalObjectClass.CriticalObjectClassVal = value;
      },
      //   DecelerateClass
      DecelerateClasshandleCheckAllChange(val) {
        this.DecelerateClass.checkedCities = val ? this.DecelerateClass.list : [];
        this.DecelerateClass.isIndeterminate = false;
        this.DecelerateClass.zhuangtai = val
        if(val == true){
          this.DecelerateClass.DecelerateClassVal = this.DecelerateClass.list
        }
      },
      DecelerateClasshandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.DecelerateClass.checkAll = checkedCount === this.DecelerateClass.length;
        this.DecelerateClass.isIndeterminate = checkedCount > 0 && checkedCount < this.DecelerateClass.list.length;
        this.DecelerateClass.zhuangtai = false;
        this.DecelerateClass.DecelerateClassVal = value;
      },
      //   FrontDistanceClassForNearestObject
      FrontDistanceClassForNearestObjecthandleCheckAllChange(val) {
        this.FrontDistanceClassForNearestObject.checkedCities = val ? this.FrontDistanceClassForNearestObject.list : [];
        this.FrontDistanceClassForNearestObject.isIndeterminate = false;
        this.FrontDistanceClassForNearestObject.zhuangtai = val
        if(val == true){
          this.FrontDistanceClassForNearestObject.FrontDistanceClassForNearestObjectVal = this.FrontDistanceClassForNearestObject.list
        }
      },
      FrontDistanceClassForNearestObjecthandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.FrontDistanceClassForNearestObject.checkAll = checkedCount === this.FrontDistanceClassForNearestObject.length;
        this.FrontDistanceClassForNearestObject.isIndeterminate = checkedCount > 0 && checkedCount < this.FrontDistanceClassForNearestObject.list.length;
        this.FrontDistanceClassForNearestObject.zhuangtai = false;
        this.FrontDistanceClassForNearestObject.FrontDistanceClassForNearestObjectVal = value;
      },
      //   FrontTimeToCollisionClass
      FrontTimeToCollisionClasshandleCheckAllChange(val) {
        this.FrontTimeToCollisionClass.checkedCities = val ? this.FrontTimeToCollisionClass.list : [];
        this.FrontTimeToCollisionClass.isIndeterminate = false;
        this.FrontTimeToCollisionClass.zhuangtai = val
        if(val == true){
          this.FrontTimeToCollisionClass.FrontTimeToCollisionClassVal = this.FrontTimeToCollisionClass.list
        }
      },
      FrontTimeToCollisionClasshandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.FrontTimeToCollisionClass.checkAll = checkedCount === this.FrontTimeToCollisionClass.length;
        this.FrontTimeToCollisionClass.isIndeterminate = checkedCount > 0 && checkedCount < this.FrontTimeToCollisionClass.list.length;
        this.FrontTimeToCollisionClass.zhuangtai = false;
        this.FrontTimeToCollisionClass.FrontTimeToCollisionClassVal = value;
      },
      //   FrontTimeToTargetClass
      FrontTimeToTargetClasshandleCheckAllChange(val) {
        this.FrontTimeToTargetClass.checkedCities = val ? this.FrontTimeToTargetClass.list : [];
        this.FrontTimeToTargetClass.isIndeterminate = false;
        this.FrontTimeToTargetClass.zhuangtai = val
        if(val == true){
          this.FrontTimeToTargetClass.FrontTimeToTargetClassVal = this.FrontTimeToTargetClass.list
        }
      },
      FrontTimeToTargetClasshandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.FrontTimeToTargetClass.checkAll = checkedCount === this.FrontTimeToTargetClass.length;
        this.FrontTimeToTargetClass.isIndeterminate = checkedCount > 0 && checkedCount < this.FrontTimeToTargetClass.list.length;
        this.FrontTimeToTargetClass.zhuangtai = false;
        this.FrontTimeToTargetClass.FrontTimeToTargetClassVal = value;
      },
      //   RearDistanceClassForNearestObject
      RearDistanceClassForNearestObjecthandleCheckAllChange(val) {
        this.RearDistanceClassForNearestObject.checkedCities = val ? this.RearDistanceClassForNearestObject.list : [];
        this.RearDistanceClassForNearestObject.isIndeterminate = false;
        this.RearDistanceClassForNearestObject.zhuangtai = val
        if(val == true){
          this.RearDistanceClassForNearestObject.RearDistanceClassForNearestObjectVal = this.RearDistanceClassForNearestObject.list
        }
      },
      RearDistanceClassForNearestObjecthandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.RearDistanceClassForNearestObject.checkAll = checkedCount === this.RearDistanceClassForNearestObject.length;
        this.RearDistanceClassForNearestObject.isIndeterminate = checkedCount > 0 && checkedCount < this.RearDistanceClassForNearestObject.list.length;
        this.RearDistanceClassForNearestObject.zhuangtai = false;
        this.RearDistanceClassForNearestObject.RearDistanceClassForNearestObject = value;
      },
      //   RearTimeToCollisionClass
      RearTimeToCollisionClasshandleCheckAllChange(val) {
        this.RearTimeToCollisionClass.checkedCities = val ? this.RearTimeToCollisionClass.list : [];
        this.RearTimeToCollisionClass.isIndeterminate = false;
        this.RearTimeToCollisionClass.zhuangtai = val
        if(val == true){
          this.RearTimeToCollisionClass.RearTimeToCollisionClassVal = this.RearTimeToCollisionClass.list
        }
      },
      RearTimeToCollisionClasshandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.RearTimeToCollisionClass.checkAll = checkedCount === this.RearTimeToCollisionClass.length;
        this.RearTimeToCollisionClass.isIndeterminate = checkedCount > 0 && checkedCount < this.RearTimeToCollisionClass.list.length;
        this.RearTimeToCollisionClass.zhuangtai = false;
        this.RearTimeToCollisionClass.RearTimeToCollisionClass = value;
      },
      //   RearTimeToTargetClass
      RearTimeToTargetClasshandleCheckAllChange(val) {
        this.RearTimeToTargetClass.checkedCities = val ? this.RearTimeToTargetClass.list : [];
        this.RearTimeToTargetClass.isIndeterminate = false;
        this.RearTimeToTargetClass.zhuangtai = val
        if(val == true){
          this.RearTimeToTargetClass.RearTimeToTargetClassVal = this.RearTimeToTargetClass.list
        }
      },
      RearTimeToTargetClasshandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.RearTimeToTargetClass.checkAll = checkedCount === this.RearTimeToTargetClass.length;
        this.RearTimeToTargetClass.isIndeterminate = checkedCount > 0 && checkedCount < this.RearTimeToTargetClass.list.length;
        this.RearTimeToTargetClass.zhuangtai = false;
        this.RearTimeToTargetClass.RearTimeToTargetClass = value;
      },
      //   FullCutInTimeClass
      FullCutInTimeClasshandleCheckAllChange(val) {
        this.FullCutInTimeClass.checkedCities = val ? this.FullCutInTimeClass.list : [];
        this.FullCutInTimeClass.isIndeterminate = false;
        this.FullCutInTimeClass.zhuangtai = val
        if(val == true){
          this.FullCutInTimeClass.FullCutInTimeClassVal = this.FullCutInTimeClass.list
        }
      },
      FullCutInTimeClasshandleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.FullCutInTimeClass.checkAll = checkedCount === this.FullCutInTimeClass.length;
        this.FullCutInTimeClass.isIndeterminate = checkedCount > 0 && checkedCount < this.FullCutInTimeClass.list.length;
        this.FullCutInTimeClass.zhuangtai = false;
        this.FullCutInTimeClass.FullCutInTimeClass = value;
      }
    }
  }
</script>

<style lang="scss">
#screenConfiguration_cutin{
  height:84vh;
  overflow:auto;
  .configRight{
    width: 100%;
    height: 50px;
    padding-right: 15px;
    .el-button{
      margin-top: 10px;
      float: right;
    }
  }
  #Submit{
    float: right;
    height: 50px;
    margin:10px 0
  }
  .container-box{
    width: 100%;
    display: flex;
    .left-container{
      width: 50%;
    } 
    .rigth-container{
      width: 50%;
    }
  }
  .configBox{
    font-size: 14px;
    .left-container-select{
      display: flex;
      align-items: center;
      margin-top: 5px;
      color: rgba(37, 37, 37, 0.8);
    }
  }
  .left-box{
    width: calc(100% - 180px);
  }
  .right-box{
    position: fixed;
    right: 0;
    bottom: 10px;
    height: calc(80vh - 5px);
    width: 180px;
    margin-left: 5px;
    .el-step{
      cursor: pointer;
    }
    .el-step__title{
      font-size: 14px;
    }
  }
}
</style>
