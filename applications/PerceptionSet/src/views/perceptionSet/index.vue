<template>
  <div id="collectionTrip">
    <el-card class="box-card">
        <div slot="header" class="clearfix">
            <!-- <span>查询感知集合</span> -->






            <span>{{$t('aware.QueryAwareSet')}}</span>
        </div>
        <div>
          <el-form :inline="true" :model="formInline" class="demo-form-inline"  size="mini">
              <el-form-item :label="$t('aware.groupID')">
                <el-input v-model.trim="formInline.id"  @change="watchformInline('id')"></el-input>
              </el-form-item>
              <el-form-item :label="$t('aware.groupName')">
                <el-input v-model.trim="formInline.set_name" @change="watchformInline('set_name')"></el-input>
              </el-form-item>
              <el-form-item  :label="$t('aware.use')">
                <el-select v-model="formInline.purpose" :clearable="true" @clear="delete formInline.purpose">
                  <el-option v-for="(item,index) in set_purposeList" :key="index" :label="lang == 'zh'?item.cn_name:item.name" :value="item.name"></el-option>
                </el-select>
              </el-form-item>
              <br/>
              <el-form-item  :label="$t('aware.AlgorithmType')">
                <el-select v-model="formInline.algorithm"  :clearable="true" @clear="delete formInline.algorithm">
                  <el-option v-for="(item,index) in set_algorithmList" :key="index" :label="item.name" :value="item.name"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item  :label="$t('aware.Scenario_type')" v-if="$store.getters.language === 'zh'">
                <el-input v-model.trim="formInline.names" disabled  style="width:420px">
                  <el-button slot="append" icon="el-icon-search" @click="selectScene('scenario')"></el-button>
                </el-input>
              </el-form-item>
              <el-form-item  :label="$t('aware.Scenario_type')"  v-if="$store.getters.language === 'en'">
                <el-input v-model.trim="formInline.code_name" disabled  style="width:420px">
                  <el-button slot="append" icon="el-icon-search" @click="selectScene('scenario')"></el-button>
                </el-input>
              </el-form-item>
              <br/>
              <el-form-item  :label="$t('sceanrioBank.ObjectType')">
                <el-input v-model.trim="formInline.objectNames" disabled  style="width:420px">
                  <el-button slot="append" icon="el-icon-search" @click="selectScene('object')"></el-button>
                </el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="onSubmit">{{$t('aware.query')}}</el-button>
              </el-form-item>
          </el-form>
        </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px">
        <div slot="header" class="clearfix">
            <!-- <span>感知集合列表</span> -->
            <span>{{$t('aware.ListOfPerceptualSets')}}</span>
        </div>
        <div>
          <div style="margin-bottom:5px">
            <el-button size="mini" type="success" @click="addTrip">{{$t('aware.add')}}</el-button>
            <el-button size="mini" type="danger" plain @click="removePs">{{$t('aware.delete')}}</el-button>
            <el-button type="success" @click="openExportPerceptionSet" size="mini">{{$t('aware.Export_perception_set')}}</el-button>
          </div>
          <el-table
            ref="multipleTable"
            :data="tableData"
            tooltip-effect="dark"
            style="width: 100%"
            :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
            :height="tableHeight"
            @selection-change="handleSelectionChange">
            <el-table-column
              type="selection"
              fixed="left"
              header-align="center"
              align="center"
              width="55">
            </el-table-column>
            <el-table-column
               :label="$t('aware. groupID')"
              fixed="left"
              header-align="center"
              align="center"
              show-overflow-tooltip
              width="120">
              <template slot-scope="scope">
                <el-button type="text" @click="toPsInfo(scope.row.id)">{{ scope.row.id }}</el-button>
              </template>
            </el-table-column>
            <el-table-column
              prop="set_name"
              header-align="center"
              align="center"
              show-overflow-tooltip
               :label="$t('aware. groupName')"
              width="150">
            </el-table-column>
            <el-table-column
              prop="purpose"
              header-align="center"
              align="center"
              show-overflow-tooltip
               :label="$t('aware. use')"
              width="150">
              <template slot-scope="scope">
                <span v-if="scope.row.purpose == 'train'">
                  <!-- 训练 -->
                  {{$t('aware.train')}}
                </span>
                <span v-if="scope.row.purpose == 'test'">
                  <!-- 测试 -->
                  {{$t('aware.test')}}
                </span>
                <!-- <el-button type="text">{{ scope.row.id }}</el-button> -->
              </template>
            </el-table-column>
            <el-table-column
              prop="algorithm"
              header-align="center"
              align="center"
              show-overflow-tooltip
               :label="$t('aware. AlgorithmType')"
              width="150">
            </el-table-column>
            <el-table-column
              prop="frames"
              header-align="center"
              align="center"
              :label="$t('aware. frames')"
              show-overflow-tooltip
              width="150">
            </el-table-column>
            <el-table-column
              prop="duration_s"
              header-align="center"
              align="center"
              :label="$t('aware. duration')"
              show-overflow-tooltip
              width="150">
              <template slot-scope="scope">
                {{ getSFM(scope.row.duration_s,'H:i:s') }}
              </template>
            </el-table-column>
            <el-table-column
              header-align="center"
              align="center"
              :label="$t('aware.label_content')"
              >
              <template slot-scope="scope">
                <!-- {{ scope.row.scene_tree_ids }} -->
                <span v-for="(item,index) in scope.row.label_content_ids" :key="index">
                  {{lang == 'zh'?item.name:item.code_name}}
                  <span v-if="index !== scope.row.label_content_ids.length-1">,</span>
                </span>
              </template>
            </el-table-column>
            <el-table-column
              header-align="center"
              align="center"
              :label="$t('aware.Scenario_type')">
              <template slot-scope="scope">
                <!-- {{ scope.row.scene_tree_ids }} -->
                <span v-for="(item,index) in scope.row.scene_tree_ids" :key="index">
                  {{lang=="zh"?item.name:item.code_name}}
                  <span v-if="index !== scope.row.scene_tree_ids.length-1">,</span>
                </span>
              </template>
            </el-table-column>
            <el-table-column
              header-align="center"
              align="center"
              :label="$t('sceanrioBank.ObjectType')">
              <template slot-scope="scope">
                <!-- {{ scope.row.scene_tree_ids }} -->
                <span v-for="(item,index) in scope.row.object_scene_tree_ids" :key="index">
                  {{lang=="zh"?item.name:item.code_name}}
                  <span v-if="index !== scope.row.object_scene_tree_ids.length-1">,</span>
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="update_time"
              header-align="center"
              align="center"
              show-overflow-tooltip
              :label="$t('aware. LastUpdatedDate')"
              v-if="isShow"
              width="200">
            </el-table-column>
          </el-table>
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :page-sizes="[50]"
            :page-size="limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total">
          </el-pagination>
        </div>
    </el-card>
    <addPsVue :addPsProp="addPsProp" @Destroyframe="Destroyframe" v-if="addPsProp.dialogVisible"></addPsVue>
    <sceneTree :sceneTreeProps="sceneTreeProps" @setSceneIds="setSceneIds" v-if="sceneTreeProps.dialogVisible"></sceneTree>
    <exportPerceptionSet :exportPerceptionSetProps="exportPerceptionSetProps" v-if="exportPerceptionSetProps.dialogVisible"></exportPerceptionSet>
  </div>
