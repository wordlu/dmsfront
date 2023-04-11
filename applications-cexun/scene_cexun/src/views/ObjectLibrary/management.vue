<template>
  <div id="ObjectLibrary_management">
    <el-card class="box-card">
        <div slot="header" class="clearfix">
            <div>
              <!-- 物体组 -->
                <label>{{$t('taskmanagementList.ObjectGroup')}}：</label>
                <el-select v-model="objsearchFrom.group_id" @change="selectGroup" placeholder="请选择" size="mini">
                    <el-option
                    v-for="item in ObjectLibrary_groups"
                    :key="item.group_id"
                    :label="item.group_name"
                    :value="item.group_id">
                    </el-option>
                </el-select>
            </div>
            <div class="search_tabs">
                <ul class="search_tabs_ul Object">
                    <li v-for="(item,index) in classify.obj_type_res" :class="item.is_active == true?'search_tabs_li active':'search_tabs_li default'" @click="setSearchParameter(item,'obj_type_res')" :key="index">
                        {{item.label}}: {{item.total}}
                    </li>
                </ul>

                <ul class="search_tabs_ul distance">
                    <li v-for="(item,index) in classify.ego_res" :class="item.is_active == true?'search_tabs_li active':'search_tabs_li default'" @click="setSearchParameter(item,'ego_res')" :key="index">
                        {{item.label}}: {{item.total}}
                    </li>
                </ul>

                <ul class="search_tabs_ul position">
                    <li v-for="(item,index) in classify.min_distance_res" :class="item.is_active == true?'search_tabs_li active':'search_tabs_li default'" @click="setSearchParameter(item,'min_distance_res')" :key="index">
                        {{item.label}} (米): {{item.total}}
                    </li>
                </ul>
            </div>
        </div>
        <div>
            <el-card class="box-card">
                <div slot="header" class="clearfix">
                    <!-- 删除 -->
                    <el-button type="danger" @click="deleteobjList" size="mini">{{$t('taskmanagementList.delete')}}</el-button>
                    <!-- 导出 -->
                    <el-button type="primary" size="mini">{{$t('taskmanagementList.export')}}</el-button>
                </div>
                <div>
                  <template>
                    <!-- 全选 -->
                    <el-checkbox :indeterminate="isIndeterminate" v-model="checkAll" @change="handleCheckAllChange">{{$t('taskmanagementList.SelectALL')}}</el-checkbox>
                    <div style="margin: 15px 0;"></div>

                    <el-checkbox-group v-model="checkedCities" @change="handleCheckedCitiesChange">

                      <el-card class="box-card" v-for="(item,index) in cities" :key="index">

                        <el-checkbox :label="item"> {{item.obj.trip_id}} </el-checkbox>
                        <div class="checkInfo">
                           <!-- <el-image :src="item.obj.image_url" style="height:auto" :preview-src-list="item.obj.srcList">
                            <div slot="error" class="image-slot">
                              <i class="el-icon-picture-outline"></i>
                            </div>
                          </el-image> -->
                          <el-image
                            style="height:auto"
                            :src="item.obj.image_url"
                            :preview-src-list="item.obj.results">
                          </el-image>
                          <div class="obj_label">
                            <div>
                              <b>TripId: {{item.obj.trip_id}}</b>
                            </div>
                            <div>
                              <b>Objid_V: <el-button type="text" size="mini" @click="pathToInfo(item.obj)">{{item.obj.obj_id}}</el-button></b>
                            </div>
                            <div>
                              <b>
                                <!-- 对角线(米):  -->
                                {{$t('sceanrioBank.diag_m')}}
                                {{item.obj.diag_m}}</b>
                            </div>
                            <div>
                              <b>
                                <!-- 最小距离(米):  -->
                                {{$t('sceanrioBank.min_distance')}}
                                {{item.obj.min_distance}}</b>
                            </div>
                          </div>
                        </div>
                      </el-card>
                    </el-checkbox-group>

                    <el-pagination
                      style="margin-top:10px"
                      @size-change="handleSizeChange"
                      @current-change="handleCurrentChange"
                      :current-page="currentPage"
                      :page-sizes="[10, 20, 30, 40]"
                      :page-size="10"
                      layout="total, sizes, prev, pager, next, jumper"
                      :total="listtotal">
                    </el-pagination>
                  </template>
                </div>
            </el-card>
        </div>
    </el-card>
  </div>
</template>

