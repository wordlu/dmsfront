<template>
  <div id="editCustomScene">
    <el-dialog
      title="编辑用户自定义场景搜索"
      :visible.sync="editCustomSceneProps.dialogVisible"
      top="10px"
      width="45%"
      :before-close="handleClose">
      <div>
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="场景名称" prop="sceneName">
            <el-input v-model="ruleForm.sceneName" size="mini"></el-input>
          </el-form-item>
          <div style="margin-left:20px">
            <el-checkbox v-model="checked">将每次挖掘结果自动添加到场景组</el-checkbox>
            <el-select v-model="ruleForm.sceneGroupId" placeholder="请选择场景组" size="mini" :disabled="!checked" style="margin-left:15px">
              <el-option
                v-for="item in groupList"
                :key="item.id"
                :label="item.groupName"
                :value="item.id">
              </el-option>
            </el-select>
          </div>
          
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
                <el-input  v-model="searchListParams.environment.road" size="mini" :disabled="true">
                  <el-button slot="append" icon="el-icon-position"
                    @click="openDialog({ code_name: 'Road' }, 'environment')">
                    {{$t('sceanrioBank.choose')}}</el-button>
                </el-input>
              </div>

              <div class="scenario_label">
                <!-- 天气 -->
                <label class="search_label">{{$t('sceanrioBank.weather')}}:</label>
                <el-input v-model="searchListParams.environment.weather" size="mini" :disabled="true">
                  <el-button slot="append" icon="el-icon-position"
                    @click="openDialog({ code_name:'Weather' }, 'environment')">
                    {{$t('sceanrioBank.choose')}}</el-button>
                </el-input>
              </div>
              <div class="scenario_label">
                <!-- 密度 -->
                <label class="search_label">{{$t('sceanrioBank.density')}}:</label>
                <el-input v-model="searchListParams.environment.density" size="mini" :disabled="true">
                  <el-button slot="append" icon="el-icon-position"
                    @click="openDialog({ code_name:'ObjDensity' }, 'environment')">
                    {{$t('sceanrioBank.choose')}}</el-button>
                </el-input>
              </div>
              <div class="scenario_label" v-if='envisShow'>
                <!-- 环境物体位置 -->
                <label class="search_label">{{$t('sceanrioBank.position')}}:</label>
                <el-input  v-model="searchListParams.environment.position" size="mini"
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
                <el-input  v-model="searchListParams.object.characteristic" size="mini"
                  :disabled="true">
                  <el-button slot="append" icon="el-icon-position" @click="openDialog({ code_name: 'Object' }, 'object')">
                    {{$t('sceanrioBank.choose')}}</el-button>
                </el-input>
              </div>
              <div class="scenario_label">
                <!-- 交互行为 -->
                <label class="search_label">{{$t('sceanrioBank.interactive')}}:</label>
                <el-input  v-model="searchListParams.object.interactive" size="mini" :disabled="true">
                  <el-button slot="append" icon="el-icon-position"
                    @click="openDialog({ code_name: 'MultiObjAction' }, 'object')">
                    {{$t('sceanrioBank.choose')}}</el-button>
                </el-input>
              </div>
              <div class="scenario_label">
                <!-- Obj单车行为 -->
                <label class="search_label">{{$t('sceanrioBank.action')}}:</label>
                <el-input  v-model="searchListParams.object.action" size="mini" :disabled="true">
                  <el-button slot="append" icon="el-icon-position"
                    @click="openDialog({ code_name: 'OneObjAction' }, 'object')">
                    {{$t('sceanrioBank.choose')}}</el-button>
                </el-input>
              </div>
              <div class="scenario_label">
                <!-- Obj参数 -->
                <label class="search_label">{{$t('sceanrioBank.obj_param')}}:</label>
                <el-input  v-model="searchListParams.object.obj_param" size="mini" :disabled="true">
                  <el-button slot="append" icon="el-icon-position"
                    @click="openDialog({ code_name: 'obj_param' }, 'object')">
                    {{$t('sceanrioBank.choose')}}</el-button>
                </el-input>
              </div>
              <div class="scenario_label" v-if='objisShow'>
                <!-- 触发位置 -->
                <label class="search_label">{{$t('sceanrioBank.objectPosition')}}:</label>
                <el-input  v-model="searchListParams.object.position" size="mini" :disabled="true">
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
                <el-input  v-model="searchListParams.ego.action" size="mini" :disabled="true">
                  <el-button slot="append" icon="el-icon-position"
                    @click="openDialog({ code_name: 'OneObjAction' }, 'ego')">
                    {{$t('sceanrioBank.choose')}}</el-button>
                </el-input>
              </div>
              <div class="scenario_label">
                <!-- EGO参数 -->
                <label class="search_label">{{$t('sceanrioBank.ego_param')}}:</label>
                <el-input v-model="searchListParams.ego.ego_param" size="mini" :disabled="true">
                  <el-button slot="append" icon="el-icon-position" @click="openDialog({ code_name: 'ego_param' }, 'ego')">
                    {{$t('sceanrioBank.choose')}}</el-button>
                </el-input>
              </div>
            </div>
          </el-card>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="editCustomSceneProps.dialogVisible = false" size="mini">取 消</el-button>
        <el-button type="primary" @click="editCustomSceneProps.dialogVisible = false" size="mini">确 定</el-button>
      </span>

      <Dialog :transmit="transmit" :tree_scene_infos_params="tree_scene_infos_params" :echoCheckedID="echoCheckedID"
      :tree_scene_infos_params_parents="tree_scene_infos_params_parents" @checkedValue="checkedValue"
      v-if="transmit.dialogVisiblenew" />
    </el-dialog>
  </div>
