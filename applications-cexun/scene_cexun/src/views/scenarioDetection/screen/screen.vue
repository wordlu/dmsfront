<template>
  <div id="screen">
    <el-card class="box-card"  style="margin-top:5px">
      <div slot="header" class="clearfix">
        <span style="font-size:14px">{{$t('cutIn.screenArea')}}</span>
      </div>
      <div>
        <label style="font-size:14px">{{$t('cutIn.area')}}:</label>
        <el-select
          v-model="allList.area"
          multiple
          filterable
          allow-create
          default-first-option
          size="small"
          :multiple-limit=3
          @change="getTaskList(allList.area)"
          style="width:250px"
          :placeholder="$t('cutIn.selectArea')">
          <el-option
            v-for="item in areaList"
            :key="item.value"
            :label="item.area_name_cn"
            :value="item.area_name">
          </el-option>
        </el-select>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span style="font-size:14px">{{$t('cutIn.file_filtering')}}</span>
      </div>
      <div>
        <label style="font-size:14px">{{$t('taskmanagementList.AcquisitionTask')}}：</label>
        <el-select size="small" v-model="allList.taskList" :placeholder="$t('cutIn.PAcquisitionTask')" @change="getFile(allList.taskList)" style="width:250px">
          <el-option
            v-for="item in taskList"
            :key="item.value"
            :label="item.task_desc"
            :value="item.task_id">
          </el-option>
        </el-select>

        <el-card class="box-card" style="margin-top:20px" v-if="cities.length!=0">
          <div slot="header" class="clearfix">
            <span>文件</span>
          </div>
          <div>
            <el-checkbox :indeterminate="isIndeterminate" v-model="checkAll" @change="handleCheckAllChange">全选</el-checkbox>
            <div style="margin: 15px 0;"></div>
            <el-checkbox-group v-model="checkedCities" @change="handleCheckedCitiesChange">
              <el-checkbox v-for="city in cities" :label="city" :key="city">{{city}}</el-checkbox>
            </el-checkbox-group>
          </div>
        </el-card>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span style="font-size:14px">{{$t('cutIn.Filtering_scenarios')}}</span>
      </div>
      <div>
        <label style="font-size:14px">{{$t('cutIn.Weather')}}：</label>
        <el-select size="small" v-model="allList.Weather" :placeholder="$t('cutIn.Please_select_weather_type')" style="width:250px">
          <el-option
            v-for="item in Weather"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>

        <br>
        
        <label style="font-size:14px">{{$t('cutIn.special_Case')}}：</label>
        <el-select size="small" v-model="allList.special" :placeholder="$t('cutIn.Please_select_a_special_scene_type')" @change="selectSpecial(allList.special)" style="width:250px;margin-top:10px">
          <el-option
            v-for="item in special"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>

        <div class="next_btn">
          <el-button type="primary" size="small" @click="goToNext">Next<i class="el-icon-arrow-right el-icon--right"></i></el-button>
        </div>
      </div>
    </el-card>
    
  </div>
</template>

<script>
  import { scenarioSelect , tagging_task , area_list , area_task , task_file } from '@/api/scenario';
  export default {
    name: 'screen',
    data() {
      return {
        value: [],
        subTaskList:[],
        Weather:[
          {
            value: 1,
            label: 'With rain'
          },
          {
            value: 0,
            label: 'Without rain'
          }
        ],
        special:[
          {
            value: 1,
            label: 'With Road Construction'
          },
          {
            value: 0,
            label: 'Without Road Construction'
          }
        ],
        areaList:[],
        allList:{
          Weather:'',
          special:'',
          area:[],
          taskList:[]
        },
        taggingList:[],
        taskList:[],
        checkAll: false,
        checkedCities: [],
        cities: [],
        isIndeterminate: true
      }
    },
    created() {
      area_list().then(res=>{
        this.areaList = res.message
      }).catch(err=>{
        console.log(err)
      })
      tagging_task().then(res=>{
        this.taggingList = res.message
      })
    },
    mounted(){
      
    },
    methods: {
      getTaskList(v){
        if(v.length != 0){
          let params = {
            area:v.join('&')
          }
          area_task(params).then(res=>{
            this.taskList = res.message
            if(this.taskList.length == 0){
               this.$message({
                message: '该地区没有入库的任务数据',
                type: 'warning'
              });
            }
          }).catch(err=>{
            console.log(err)
          })
        }
      },
      getFile(v){
        task_file(v).then(res=>{
          this.fileList = res.message
          res.message.forEach(item => {
            this.cities.push(item.datauri)
          });
        }).then(err=>{
          console.log(err)
        })
      },
      getselectList(){
        // 获取所有场景信息
        scenarioSelect().then(res=>{
        }).catch(err=>{
          console.log(err)
        })
      },
      // 进入下一步
      goToNext(){
        if(this.allList.area.length == 0){
          this.$message({
            message: this.$t('cutIn.Please_select_region'),
            type: 'warning'
          });
        }if(this.taskList.length == 0 || this.checkedCities.length == 0){
          this.$message({
            message:'您还未选择文件',
            type: 'warning'
          });
        }else if(this.allList.Weather === ''){
            this.$message({
              message:this.$t('cutIn.Please_select_the_weather'),
              type: 'warning'
            });
          }else if(this.allList.special === ''){
            this.$message({
              message: this.$t('cutIn.Please_select_a_special_scene'),
              type: 'warning'
            });
          }else{
            let data = this.allList
            this.$router.push({path:'/taskmanagement/scenarioDetection',query:{file:this.$Base64.encode(this.checkedCities),active:this.$Base64.encode('selectConfiguration'),area:this.$Base64.encode(this.allList.area),Weather:this.$Base64.encode(this.allList.Weather),special:this.$Base64.encode(this.allList.special)}})
          }
        
      },
      selectSpecial(e){
        console.log(e)
      },
      handleChange(value) {
        console.log(value);
      },
      handleCheckAllChange(val) {
        this.checkedCities = val ? this.cities : [];
        this.isIndeterminate = false;
      },
      handleCheckedCitiesChange(value) {
        let checkedCount = value.length;
        this.checkAll = checkedCount === this.cities.length;
        this.isIndeterminate = checkedCount > 0 && checkedCount < this.cities.length;
      }
    }
  }
</script>

<style lang="scss" scoped>
#screen{
  height:84vh;
  overflow:auto;
  .next_btn{
    width: 100%;
    height: 40px;
    padding: 5px;
    .el-button{
      float: right;
    }
  }
}
</style>
