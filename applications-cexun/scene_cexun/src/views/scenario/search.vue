<template>
  <div id="scenarioSearch" v-if="isRouterAlive">

    <!-- 条件搜索三大部分 Conditions of the search -->
    <div class="search_Conditions">
      <!-- 环境搜索 -->
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>{{$t('sceanrioBank.environment')}}</span>
          <!-- <span>环境搜索</span> -->
        </div>
        <div>
          <div class="scenario_label">
            <!-- 道路 -->
            <label class="search_label">{{$t('sceanrioBank.road')}}:</label>
            <el-input  v-model="searchListParams_ReallyCommitData.environment.road_input" size="mini" :disabled="true">
              <el-button slot="append" icon="el-icon-position"
                @click="openDialog({ code_name: 'Road' }, 'environment')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>

          <div class="scenario_label">
            <!-- 天气 -->
            <label class="search_label">{{$t('sceanrioBank.weather')}}:</label>
            <el-input v-model="searchListParams_ReallyCommitData.environment.weather_input" size="mini" :disabled="true">
              <el-button slot="append" icon="el-icon-position"
                @click="openDialog({ code_name:'Weather' }, 'environment')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>
          <div class="scenario_label">
            <!-- 密度 -->
            <label class="search_label">{{$t('sceanrioBank.density')}}:</label>
            <el-input v-model="searchListParams_ReallyCommitData.environment.density_input" size="mini" :disabled="true">
              <el-button slot="append" icon="el-icon-position"
                @click="openDialog({ code_name:'ObjDensity' }, 'environment')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>
          <div class="scenario_label" v-if='envisShow'>
            <!-- 环境物体位置 -->
            <label class="search_label">{{$t('sceanrioBank.position')}}:</label>
            <el-input  v-model="searchListParams_ReallyCommitData.environment.position_input" size="mini"
              :disabled="true">
              <el-button slot="append" icon="el-icon-position"
                @click="openDialog({ code_name:'carRoads' }, 'environment')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>
        </div>
      </el-card>

      <!-- 物体搜索 -->
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <!-- <span>{{$t('route.scenarioSearch')}}</span> -->
          <span>{{$t('sceanrioBank.object')}}</span>
        </div>
        <div>
          <!-- Main vehicle condition 主车条件 重构代码 -->
          <div class="scenario_label">
            <!-- Obj物体类型 -->
            <label class="search_label">{{$t('sceanrioBank.characteristic')}}:</label>
            <el-input  v-model="searchListParams_ReallyCommitData.object.characteristic_input" size="mini"
              :disabled="true">
              <el-button slot="append" icon="el-icon-position" @click="openDialog({ code_name: 'Object' }, 'object')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>
          <div class="scenario_label">
            <!-- 交互行为 -->
            <label class="search_label">{{$t('sceanrioBank.interactive')}}:</label>
            <el-input  v-model="searchListParams_ReallyCommitData.object.interactive_input" size="mini" :disabled="true">
              <el-button slot="append" icon="el-icon-position"
                @click="openDialog({ code_name: 'MultiObjAction' }, 'object')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>
          <div class="scenario_label">
            <!-- Obj单车行为 -->
            <label class="search_label">{{$t('sceanrioBank.action')}}:</label>
            <el-input  v-model="searchListParams_ReallyCommitData.object.action_input" size="mini" :disabled="true">
              <el-button slot="append" icon="el-icon-position"
                @click="openDialog({ code_name: 'OneObjAction' }, 'object')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>
          <div class="scenario_label">
            <!-- Obj参数 -->
            <label class="search_label">{{$t('sceanrioBank.obj_param')}}:</label>
            <el-input  v-model="searchListParams_ReallyCommitData.object.obj_param_input" size="mini" :disabled="true">
              <el-button slot="append" icon="el-icon-position"
                @click="openDialog({ code_name: 'obj_param' }, 'object')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>
          <div class="scenario_label" v-if='objisShow'>
            <!-- 触发位置 -->
            <label class="search_label">{{$t('sceanrioBank.objectPosition')}}:</label>
            <el-input  v-model="searchListParams_ReallyCommitData.object.position_input" size="mini" :disabled="true">
              <el-button slot="append" icon="el-icon-position"
                @click="openDialog({ code_name: 'carRoads'  }, 'object')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>

        </div>
      </el-card>

      <!-- 主车搜索 -->
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>{{$t('sceanrioBank.ego')}}</span>
        </div>
        <div>
          <!-- Main vehicle condition 主车条件 重构代码 -->
          <div class="scenario_label">
            <!-- EGO单车行为 -->
            <label class="search_label">{{$t('sceanrioBank.egoAction')}}</label>
            <el-input  v-model="searchListParams_ReallyCommitData.ego.action_input" size="mini" :disabled="true">
              <el-button slot="append" icon="el-icon-position"
                @click="openDialog({ code_name: 'OneObjAction' }, 'ego')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>
          <div class="scenario_label">
            <!-- EGO参数 -->
            <label class="search_label">{{$t('sceanrioBank.ego_param')}}:</label>
            <el-input v-model="searchListParams_ReallyCommitData.ego.ego_param_input" size="mini" :disabled="true">
              <el-button slot="append" icon="el-icon-position" @click="openDialog({ code_name: 'ego_param' }, 'ego')">
                {{$t('sceanrioBank.choose')}}</el-button>
            </el-input>
          </div>
        </div>
      </el-card>

      <!-- 日期检索 -->
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>{{$t('new.Time_search')}}</span>
        </div>
        <div>
          <div class="scenario_label">
            <!-- 起始时间 -->
            <label class="search_label">{{ $t('new.startTime') }}:</label>
            <el-date-picker
              v-model="searchListParams_ReallyCommitData.time.start"
              type="datetime"
              :placeholder="$t('new.Please_select_date_and_time')"
              value-format="yyyy-MM-dd HH:mm:ss"
              align="right"
              :picker-options="pickerOptions">
            </el-date-picker>
          </div>
          <div class="scenario_label">
            <!-- 截止时间 -->
            <label class="search_label">{{ $t('new.EndTime') }}:</label>
            <el-date-picker
              v-model="searchListParams_ReallyCommitData.time.end"
              type="datetime"
              :placeholder="$t('new.Please_select_date_and_time')"
              value-format="yyyy-MM-dd HH:mm:ss"
              align="right"
              :picker-options="pickerOptions">
            </el-date-picker>
          </div>
        </div>
      </el-card>

      <!-- 搜索 -->
      <el-card class="box-card">
        <div>
          <!-- <el-button icon="el-icon-folder-add" type="primary" size="mini" @click="openExportModalBox"> </el-button> -->
          <el-button icon="el-icon-folder-add" type="primary" size="mini" @click="searchDataListREload()">
            {{$t('sceanrioBank.search')}}
            <!-- 搜索 -->
          </el-button>
          <el-button icon="el-icon-folder-add" type="primary" size="mini" @click="openExportModalBox">
            {{$t('sceanrioBank.scenarioSetImport')}}</el-button>
        </div>

        <div style="margin:10px 0 0 0;border-top: 1px solid #cccccc;padding-top: 10px;">
          <!-- 加载搜索 -->
          <label>{{$t('sceanrioBank.load_the_search')}}:</label>
          <el-select v-model="simpleInfo_scene_node_id"   size="mini">
            <el-option
              v-for="item in simpleInfoList"
              :key="item.scene_node_id"
              :label="item.display_name"
              :value="item.scene_node_id">
            </el-option>
          </el-select>

          <el-button type="primary" style="margin-left:20px" size="mini" @click="getSceneInfo" :disabled="simpleInfo_scene_node_id !== null?false:true" plain>
            <!-- 加载搜索条件 -->
            {{$t('sceanrioBank.loadingSearch')}}
          </el-button>
          <el-button type="primary" size="mini" @click="saveSearchInfo()" plain>
            <!-- 保存搜索条件 -->
            {{$t('sceanrioBank.saveSearch')}}
          </el-button>
        </div>
        <!-- Operation 场景合集导入 -->
      </el-card>
    </div>

    <!-- 场景列表 -->
    <!-- Scenario List -->
    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span> {{$t('sceanrioBank.sceanrioList')}}</span>
      </div>
      <!-- 搜索结果展示列表 new-->
      <el-table :data="tableData" tooltip-effect="dark" style="width: 100%" :height="tableHeight" :row-key="getRowKeys"
        ref="multipleTable" @selection-change="handleSelectionChange">
        <el-table-column type="selection" :reserve-selection="true" width="45">
        </el-table-column>
        <!-- <el-table-column prop="result_id" label="序号" align="center" width="50">
        </el-table-column> -->
        <el-table-column prop="trip_id" label="TripId" align="center">
        </el-table-column>
        <el-table-column prop="start_times" :label="$t('sceanrioBank.startTime')" align="center" show-overflow-tooltip>
        </el-table-column>
        <el-table-column prop="end_times" :label="$t('sceanrioBank.endTime')" align="center" show-overflow-tooltip>
        </el-table-column>
        <el-table-column prop="duration_s" :label="$t('sceanrioBank.duration_s')" align="center" show-overflow-tooltip>
        </el-table-column>
        <el-table-column prop="ego_drive_distance_m" :label="$t('sceanrioBank.distance_m')" align="center"
          show-overflow-tooltip>
        </el-table-column>
        <!-- 场景类型中文 -->
        <el-table-column prop="scece_type" :label="$t('sceanrioBank.sceanrioType')" v-if='$store.getters.language=="zh"' align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            <!-- 查看详情 -->
            {{ (scope.row.scece_type && scope.row.scece_type.length)?scope.row.scece_type.join(','):'' }}
            <!-- <el-button type="text" size="small">编辑</el-button> -->
          </template>
        </el-table-column>
        <!-- 场景类型英文 -->
        <el-table-column prop="scece_type_en" :label="$t('sceanrioBank.sceanrioType')" v-else align="center" show-overflow-tooltip>
          <template slot-scope="scope">
            <!-- 查看详情 -->
            {{ (scope.row.scece_type_en && scope.row.scece_type_en.length)?scope.row.scece_type_en.join(','):'' }}
            <!-- <el-button type="text" size="small">编辑</el-button> -->
          </template>
        </el-table-column>
        <!-- 操作 -->
        <el-table-column :label="$t('sceanrioBank.operating')" show-overflow-tooltip align="center">
          <template slot-scope="scope">
            <!-- 查看详情 -->
            <el-button @click="openDetail(scope.row)" type="text" size="small">{{$t('sceanrioBank.detail')}}</el-button>
            <!-- <el-button type="text" size="small">编辑</el-button> -->
          </template>
        </el-table-column>
      </el-table>
      <!-- 翻页 -->
      <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
        :page-sizes="[10, 20, 30, 40]" :page-size="pagesize" layout="total, sizes, prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </el-card>

    <!-- EGO Modal BOX -->
    <!-- tree_scene_infos_params_parents 环境、物体、主车搜索  echoCheckedID是当前选中的-回显 tree_scene_infos_params_parents 搜素条件所属大类（环境物体 主车）  tree_scene_infos_params 搜素条件（道路road 天气。。。。）-->
    <SearchDatas :transmit="transmit" @getTransmit="getTransmit" :searchArg="searchArg" v-if="transmit.dialogVisible"
      :tree_scene_infos_params="tree_scene_infos_params" :echoCheckedID="echoCheckedID" @checkedValue="checkedValue"
      :tree_scene_infos_params_parents="tree_scene_infos_params_parents" />

    <!--新版弹窗 -->
    <Dialog :transmit="transmit" :tree_scene_infos_params="tree_scene_infos_params" :echoCheckedID="echoCheckedID"
      :tree_scene_infos_params_parents="tree_scene_infos_params_parents" @checkedValue="checkedValue"
      v-if="transmit.dialogVisiblenew" />
    <!-- 场景合集导入 -->
    <exportScenario :exportTransmit="exportTransmit" @getExportTransmit="getExportTransmit"
      v-if="exportTransmit.dialogVisible" />

    <createCustomSceneVue :createdProps="createdProps" @createCustomSceneOk="createCustomSceneOk" v-if="createdProps.dialogVisible" />
  </div>