</template>

<script>
import Dialog from '../scenarioSearch/dialog.vue'
import Cookies from 'js-cookie'
export default {
  components:{
    Dialog
  },
  props:{
    editCustomSceneProps:Object
  },
  data(){
    return{
      ruleForm: {
        sceneName: '',
        sceneGroupId:null
      },
      groupList:[{
        id:1,
        groupName:'场景组1'
      },{
        id:2,
        groupName:'场景组2'
      }],
      checked:false,
      rules: {
        sceneName: [
          { required: true, message: '请输入场景名称', trigger: 'blur' },
          { min: 1, max: 50, message: '长度在 1 到 50 个字符', trigger: 'blur' }
        ]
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
        }
      },
      transmitsearch:{
        sce_node_type: '',
        sce_node_name: '',
        ego: [],
        obj: []
      },
      tree_scene_infos_params: {
          //code_name:''Road''
      },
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
    }
  },
  created(){
    let WEB_CONFIGURE = JSON.parse(Cookies.get('WEB_CONFIGURE'))
    this.envisShow = WEB_CONFIGURE.configurePermissions.functions[2].visible;
    this.objisShow = WEB_CONFIGURE.configurePermissions.functions[2].visible;
  },
  methods: {
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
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
    checkedValue(id, name, from, parents, checkValue) {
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
          this.searchListParams_ReallyCommitData.ego.action = id; //实际数据内容
          return
          // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].action
        } else if (from == "ego_param" && parents == 'ego') {//主车搜索 EGO参数 特殊处理

          let allname = [];
          id.map((item, i) => {
            allname.push(item.allname + '' + item.value)
          })
          this.searchListParams.ego.ego_param = allname.toString(); //输入框展示输入内容


          // this.searchListParams.ego.ego_param = name.toString(); //输入框展示输入内容 特殊化处理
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
        this.searchListParams_ReallyCommitData[parents][from.toLowerCase()] = id; //实际数据内容

        this.searchParamsChange = true

        return
      } else if (parents == 'object') { //物体搜索

        if (from == "Object" && parents == 'object') {//物体搜索 1、OBJ物体类型  characteristic
          // from = 'characteristic'
          this.searchListParams[parents].characteristic = name.toString(); //输入框展示输入内容
          // 特殊处理 物体搜索 OBJ物体类型  characteristic 与其他id不同 请求值为 英文名checkValue
          this.searchListParams_ReallyCommitData[parents].characteristic = []
          this.searchListParams_ReallyCommitData[parents].characteristic = checkValue; //实际数据内容
          this.searchParamsChange = true

          // 特殊处理物体搜索 OBJ物体类型回显
          this.characteristic_echoCheckedID = id
          return
          // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].characteristic
        } else if (from == "MultiObjAction") {//物体搜索 2.交互行为
          from = 'interactive'
          this.searchListParams.object.interactive = name.toString(); //输入框展示输入内容
          this.searchListParams_ReallyCommitData.object.interactive = id; //实际数据内容
          this.searchParamsChange = true
          return
          // this.echoCheckedID = this.searchListParams_ReallyCommitData[code_name_parents].interactive
        } else if (from == "OneObjAction" && parents == 'object') {//物体搜索 3、Obj单车行为
          from = 'action'
          this.searchListParams.object.action = name.toString(); //输入框展示输入内容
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
  }
}
</script>

<style lang="scss">
#editCustomScene{
  .scenario_label{
		padding-bottom: 10px ;
    display: flex;
    align-items: center;
		.search_label{
			display: inline-block;
			width: 120px!important;
			font-size: 14px;
			text-align: right;
      padding-right:10px ;
		}
		.el-input{
			// width: 650px!important;
		}
	}
}

</style>