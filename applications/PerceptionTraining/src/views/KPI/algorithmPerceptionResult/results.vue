<!-- 感知集合KPI -->
<template>
  <div id="algorithmPerceptionResult">
    <div class="seacch">
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <!-- 查询 -->
          <span>{{$t('KPI_management.search')}}</span>
        </div>
        <!-- 查询集合 -->
        <el-form ref="search_params" :model="search_params" label-width="90px">
          <el-row :gutter="0">
            <!-- 集合任务ID -->
            <el-col :span="8">
              <el-form-item :label="$t('KPI_management.setTaskId')">
                <el-input size="mini" v-model="search_params.computing_task_id"></el-input>
              </el-form-item>
            </el-col>
            <!-- 算法名称 -->
            <el-col :span="8">
              <el-form-item :label="$t('KPI_management.Algorithm')">
                <el-input size="mini" v-model="search_params.algorithm_name"></el-input>
              </el-form-item>
            </el-col>
            <!-- 集合名称 -->
            <el-col :span="8">
              <el-form-item :label="$t('KPI_management.setName')">
                <el-input size="mini" v-model="search_params.perception_set_name"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <!-- 查询集合按钮 -->
          <el-form-item id="searchPosition">
            <el-button type="primary" size="mini" @click="getList()">{{$t('KPI_management.Query_scenario')}}</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="box-card">
        <!-- 查询文件 -->
        <el-form ref="search_params" :model="expand_load_parms" label-width="90px">
          <el-row :gutter="0">
            <!-- 物体类型 -->
            <el-col :span="8">
              <el-form-item :label="$t('KPI_management.ObjectType')">
                <!-- <el-input size="mini" v-model="expand_load_parms.obj_class"></el-input> -->
                <el-select
                  v-model="expand_load_parms.obj_class">
                  <el-option
                    v-for="item in selectData_kpi_indexs"
                    :key="item.value"
                    :label="$store.getters.language === 'zh'?item.label:item.value"
                    :value="item.value">
                    <!-- {{$store.getters.language === 'zh'?item.label:item.value}} -->
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <!-- 准确率 -->
            <el-col :span="8">
              <el-form-item :label="$t('KPI_management.Precision')" id="precision">
                <el-col :span="10">
                  <el-input size="mini" v-model="expand_load_parms.precision_gt" style="width: 100%;"></el-input>
                </el-col>
                <el-col class="line" :span="1">%</el-col>
                <el-col class="line" :span="2">-</el-col>
                <el-col :span="10">
                  <el-input size="mini" v-model="expand_load_parms.precision_lt"  style="width: 100%;" ></el-input>
                </el-col>
                <el-col class="line" :span="1">%</el-col>
              </el-form-item>
            </el-col>
            <!-- 召回率 -->
            <el-col :span="8">
              <el-form-item  :label="$t('KPI_management.Recall')" id="recall">
                <el-col :span="10">
                  <el-input size="mini" v-model="expand_load_parms.recall_gt" style="width: 100%;"></el-input>
                </el-col>
                <el-col class="line" :span="1">%</el-col>
                <el-col class="line" :span="2">-</el-col>
                <el-col :span="10">
                  <el-input size="mini" v-model="expand_load_parms.recall_lt"  style="width: 100%;" ></el-input>
                </el-col>
                <el-col class="line" :span="1">%</el-col>
              </el-form-item>
            </el-col>
          </el-row>
          <!-- 查询文件按钮 -->
          <el-form-item id="searchPosition">
            <el-button type="primary" size="mini" @click="searchLoadlist()">{{$t('KPI_management.Query_files')}}</el-button>
          </el-form-item>
        </el-form>
        <!-- 表单 -->
        <!-- <el-button type="primary" size="mini" @click="" style="margin-bottom:10px">
                  查询
              </el-button> -->
      </el-card>
    </div>

    <!-- 结果 -->
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('KPI_management.result')}}</span>
      </div>
      <!-- 1、仅显示已经勾选的总任务 -->
      <el-button v-if="!isfilter"  type="primary" @click="filter" size="mini" style="margin-bottom:10px">
        {{$t('KPI_management.show_selected_tasks_only')}}
      </el-button>
      <el-button v-else  type="primary" @click="refilter" size="mini" style="margin-bottom:10px">
        {{$t('KPI_management.Show_all_unfiltered_total_tasks')}}
      </el-button>
      <!-- <el-button @click="refilter()">清除所有过滤</el-button> -->
      <!-- 2对比-主要指标 -->
      <el-button type="success" size="mini" @click="openResultComparison('keyIndicators')" >{{$t('KPI_management.IndexComparison')}}</el-button>
      <!-- 3对比-物体列表 -->
      <el-button type="success" size="mini" @click="openResultComparison('objList')" >{{$t('KPI_management.objectsComparison')}}</el-button>
      <!-- 4排序 -->
      <el-select size="mini" v-model="search_params.sort" placeholder="排序"  @change="getList()">
        <!-- 正序 -->
        <el-option :label="$t('KPI_management.order_of_sets')" value="ct_time"></el-option>
        <!-- 倒序 -->
        <el-option :label="$t('KPI_management.reverse_order_of_sets')" value="-ct_time"></el-option>
      </el-select>
      <!-- 5、将文件导入感知集合 -->
      <el-button   type="primary"  size="mini" @click="handleImport_file_perception_set()" >{{$t('KPI_management.Import_file_perception_set')}}</el-button>
      <!-- 列表 -->
      <div>
        <el-table  indent="20" :data="tableData" :highlight-current-row="true" @current-change="handlecurrentRowChange" row-key="computing_task_id" border style="width: 100%" lazy :expand-row-keys="expands" @expand-change="expandSelect"
          :header-row-style="{height:'38px'}" ref="singleTable" :load="load" :row-class-name="tableRowClassName"
          :tree-props="{children: 'children', hasChildren: 'hasChildren'}" @selection-change="handleSelectionChange">
          <el-table-column type="selection" :reserve-selection="true" :selectable="performSelect"  width="55">
          </el-table-column>
          <el-table-column prop="computing_task_id" fixed :label="$t('sceanrioBank.Task_id')" width="100" align="center" :filters="filtersData"
            :filter-method="filterHandler">
          </el-table-column>
          <el-table-column prop="algorithm_name" fixed :label="$t('KPI_management.Algorithm')" width="180" align="center">
          </el-table-column>
          <el-table-column  fixed :label="$t('KPI_management.setName')+'/'+$t('KPI_management.file')" :show-overflow-tooltip="true" width="180"  align="center">
            <template slot-scope="scope">
              <div v-if="scope.row.results_sub_tasks">
                {{$t('KPI_management.SceneType')}}：{{ $store.getters.language === 'zh'?scope.row.data_file_tags_cn:scope.row.data_file_tags}}<br/>
                {{$t('KPI_management.file')}}：{{ scope.row.data_file_name }}
              </div>
              <div v-else>
                {{ scope.row.perception_set_name }}
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="frames_count" fixed :label="$t('KPI_management.Frames')" align="center">
          </el-table-column>
          <el-table-column prop="duration_s" fixed :label="$t('KPI_management.duration')+'/s'"  align="center">
          </el-table-column>
          <!-- 以下为index ['alls','car','van','truck','motorcycle','cyclist','pedestrian'] "-->
          <el-table-column  v-for="(item,index) in ranserData_kpi_indexs" :key="index" :label="item" border align="center">
            <el-table-column label="tp"  align="center">
              <template v-if="scope.row.kpi_indexs&&scope.row.kpi_indexs[item]" slot-scope="scope">
                  {{scope.row.kpi_indexs[item].tp}}
              </template>
            </el-table-column>
            <el-table-column label="fp"  align="center">
              <template v-if="scope.row.kpi_indexs&&scope.row.kpi_indexs[item]" slot-scope="scope">
                  {{scope.row.kpi_indexs[item].fp}}
              </template>
            </el-table-column>
            <el-table-column label="fn"  align="center">
              <template v-if="scope.row.kpi_indexs&&scope.row.kpi_indexs[item]" slot-scope="scope">
                  {{scope.row.kpi_indexs[item].fn}}
              </template>
            </el-table-column>
            <el-table-column label="precision"  align="center">
              <template v-if="scope.row.kpi_indexs&&scope.row.kpi_indexs[item]" slot-scope="scope">
                <span v-bind:class="{ green: scope.row.kpi_indexs[item].precision>=0.95, blue: (scope.row.kpi_indexs[item].precision>=0.7&&scope.row.kpi_indexs[item].precision<0.9), red: scope.row.kpi_indexs[item].precision<0.7}" >
                  {{ Math.round((scope.row.kpi_indexs[item].precision+Number.EPSILON)*1000)/10}}%</span>
              </template>
            </el-table-column>
            <el-table-column label="recall"  align="center">
              <template v-if="scope.row.kpi_indexs&&scope.row.kpi_indexs[item]" slot-scope="scope">
                <span v-bind:class="{ green: scope.row.kpi_indexs[item].recall>=0.95, blue: (scope.row.kpi_indexs[item].recall>=0.7&&scope.row.kpi_indexs[item].recall<0.9), red: scope.row.kpi_indexs[item].recall<0.7}" >
                  {{ Math.round((scope.row.kpi_indexs[item].recall+Number.EPSILON)*1000)/10}}%</span>
              </template>
            </el-table-column>
            <el-table-column label="f1_score"  align="center">
              <template v-if="scope.row.kpi_indexs&&scope.row.kpi_indexs[item]" slot-scope="scope">
                  {{scope.row.kpi_indexs[item].f1_score}}
              </template>
            </el-table-column>
            <el-table-column  label="idsw"  align="center">
              <template v-if="scope.row.kpi_indexs&&scope.row.kpi_indexs[item]" slot-scope="scope">
                  {{scope.row.kpi_indexs[item].idsw}}
              </template>
            </el-table-column>
          </el-table-column>
        </el-table>
        <!-- 页码 -->
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          :page-sizes="[10, 20, 30, 40]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>

    <keyIndicatorsVue :keyIndicatorsProps="keyIndicatorsProps" v-if="keyIndicatorsProps.dialogVisible"/>
    <objListVue :objListProps="objListProps"  v-if="objListProps.dialogVisible"/>
    <!-- 将文件导入感知集合  1、当前展开选中的父任务，2、弹窗显示隐藏 3、当前选择文件-->
    <import_file_perception_set  :expands_sub_tasks_file="computing_task_id_save_sub_tasks_maps.get(this.expands[0].computing_task_id)" @close_i="import_file_perception_set_data.dialogVisible = false" :import_file_perception_set_data="import_file_perception_set_data" :currentRow="currentRow"     v-if="import_file_perception_set_data.dialogVisible"/>

  </div>
