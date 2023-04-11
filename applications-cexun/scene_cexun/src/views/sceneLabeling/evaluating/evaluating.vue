<template>
  <div id="evaluating">
    <el-card class="box-card">
      <div class="group_select">
        <!-- 场景集合 -->
        {{ $t('sceanrioBank.scenaioSet')}}：
        <el-select v-model="scene_group_id" filterable size="mini" placeholder="场景集选择" @change="cut_sceneGroup(scene_group_id)">
          <el-option
            v-for="item in sceneSet"
            :key="item.scene_group_id"
            :label="item.scene_group_name"
            :value="item.scene_group_id">
          </el-option>
        </el-select>
      </div>
      <div>
        <el-tabs v-model="activeName" @tab-click="handleClick" v-if="isGetInfo">
          <el-tab-pane v-for="(item,index) in sceneInfo" :key="index" :label="(($store.getters.language=='zh')?item.scene_name:item.scene)+': '+item.count" :name="`${item.scene}`">
            <div class="tagBox">
              <div>
                <!-- 未审核 -->
                <el-tag type="warning" :effect="item.evaInfo.evaNo.effect" @click="isClick(item.evaInfo,'evaNo',index)">{{$t('Labelling.Unreviewed')}} <span>{{tabsData.Noreview}}</span></el-tag>
                <!--已审核  -->
                <el-tag :effect="item.evaInfo.eva.effect" @click="isClick(item.evaInfo,'eva',index)">{{$t('Labelling.Reviewed')}} <span>{{tabsData.Right + tabsData.Wrong + tabsData.Flaw}}</span></el-tag>
              </div>
              <div>
                <svg-icon icon-class="line_vertical" />
                <!-- 正确 -->
                <el-tag type="success" :effect="item.evaInfo.success.effect" @click="isClick(item.evaInfo,'success',index)">{{$t('Labelling.Right')}} <span>{{tabsData.Right}}</span></el-tag>
                <!-- 错误 -->
                <el-tag type="danger" :effect="item.evaInfo.danger.effect" @click="isClick(item.evaInfo,'danger',index)"> {{$t('Labelling.Wrong')}} <span>{{tabsData.Wrong}}</span></el-tag>
                <!-- 瑕疵 -->
                <el-tag type="info" :effect="item.evaInfo.flaw.effect" @click="isClick(item.evaInfo,'flaw',index)">{{$t('Labelling.Flaw')}} <span>{{tabsData.Flaw}}</span></el-tag>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:5px">
      <el-table
        :data="tableData.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
        :height="tableHeight"
        style="width: 100%">
        <el-table-column
          prop="trip_id"
          label="trip_id"
          width="180">
        </el-table-column>
        <!-- 场景ID -->
        <el-table-column
          prop="scene_id"
          :label="$t('Labelling.Sceneid')"
          width="180">
        </el-table-column>
        <!-- 开始时间 -->
        <el-table-column
          prop="start_time"
          :label="$t('Labelling.StartTime')"
          width="180">
          <template slot-scope="scope">
            {{
              formatter(scope.row.start_time/1e6,"yyyy-MM-dd hh:mm:ss")
            }}
          </template>
        </el-table-column>
        <!-- 持续时间 -->
        <el-table-column
          prop="duration_s"
          :label="$t('Labelling.Seconds')"
          width="180">
        </el-table-column>
        <!-- 审核状态 -->
        <el-table-column
          prop="review_status"
          :label="$t('Labelling.Status')"
          width="180">
          <template slot-scope="scope">
            <!-- 未审核 -->
            <el-tag v-if="scope.row.review_status == null" type="warning" effect="dark">{{$t('Labelling.Unreviewed')}}</el-tag>
            <!-- 正确 -->
            <el-tag v-if="scope.row.review_status == 'RIGHT'" type="success" effect="dark" style="width:58px;text-align:center">{{$t('Labelling.Right')}}</el-tag>
            <!-- 错误 -->
            <el-tag v-if="scope.row.review_status == 'WRONG'" type="danger" effect="dark" style="width:58px;text-align:center">{{$t('Labelling.Wrong')}}</el-tag>
            <!-- 瑕疵 -->
            <el-tag v-if="scope.row.review_status == 'FLAW'" type="info" effect="dark" style="width:58px;text-align:center">{{$t('Labelling.Flaw')}}</el-tag>
          </template>
        </el-table-column>
        <!-- 审核人 -->
        <el-table-column
          prop="Reviewer"
          :label="$t('Labelling.Reviewer')"
          width="180">
          <template slot-scope="scope">
            <!-- 未审核 -->
            <span v-if="scope.row.review_status == null">{{$t('Labelling.Unreviewed')}}</span>
            <span v-else>{{scope.row.reviewer_name}}</span>
          </template>
        </el-table-column>
        <!-- 审核时间 -->
        <el-table-column
          prop="Audit_time"
          :label="$t('Labelling.RevieweTime')">
          <template slot-scope="scope">
            <!-- 未审核 -->
            <span v-if="scope.row.review_status == null">{{$t('Labelling.Unreviewed')}}</span>
            <span v-else>{{formatter(scope.row.review_time,"yyyy-MM-dd hh:mm:ss")}}</span>
          </template>
        </el-table-column>
        <!-- 操作 -->
        <el-table-column
          fixed="right"
          width="180"
          :label="$t('Labelling.Operation')">
          <template slot-scope="scope">
            <!-- 审核 -->
            <el-button type="text" @click="openSceneInfoPage(scope.row)" style="color:#F56C6C">{{$t('Labelling.auditor')}}</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        style="margin-top:10px"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[10, 20, 30, 40]"
        :page-size="pagesize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </el-card>

    <el-dialog
      title="提示"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>{{errMessage}}</span>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="mini" @click="dialogVisible = false">{{$t('sceanrioBank.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { review_scene_count_list,review_scene_type_list ,scene_group_list ,magna_scene_info_type } from '@/api/scenario'
export default {
  data(){
    return{
      scene_group_id:'',
      scene_type:'',
      scene_type_list:[],
      sceneSet:[],
      options:[],
      value:'',
      activeName: '',
      currentPage: 1,
      tableHeight: window.innerHeight-307,
      pagesize:20,
      total:0,
      tableData: [],
      isGetInfo:false,
      isEva:false,
      sceneInfo:[],
      errMessage:'',
      dialogVisible: false,
      tabsData:{},
      listTotal:0
    }
  },
  created(){
    scene_group_list({limit:10,offset:0}).then(res=>{
      this.scene_group_id = res.results[0].scene_group_id
      this.listTotal = res.total
      scene_group_list({limit:this.listTotal,offset:0}).then(res=>{
        this.sceneSet = res.results
        review_scene_type_list({scene_group_id:this.scene_group_id}).then(type_res=>{
          if(typeof type_res.message !== 'object'){
            this.errMessage = type_res.message
            this.dialogVisible = true
          }else{
            this.activeName = type_res.message[0].scene
            type_res.message.forEach((item,index) => {
              if(item.count > 0){
                item.evaInfo = {
                  evaNo:{
                    total:100,
                    effect:'dark'
                  },
                  eva:{
                    total:100,
                    effect:'plain'
                  },
                  success:{
                    total:100,
                    type:'RIGHT',
                    effect:'plain'
                  },
                  danger:{
                    total:100,
                    type:'WRONG',
                    effect:'plain'
                  },
                  flaw:{
                    total:100,
                    type:'FLAW',
                    effect:'plain'
                  },
                  isEva:false,
                  searchArr:[]
                }
                this.sceneInfo.push(item)
              }
            });
            this.activeName = this.sceneInfo[0].scene
            // this.sceneInfo = type_res.message
            this.isGetInfo = true
            let options={
              scene_group_id:this.scene_group_id,
              scene_type:this.activeName,
              review_status: []
            }
            review_scene_count_list(options).then(list_res=>{
              this.tabsData = list_res.message
              if(this.objType(list_res.message.show_scene_list) == 'Array'){
                this.tableData = list_res.message.show_scene_list
                this.total = this.tableData.length
              }else{
                this.tableData = []
                this.total = 0
              }
            })
          }
        })
      })

    }).catch(err=>{
      console.log(err)
    })
  },
  methods:{
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    cut_sceneGroup(e) {
      this.total = 0 //空情况切换预设0
      // console.log(e,'e 切换')
      review_scene_type_list({scene_group_id:this.scene_group_id}).then(type_res=>{
        this.tableData=[]
        this.sceneInfo=[]
        type_res.message.forEach((item,index) => {
          if(item.count > 0){
            item.evaInfo = {
              evaNo:{
                total:100,
                effect:'dark'
              },
              eva:{
                total:100,
                effect:'plain'
              },
              success:{
                total:100,
                type:'RIGHT',
                effect:'plain'
              },
              danger:{
                total:100,
                type:'WRONG',
                effect:'plain'
              },
              flaw:{
                total:100,
                type:'FLAW',
                effect:'plain'
              },
              isEva:false,
              searchArr:[]
            }
            this.sceneInfo.push(item)
          }
          // this.sceneInfo = type_res.message
        });
        this.activeName = this.sceneInfo[0].scene
        // this.sceneInfo = type_res.message
        this.isGetInfo = true
        let options={
          scene_group_id:this.scene_group_id,
          scene_type:this.activeName,
          review_status: []
        }
        console.log(options,'optionsoptionsoptions')
        review_scene_count_list(options).then(list_res=>{
          this.tabsData = list_res.message
          if(this.objType(list_res.message.show_scene_list) == 'Array'){
            this.tableData = list_res.message.show_scene_list
            this.total = this.tableData.length
          }else{
            this.tableData = []
            this.total = 0
          }
        })
      })
    },
    handleSizeChange(val) {
      this.pagesize = val
    },
    handleCurrentChange(val) {
      this.currentPage = val
    },
    handleClick(tab, event) {
      let options = new Object
      this.sceneInfo.forEach((item,index)=>{
        if(item.scene == tab.name){
          options.scene_group_id = this.scene_group_id
          options.scene_type = tab.name
          options.review_status = item.evaInfo.searchArr
          review_scene_count_list(options).then(list_res=>{
            this.tabsData = list_res.message
            if(this.objType(list_res.message.show_scene_list) == 'Array'){
              this.tableData = list_res.message.show_scene_list
              this.total = this.tableData.length
            }else{
              this.tableData = []
              this.total = 0
            }
          })
        }
      })
    },
    isClick(item,type,index){
      let options = new Object
      options.scene_group_id = this.scene_group_id
      options.scene_type = this.activeName
      if(type == 'eva'){
        if(this.sceneInfo[index].evaInfo[type].effect == 'plain'){
          this.sceneInfo[index].evaInfo[type].effect = 'dark'
          this.sceneInfo[index].evaInfo['evaNo'].effect = 'plain'
          this.sceneInfo[index].evaInfo['isEva'] = true
          options.review_status = ['RIGHT','WRONG','FLAW']
        }else{
          options.review_status = ['RIGHT','WRONG','FLAW']
        }
      }else if(type == 'evaNo'){
        if(this.sceneInfo[index].evaInfo[type].effect == 'plain'){
          this.sceneInfo[index].evaInfo[type].effect = 'dark'
          this.sceneInfo[index].evaInfo['eva'].effect = 'plain'
          options.review_status = []
        }else{
          options.review_status = []
        }
      }else{
        if(this.sceneInfo[index].evaInfo[type].effect == 'plain'){
          this.sceneInfo[index].evaInfo[type].effect = 'dark'
          this.sceneInfo[index].evaInfo['eva'].effect = 'dark'
          this.sceneInfo[index].evaInfo['evaNo'].effect = 'plain'
          for(let key in this.sceneInfo[index].evaInfo){
            if(key !== type && key !=='isEva' && key !=='eva' && key !=='searchArr'){
              this.sceneInfo[index].evaInfo[key].effect = 'plain'
              this.sceneInfo[index].evaInfo.searchArr.forEach((item,evaindex)=>{
                if(item !== this.sceneInfo[index].evaInfo[key].type){
                  this.sceneInfo[index].evaInfo.searchArr.splice(evaindex,1)
                }
              })
            }
          }
          this.sceneInfo[index].evaInfo.searchArr.push(this.sceneInfo[index].evaInfo[type].type)
          options.review_status = this.sceneInfo[index].evaInfo.searchArr
        }else{
          this.sceneInfo[index].evaInfo[type].effect = 'plain'
          this.sceneInfo[index].evaInfo.searchArr.forEach((item,evaindex)=>{
            if(item == this.sceneInfo[index].evaInfo[type].type){
              this.sceneInfo[index].evaInfo.searchArr.splice(evaindex,1)
              if(this.sceneInfo[index].evaInfo.searchArr.length == 0){
                options.review_status = ['RIGHT','WRONG','FLAW']
              }else{
                options.review_status = this.sceneInfo[index].evaInfo.searchArr
              }
            }
          })
        }
      }
      review_scene_count_list(options).then(list_res=>{
        this.tabsData = list_res.message
        if(this.objType(list_res.message.show_scene_list) == 'Array'){
          this.tableData = list_res.message.show_scene_list
          this.total = this.tableData.length
        }else{
          this.tableData = []
          this.total = 0
        }
      })
    },
    objType(obj) {
      var type = toString.call(obj);
      return type ? type.substring(8,type.length-1) : '';
    },
    openSceneInfoPage(e){
      console.log(e,'e')
      let self = this
      let routeUrl
      if(e.review_status == null){
        let params={
          scene_id:e.scene_id,
          isExamine:'NO'
        }
        routeUrl = self.$router.resolve({
          name:'Detailspage',
          params:{
            id:self.$Base64.encode(JSON.stringify(params))
          }
        })
      }else{
        let params={
          scene_id:e.scene_id,
          isExamine:e.review_status,
        }
        routeUrl = self.$router.resolve({
          name:'Detailspage',
          params:{
            id:self.$Base64.encode(JSON.stringify(params))
          }
        })
      }
      window.open(routeUrl.href, '_blank');
    },
    formatter(thistime, fmt) {
      let $this = new Date(thistime)
      let o = {
        'M+': $this.getMonth() + 1,
        'd+': $this.getDate(),
        'h+': $this.getHours(),
        'm+': $this.getMinutes(),
        's+': $this.getSeconds(),
        'q+': Math.floor(($this.getMonth() + 3) / 3),
        'S': $this.getMilliseconds()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this.getFullYear() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    }
  }
}
</script>

<style lang="scss">
#evaluating{
  padding:10px;
  font-size:14px;
  background-color:rgb(240, 242, 245);
  overflow: auto;
  .el-card__body{
    padding: 10px;
  }
  .tagBox{
    display: flex;
  }
}
</style>