</template>

<script>
import SearchDatas from './scenarioSearch/EGO'
import exportScenario from './exportScenario/exportScenario'
import { magna_scene_info_type, search_sce, searchList , simple_info , custom_search_scene_info , created_custom_search_scene } from '@/api/scenario'
import Dialog from './scenarioSearch/dialog'
import createCustomSceneVue from './createCustomScene/createCustomScene.vue'
export default {
  components: { SearchDatas, exportScenario, Dialog , createCustomSceneVue },
	data(){
    return {
      envisShow:true,
      objisShow:true,
      // 场景搜索条件列表 未使用
      // scene_search_conditions: {
      //   environment: {
      //     road: "Road",
      //     weather: "Weather",
      //     density: "ObjDensity",
      //     car_roads: "carRoads"
      //   },
      //   obj_search: {
      //     obj_type: "Object",
      //     multi_obj_act: "MultiObjAction",
      //     one_obj_act: "OneObjAction",
      //     obj_param: "obj_param",
      //     car_roads: "carRoads"
      //   },
      //   ego_search: {
      //     one_obj_act: "OneObjAction",
      //     ego_param: "ego_param"
      //   }
      // },
      pickerOptions: {
          shortcuts: [{
            text: this.$t('new.today'),
            onClick(picker) {
              picker.$emit('pick', new Date());
            }
          }, {
            text: this.$t('new.yesterday'),
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24);
              picker.$emit('pick', date);
            }
          }, {
            text: this.$t('new.A_week_ago'),
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', date);
            }
          }]
        },

      // 搜索弹窗dialog数据 只有code_name 用于多选框获取场景树
      tree_scene_infos_params: {
          //code_name:''Road''
      },
      // old 参数
      searchParams: {

      },
      // 针对展示单独一套数据----搜索参数展示
      searchListParams: {
        "environment": {
          "road": '',
          "weather": '',
          "density": '',
          "position": ''
        },
        "object": {
          "characteristic": '',//'car'
          "interactive": '',
          "action": '',
          "obj_param": '',
          "position": ''
        },
        "ego": {
          "action": '',
          "ego_param": ''
        },
        "time":{
          "start":'',
          "end":'',
        }
      },
      // 针对提交单独一套数据-----搜索参数提交
      searchListParams_ReallyCommitData: {
        "environment": {
          "road": [],
          "weather": [],
          "density": [],
          "position": []
        },
        "object": {
          "characteristic": [],//需要传‘car’这种
          "interactive": [],
          "action": [],
          "obj_param": [],
          "position": []
        },
        "ego": {
          "action": [],
          "ego_param": []
        },
        "time":{
          "start":null,
          "end":null,
        }
      },
      createdProps:{
        dialogVisible:false
      },
      // 多选 回显
      echoCheckedID: [],
      characteristic_echoCheckedID:[],//针对回显 物体类型特殊处理
			options: [{
				type:'CutIn'
			},{
				type:'CarFollowing'
			},{
				type:'CutOut'
			}],
			pagesize:10,//每页显示
      total:0, //总数
      tableHeight: window.innerHeight-34-50-20-224-10-32-42,
      currentPage: 1, //当前页
      offset: 0,//偏移量
      searchParamsChange:'false',//搜索条件改变触发重置状态
      EgoInput:'',
      ObjInput:'',
			input:'',
			value:'CutIn',
      tableData: [],//场景搜索列表
      // 给弹窗的传值
			transmit:{
        dialogVisible: false,
        dialogVisiblenew: false,
        params:{
          sce_node_type: "StatusE",
          // sce_node_name: this.transmit.type,
          ego: [],
          obj: [
            {
              column: "平均值",
              cond: "0-100",
              display_name_cn: "加速度",
              display_name: "acc",
              param: "acc",
              search: "OBJ",
              stat: "avg_chg_rate"
            },
            {
              column: "平均值",
              cond: "0-1000",
              display_name_cn: "距离(cm)",
              display_name: "distance",
              param: "distance",
              search: "OBJ",
              stat: "avg_value"
            }
          ]
        }
      },
      searchArg: {
        obj: [],
        ego:[]
      },
      // 场景集合导入
			exportTransmit:{
				dialogVisible: false,
				scene_info:[]
			},
			isRouterAlive:true,
      transmitsearch:{
        sce_node_type: '',
        sce_node_name: '',
        ego: [],
        obj: []
      },
      simpleInfoList:[],
      simpleInfo_scene_node_id:null
		}
	},
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
  watch:{
    lang(newVal){
      this.getTransmit()
    }
  },
  created() {
    // 获取场景搜索条件列表
    let WEB_CONFIGURE = JSON.parse(sessionStorage.getItem('WEB_CONFIGURE'))
    this.envisShow = WEB_CONFIGURE.configurePermissions.functions[2].visible;
    this.objisShow = WEB_CONFIGURE.configurePermissions.functions[2].visible;
    this.transmit.type=this.value
    let params ={
      sce_node_type: "StatusE",
      sce_node_name: this.transmit.type,
      ego: [],
      obj: [
        {
          column: "平均值",
          cond: "0-100",
          display_name_cn: "加速度",
          display_name: "acc",
          param: "acc",
          search: "OBJ",
          stat: "avg_chg_rate"
        },
        {
          column: "最大值",
          cond: "30-50",
          display_name_cn: "加速度",
          display_name: "acc",
          param: "acc",
          search: "OBJ",
          stat: "max_value"
        }
      ]
    }
    this.getsimple_info()
    Date.prototype.Format = function (fmt) {
      var o = {
        "M+": this.getMonth() + 1, // 月份
        "d+": this.getDate(), // 日
        "h+": this.getHours(), // 小时
        "m+": this.getMinutes(), // 分
        "s+": this.getSeconds(), // 秒
        "q+": Math.floor((this.getMonth() + 3) / 3), // 季度
        "S": this.getMilliseconds() // 毫秒
      };
      if (/(y+)/.test(fmt))
        fmt = fmt.replace(RegExp.$1, (this.getFullYear() + ""));
      for (var k in o)
        if (new RegExp("(" + k + ")").test(fmt)) fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
      return fmt;
    }
  },
	mounted(){
    magna_scene_info_type().then((res)=>{
      this.options = res.message
    }).catch(err=>{
      console.log(err)
    })
	},
  methods: {
    recursionsearchInfo(obj){
      let isNull = []
      for(let item in obj){
        if(obj[item] !== null){
          if(obj[item].length > 0){
            isNull.push(true)
          }
        }
      }
      if(isNull.length > 0){
        return true
      }
    },
    createCustomSceneOk(){
      this.getsimple_info()
    },
    getsimple_info(){
      simple_info().then(res=>{
        this.simpleInfoList = res.results
      }).catch(err=>{
        console.log(err,'err')
      })
    },
    getSceneInfo(){
      if(this.simpleInfo_scene_node_id !== null){
        custom_search_scene_info(this.simpleInfo_scene_node_id).then(res=>{
          this.searchListParams_ReallyCommitData = res.search_condition
          this.$message({
            message: '成功获取搜索信息',
            type: 'success'
          });
        }).catch(err=>{
          console.log(err,'err')
        })
      }
    },
    async saveSearchInfo(){
      let isNull = []
      for(let item in this.searchListParams_ReallyCommitData){
        if(await this.recursionsearchInfo(this.searchListParams_ReallyCommitData[item])){
          isNull.push(this.recursionsearchInfo(this.searchListParams_ReallyCommitData[item]))
        }
      }
      if(isNull.length > 0){
        this.createdProps.search_condition = this.searchListParams_ReallyCommitData
        this.createdProps.dialogVisible = true
      }else{
        this.$confirm(this.$t('sceanrioBank.You_have_not_filled_in_the_search_criteria'), this.$t('sceanrioBank.tips'), {
          confirmButtonText: '确定',
          type: 'warning',
          showCancelButton:false
        })
      }
    },
    searchDataListREload() {
      this.currentPage = 1;
      this.searchDataList()
    },
    // 组件内传出dialog的选中值，对这些值进行转换，用于符合请求参数的要求
    checkedValue(id, name, from, parents, checkValue) {
      if (this.$store.getters.language =='en') {
        name = checkValue
      }
      //搜搜请求的参数与获取的不一致 需要调整处理 增加了value拿选项英文名 checkvalue

      console.log('id=', id, 'name=', name, 'from=', from, 'parents=', parents, 'checkValue=', checkValue, '组件内传出来的选中checkedValue--------------------');
      // 针对 obj和ego 沿用旧弹窗的兼容 单独的回显
      if (from == 'ego_param' && parents == 'ego') { //主车搜索ego参数 //from= ego_param parents= ego debug
        if (id&&id.length) {
          this.searchArg.ego = []
        }

        this.searchArg.ego = id
      } else if (from == 'obj_param' && parents == 'object') {//from= obj_param parents= object
        if (id && id.length) {
          this.searchArg.obj = []
        }

        this.searchArg.obj = id
      }
      // 以上为


      // 区分三种   // 以下为整体处理页面获取值和请求参数的差异 对不符合请求值的数据进行转换
      if (parents == 'ego') { //ego搜索

        if (from == "OneObjAction" && parents == 'ego') {//主车搜索 EGO单车行为 特殊处理

          this.searchListParams.ego.action = name.toString(); //输入框展示输入内容
          this.searchListParams_ReallyCommitData.ego.action_input = name.toString();
          this.searchListParams_ReallyCommitData.ego.action = id; //实际数据内容
          return
          // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].action
        } else if (from == "ego_param" && parents == 'ego') {//主车搜索 EGO参数 特殊处理

          let allname = [];
          id.map((item, i) => {
            if (this.$store.getters.language =='en') {
              allname.push(item.id + ':' + item.value)
            }else{
              allname.push(item.allname + ':' + item.value)
            }

          })
          this.searchListParams.ego.ego_param = allname.toString(); //输入框展示输入内容


          // this.searchListParams.ego.ego_param = name.toString(); //输入框展示输入内容 特殊化处理
          this.searchListParams_ReallyCommitData.ego.ego_param_input = allname.toString(); //实际数据内容
          this.searchListParams_ReallyCommitData.ego.ego_param = id; //实际数据内容
          return
          // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].action
        }

        return
      } else if (parents == 'environment') { //环境搜索

        if (from == "ObjDensity") {//环境搜索密度
          from = 'density'
        }
        this.searchListParams[parents][from.toLowerCase()] = name.toString(); //输入框展示输入内容
        this.searchListParams_ReallyCommitData[parents][from.toLowerCase()+'_input'] = name.toString()
        this.searchListParams_ReallyCommitData[parents][from.toLowerCase()] = id; //实际数据内容
        console.log(this.searchListParams_ReallyCommitData,'this.searchListParams_ReallyCommitData')
        this.searchParamsChange = true

        return
      } else if (parents == 'object') { //物体搜索

        if (from == "Object" && parents == 'object') {//物体搜索 1、OBJ物体类型  characteristic
          // from = 'characteristic'
          this.searchListParams[parents].characteristic = name.toString(); //输入框展示输入内容
          // 特殊处理 物体搜索 OBJ物体类型  characteristic 与其他id不同 请求值为 英文名checkValue
          this.searchListParams_ReallyCommitData[parents].characteristic_input = name.toString();
          this.searchListParams_ReallyCommitData[parents].characteristic = checkValue; //实际数据内容
          this.searchParamsChange = true

          // 特殊处理物体搜索 OBJ物体类型回显
          this.characteristic_echoCheckedID = id
          return
          // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].characteristic
        } else if (from == "MultiObjAction") {//物体搜索 2.交互行为
          from = 'interactive'
          this.searchListParams.object.interactive = name.toString(); //输入框展示输入内容
          this.searchListParams_ReallyCommitData.object.interactive_input = name.toString();
          this.searchListParams_ReallyCommitData.object.interactive = id; //实际数据内容
          this.searchParamsChange = true
          return
          // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].interactive
        } else if (from == "OneObjAction" && parents == 'object') {//物体搜索 3、Obj单车行为
          from = 'action'
          this.searchListParams.object.action = name.toString(); //输入框展示输入内容
          this.searchListParams_ReallyCommitData.object.action_input = name.toString();
          this.searchListParams_ReallyCommitData.object.action = id; //实际数据内容
          this.searchParamsChange = true
          return
          // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].action
        } else if (from == "obj_param" && parents == 'object') {//物体搜索 4、Obj参数 特殊处理增加中文前缀----allname
          // from = 'obj_param'
          let allname=[];
          id.map((item, i) => {
            allname.push(item.allname + '' + item.value)
          })
          this.searchListParams.object.obj_param = allname.toString(); //输入框展示输入内容
          this.searchListParams_ReallyCommitData.object.obj_param_input = allname.toString();
          this.searchListParams_ReallyCommitData.object.obj_param = id; //实际数据内容
          this.searchParamsChange = true
          return
          // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].action
        } else if (from == "carRoads") {//物体搜索 触发位置 暂时无
          return
          from = 'position'
          this.searchListParams.object.position = name.toString(); //输入框展示输入内容
          this.searchListParams_ReallyCommitData.object.position = id; //实际数据内容
          this.searchParamsChange = true

          // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].position
        }
        // this.searchListParams[parents][from.toLowerCase()] = name.toString(); //输入框展示输入内容
        // this.searchListParams_ReallyCommitData[parents][from.toLowerCase()] = id; //实际数据内容
        // this.searchParamsChange = true
        return
      }

      // this.currentPage = 1
      // this.currentPage = currentPage
      // this.offset = (currentPage - 1) * this.pagesize
    },
    // 列表详情
    openDetail(row) {
      console.log(row);

      let self = this
      let routeUrl = self.$router.resolve({
        name: 'scenarioSearchResultDetail',//修改场景搜索结果详情页路由地址
        params: {
          // id: self.$Base64.encode(JSON.stringify(params))
          id: self.$Base64.encode(JSON.stringify(row))
        }
      })
      window.open(routeUrl.href, '_blank');

    },

    // 场景搜索
    searchDataList() {
      // console.log('场景----清空选择');
      this.toggleSelection()
      this.exportTransmit.scene_info = [] //场景搜索情况搜索列表选中
      if (this.searchParamsChange) { //是否参数修改
        this.currentPage = 1
        this.searchParamsChange = false
      }
      let data = this.searchListParams_ReallyCommitData
      let limit = this.pagesize
      let offset = (this.currentPage - 1) * this.pagesize //当前页
      // 获取场景搜索条件列表
      searchList(data, limit, offset).then(res => {
        if (res && res.data && res.data.length) {
          res.data.map((item, i) => {
            item.duration_s = this.keepTwoDecimalFull(item.duration_s)// 时长里程保留两位小数
            item.ego_drive_distance_m = this.keepTwoDecimalFull(item.ego_drive_distance_m)  //里程两位小数
          })
        }
        console.log(res, '搜索数据');
        this.tableData = res.data
        if (res.offset <= 1) {
          this.$message({
            message: `查询到${res.total}条数据`,
            type: 'success'
          });
        }

        this.total = res.total;
        this.offset = res.offset
        this.pagesize = res.limit;
      }).catch(err => {
        console.log(err);
        this.$message({
          message: err,
          type: 'warning'
        });
      })

    },
    // 清除
    toggleSelection(rows) {
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },

    // new code 打开选择框 勾选场景树
    openDialog(code_name, code_name_parents) {

      // 通过组件传值
      this.tree_scene_infos_params = code_name; //请求参数
      // 通过组件传值 用来选定后 处理来源
      this.tree_scene_infos_params_parents = code_name_parents; //请求参数所属大类别 （环境搜索，物体搜索，主车搜索）

      // dialog回显相关
      if (code_name.code_name == "ObjDensity") {//环境搜索密度density
        this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].density
      } else if (code_name.code_name == "Object") {//物体搜索 OBJ物体类型characteristic
        //
        // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].characteristic
        this.echoCheckedID = this.characteristic_echoCheckedID
      } else if (code_name.code_name == "MultiObjAction") {//物体搜索 交互行为interactive
        this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].interactive
      } else if (code_name.code_name == "OneObjAction") {//物体搜索 Obj单车行为action
        this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].action
      } else if (code_name.code_name == "carRoads") {//物体搜索 触发位置position
        this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].position
      } else if (code_name.code_name == "OneObjAction") {//主车搜索 EGO单车行为action
        this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].action
      } else {//默认
        this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents][code_name.code_name.toLowerCase()] || []//获取当前选中的ID
      }


      if (code_name.code_name == "obj_param") { //物体搜索-obj参数 特殊处理，保留原弹出框
        //打开 dialog------------
        //老版弹窗
        this.openSearchDatas('OBJ')

        return
      } else if (code_name.code_name == "ego_param") { //主车搜索-obj参数 特殊处理，保留原弹出框
        //打开 dialog------------
        //老版弹窗
        this.openSearchDatas('EGO')
        return
      }

      this.transmit.dialogVisiblenew = true //打开新dialog 通用树选择
    },


    handleSizeChange(size) {
      console.log(`每页 ${size} 条`);
      this.pagesize = size
      // this.getFIleList()
      this.searchDataList()
    },
    handleCurrentChange(currentPage) {
      console.log(`当前页: ${currentPage}`);
      this.currentPage = currentPage
      this.offset = (currentPage - 1) * this.pagesize
      // this.getFIleList()
      this.searchDataList()
    },
    handleSelectionChange(val) {
      console.log('选中', val);
      this.exportTransmit.scene_info = val;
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
    },
    getTransmit() {
      return
    },
    // 重构dialog

    openDialogold(el) {


      // if (this.value == '') {
      //   this.$message({
      //     message: this.$t('sceanrioBank.messagetype'),
      //     type: 'warning'
      //   });
      // } else {
      //   this.transmit.search = el;
      //   this.transmit.dialogVisible = true
      // }
    },
    // 打开旧版弹窗
    openSearchDatas(el) {
      console.log(this.value,'this.value')
      if (this.value == '') {
        this.$message({
          message: this.$t('sceanrioBank.messagetype'),
          type: 'warning'
        });
      } else {
        this.transmit.search = el;
        this.transmit.dialogVisible = true
      }
    },
    getExportTransmit(val) {
      if (val == 1) {
        this.exportTransmit.dialogVisible = false
        this.value = 'CutIn'
        // this.tableData = []
        // this.total = 0
        //this.exportTransmit.scene_info = []
        // this.reload()
      }
    },
    // 打开场景集合导入
    openExportModalBox() {
      if (this.exportTransmit.scene_info.length > 0) {
        this.exportTransmit.dialogVisible = true
      } else {
        this.$message({
          message: this.$t('sceanrioBank.messageImport'),
          type: 'warning'
        });
      }
    },
    searchscenario(el) {
      this.transmit.type = el;
      this.transmit.params.sce_node_name = el;
      let search = ''
      if (this.transmit.params.ego.length !== 0) {
        search = 'EGO'
      } else {
        search = 'OBJ'
      }

      search_sce(this.transmit.params).then(res => {
        this.getTransmit(res.message, search)
      }).catch(err => {
        console.log(err)
      })
    },
    getRowKeys(row) {
      return row.main_node_id
    },
    // reload() {
    //   this.isRouterAlive = false
    //   this.$nextTick(function () {
    //     this.isRouterAlive = true
    //   })
    // },

    // 保留两位小数 补0  四舍五入保留2位小数
    keepTwoDecimalFull(num) {
      var result = parseFloat(num);
      if (isNaN(result)) {
        alert('传递参数错误，请检查！');
        return false;
      }
      result = Math.round(num * 100) / 100;
      var s_x = result.toString(); //将数字转换为字符串

      var pos_decimal = s_x.indexOf('.'); //小数点的索引值


      // 当整数时，pos_decimal=-1 自动补0
      if (pos_decimal < 0) {
        pos_decimal = s_x.length;
        s_x += '.';
      }

      // 当数字的长度< 小数点索引+2时，补0
      while (s_x.length <= pos_decimal + 2) {
        s_x += '0';
      }
      return s_x;
    }
  }
}
</script>

<style lang="scss">
#scenarioSearch{
  width: 100%;
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);

	.scenario_label{
		padding-bottom: 10px ;
		.search_label{
			display: inline-block;
			width: 120px!important;
			font-size: 14px;
			text-align: right;
		}
		.el-input{
			width: 650px!important;
		}
	}
  .cell {
    font-size: 13px;
  }

  .el-table th,
  .el-table td {
    padding: 9px 0;
  }

  .el-card__header {
    padding: 10px 20px;
  }

  body .el-table th.gutter {
    display: table-cell !important;
  }
}

// el-card
.el-card {
  margin: 10px 0px;
}
</style>