</template>

<script>
import { obj_List } from '@/api/kpi.js'
import { perception_set_kpi_results_list ,perception_set_kpi_results_sub_tasks,getTask_id} from '@/api/kpi_perception.js' //kpi感知


import moment from "moment"; //引入moment时间处理方法
// moment.locale("zh-cn");
// 长时间
export const time = function (value, formater = "YYYY-MM-DD HH:mm:ss") {
  return moment(value).format(formater);
};

//结果对比-主要指标
import keyIndicatorsVue from '../components/keyIndicators.vue'
import objListVue from '../components/objList.vue'
// 将场景从 集合结果页面导回 感知集合
import import_file_perception_set from '../components/import_file_perception_set.vue'

export default {
  components: { keyIndicatorsVue , objListVue , import_file_perception_set},
  data() {
    return {
      ranserData_kpi_indexs:['alls','car','van','truck','motorcycle','cyclist','pedestrian'],//渲染数据列名字
      selectData_kpi_indexs:[
        {value:'alls',label:'全部'},
        {value:'car',label:'轿车'},
        {value:'van',label:'箱货'},
        {value:'truck',label:'卡车'},
        {value:'motorcycle',label:'摩托车'},
        {value:'cyclist',label:'自行车'},
        {value:'pedestrian',label:'行人'}],
      expands:[],//当前展开子任务的父任务
      expandedRowsLastState:{
        state:true,
        data:{}
      },
      expand_load_parms:{//查询文件参数
        obj_class:'alls',
        precision_gt:'',//准确率大于
        precision_lt:'',////准确率小于
        recall_gt:'',//召回率大于
        recall_lt:''//召回率小于
      },
      maps: new Map(),  // 用来记录每个层级懒加载函数的参数
      computing_task_id_save_sub_tasks_maps: new Map(),  // 用来记录每个层级懒加载函数的参数
      // 查询表单
      search_params: {
        // computing_task_id: '',  //集合任务ID
        // algorithm_name: '', //算法名称
        // perception_set_name: '',//集合名称
        sort:'-ct_time',
      },
      // new
      // tableHeight: window.innerHeight - 195, //表格高度
      currentPage: 1,
      pageSize: 10,
      total: 0,
      keyIndicatorsProps:{
        dialogVisible: false
      },
      objListProps:{
        dialogVisible: false
      },
      multipleSelection:[],
      isfilter:0,
      tableData: [],
      tableData2: [],
      Algorithms_list_Data:[],//算法列表
      filtersData: [
        { text: this.$t('KPI_management.show_selected_tasks_only'), value:'显示选中的' }
      ],
      currentRow:'',//当前子任务
      // computing_task_id:’‘,//请求到的对比 computing_task_id
      import_file_perception_set_data:{//文件导入感知集合
        dialogVisible:false,
      }
    }
  },
  created() {
    // 查询所有感知集合KPI结果总任务
    this.getList()
  },
  methods: {
    // 感知集合 KPI 结果查询
    searchLoadlist(){
      // console.log(this.expands,'zhankai');
      this.$nextTick(() => {
          //必须打开子任务
          if (!this.expands.length||(!this.expandedRowsLastState.state&&(this.expandedRowsLastState.data==this.expands[0]))) {
            this.$message({
              message:this.$store.getters.language === 'zh'?'请您先展开一个集合结果，然后才能查询集合中的文件结果':'Please expand a scenario before querying the file results in the scenario.' ,
              type: 'warning'
            });
            return
          }
          // 输入必须存在
          if (!(this.expand_load_parms.precision_gt||this.expand_load_parms.precision_lt||this.expand_load_parms.recall_gt||this.expand_load_parms.recall_lt)) {
            // this.$message({
            //   message:this.$store.getters.language === 'zh'?'请输入筛选条件':'Please enter the filter criteria.' ,
            //   type: 'warning'
            // });
            // return
          }else{
            // 输入左小右大 异常提示
            if ((this.expand_load_parms.precision_gt&&this.expand_load_parms.precision_lt&&(this.expand_load_parms.precision_gt>this.expand_load_parms.precision_lt))||(this.expand_load_parms.recall_gt&&this.expand_load_parms.recall_lt&&(this.expand_load_parms.recall_gt>this.expand_load_parms.recall_lt))) {
              this.$message({
                message:this.$store.getters.language === 'zh'?'您填写的查询范围不可用，请修改后再次尝试。':'The query range you filled in is unavailable, please edit it and try again.' ,
                type: 'warning'
              });
              return
            }
          }

          // 处理子任务

          const { tree, treeNode, resolve } = this.maps.get(this.expands[0].computing_task_id)//取出对应的节点数据
          this.$set(this.$refs.singleTable.store.states.lazyTreeNodeMap, this.expands[0].computing_task_id, []); //将对应节点下的数据清空，从而实现数据的重新加载
          this.load( tree, treeNode, resolve ) //重新加载子任务数据

          console.log(tree, treeNode, resolve,' 搜索取出');
        //
        })

    },
    // 文件导入感知集合
    handleImport_file_perception_set(){
      console.log(this.currentRow,'导入currentRow');
      if (!this.currentRow.perception_scene_id) {
        this.$message({
          message: this.$t('KPI_management.No_subtasks_selected'),
          type: 'warning'
        });
        return
      }
      //必须打开子任务
      if (!this.expands.length||(!this.expandedRowsLastState.state&&(this.expandedRowsLastState.data==this.expands[0]))) {
            this.$message({
              message:this.$store.getters.language === 'zh'?'请您先展开一个集合结果，然后才能查询集合中的文件结果':'Please expand a scenario before querying the file results in the scenario.' ,
              type: 'warning'
            });
            return
          }
      // if (this.expands.length<1) {
      //   this.$message({
      //     message: this.$store.getters.language === 'zh' ? '请您先展开一个集合结果，然后才能查询集合中的文件结果' : 'Please expand a scenario before querying the file results in the scenario.',
      //     type: 'warning'
      //   });
      //   return
      // }
      this.import_file_perception_set_data.dialogVisible = true
    },
    // 是否可勾选
    performSelect(row){
      if(row.results_sub_tasks){
            return false  //不可勾选
        }else{
            return true  //可勾选
        }

    },
    // 当前选中子任务
    handlecurrentRowChange(val) {

        console.log(val);
        if (val.hasChildren) {
          // this.$message('请选择子任务对应文件');
          this.$message({
          message: this.$t('KPI_management.Please_click_the_file_corresponding_to_the_subtask'),
          type: 'warning'
        });
          this.currentRow = '';
          return
        }
        this.currentRow = val;
        this.import_file_perception_set_data.nowselect
        this.$message(this.$t('KPI_management.Corresponding_file')+'：'+val.data_file_name);

      },
    // 过滤 布尔值返回
    filterHandler(value, row, column) {
      let istrue = false
      this.multipleSelection.forEach(item => {
          if (row.computing_task_id == item.computing_task_id) {
            console.log(item,'itme',row.computing_task_id,'row.computing_task_id',item.computing_task_id,'item.computing_task_id ');
            istrue = true
            return
          }
        });
      // return row[property] === value;
      return istrue
    },
    // 筛选 仅显示选中的
    filter(){
      // 清除数组
      let multipleSelection =Array.from(this.multipleSelection)
      this.tableData = []
      this.tableData = Array.from(this.multipleSelection)
      // this.multipleSelection =[...this.tableData]
      // 导入筛选条件
      // this.multipleSelection = []
      // this.$nextTick(() => {
      //     this.$refs.singleTable.toggleRowSelection(multipleSelection)
      // })
      // this.toggleSelection(multipleSelection)
      // this.toggleSelection(multipleSelection)
      // this.toggleSelection(multipleSelection)
      // multipleSelection.forEach(item => {
      //       this.$refs.singleTable.toggleRowSelection(item);
      // });

      this.$nextTick(() => {
          this.$refs.singleTable.toggleRowSelection(multipleSelection)

        // multipleSelection.forEach(item => {
        //       this.$refs.singleTable.toggleRowSelection(item);
        // });
      })
      this.multipleSelection = Array.from(multipleSelection)
      // 不显示筛选
      this.isfilter = 1
      // console.log('this.multipleSelection',multipleSelection);
    },
    refilter(){
      let multipleSelection =Array.from(this.multipleSelection)
      this.tableData =  Array.from(this.tableData2)
      this.$nextTick(() => {
          // this.$refs.singleTable.toggleRowSelection(multipleSelection)

        multipleSelection.forEach(item => {
              this.$refs.singleTable.toggleRowSelection(item);
        });
      })
      // this.multipleSelection = multipleSelection

        this.isfilter = 0
      // multipleSelection.forEach(item => {
      //       this.$refs.singleTable.toggleRowSelection(item);
      // });
    // 移除筛选


    },

    // 选中（数据裁剪）
    toggleSelection(rows) {
    // console.log(rows,'rows');
      if (rows) {
        rows.forEach(row => {
          this.$refs.singleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.singleTable.clearSelection();
      }
    },

    tableRowClassName({row, rowIndex}) {
      if (row.hasChildren) {
        return 'warning-row';
      }else{
        return 'ischildren';
      }
      // if (rowIndex === 1) {
      //   return 'warning-row';
      // } else if (rowIndex === 3) {
      //   return 'success-row';
      // }
      return '';
    },
    // 清除筛选
    // clearFilter() {

    //     this.$refs.filterTable.clearFilter();
    // },
     // 懒加载 针对打开子任务
    load(tree, treeNode, resolve) {
      console.log(tree,'ttttttttt');
      this.maps.set(tree.computing_task_id, { tree, treeNode, resolve }) //存储
      // 获取过滤文件参数
      let params = this.expand_load_parms
      params.computing_task_id =  tree.computing_task_id

      perception_set_kpi_results_sub_tasks(this.removeProperty(params)).then(res=>{

        res.forEach(item => {
          if (!item.data_file_name) {
            item.data_file_name= this.$t('KPI_management.No_files')
          }
          item.results_sub_tasks = true
          item.pantent_computing_task_id = tree.computing_task_id
          // item.children = []
          // item.node = 1
        });
        this.computing_task_id_save_sub_tasks_maps.set(tree.computing_task_id,res) //存储  results_sub_tasks
        resolve(res)
        this.$message({
              message:this.$store.getters.language === 'zh'?'数据加载成功':'The data is loaded successfully' ,
              type: 'success'
            });
      }).catch(err=>{
        console.log(err)
      })
    },
    search(){
      this.currentPage = 1
      this.getList()
    },
    getList(){
      this.get_perception_set_kpi_results_list()
      console.log('getlist');
    },

    // 查询所有感知集合KPI结果总任务
    get_perception_set_kpi_results_list(){
      this.search_params.offset = (this.currentPage - 1) * this.pageSize
      this.search_params.limit = this.pageSize
      perception_set_kpi_results_list(this.search_params).then(res=>{

        res.results.forEach(item => {
          item.hasChildren = true
          item.children = []
          item.node = 1


          this.$set(item, "expanded", false);
        });
        this.total = res.count
        this.tableData = res.results
        this.tableData2 = [...res.results]

      })
    },

    handleSelectionChange(val) {
      this.multipleSelection = val;
      // this.filtersData[0].value = this.multipleSelection
      console.log(this.multipleSelection);
    },

    //打开结果对比界面
    openResultComparison(type){
      // 获取taskid
      let taskidList=[] //存放接口返回task——i'd
      if (this.currentRow=='') {
        this.$message({
          message: this.$t('KPI_management.No_subtasks_selected'),
          type: 'warning'
        });
        return
      }

      if (this.multipleSelection.length<1) {
        this.$message({
          message: this.$t('KPI_management.Please_select_the_parent_task'),
          type: 'warning'
        });
      }

      if (this.multipleSelection.length>0) {

        let checkedCurrentRowISParents = false
        this.multipleSelection.forEach((item,index)=>{
          if (item.computing_task_id == this.currentRow.pantent_computing_task_id) {
            checkedCurrentRowISParents =true

          }

        })
        if (!checkedCurrentRowISParents) {
          this.$message({
            message: this.$t('KPI_management.Please_check_the_parent_task'),
            type: 'warning'
          });
          return

        }
      }

      let computing_task_idList=[] //请求用的父任务id

      this.multipleSelection.forEach(item => {
        if (item.computing_task_id) {
          computing_task_idList.push(item.computing_task_id)
        }
        // if(item.kpi_id == null){
        //   // isNull.push(item.computing_task_id)

        //   // 需要请求接口的两个taskidid值 赋值
        // }

        console.log(computing_task_idList,this.multipleSelection,'数组');

      });

      getTask_id({sub_task_id:this.currentRow.computing_task_id,perception_set_task_ids:computing_task_idList.join(',') }).then(res=>{
        console.log(res.results,'getTask_id');
        let noKpi_task_id = []
        res.results.forEach(item => {

          if (!item.kpi_task_id) {

            // this.$message({
            //   message: '任务未执行完毕，暂时不能进行结果对比',
            //   type: 'warning'
            // });
            noKpi_task_id.push(item.perception_set_task_id)

            return
          }else{
            taskidList.push(item.kpi_task_id)
          }



        });

        // 原逻辑
        if(this.multipleSelection.length!==0){
          let ids = [],isNull=[]
          ids = taskidList; //请求到的task_id
          isNull = noKpi_task_id;//无task_id的perception_set_task_id
          if( isNull.length!== 0){
            this.$confirm(`${this.$t('TableListName.Task_id')} ${isNull} ${this.$t('KPI_management.has_not_been_completed_an_the_results_cannot_be_compared_temporarily')}`, this.$t('KPI_management.Tips'), {
              confirmButtonText: this.$t('table.confirm'),
              showCancelButton:true,
              type: 'warning'
            })
          }else{
            if(type == 'keyIndicators'){
              this.keyIndicatorsProps.ids = ids
              this.keyIndicatorsProps.dialogVisible = true
            }else{
              obj_List({
                size:10,
                page:1,
                kpi_task_id:ids
              }).then(res=>{
                this.objListProps.ids = ids
                this.objListProps.dut_attrs = res.dut_attrs
                this.objListProps.res = res
                this.objListProps.dialogVisible = true
              }).catch((err=>{
                this.$message({
                  message:this.$store.getters.language == 'zh' ?err.error_message_cn||err.error_message:err.error_message,
                  type: 'warning'
                });
              }))
            }
          }
        }else{
          this.$confirm(this.$t('TableListName.No_task_to_compare_is_selected'), this.$t('TableListName.Tips'), {
            confirmButtonText: this.$t('table.confirm'),
            showCancelButton:false,
            type: 'warning'
          })
        }
      })
      // 获取taskid结束
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getList()
    },

    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    // // moment将秒转换为时分秒，使用return返回结果，就可以直接在插值表达式中使用这个方法
    // convertSecToHHmmss(sec) {
    //   let currentTime = moment.duration(sec, "seconds");
    //   // 将获取到的下轮间隔秒数转换成时分秒
    //   return moment({
    //     h: currentTime.hours(),
    //     m: currentTime.minutes(),
    //     s: currentTime.seconds(),
    //   }).format("HH:mm:ss");
    // },
    time(value, formater = "YYYY-MM-DD HH:mm:ss") {
      return moment(value).format(formater);
    },
    // handleRowClick(row) {
    //   console.log(this.expands,'数组');

    //   row.expanded = !row.expanded;

    //   this.$refs.singleTable.toggleRowExpansion(row, row.expanded);
    //   this.tableData.forEach(item=>{
    //     this.$refs.singleTable.toggleRowExpansion(item, true);
    //   })

    // },
    // 只允许打开一个任务
    expandSelect(row,expandedRows) {
      console.log(row,expandedRows,'---------');

      this.expandedRowsLastState.state = expandedRows //用来判断是否是否关闭
      this.expandedRowsLastState.data = row //用来判断当前点击是否是唯一且关闭


      // expandedRows 返回布尔值 展开状态

      // 选择了非当前点开的父任务，保证仅打开一个
      if (expandedRows&&this.expands.length==1&&row!==this.expands[0]) {
          this.expands.forEach(item=>{
            this.$refs.singleTable.toggleRowExpansion(item, false);//关闭全部
          })
          this.$refs.singleTable.toggleRowExpansion(row, true);//打开本次选择
          this.expands=[row]
          return
      }
      // 首次次或者多次 进行数据重置
      if (expandedRows&&this.expands.length!=1) {//展开
        this.expands=[row]
        // this.$refs.singleTable.toggleRowExpansion(row, true);
      }else{
        // return
      }
    },
    // 移除空属性
    removeProperty(obj) {
      Object.keys(obj).forEach(item => {
        if (obj[item] === '' || obj[item] === undefined || obj[item] === null || obj[item] === 'null') delete obj[item]
      })
      return obj
    },



  }
}
</script>

<style lang="scss" scoped>
  #kpiAndalgorithm {
    width: 100%;
    height: calc(100vh - 90px);
    box-sizing: border-box;
    padding: 5px;
    overflow: auto;
  }

  .Exception {
    color: red;
  }

  .Finished {
    color: green;
  }

  .Processing {
    color: orange;
  }

  #searchPosition {
    position: relative;
    // left: -60px;
    // top: 120px;
    left: -80px;
  }

  .el-table .warning-row {
    background: oldlace;
  }

  .el-table .success-row {
    background: #f0f9eb;
  }



  //   /deep/.el-table--enable-row-hover .el-table__body tr:hover>td{
  //     background-color: greenyellow;
  // }
  /* 选中某行时的背景色*/
  .el-table__body tr.current-row>td {
    // background-color: #92cbf1 !important;
    background-color: greenyellow !important;
  }

  /*鼠标移入某行时的背景色*/
  // .el-table--enable-row-hover .el-table__body tr:hover > td {
  //    background-color: #92cbf1;
  // }
</style>
<style>
  #algorithmPerceptionResult .el-table__body tr.current-row>td {
    background-color: greenyellow !important;
  }
  html body #algorithmPerceptionResult .ischildren .el-table-column--selection label {
    display: none;
  }
  .green{
    color: green;
  }
  .blue{
    color: blue;
  }
  .red{
    color: red;
  }
  #algorithmPerceptionResult #precision{
    display: inline;
  }
</style>