<script>
import { object_group_list , object_group_item_classify , object_group_item_list , object_group_item_delete} from '@/api/objectLib'
export default {
    data(){
        return{
          ObjectLibrary_group:null,
          ObjectLibrary_groups:[],
          search_tabs:{
              Object_list:[
                  {
                      label:'汽车',
                      obj_id:1,
                      total:20,
                      is_active:true
                  },
                  {
                      label:'卡车',
                      obj_id:2,
                      total:20,
                      is_active:false
                  },
                  {
                      label:'行人',
                      obj_id:3,
                      total:20,
                      is_active:false
                  }
              ],
              distance_list:[
                  {
                      label:'30米',
                      obj_id:1,
                      total:20,
                      is_active:true
                  },
                  {
                      label:'50米',
                      obj_id:2,
                      total:20,
                      is_active:false
                  },
                  {
                      label:'90米',
                      obj_id:3,
                      total:20,
                      is_active:false
                  }
              ],
              position_list:[
                  {
                      label:'左前',
                      obj_id:1,
                      total:20,
                      is_active:true
                  },
                  {
                      label:'正前',
                      obj_id:2,
                      total:20,
                      is_active:false
                  },
                  {
                      label:'右前',
                      obj_id:3,
                      total:20,
                      is_active:false
                  },
                  {
                      label:'其他',
                      obj_id:4,
                      total:20,
                      is_active:false
                  }
              ]
          },
          checkAll: false,
          checkedCities: [],
          cities: [],
          isIndeterminate: true,
          classify:{
              obj_type_res:[],
              min_distance_res:[],
              ego_res:[]
          },
          searchFrom:{
              limit:1000,
              offset:0
          },
          objsearchFrom:{
              limit:10,
              offset:0
          },
          total:0,
          listtotal:0,
          currentPage:1,
          deleteObjId:{},
          srcList:[]
        }
    },
    created(){
        this.getObjGroupList()
    },
    methods:{
        getObjGroupList(){
          object_group_list(this.searchFrom).then(res=>{
              this.searchFrom.limit = res.total
              object_group_list(this.searchFrom).then(res=>{
                this.objsearchFrom.group_id = res.results[0].group_id
                this.ObjectLibrary_groups = res.results
                object_group_item_classify(this.objsearchFrom.group_id).then(res=>{
                    for(let item in res.message){
                      if(this.classify.hasOwnProperty(item)){
                        for(let item_lower in res.message[item]){
                          let obj = {}
                          obj.label = item_lower
                          obj.total = res.message[item][item_lower]
                          this.classify[item].push(obj)
                        }
                      }
                    }
                    this.getObjectList()
                })
              })

          }).catch(err=>{
              console.log(err,'err')
          })
        },
        getObjectList(){
          object_group_item_list(this.objsearchFrom).then(res=>{
              res.results.forEach(item=>{
                item.obj.results=[
                  item.obj.image_url,item.obj.image_url
                ]
              })
              this.listtotal = res.total
              console.log(res.results)
              this.cities = res.results
              this.$set(this.cities)
              this.$forceUpdate()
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
        deleteobjList(){
          // 确认
          this.$confirm('此操作将永久删除该数据, 是否继续?', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {

              // this.$message({
              //   type: 'success',
              //   message: '删除成功!'
              // });
              this.deleteobjList2()

            }).catch(() => {
              this.$message({
                type: 'info',
                message: '已取消删除'
              });
              console.log('取消了删除');
            });

        },
        deleteobjList2(){

          if (!this.deleteObjId.obj_ids||!this.deleteObjId.obj_ids.length||this.deleteObjId.obj_ids ==[]) {
            this.$notify({
              title: '警告',
              message: '请选择需要删除的物体',
              type: 'warning'
            });
            return
          }

          if(this.deleteObjId.obj_ids.length !== 0){

            console.log('执行了删除111');

            this.deleteObjId.group_id = this.objsearchFrom.group_id
            object_group_item_delete(this.deleteObjId).then(res=>{
              this.$notify({
                title: '成功',
                message: '删除成功',
                type: 'success'
              });
              this.classify = {
                  obj_type_res:[],
                  min_distance_res:[],
                  ego_res:[]
              }
              object_group_item_classify(this.objsearchFrom.group_id).then(res=>{
                  for(let item in res.message){
                    if(this.classify.hasOwnProperty(item)){
                      for(let item_lower in res.message[item]){
                        let obj = {}
                        obj.label = item_lower
                        obj.total = res.message[item][item_lower]
                        this.classify[item].push(obj)
                      }
                    }
                  }
                  this.getObjectList()
              })
            }).catch(()=>{
              this.$notify.error({
                title: '错误',
                message: '删除失败'
              });
            })
          }
        },
        setSearchParameter(parameter,type){
          console.log(parameter,type,'parameter,type')
            let activeType = type
            this.classify[type].forEach((item,index) => {
              if(item.label == parameter.label){
                if(item.is_active){
                  item.is_active = false;
                  delete this.objsearchFrom[type.substring(0,type.lastIndexOf('_'))];
                }else{
                  item.is_active = true;
                  this.objsearchFrom[type.substring(0,type.lastIndexOf('_'))] = parameter.label;
                }
              }else{
                item.is_active = false
              }
            });
            this.getObjectList()
            this.$forceUpdate()
        },
        handleCheckAllChange(val) {
            this.checkedCities = val ? this.cities : [];
            this.isIndeterminate = true;
            let obj_ids = []
            this.checkedCities.forEach(item => {
              obj_ids.push(item.obj.obj_id)
            });
            this.deleteObjId.obj_ids = obj_ids
        },
        handleCheckedCitiesChange(value) {
            let checkedCount = value.length;
            this.checkAll = checkedCount === this.cities.length;
            this.isIndeterminate = checkedCount > 0 && checkedCount < this.cities.length;
            let obj_ids = []
            this.checkedCities.forEach(item => {
              obj_ids.push(item.obj.obj_id)
            });
            this.deleteObjId.obj_ids = obj_ids
        },
        selectGroup() {

          this.total = 0;
          this.currentPage  = 1
          this.classify = {
            obj_type_res:[],
            min_distance_res:[],
            ego_res:[]
          }
          this.isIndeterminate = false;
          this.checkAll = false
          this.deleteObjId.obj_ids = [  ]
          object_group_item_classify(this.objsearchFrom.group_id).then(res=>{
            for(let item in res.message){
              if(this.classify.hasOwnProperty(item)){
                for(let item_lower in res.message[item]){
                  let obj = {}
                  obj.label = item_lower
                  obj.total = res.message[item][item_lower]
                  this.classify[item].push(obj)
                }
              }
            }
            this.getObjectList()
          })
        },
        handleSizeChange(val) {
          this.pageSize = val
          this.objsearchFrom.limit = val
          this.getObjectList()
        },
        handleCurrentChange(val) {
          this.currentPage = val
          this.objsearchFrom.offset = (val - 1) * this.objsearchFrom.limit
          this.getObjectList()
        },
    }
}
</script>

<style lang="scss">
#ObjectLibrary_management{
    width: 100%;
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);
    ul,li{
        list-style: none;
    }
    .el-checkbox-group{
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        .el-card {
        width: 30%;
        margin-bottom: 15px;
        }
    }
    .el-checkbox{
      // width:100%!important;
      // height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;

    }
    .el-card__body{
      height: 100%;
    }
    .el-image-viewer__img{
      height: 60%!important;
    }
    .el-checkbox__label{
      // width:100%!important;
      // display: flex;
      // flex-direction: column;
      // align-items: center;
      // justify-content: space-between;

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
    .search_tabs{
        display: flex;
        padding: 10px 0;
        font-size: 14px;
        .search_tabs_ul{
            display: flex;
            border-radius: 5px;
            margin-right: 15px;
            overflow: hidden;
            .search_tabs_li{
                padding: 7px 10px;
            }
        }
        .Object{
            border:1px solid #409EFF;
            .search_tabs_li{
                border-right:1px solid #409EFF;
                color: #409EFF;
                cursor:pointer;
            }
            .search_tabs_li:nth-last-of-type(1){
                border-right:none;
            }
            .active{
                background: #409EFF;
                color: #ffffff;
            }
            .default:hover{
                background: rgba(30, 144, 255, .1);
            }
        }
        .distance{
            border:1px solid #67C23A;
            .search_tabs_li{
                border-right:1px solid #67C23A;
                color: #67C23A;
                cursor:pointer;
            }
            .search_tabs_li:nth-last-of-type(1){
                border-right:none;
            }
            .active{
                background: #67C23A;
                color: #ffffff;
            }
            .default:hover{
                background: rgba(144, 238, 144, .2);
            }
        }
        .position{
            border:1px solid #E6A23C;
            .search_tabs_li{
                border-right:1px solid #E6A23C;
                color: #E6A23C;
                cursor:pointer;
            }
            .search_tabs_li:nth-last-of-type(1){
                border-right:none;
            }
            .active{
                background: #E6A23C;
                color: #ffffff;
            }
            .default:hover{
                background: rgba(255, 120, 0, .1);
            }
        }
    }
}
</style>