</template>

<script>
import { ps_list , set_purpose , set_algorithm , batch_ps } from '@/api/PerceptionSet'
import addPsVue from './addPs.vue'
import sceneTree from './senceTree.vue'
import exportPerceptionSet from './exportPerceptionSet.vue'
export default {
  components:{ addPsVue , sceneTree , exportPerceptionSet },
  data(){
    return{
      exportPerceptionSetProps:{
        dialogVisible:false,
        type:'set',
        ids:[]
      },
      addPsProp:{
        dialogVisible:false
      },
      sceneTreeProps:{
          dialogVisible:false
      },
      limit:50,
      total:null,
      formInline: {
        limit: 50,
        offset: 0
      },
      tableData: [],
      multipleSelection: [],
      currentPage: 1,
      tableHeight:44 * 13,
      set_purposeList:[],
      set_algorithmList:[],
      DeviceCombinationList:[],
      isShow:true
    }
  },
  computed: {
    webConfigure() {
      return this.$store.getters.webConfigure
    },
    lang() {
      return this.$store.getters.language
    },
  },
  watch:{
    formInline:{
      handler:function(val){

      },
      deep:true
    }
  },
  created(){
    this.getPsList()
    set_purpose().then(res=>{
      res.results.forEach((item,index)=>{
        if(item.name == 'train'){
          item.cn_name = '训练'
        }else if(item.name == 'test'){
          item.cn_name = '测试'
        }
      })
      this.set_purposeList = res.results
    })
    set_algorithm().then(res=>{
      this.set_algorithmList = res.results
    })
    // getParticipant().then(res=>{
    //   this.Participant = res.message
    // })
    // getVehicle().then(res=>{
    //   this.Vehicle = res.message
    // })
    // getArea().then(res=>{
    //   this.Area = res.message
    // })
    // getDeviceCombinationList().then(res=>{
    //   this.DeviceCombinationList = res.message
    // })
  },
  mounted(){

  },
  methods: {
    openExportPerceptionSet(){
      if(this.exportPerceptionSetProps.ids.length > 0){
        this.exportPerceptionSetProps.dialogVisible = true
        this.exportPerceptionSetProps.type = 'set'
      }else{
        this.$confirm(this.$t('aware.Export_perception_set_tips'), this.$t('aware.Tips'), {
          confirmButtonText: this.$t('aware.confirm'),
          showCancelButton:false,
          type: 'warning'
        })
      }
    },
    selectScene(type){
      this.sceneTreeProps.type = type
      if(type == 'scenario'){
        this.sceneTreeProps.ids = this.formInline.tags
      }else{
        this.sceneTreeProps.ids = this.formInline.object_scene_tree_ids
      }
      this.sceneTreeProps.dialogVisible = true
    },
    setSceneIds(ids,names,type,code_name){
      if(type == 'scenario'){
        this.formInline.tags = ids
        this.formInline.names = names
        this.formInline.code_name = code_name
      }else{
        this.formInline.object_scene_tree_ids = ids
        this.formInline.objectNames = names
        this.formInline.object_code_name = code_name
      }
    },
    watchformInline(v){
      if(this.formInline[v].length == 0){
        delete this.formInline[v]
      }
    },
    getSFM(seconds, dateFormat = 'H:i:s') {
      var obj = {};
      obj.H = Number.parseInt(seconds / 3600);
      obj.i = Number.parseInt((seconds - obj.H * 3600) / 60);
      obj.s = Number.parseInt(seconds - obj.H * 3600 - obj.i * 60);
      if (obj.H < 10) {
        obj.H = '0' + obj.H;
      }
      if (obj.i < 10) {
        obj.i = '0' + obj.i;
      }
      if (obj.s < 10) {
        obj.s = '0' + obj.s;
      }

      // 3.解析
      var rs = dateFormat.replace('H', obj.H).replace('i', obj.i).replace('s', obj.s);
      return rs;
    },
    Destroyframe(Boolean){
      this.addPsProp.dialogVisible = false
      if(Boolean){
        this.getPsList()
      }
    },
    getPsList(arg){
      if(arg == 'search'){
        this.formInline.limit = this.limit;
        this.formInline.offset = 0;
      }else{
        this.formInline.limit = this.limit;
        this.formInline.offset = (this.currentPage - 1) * this.limit;
      }
      ps_list(this.formInline).then(res=>{
        this.tableData = res.results
        this.total = res.total
      }).catch(err=>{
        if(err.error_message.indexOf('Enter a number.') == -1){
          this.$message({
            message: this.$t('aware.query_error'),
            type: 'warning'
          });
        }else{
          this.$message({
            message: this.$t('aware.perception_ID_input_format_error'),
            type: 'warning'
          });
        }
      })
    },
    removePs(){
      if(this.multipleSelection.length !==0){
        let params={
          ids:[]
        }
        this.multipleSelection.forEach((item,index)=>{
          params.ids.push(item.id)
        })
        this.$confirm(`${ this.$t('aware.deleteSetInfo') }${ this.$t('aware.Do_you_want_to_continue') }`, this.$t('aware.Tips'), {
          confirmButtonText: this.$t('aware.confirm'),
          cancelButtonText: this.$t('aware.Cancel'),
          type: 'warning'
        }).then(() => {
          batch_ps(params).then(res=>{
            this.$message({
              type: 'success',
              message: this.$t('aware.Deletion_succeeded')
            });
            this.getPsList()
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: this.$t('aware.Cancel_deletion')
          });
        });
      }else{
        this.$confirm(this.$t('aware.delete_perception_set_tips'), this.$t('aware.Tips'), {
          confirmButtonText: this.$t('aware.confirm'),
          showCancelButton:false,
          type: 'info'
        })
      }

    },
    addTrip(){
      this.addPsProp.dialogVisible = true
    },
    toPsInfo(id){
      this.$router.push({name:'perceptionDetail',params:{id:id}})
    },
    // seeInfo(row){
    //   this.$router.push({name:'collectionTrip_info',params:{id:row.trip_id}})
    // },
    onSubmit() {
      this.getPsList('search')
    },
    toggleSelection(rows) {
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
      let ids = []
      this.multipleSelection.forEach(item=>{
        ids.push(item.id)
      })
      this.exportPerceptionSetProps.ids = ids
    },
    handleSizeChange(val) {
      this.tableHeight = 44 * (val+3)
      this.limit = val
      this.getPsList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getPsList()
    }
  }
}
</script>

<style lang="scss">
#collectionTrip{
  width: 100%;
  max-height: calc(100vh - 84px);
  overflow: auto;
  padding: 10px;
  .el-form-item{
    margin-right: 25px!important;
  }
}
</style>
