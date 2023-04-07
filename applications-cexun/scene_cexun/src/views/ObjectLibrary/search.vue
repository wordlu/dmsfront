<template>
  <div id="ObjectLibrary-search">
    <el-card class="box-card">
      <!-- form -->
      <el-form label-width="40%">
        <el-row>
          <el-col :span="8">
            <el-form-item label="TripId:">
              <el-input v-model.trim="searchFrom.trip_id" size="mini" style="width:180px" :placeholder="$t('taskmanagementList.idmessage')"
                oninput="value=value.replace(/[^\d]/g,'')"></el-input>
            </el-form-item>
            <!-- 物体类型 -->
            <el-form-item :label="$t('taskmanagementList.ObjectType')">
              <el-select v-model="searchFrom.obj_type" size="mini"   style="width:180px" :placeholder="$t('sceanrioBank.Pleaseselect')"
                :clearable="true" @clear="delete searchFrom.obj_type">
                <el-option v-for="(item,index) in obj_type_list" :key="index" :label="lang == 'zh'?item.name:item.key" :value="item.key">
                </el-option>
              </el-select>
            </el-form-item>
            <!-- 摄像头类型 -->
            <el-form-item :label="$t('taskmanagementList.camera')">
              <el-select v-model="searchFrom.cam_type" size="mini" style="width:180px" :placeholder="$t('sceanrioBank.Pleaseselect')"
                :clearable="true" @clear="delete searchFrom.cam_type">
                <el-option label="FrontW" value="FrontW">
                </el-option>
                <el-option label="RearW" value="RearW">
                </el-option>
              </el-select>
            </el-form-item>
            <!-- 最小距离 -->
            <el-form-item :label="$t('taskmanagementList.MinDistance')">
              <el-input v-model.trim="searchFrom.min_distance" size="mini" style="width:180px"
                oninput="value=value.replace(/[^0-9.-]/g,'')"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <!-- 与主车关系: 左侧 -->
            <el-form-item :label="$t('taskmanagementList.Left')">
              <el-select v-model="searchFrom.l_ego" size="mini"   style="width:180px" :clearable="true" :placeholder="$t('sceanrioBank.Pleaseselect')"
                @clear="delete searchFrom.ego_left">
                <el-option label="YFirst" value="YFirst"></el-option>
                <el-option label="Y" value="Y"></el-option>
                <el-option label="N" value="N"></el-option>
              </el-select>
            </el-form-item>
            <!-- 右侧 -->
            <el-form-item :label="$t('taskmanagementList.Right')">
              <el-select v-model="searchFrom.r_ego" size="mini"   style="width:180px" :clearable="true" :placeholder="$t('sceanrioBank.Pleaseselect')"
                @clear="delete searchFrom.ego_right">
                <el-option label="YFirst" value="YFirst"></el-option>
                <el-option label="Y" value="Y"></el-option>
                <el-option label="N" value="N"></el-option>
              </el-select>
            </el-form-item>
            <!-- 前方 -->
            <el-form-item :label="$t('taskmanagementList.Front')">
              <el-select v-model="searchFrom.f_ego" size="mini"   style="width:180px" :clearable="true" :placeholder="$t('sceanrioBank.Pleaseselect')"
                @clear="delete searchFrom.ego_front">
                <el-option label="YFirst" value="YFirst"></el-option>
                <el-option label="Y" value="Y"></el-option>
                <el-option label="N" value="N"></el-option>
              </el-select>
            </el-form-item>
            <!-- 其他 -->
            <el-form-item :label="$t('taskmanagementList.Others')">
              <el-input v-model.trim="searchFrom.else_ego" size="mini" style="width:180px"   disabled>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <!-- 物体尺寸（米） -->
            <el-form-item :label="$t('taskmanagementList.Length')">
              <el-input v-model.trim="searchFrom.obj_length" size="mini" style="width:180px"
                oninput="value=value.replace(/[^0-9.-]$/g,'')"></el-input>
            </el-form-item>
            <el-form-item :label="$t('taskmanagementList.Width')">
              <el-input v-model.trim="searchFrom.obj_width" size="mini" style="width:180px"
                oninput="value=value.replace(/[^0-9.-]$/g,'')"></el-input>
            </el-form-item>
            <el-form-item :label="$t('taskmanagementList.Height')">
              <el-input v-model.trim="searchFrom.obj_height" size="mini" style="width:180px"
                oninput="value=value.replace(/[^0-9.-]$/g,'')"></el-input>
            </el-form-item>
            <el-form-item :label="$t('taskmanagementList.Diagonal')">
              <el-input v-model.trim="searchFrom.obj_diag" size="mini" style="width:180px"
                oninput="value=value.replace(/[^0-9.-]$/g,'')"></el-input>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row>
          <el-col :span="8">
            <!-- 选择日期 -->
            <el-form-item style="font-size:14px" :label="$t('taskmanagementList.Date')">
              <el-date-picker v-model="searchFrom.date" type="daterange" align="right" size="mini" unlink-panels
                range-separator="-" :start-placeholder="$t('taskmanagementList.StartDate')"
                :end-placeholder="$t('taskmanagementList.EndDate')" value-format="yyyy-MM-dd"
                @change="getStartandEndTime(searchFrom.date)" :picker-options="pickerOptions">
              </el-date-picker>
            </el-form-item>

          </el-col>
        </el-row>
        <el-row>
          <el-col :span="2" :offset="3">
          <!-- 查询 -->
            <el-button type="success" size="mini" @click="searchNewList">{{$t('taskmanagementList.search')}}</el-button>
          </el-col>
        </el-row>
      </el-form>
      <!-- form结束 -->


      <div style="font-size:12px;margin-top:10px">
      <!-- 数字输入格式：数值:58.7、数值范围:6.8-30 -->
        <span style="color:red">*</span>{{$t('taskmanagementList.aaa')}}
      </div>

    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <!-- 物体组导入 -->
        <el-button type="primary" size="mini" @click="openObjexport">{{$t('taskmanagementList.AddGroups')}}</el-button>
      </div>
      <div>
        <template>
          <!-- 全选 -->
          <el-checkbox :indeterminate="isIndeterminate" v-model="checkAll" @change="handleCheckAllChange">{{$t('taskmanagementList.SelectALL')}}
          </el-checkbox>
          <div style="margin: 15px 0;"></div>

          <el-checkbox-group v-model="checkedCities" @change="handleCheckedCitiesChange">

            <el-card class="box-card" v-for="(item,index) in cities" :key="index">

              <el-checkbox :label="item">{{item.trip_id}}</el-checkbox>
              <div class="checkInfo">
                <el-image :src="item.image_url" style="height:auto" :preview-src-list="item.results">
                  <!-- <div slot="error" class="image-slot">
                    <i class="el-icon-picture-outline"></i>
                  </div>  -->
                </el-image>
                <div class="obj_label">
                  <div>
                    <b>TripId: {{item.trip_id}}</b>
                  </div>
                  <div>
                    <b>Objid_V: <el-button type="text" size="mini" @click="pathToInfo(item)">{{item.obj_id}}</el-button>
                    </b>
                  </div>
                  <div>
                    <b>
                      <!-- 对角线(米): -->
                      {{$t('taskmanagementList.Diagonal')}}
                      {{item.diag_m}}</b>
                  </div>
                  <div>
                    <b>
                      <!-- 最小距离(米): -->
                      {{$t('taskmanagementList.MinDistance')}}
                       {{item.min_distance}}</b>
                  </div>
                </div>
              </div>
            </el-card>
          </el-checkbox-group>

          <el-pagination style="margin-top:10px" @size-change="handleSizeChange" @current-change="handleCurrentChange"
            :current-page="currentPage" :page-sizes="[10, 20, 30, 40]" :page-size="10"
            layout="total, sizes, prev, pager, next, jumper" :total="total">
          </el-pagination>
        </template>
      </div>
    </el-card>
    <ImportObjLib :ImportObjLibProps="ImportObjLibProps" v-if="ImportObjLibProps.dialogVisible" />
  </div>
