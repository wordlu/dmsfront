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
        <el-radio-group v-model="country"  size="mini">
          <el-radio-button label="Germany">德国</el-radio-button>
          <el-radio-button label="China">中国</el-radio-button>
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
                <!-- <el-table-column prop="trip_id" width="70" label="场景ID">
                  <template slot-scope="scope">
                    <el-link @click="seeInfo(scope.row)" type="primary">{{ scope.row.trip_id }}</el-link>
                  </template>
                </el-table-column> -->
                <el-table-column width="100" label="场景ID" show-overflow-tooltip>
                  <template slot-scope="scope">
                    <el-link @click="openDetail(scope.row)" type="primary">{{ scope.row.scene_id }}</el-link>
                  </template>
                </el-table-column>
                <el-table-column width="100" label="信息" show-overflow-tooltip>
                  <template slot-scope="scope">

                    <!-- <el-link @click="openvideo(scope.row)" type="primary">{{ scope.row.scene_id }}</el-link> -->
                    {{ scope.row.duration_distance }}m
                    <br>
                    {{ scope.row.duration_time }}s
                  </template>
                </el-table-column>
                <el-table-column prop="ego_drive_distance_m" width="100" label="城市" show-overflow-tooltip>
                  <template slot-scope="scope">
                  {{ scope.row.city }}
                  <br>
                  {{ scope.row.city_en }}

                  </template>
                </el-table-column>
                <el-table-column prop="start_time" width="180" label="场景类型" show-overflow-tooltip>
                  <template slot-scope="scope">
                  {{ scope.row.city }}
                  <br>
                  {{ scope.row.city_en }}
                  </template>
                </el-table-column>

                <!-- 预览图片  :preview-src-list="scope.row.trigger_img"-->
                <el-table-column label="图片" show-overflow-tooltip>
                  <template slot-scope="scope">
                    <el-image :lazy='true' style="width: 100%; height: auto" :src="scope.row.trigger_img" >
                      <div class="error_img" slot="error">
                        此场景不包含Trigger time信息
                      </div>
                    </el-image>
                    <!-- <img src="https://upload-images.jianshu.io/upload_images/5809200-a99419bb94924e6d.jpg?imageMogr2/auto-orient/strip%7CimageView2/2/w/1240" alt=""> -->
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
      tableData: [],
      // radio4: '德国',
      country:'Germany',
    }
  },
  created() {
    this.getData()
  },
  mounted(){

  },
  methods:{
    openDetail(row) {
      console.log('dakai',row);
      // console.log(row);
      let self = this
      let routeUrl = self.$router.resolve({
        name: 'detail',//场景详情页
        params: {
          // id: self.$Base64.encode(JSON.stringify(params))
          id: row.scene_id
        }
      })
      console.log(routeUrl,'routeUrl');
      window.open(routeUrl.href, '_blank');

    },
    getData(){
      get_info_list().then(res=>{
        console.log(res.data,'成功数据');

        // this.$message({
        //   message: '恭喜你，这是一条成功消息',
        //   type: 'success'
        // });
        this.tableData = res.data
      }).catch(err=>{

        console.log(err,'err');
        this.$message.error('获取列表失败');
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


