<template>
  <div id="scenarioData_cutin">
    <div class="header-search">
      <label style="font-size:13px">Date query：</label>
      <el-date-picker
        v-model="dateValue"
        align="right"
        type="date"
        placeholder="Please select the date"
        size="mini"
        :picker-options="pickerOptions">
      </el-date-picker>
    </div>
    <el-table
      :data="tableData.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
      border
      :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
      :height="tableHeight"
      style="width: 100%">
      <el-table-column
        fixed
        prop="no_order"
        :label="$t('cutIn.order')"
        width="180">
      </el-table-column>
      <el-table-column
        prop="scene_type"
        :label="$t('cutIn.type')"
        width="120">
      </el-table-column>
      <el-table-column
        prop="scene_order_time"
        :label="$t('cutIn.dateTime')"
        width="220">
      </el-table-column>
      <el-table-column
        prop="area"
        :label="$t('cutIn.area')"
        width="200">
      </el-table-column>
       <el-table-column
        prop="Weather"
        :label="$t('cutIn.Weather')"
        width="120">
      </el-table-column>
      <el-table-column
        prop="special_Case"
        :label="$t('cutIn.special_Case')"
        width="200">
      </el-table-column>
      <el-table-column
        fixed="right"
        :label="$t('cutIn.operation')"
        width="200">
        <template slot-scope="scope">
          <el-button @click="seeCutInResult(scope.row)" type="text" size="small">{{$t('cutIn.display')}}</el-button>
          <el-button @click="seeCutInConfig(scope.row)" type="text" size="small">{{$t('cutIn.config')}}</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <el-pagination
    background
    layout="prev, pager, next"
    page-size: pagesize
    current-page:currentPage
    @current-change="handleCurrentChange"
    :current-page="currentPage"
    :total="total">
    </el-pagination>

    <el-dialog
      title="Cut in config"
      :visible.sync="dialogVisible"
      width="70%"
      :before-close="handleClose">
      <div class="config_box">
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.CriticalObject!=undefined"> CriticalObject: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.CriticalObject" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.CriticalObjectClass!=undefined"> CriticalObjectClass: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.CriticalObjectClass" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.DecelerateClass!=undefined"> DecelerateClass: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.DecelerateClass" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.DrivingTubeWidth!=undefined"> DrivingTubeWidth: <el-tag style="margin-right:5px" type="success">{{activeConfig.DrivingTubeWidth}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.EgoVelocityClass!=undefined"> EgoVelocityClass: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.EgoVelocityClass" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.FrontDistanceClassForNearestObject!=undefined"> FrontDistanceClassForNearestObject: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.FrontDistanceClassForNearestObject" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.FrontTimeToCollisionClass!==undefined"> FrontTimeToCollisionClass: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.FrontTimeToCollisionClass" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.FrontTimeToTargetClass!=undefined"> FrontTimeToTargetClass: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.FrontTimeToTargetClass" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.FullCutInThresholdType2!=undefined"> FullCutInThresholdType2: <el-tag style="margin-right:5px" type="success">{{activeConfig.FullCutInThresholdType2}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.FullCutInThresholdType3Area!=undefined"> FullCutInThresholdType3Area: <el-tag style="margin-right:5px" type="success">{{activeConfig.FullCutInThresholdType3Area}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.FullCutInThresholdType3Time!=undefined"> FullCutInThresholdType3Time: <el-tag style="margin-right:5px" type="success">{{activeConfig.FullCutInThresholdType3Time}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.FullCutInThresholdType4Area!=undefined"> FullCutInThresholdType4Area: <el-tag style="margin-right:5px" type="success">{{activeConfig.FullCutInThresholdType4Area}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.FullCutInThresholdType4Time!=undefined"> FullCutInThresholdType4Time: <el-tag style="margin-right:5px" type="success" >{{activeConfig.FullCutInThresholdType4Time}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.FullCutInThresholdTypel!=undefined"> FullCutInThresholdTypel: <el-tag style="margin-right:5px" type="success">{{activeConfig.FullCutInThresholdTypel}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.FullCutInTimeClass!=undefined"> FullCutInTimeClass: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.FullCutInTimeClass" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.ROI!=undefined"> ROI: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.ROI" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.RearDistanceClassForNearestObject!=undefined"> RearDistanceClassForNearestObject: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.RearDistanceClassForNearestObject" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.RearTimeToCollisionClass!=undefined"> RearTimeToCollisionClass: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.RearTimeToCollisionClass" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.RearTimeToTargetClass!=undefined"> RearTimeToTargetClass: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.RearTimeToTargetClass" :key="index">{{item}}</el-tag> </span>
        <span class="config_span" style="margin-bottom:5px" v-if="activeConfig.RelativeVelocityClass!=undefined"> RelativeVelocityClass: <el-tag style="margin-right:5px" type="success" v-for="(item,index) in activeConfig.RelativeVelocityClass" :key="index">{{item}}</el-tag> </span>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">cancel</el-button>
        <el-button type="primary" @click="dialogVisible = false">determine</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { configuration_cutin_list } from '@/api/scenario'
export default {
  data(){
    return{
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
      // 检索
      retrieval:{
        order:''
      },
      dateValue:'',
      pagesize:10,
      total:0,
      tableHeight: window.innerHeight * 0.75,
      currentPage:1,
      tableData: [],
      dialogVisible: false,
      activeConfig:{}
    }
  },
  created(){

  },
  mounted(){
    this.getList()
  },
  methods:{
    handleClick(row) {
      console.log(row);
    },
    getList(){
      let self = this
      configuration_cutin_list().then(res=>{
        res.message.forEach((item,index)=>{
          item.scene_order_time = self.dateFormat('YYYY-mm-dd HH:MM:SS',item.scene_order_time)
          let data = JSON.parse(item.config_of_main)
          item.area = data[0].data
          if(item.config_of_main[1].data == '1'){
            item.Weather = 'With rain'
          }else{
            item.Weather = 'Without rain'
          }
          if(item.config_of_main[2].data == '1'){
            item.special_Case = 'With Road Construction'
          }else{
            item.special_Case = 'Without Road Construction'
          }
        })
        self.tableData = res.message
        self.total = res.message.length
      }).catch(err=>{
        console.log(err)
      })
    },
    dateFormat(fmt, date) {
      let ret="";
      date = new Date(date);
      const opt = {
        'Y+': date.getFullYear().toString(),
        'm+': (date.getMonth() + 1).toString(),
        'd+': date.getDate().toString(),
        'H+': date.getHours().toString(),
        'M+': date.getMinutes().toString(),
        'S+': date.getSeconds().toString()
      }
      for (let k in opt) {
        ret = new RegExp('(' + k + ')').exec(fmt)
        if (ret) {
          fmt = fmt.replace(
            ret[1],
            ret[1].length == 1 ? opt[k] : opt[k].padStart(ret[1].length, '0')
          )
        }
      }
      return fmt
    },
    seeCutInResult(el){
      this.$router.push({path:'display',query:{information:this.$Base64.encode(JSON.stringify(el))}})
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
    seeCutInConfig(el){
      this.activeConfig = el.configuration_json_data
      if(this.dialogVisible == false){
        this.dialogVisible = true
      }else if(this.dialogVisible == true){
        this.dialogVisible = false
      }
    },
    handleClose(done) {
      this.dialogVisible = false
    }
  }
}
</script>

<style lang="scss">
#scenarioData_cutin{
  padding:10px;
  background-color:rgb(240, 242, 245);
  .cell{
    font-size: 13px;
  }
  .el-table th, .el-table td{
    padding: 9px 0;
  }
  .header-search{
    padding: 5px 20px;
  }
  .config_box{
    display: flex;
    flex-wrap: wrap;
    .config_span{
      width: 100%;
      background-color: #ecf5ff;
      display: inline-block;
      padding: 0 10px;
      line-height: 30px;
      font-size: 12px;
      color: #409eff;
      border: 1px solid #d9ecff;
      border-radius: 4px;
      box-sizing: border-box;
    }
  }
}
</style>