</template>

<script>
import ImportObjLib from './ImportObjLib.vue'
import { object_list } from '@/api/objectLib'
export default {
  components:{ ImportObjLib },
  data(){
    return{
      // obj_type_list:['汽车','行人','摩托车','自行车','卡车','面包车'],
      obj_type_list:[
        {
          name:'汽车',
          key:'car'
        },
        {
          name:'行人',
          key:'person'
        },
        {
          name:'摩托车',
          key:'motorcycle'
        },
        {
          name:'自行车',
          key:'bicycle'
        },
        {
          name:'卡车',
          key:'truck'
        },
        {
          name:'公交车',
          key:'bus'
        },
        {
          name:'火车',
          key:'train'
        }
      ],
      options:[],
      pickerOptions:[],
      searchFrom:{
        limit:10,
        offset:0
      },
      checkAll: false,
      checkedCities: [],
      cities: [],
      isIndeterminate: true,
      currentPage:1,
      total:0,
      pageSize:10,
      ImportObjLibProps:{
        dialogVisible: false,
        obj_ids:[]
      }
    }
  },
  created(){
    this.getObjectList()
  },
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
  methods:{
    openObjexport(){
      if(this.checkedCities.length > 0){
        this.ImportObjLibProps.dialogVisible = true
      }else{
        this.$message({
          message: '请先选择需要导入的物体',
          type: 'warning'
        });
      }

    },
    searchNewList() {
      this.searchFrom.offset = 0
      this.currentPage=1,  //搜索回到第一页
      this.getObjectList()
    },
    getObjectList() {
      console.log('getObjectList');
      object_list(this.searchFrom).then(res=>{
        this.$nextTick(function(){
          this.cities=[]
          res.results.forEach(item=>{
            item.results=[
              item.image_url,item.image_url
            ]
          })
          this.cities = res.results
          this.total = res.total
          this.$set(this.cities)
          this.$forceUpdate()
          this.isIndeterminate = false;
          this.checkedCities = []
          this.checkAll = false
          this.ImportObjLibProps.obj_ids = []
        })
      }).catch((err)=>{
        this.$notify.error({
          title: '查询失败',
          message: '请检查输入格式是否输入正确'
        });
      })
    },
    pathToInfo(e){
      let self = this
      let routeUrl;
      routeUrl = self.$router.resolve({
        name:'objectLiraryInfo',
        params:{
          id:e.obj_id
        }
      })
      window.open(routeUrl.href, '_blank');
    },
    handleCheckAllChange(val) {
      this.checkedCities = val ? this.cities : [];
      this.isIndeterminate = false;
      let obj_ids = []
      this.checkedCities.forEach(item => {
        obj_ids.push(item.obj_id)
      });
      this.ImportObjLibProps.obj_ids = obj_ids
    },
    handleCheckedCitiesChange(value) {
      let checkedCount = value.length;
      this.checkAll = checkedCount === this.cities.length;
      this.isIndeterminate = checkedCount > 0 && checkedCount < this.cities.length;
      let obj_ids = []
      this.checkedCities.forEach(item => {
        obj_ids.push(item.obj_id)
      });
      this.ImportObjLibProps.obj_ids = obj_ids
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.searchFrom.limit = val
      this.getObjectList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.searchFrom.offset = (val - 1) * this.searchFrom.limit
      this.getObjectList()
    },
    getStartandEndTime(date){
      if(date == null){
        delete this.searchFrom.collect_start_date;
        delete this.searchFrom.collect_end_date;
      }else{
        this.searchFrom.collect_start_date = date[0]
        this.searchFrom.collect_end_date = date[1]
      }

    },
  }
}
</script>

<style lang="scss">
#ObjectLibrary-search{
  width: 100%;
  max-height: calc(100vh - 90px);
	overflow: auto;
	padding: 10px;
	background-color: rgb(240, 242, 245);
  .el-checkbox{
    // width:100%!important;
    // height: 100%;
    display: flex;
    justify-content: center;

  }
  .el-card__body{
    height: 100%;
  }
  .el-checkbox__label{
    // width:100%!important;
    // display: flex;
    // flex-direction: column;
    // align-items: center;
    // justify-content: space-between;

  }
  .el-image-viewer__img{
      height: 60%!important;
    }
  .checkInfo{
      width:100%!important;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
    }
  .obj_label{
    width: 80%;
    padding: 10px 0;
    font-size: 13px;
    b{
      line-height: 25px;
    }
  }
  .el-image{
    width: 80%;
    height: 100px;
    .image-slot{
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
  .el-checkbox-group{
    // height: 400px;
    // overflow: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    .el-card {
      width: 30%;
      margin-bottom: 15px;
    }
  }
  .search-item{
    padding: 10px 0;
    .item{
      margin-right: 30px;
    }
  }
}
</style>
<style scoped>
.el-form-item {
  margin-bottom: 0px;
}
</style>
