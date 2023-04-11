<template>
  <div id="Modify_Cut_in_Configuration">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>图表配置</span>
      </div>
      <div>
        <!-- ROI -->
        <el-card shadow="hover" class="generalInformation"  style="margin-bottom:5px">
          <div class="container-box">
            <div class="left-container">
              <div class="left-container-title">
                <label class="lable_title">兴趣区域/Region of interest(ROI):</label>
              </div>
              <div class="left-container-select">
                ROI长度/Length：<el-input type="number" size="mini" v-model="ROI.ROIinput1" @input="ROIchange1(ROI.ROIinput1)" style="margin:0 10px;width:200px"></el-input>m
                <el-tooltip placement="bottom" style="margin-left:10px">
                  <div slot="content">以本车后轴中心到地面的投影为参考点，纵向前后方距离范围 <br> /Consider the projection of the center of the rear axle of ego vehicle to the ground as the reference point,  <br>  the length is the distance range in X direction</div>
                  <i class="el-icon-question i_hover"></i>
                </el-tooltip>
              </div>
              <div class="left-container-select">
                ROI宽度/Width:<el-input type="number" size="mini" v-model="ROI.ROIinput2" @input="ROIchange2(ROI.ROIinput2)" style="margin:0 10px;width:200px"></el-input>m
                <el-tooltip placement="bottom" style="margin-left:10px">
                  <div slot="content">以本车后轴中心到地面的投影为参考点，横向左右方距离范围 <br> /Consider the projection of the center of the rear axle of ego vehicle to the ground as the reference point, <br>  the width is the distance range in Y direction</div>
                  <i class="el-icon-question i_hover"></i>
                </el-tooltip>
              </div>
              <div class="left-container-select">
                ROI高度/Height:<el-input type="number" size="mini" v-model="ROI.ROIinput3" @input="ROIchange3(ROI.ROIinput3)" style="margin:0 10px;width:200px"></el-input>m
                <el-tooltip placement="bottom" style="margin-left:10px">
                  <div slot="content">以本车后轴中心到地面的投影为参考点，垂直向上距离范围 <br> / Consider the projection of the center of the rear axle of ego vehicle to the ground as the reference point, <br>  the height is the distance range in Z direction</div>
                  <i class="el-icon-question i_hover"></i>
                </el-tooltip>
              </div>
              <div class="left-container-select">
                ROI 中心坐标x值/Center X:<el-input type="number" size="mini" v-model="ROI.ROIinput4" @input="ROIchange4(ROI.ROIinput4)" style="margin:0 10px;width:200px"></el-input>
              </div>
              <div class="left-container-select">
                ROI 中心坐标y值/Center Y:<el-input type="number" size="mini" v-model="ROI.ROIinput5" @input="ROIchange5(ROI.ROIinput5)" style="margin:0 10px;width:200px"></el-input>
              </div>
              <div class="left-container-select">
                ROI 中心坐标z值/Center Z:<el-input type="number" size="mini" v-model="ROI.ROIinput6" @input="ROIchange6(ROI.ROIinput6)" style="margin:0 10px;width:200px"></el-input>
              </div>
            </div>
            <div class="rigth-container">
              <img src="@/assets/ROI.png" alt="" style="width:100%" draggable="false">
            </div>
          </div>
        </el-card>

        <!-- EgoVelocityClass -->
        <el-card shadow="hover" style="margin-bottom:5px">
          <label class="lable_title"> 本车速度区间/Ego Velocity Class</label>
          <el-checkbox :indeterminate="EgoVelocityClass.isIndeterminate" v-model="EgoVelocityClass.checkAll" @change="EgoVelocityClasshandleCheckAllChange">全选</el-checkbox>
          <div style="margin: 15px 0;"></div>
          <el-checkbox-group v-model="EgoVelocityClass.checkedCities" @change="EgoVelocityClasshandleCheckedCitiesChange">
            <label class="lable_val">请选择：</label>
            <el-checkbox v-for="city in EgoVelocityClass.list" :label="city" :key="city">{{city}}</el-checkbox>
          </el-checkbox-group>
        </el-card>

        <!-- AccelerationClass -->
        <el-card shadow="hover" style="margin-bottom:5px">
          <label class="lable_title"> 加速度等级/Acceleration Class</label>
          <el-checkbox :indeterminate="AccelerationClass.isIndeterminate" v-model="AccelerationClass.checkAll" @change="AccelerationClasshandleCheckAllChange">全选</el-checkbox>
          <div style="margin: 15px 0;"></div>
          <el-checkbox-group v-model="AccelerationClass.checkedCities" @change="AccelerationClasshandleCheckedCitiesChange">
            <label class="lable_val">请选择：</label>
            <el-checkbox v-for="city in AccelerationClass.list" :label="city" :key="city">{{city}}</el-checkbox>
          </el-checkbox-group>
        </el-card>

        <!-- FullCutInTimeClass -->
        <el-card shadow="hover" style="margin-bottom:5px">
          <label class="lable_title"> 目标完全切入所需时长/The duration for target object to finish a full cut-in</label>
          <el-checkbox :indeterminate="FullCutInTimeClass.isIndeterminate" v-model="FullCutInTimeClass.checkAll" @change="FullCutInTimeClasshandleCheckAllChange">全选</el-checkbox>
          <div style="margin: 15px 0;"></div>
          <el-checkbox-group v-model="FullCutInTimeClass.checkedCities" @change="FullCutInTimeClasshandleCheckedCitiesChange">
            <label class="lable_val">请选择：</label>
            <el-checkbox v-for="city in FullCutInTimeClass.list" :label="city" :key="city">{{city}}</el-checkbox>
          </el-checkbox-group>
        </el-card>

        <!-- RelativeDistanceClass -->
        <el-card shadow="hover" style="margin-bottom:5px">
          <label class="lable_title"> 相对距离类/Relative Distance Class</label>
          <el-checkbox :indeterminate="RelativeDistanceClass.isIndeterminate" v-model="RelativeDistanceClass.checkAll" @change="RelativeDistanceClasshandleCheckAllChange">全选</el-checkbox>
          <div style="margin: 15px 0;"></div>
          <el-checkbox-group v-model="RelativeDistanceClass.checkedCities" @change="RelativeDistanceClasshandleCheckedCitiesChange">
            <label class="lable_val">请选择：</label>
            <el-checkbox v-for="city in RelativeDistanceClass.list" :label="city" :key="city">{{city}}</el-checkbox>
          </el-checkbox-group>
        </el-card>

        <!-- RelativeVelocityClass -->
        <el-card shadow="hover" style="margin-bottom:5px">
          <label class="lable_title"> 相对速度区间/Relative Velocity Class（km）</label>
          <el-checkbox :indeterminate="RelativeVelocityClass.isIndeterminate" v-model="RelativeVelocityClass.checkAll" @change="RelativeVelocityClasshandleCheckAllChange">全选</el-checkbox>
          <div style="margin: 15px 0;"></div>
          <el-checkbox-group v-model="RelativeVelocityClass.checkedCities" @change="RelativeVelocityClasshandleCheckedCitiesChange">
            <label class="lable_val">请选择：</label>
            <el-checkbox v-for="city in RelativeVelocityClass.list" :label="city" :key="city">{{city}}</el-checkbox>
          </el-checkbox-group>
        </el-card>

        <!-- THWorETTCTimeClass -->
        <el-card shadow="hover" style="margin-bottom:5px">
          <label class="lable_title"> 加速度等级/Acceleration Class</label>
          <el-checkbox :indeterminate="THWorETTCTimeClass.isIndeterminate" v-model="THWorETTCTimeClass.checkAll" @change="THWorETTCTimeClasshandleCheckAllChange">全选</el-checkbox>
          <div style="margin: 15px 0;"></div>
          <el-checkbox-group v-model="THWorETTCTimeClass.checkedCities" @change="THWorETTCTimeClasshandleCheckedCitiesChange">
            <label class="lable_val">请选择：</label>
            <el-checkbox v-for="city in THWorETTCTimeClass.list" :label="city" :key="city">{{city}}</el-checkbox>
          </el-checkbox-group>
        </el-card>

      </div>
      <div class="postConfig">
        <el-button type="primary" size="mini" @click="postconfig()">提交</el-button>
      </div>
    </el-card>
  </div>
