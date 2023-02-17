<template>
    <div id="home">
      <div class="title">
        <span>高价值场景列表</span>
        <el-row>
          <el-col :span="6">
          </el-col>
        </el-row>
      </div>
      <el-divider></el-divider>


      <div id="content">
        <!-- 国别切换 -->
        <el-radio-group v-model="radio4"  size="mini">
          <el-radio-button label="德国"></el-radio-button>
          <el-radio-button label="中国"></el-radio-button>
        </el-radio-group>
        <br>
        <br>
        <!-- 申请数据 -->
        <button>申请数据</button>
        <br>
        <br>

        <!-- 场景集列表 -->
        <el-table  ref="multipleTable" :data="tableData" tooltip-effect="dark" style="width: 90%" :row-key="getRowKeys"
                @selection-change="handleSelectionChange">
                <el-table-column type="selection" :reserve-selection="true" width="55">
                </el-table-column>
                <el-table-column prop="trip_id" width="70" label="场景ID">

                  <template slot-scope="scope">
                    <el-link @click="seeInfo(scope.row)" type="primary">{{ scope.row.trip_id }}</el-link>

                  </template>

                </el-table-column>
                <el-table-column width="100" label="信息" show-overflow-tooltip>
                  <template slot-scope="scope">
                    <el-link @click="openvideo(scope.row)" type="primary">{{ scope.row.scene_id }}</el-link>
                  </template>
                </el-table-column>
                <el-table-column prop="ego_drive_distance_m" width="100" label="城市"
                  show-overflow-tooltip>
                </el-table-column>
                <el-table-column prop="start_time" width="180" label="场景类型" show-overflow-tooltip>
                </el-table-column>
                <!-- 目标物体ID -->
                <!-- <el-table-column prop="rel_obj_id" width="100"  :label="$t('sceanrioBank.objectID')" show-overflow-tooltip>
                </el-table-column> -->
                <!-- 预览图片 -->
                <el-table-column label="图片" show-overflow-tooltip>
                  <template slot-scope="scope">
                    <el-image style="width: 100%; height: auto" :src="scope.row.jpg" :preview-src-list="scope.row.jpgArr">
                      <div class="error_img" slot="error">
                        <!-- 此场景不包含Trigger time信息 -->
                        <!-- {{ $t('sceanrioBank.trigger') }} -->
                      </div>
                    </el-image>
                  </template>
                </el-table-column>
                <!-- 查看详情 跳转场景详情页 -->
                <!-- <el-table-column :label="$t('sceanrioBank.video')" width="200" show-overflow-tooltip>
                  <template slot-scope="scope">
                    <el-link @click="openvideo(scope.row)" type="primary">{{$t('sceanrioBank.preview')}}</el-link>
                  </template>
                </el-table-column> -->
        </el-table>

      </div>

  </div>
</template>

<script>
import {  get_info_list } from '@/api/company.js'
export default {
  name: 'home',
  data() {
    return {
      msg: '',
      tableData: [],
      radio4: '德国'
    }
  },
  created() {
    this.getData()
  },
  mounted(){

  },
  methods:{
    getData(){
      get_info_list().then(res=>{
        console.log(res,'rrr');
      }).catch(err=>{
        console.log(err,'err');
      })
      // console.log('getdata');
    },

    getRowKeys(row){
			return row.scene_id
		},
		handleSelectionChange(val) {
			let self = this
			self.selectData = val
		},
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style  scoped>
#home{
  text-align: left;
}
#home .title{
  /* background: red; */
  /* left: 20px;
  top: 93px;
  width: 112px;
  height: 23px; */
  color: rgba(238, 119, 28, 1);
  font-size: 16px;
  text-align: left;
  font-family: SourceHanSansSC-regular;
  margin-left: 20px;
  margin-top: 14px;
  margin-bottom: -13px;
}
#content{
  text-align: left;
  /* width: 100%; */
  /* height: 100px; */
  /* background: red; */
  margin-left: 5%;
}


/*最外层透明*/
html #home .el-table, .el-table__expanded-cell{
    background-color: transparent;
}
/* 表格内背景颜色 */
.el-table th,
.el-table tr,
.el-table td {
    background-color: transparent;
}

html #home .el-button--primary.is-active, .el-button--primary:active {
  background-color: red;
  border-color: red;
  color: #fff;
}
</style>