</template>

<script>
import { cut_in_configuration , configuration_cutin_update } from '@/api/scenario'
export default {
  data(){
    return{
      configData:{},
      ROI:{
        ROIinput1:200,
        ROIinput2:3,
        ROIinput3:5,
        ROIinput4:0,
        ROIinput5:0,
        ROIinput6:0,
        ROIdata:[]
      },
      AccelerationClass:{
        list:[],
        checkAll: false,
        checkedCities: [],
        isIndeterminate: true,
        zhuangtai:false,
        AccelerationClassVal:[]
      },
      EgoVelocityClass:{
        list:[],
        checkAll: false,
        checkedCities: [],
        isIndeterminate: true,
        zhuangtai:false,
        EgoVelocityClassVal:[]
      },
      FullCutInTimeClass:{
        list:[],
        checkAll: false,
        checkedCities: [],
        isIndeterminate: true,
        zhuangtai:false,
        FullCutInTimeClassVal:[]
      },
      RelativeDistanceClass:{
        list:[],
        checkAll: false,
        checkedCities: [],
        isIndeterminate: true,
        zhuangtai:false,
        RelativeDistanceClassVal:[]
      },
      RelativeVelocityClass:{
        list:[],
        checkAll: false,
        checkedCities: [],
        isIndeterminate: true,
        zhuangtai:false,
        RelativeVelocityClassVal:[]
      },
      THWorETTCTimeClass:{
        list:[],
        checkAll: false,
        checkedCities: [],
        isIndeterminate: true,
        zhuangtai:false,
        THWorETTCTimeClassVal:[]
      },
    }
  },
  created(){
    let params = {
      pk:2
    }
    cut_in_configuration(params).then(res=>{
      this.configData = JSON.parse(res.message[0].configuration_json_data)
      this.AccelerationClass.list = this.configData.AccelerationClass
      this.EgoVelocityClass.list = this.configData.EgoVelocityClass
      this.FullCutInTimeClass.list = this.configData.FullCutInTimeClass
      this.RelativeDistanceClass.list = this.configData.RelativeDistanceClass
      this.RelativeVelocityClass.list = this.configData.RelativeVelocityClass
      this.THWorETTCTimeClass.list = this.configData.THWorETTCTimeClass
    }).catch(err=>{
      console.log(err)
    })
  },
  mounted(){
    
  },
  methods:{
    postconfig(){
      let params={
        no_order:this.$Base64.decode(this.$route.query.order),
        configuration_cut_in:{
          AccelerationClass:this.AccelerationClass.AccelerationClassVal,
          EgoVelocityClass:this.EgoVelocityClass.EgoVelocityClassVal,
          FullCutInTimeClass:this.FullCutInTimeClass.FullCutInTimeClassVal,
          RelativeDistanceClass:this.RelativeDistanceClass.RelativeDistanceClassVal,
          RelativeVelocityClass:this.RelativeVelocityClass.RelativeVelocityClassVal,
          THWorETTCTimeClass:this.THWorETTCTimeClass.THWorETTCTimeClassVal
        }
      }
      configuration_cutin_update(JSON.stringify(params)).then(res=>{
        console.log(res)
        if(res.status_code == 200){
          this.$notify({
            title: '成功',
            message: res.message,
            type: 'success'
          });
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
    //   AccelerationClass
    AccelerationClasshandleCheckAllChange(val) {
      this.AccelerationClass.checkedCities = val ? this.AccelerationClass.list : [];
      this.AccelerationClass.isIndeterminate = false;
      this.AccelerationClass.zhuangtai = val
      if(val == true){
        this.AccelerationClass.AccelerationClassVal = this.AccelerationClass.list
      }
    },
    AccelerationClasshandleCheckedCitiesChange(value) {
      let checkedCount = value.length;
      this.AccelerationClass.checkAll = checkedCount === this.AccelerationClass.length;
      this.AccelerationClass.isIndeterminate = checkedCount > 0 && checkedCount < this.AccelerationClass.list.length;
      this.AccelerationClass.zhuangtai = false;
      this.AccelerationClass.AccelerationClassVal = value;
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
      this.FullCutInTimeClass.FullCutInTimeClassVal = value;
    },
    //   RelativeDistanceClass
    RelativeDistanceClasshandleCheckAllChange(val) {
      this.RelativeDistanceClass.checkedCities = val ? this.RelativeDistanceClass.list : [];
      this.RelativeDistanceClass.isIndeterminate = false;
      this.RelativeDistanceClass.zhuangtai = val
      if(val == true){
        this.RelativeDistanceClass.RelativeDistanceClassVal = this.RelativeDistanceClass.list
      }
    },
    RelativeDistanceClasshandleCheckedCitiesChange(value) {
      let checkedCount = value.length;
      this.RelativeDistanceClass.checkAll = checkedCount === this.RelativeDistanceClass.length;
      this.RelativeDistanceClass.isIndeterminate = checkedCount > 0 && checkedCount < this.RelativeDistanceClass.list.length;
      this.RelativeDistanceClass.zhuangtai = false;
      this.RelativeDistanceClass.RelativeDistanceClassVal = value;
    },
    //   RelativeVelocityClass
    RelativeVelocityClasshandleCheckAllChange(val) {
      this.RelativeVelocityClass.checkedCities = val ? this.RelativeVelocityClass.list : [];
      this.RelativeVelocityClass.isIndeterminate = false;
      this.RelativeVelocityClass.zhuangtai = val
      if(val == true){
        this.RelativeVelocityClass.RelativeVelocityClassVal = this.RelativeVelocityClass.list
      }
    },
    RelativeVelocityClasshandleCheckedCitiesChange(value) {
      let checkedCount = value.length;
      this.RelativeVelocityClass.checkAll = checkedCount === this.RelativeVelocityClass.length;
      this.RelativeVelocityClass.isIndeterminate = checkedCount > 0 && checkedCount < this.RelativeVelocityClass.list.length;
      this.RelativeVelocityClass.zhuangtai = false;
      this.RelativeVelocityClass.RelativeVelocityClassVal = value;
    },
    //   THWorETTCTimeClass
    THWorETTCTimeClasshandleCheckAllChange(val) {
      this.THWorETTCTimeClass.checkedCities = val ? this.THWorETTCTimeClass.list : [];
      this.THWorETTCTimeClass.isIndeterminate = false;
      this.THWorETTCTimeClass.zhuangtai = val
      if(val == true){
        this.THWorETTCTimeClass.THWorETTCTimeClassVal = this.THWorETTCTimeClass.list
      }
    },
    THWorETTCTimeClasshandleCheckedCitiesChange(value) {
      let checkedCount = value.length;
      this.THWorETTCTimeClass.checkAll = checkedCount === this.THWorETTCTimeClass.length;
      this.THWorETTCTimeClass.isIndeterminate = checkedCount > 0 && checkedCount < this.THWorETTCTimeClass.list.length;
      this.THWorETTCTimeClass.zhuangtai = false;
      this.THWorETTCTimeClass.THWorETTCTimeClassVal = value;
    },
  }
}
</script>

<style lang="scss">
#Modify_Cut_in_Configuration{
  padding: 10px;
  background-color:rgb(240, 242, 245);
  font-size: 14px;
  .left-container-select{
    font-size: 14px;
    display: flex;
    align-items: center;
    margin-top: 5px;
    color: rgba(37, 37, 37, 0.8);
  }
  .postConfig{
    width: 100%;
    height: 40px;
    position: relative;
    margin-top: 5px;
    .el-button{
      position: absolute;
      right: 10px;
      top: 0;
    }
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
}
</style>