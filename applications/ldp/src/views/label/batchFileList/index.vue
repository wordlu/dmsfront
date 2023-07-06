<template>
  <div id="label_file_list">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        批次文件列表
      </div>
      <table class="customers" >
        <tr>
					<td>批次</td>
					<td>
            <el-select filterable v-model="parameterData.data_batches_id"  style="width:160px" @change="parameterData.step_key = '';expands = []">
              <!-- <el-option label="全部" value=""></el-option> -->
            <el-option v-for="item in databatchesData_batches" :label="item.id+(item.name?('-'+item.name):'')" :value="item.id" :key="item.id"></el-option>
          </el-select>
					</td>
					<td>大步骤</td>
					<td>
            <el-select filterable v-model="parameterData.step_key"  style="width:160px" @change="handleRadioChange()">
              <!-- <el-option label="全部" value=""></el-option> -->
            <el-option v-for="item in databStepList" :label="item.display" :value="item.value" :key="item.value"></el-option>
          </el-select>
					</td>
				</tr>
        <tr>
          <td >内容显示：</td>
          <td colspan="3">
                <el-checkbox v-model="content_fiftter.status" >状态</el-checkbox>
                <el-checkbox v-model="content_fiftter.err" >错误</el-checkbox>
                <el-checkbox v-model="content_fiftter.other" >其它</el-checkbox>
              </td>
        </tr>
        <tr>
          <td>列显示：</td>
          <td colspan="3">
            <el-checkbox v-model="column_filter[item.key+'_'+item.value]" v-for="item in databSubStepList" :key="item.value" :label="item.display" :value="item.value"></el-checkbox>
          </td>
        </tr>

      </table>
      <!-- <el-divider class="custom-divider"></el-divider> -->


    </el-card>
    <!-- <el-card class="box-card" style="margin-bottom:5px">
      步骤页签：<div style="margin-top: 20px">
      <el-radio-group v-model="tripStepKey" @change="handleRadioChange()" size="small">

        <el-radio-button v-for="item in getStepConfigData" :label="item.key"  :key="item.id" >{{item.name}}</el-radio-button>
      </el-radio-group>
    </div>
    </el-card> -->


    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        文件列表
      </div>
      <!-- :expand-row-keys="expands" -->
      <el-table
        :row-style="getRowStyle"
        border
        lazy
        :load="load"
        ref="singleTable"
        row-key="row_key_id"
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
        :data="databatchesData_trip"
        style="width: 100%"



        >
        <el-table-column
          label="文件ID"
          width="180">


            <template slot-scope="scope" >

              <span  v-if="scope.row.ischildren" @click="goDetail(scope.row.id)"><el-button type="text">{{ scope.row.id }} </el-button></span>

              <span v-else @click="goTripDetail(scope.row)"><el-button type="text">tripID-{{ scope.row.id }}</el-button>{{`     `}}
                <!-- <span :style="`color:${(scope.row || {}).status_font_color};`"> {{scope.row.status_display}}</span> -->

                <span v-if="scope.row.status == 'Created'" style="color: blue;">{{scope.row.status_display}}</span>
                <span v-if="scope.row.status == 'Processing'" style="color: orange;">{{scope.row.status_display}}</span>
                <span v-if="scope.row.status == 'Finished'" style="color: green">{{scope.row.status_display}}</span>
                <span v-if="scope.row.status == 'Error'" style="color: red;">{{scope.row.status_display}}</span>
                <span v-if="scope.row.status == 'Canceled'" style="color: gray;">{{scope.row.status_display}}</span>
                <span v-if="scope.row.statuss == 'Refuse'" style="color: gray;">{{scope.row.status_display}}</span>

              </span>

            </template>


        </el-table-column>
        <el-table-column prop="project_number" label="文件短名" width="120" align="center">
            <template slot-scope="scope"  v-if="scope.row.ischildren">
                <span v-for="(item, index) in scope.row.name">
                  <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
                  <span v-else>{{ item.word }}</span>
                </span>
                <div><span v-if="!scope.row.is_exists" style="color: red;">丢失</span></div>
                <div><span v-if="scope.row.delete_time" style="color: red;">已删除</span></div>
            </template>
          </el-table-column>

          <el-table-column prop="project_number" label="信息汇总" width="130" header-align="center">
            <template slot-scope="scope"  v-if="scope.row.ischildren">
              时长：{{ scope.row.duration_seconds === null ? '' : formattedTime(scope.row.duration_seconds) }}
              <br />
              帧数：{{ scope.row.frames }}
              <br />
              下发：
              {{  scope.row.issued_date }}
            </template>
          </el-table-column>

          <el-table-column :label="tripStepName" header-align="center">

                <el-table-column v-for="item in databSubStepList" v-if="column_filter[item.key+'_'+item.value]"  :label="item.display" :key="item.value" :column-key="item.key" width="150" header-align="center">
                  <template slot-scope="scope" v-if="scope.row.ischildren">
                    <span  v-if="(scope.row.child_step[item.value] || {}).id">
                      姓名：{{ (scope.row.child_step[item.value] || {}).manager_name }} {{ formattedTime((scope.row.child_step[item.value] || {}).total_work_seconds) }}<br>
                    <span v-if="content_fiftter.status" >状态：<span :style="`color:${(scope.row.child_step[item.value] || {}).status_font_color};`">{{ (scope.row.child_step[item.value] || {}).status_display}}</span><br></span>
                    <span v-if="content_fiftter.err">错误：
                      <span v-for="(item, index) in (scope.row.child_step[item.value] || {}).label_error">
                        <el-link  style="text-decoration: underline; color: blue;" @click="goDetail_ErrorDetai(item)">{{ item.error_type_display ? item.error_type_display : '无' }}</el-link>&nbsp;
                      </span>
                      <br/>
                    </span>
                    <span v-if="content_fiftter.other">

                      Jira：<span v-if="(scope.row.child_step[item.value] || {}).jira_link">
                          <el-link  style="text-decoration: underline; color: blue;" :href="scope.row.child_step[item.value].jira_link" target="_blank">{{ scope.row.child_step[item.value].jira_name }}</el-link>
                        </span><br/>

                      输出：{{ (scope.row.child_step[item.value] || {}).output_file }}<br>
                    </span>
                    <el-button type="text" icon="el-icon-edit" @click="goDetail((scope.row.child_step[item.value] || {}).id)"></el-button>
                    </span>


                  </template>
              </el-table-column>
          </el-table-column>

      </el-table>
    </el-card>




  </div>
</template>
<script>
// import labelingTable from './components/labelingTable.vue'
import {
  // customers,
  // projects,
  tripList,//1
  tripDetail,
  // get_one_databatches_detail,
  stepDetail ,
  tripDetail_get_step_config,
  substepDetail,

  trip_page_fileList,
  get_user,
  // edit_tripDetail,
  register_file,
  delete_file,
  statistics_trip,
  check_files,
  getCompanys,
  get_trip_status_list,
  // read_jira,

  patchGetStep,
  my_tasks,
  databatches,
  patchGetSubStep,


} from '@/api/labeling_ldp.js'

import moment from 'moment';

export default {
  components: {
    // xxx
  },
  data() {
    return {
      expands: [],//当前展开子任务的父任务
      maps: new Map(),  // 用来记录每个层级懒加载函数的参数
      //筛选
      parameterData:{
        data_batches_id:'',//批次ID
        step_key:"",//大步骤
        // child_step_key:"",//小步骤
        // status:"",//小步骤状态
        // claim_time_after:'',//认领时间范围
        // claim_time_before:'',//认领时间范围
        // status_type:"",//状态性质
        // sort:'start_time'
      },
      databSubStepList:[],//小步骤列表
      databStepList:[],
      databatchesData_batches:[],
      databatchesData_trip:[],
      // 编辑模块
      createTask: {
        dialogVisible: false,//新建
        jira:false,//重读jira
      },
      ruleFormJiraSubstepDetail:[],
      ruleFormEdit: {
        customer: '',
        issued_company: []
      },
      // ruleFormJira:{
      //   id:'',
      //   jira_link:'',
      //   // "jira_link": "https://liangdao.atlassian.net/jira/software/projects/DLMC/boards/45?selectedIssue=DLMC-12906&text=LJ19537_20230421_013555_76-85"
      // },
      user_options:[],
      // timer: null,
      // counter: 0,
      // set_trip_id: '',
      data: [],
      databatches_detail: {},
      customersData:[],
      tripDetail_data:{},
      ruleForm:{
        customer:'',
        batches:'',
        step_key:''
      },
      stepTable_data:{},
      content_fiftter:{
        status:true,
        err:true,
        other:true,
        // pre:true,
        // label:true,
        // qa:true,
        // last:true,
      },
      column_filter: {},
      tripStepKey:'',
      tripStepName:'预处理',//大步骤名
      tripStepId:'',//大步骤ID
      getStepConfigData:[],//大步骤配置
      subStepConfigData:[],//小步骤配置
      companyListData: [],
      trip_status_list: [],

    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  watch: {
    lang(val) {
      console.log(val, 'val')
      // if(val !== 'zh'){
      //   this.setting.data.key.name = 'code_name'
      //   let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      //   treeObj.expandAll(true);
      // }else{
      //   this.setting.data.key.name = 'name'
      //   let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      //   treeObj.expandAll(true);
      // }
    },
    'parameterData.data_batches_id': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        // this.get_databatches()
        this.get_stepList()

        this.getList()


      }
    },
    //大步骤
    'parameterData.step_key': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        this.get_substepList()
        // this.getList()
      }
    },
  },
  created() {




    // this.getCompanyList()

    // this.getTripStatusList()
    // this.searchUser()

    this.get_databatches()
  },
  mounted() {

    // this.getList()
  },
  methods: {
    getCellStyle({ row, column, rowIndex, columnIndex }) {
      console.log('row,column', row, column, rowIndex, columnIndex);
      return
      return row.child_step[column.columnKey]? `color: ${row.child_step[column.columnKey].status_font_color};` : ''
    },
    getRowStyle(row) {
    // console.log(row,'getRowStyle');
    // 根据行数据判断是否应用特定样式
    if (row.row.hasChildren) {
      return { background: 'yellow'};
    }
    return {}; // 如果不需要修改样式，则返回空对象
  },
    // 跳转到trip详情页
    goTripDetail(row) {
      if (row.id) {
        this.$router.push({ name: 'tripDetail', query: { id: JSON.stringify(row.id) } })
      }else{
        this.$message('id不存在无法进入详情页');
      }
      // alert('详情')
      // return
      // this.$router.push({ path: '/batchDetail/'+row.id })
    },

    // 懒加载 针对打开子任务

    //

    //
    load(tree, treeNode, resolve) {

      console.log(tree.row_key_id,this.expands,'----id');
      if (tree.row_key_id) {
        this.maps.set(tree.row_key_id, { tree, treeNode, resolve }) //存储
        this.expands.push(tree.row_key_id)
        this.expands = [...new Set(this.expands)];


      }

      console.log(tree,'zzz');

      // getFileList

      // api/ld_labeling/file/?step_id=2106&trip_id=318
      // let param = {
      //   'step_id':2106,
      //   'trip_id':318
      // }

      let param = {
        'step_key':this.parameterData.step_key,
        'trip_id':tree.id
      }
      trip_page_fileList(param).then(res => {
        this.fileListData = res.results || []
        console.log(res,'trip_page_fileList///');

        res.results.forEach((item)=>{
          item.ischildren = true
          item.row_key_id = 'fileList'+ item.id
        })

        resolve(res.results)

      }).catch(err => {
        console.log(err)
      })

      return




      perception_set_tasks_sub_tasks(tree.id).then(res=>{
        console.log(res,'111');
        res.sub_tasks.forEach((item)=>{
          item.ischildren = true
        })

        resolve(res.sub_tasks)
      }).catch(err=>{
        console.log(err)
      })
    },
    get_stepList(){
      if (!this.parameterData.data_batches_id) {
        return
      }
      patchGetStep({
        'id':this.parameterData.data_batches_id
      }).then(res => {
        this.databStepList = res.results

        if (res.results.length>0) {
          this.parameterData.step_key = res.results[0].value
        }

      }).catch(err => {
        console.log(err)
      })
    },
    getList(){
      this.get_tripList()



      // my_tasks(this.parameterData).then(res=>{
      //   console.log( this.tableData,'my_tasks');

      //   this.tableData = JSON.parse(JSON.stringify(res.results?res.results.task_list:[]));
      //   this.statistics_infoData = res.results.statistics_info
      // })
    },
    //批次获取小步骤-------------databSubStepList
    get_substepList(){
      patchGetSubStep({
        'id':this.parameterData.data_batches_id,
        'step_key':this.parameterData.step_key
      }).then(res => {
        this.databSubStepList = res.results
        this.subStepConfigData = this.databSubStepList


        console.log(res.results,'get_substepList')


        this.databSubStepList.forEach(item => {
          this.$set(this.column_filter,item.key+'_'+item.value,true)
        })

        console.log(this.databStepList,'get_substepList')

      }).catch(err => {
        console.log(err)
      })
    },


    //重读jira 获取小步骤
    // jira_sub(){
    //   // this.tripStepId  1549
    //   substepDetail({'step_id':this.tripStepId,'categories':'background'}).then(res => {
    //     this.ruleFormJiraSubstepDetail =JSON.parse(JSON.stringify(res.results));


    //     this.ruleFormJira.id= this.ruleFormJiraSubstepDetail[0].id||'';
    //     // console.log( this.ruleFormJira.id,' this.ruleFormJira.id');



    //     console.log(res,'jira_sub');
    //   }).catch(err => {
    //     console.log(err)
    //   })

    // },
    getRowClassName({ row }) {
      return row.delete_time ? 'deleted-row' : '';
    },
    getCellStyle({ row, column, rowIndex, columnIndex }) {
      // console.log('row,column', row, column, rowIndex, columnIndex);
      return row.child_step[column.columnKey]? `color: ${row.child_step[column.columnKey].status_font_color};` : ''
    },
    // 秒转化时间
    formattedTime(seconds) {
      if (!seconds) {
        return seconds
      }
      const days = Math.floor(seconds / (24 * 60 * 60));
      const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
      const minutes = Math.floor((seconds % (60 * 60)) / 60);
      const remainingSeconds = seconds % 60;
      if (days >= 1) {
        return `${days}天 ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
      } else {
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
      }
    },
    // 星期
    getWeekNumber(dateString) {
      if (dateString) {
        const date = moment(dateString, 'YYYY-MM-DD');
        const weekNumber = date.isoWeek();
        return ` CW${weekNumber}`;
      }
    },

    // 获取公司信息列表
    getCompanyList() {
      getCompanys().then(res => {
        console.log(res, '获取公司信息列表')
        this.companyListData = res.data
      }).catch(err => {
        console.log(err)
      })
    },
    //获取trip状态列表
    getTripStatusList() {
      get_trip_status_list().then(res => {
        console.log(res, '获取trip状态列表')
        this.trip_status_list = res.status.choices
      }).catch(err => {
        console.log(err)
      })
    },
    // 重新统计
    // statistics() {
    //   statistics_trip(this.ruleForm.trip).then(res => {
    //     this.$message({
    //       message: '后台正在重新统计',
    //       type: 'success'
    //     });
    //   }).catch(err => {
    //     console.log(err)
    //   })
    // },


    // 重新检查文件
    recheck_files() {
      check_files(this.tripStepId).then(res => {
        this.$message({
          message: '后台正在重新检查',
          type: 'success'
        });
      }).catch(err => {
        console.log(err)
      })
    },
    searchUser(email){
      get_user({'email':email}).then(res => {
        console.log(res,'user');
        this.user_options = res.data

      }).catch(err => {
        console.log(err)
      })
    },
    cancelsub(){
        this.createTask.dialogVisible = false
      },
    // 跳转到详情页
    goDetail(id) {
      if (id) {
        // this.$router.push({ name: 'substepDetail', params: { id: row.id } })
        this.$router.push({ path: '/labelingPlatform/substepDetail/' + id });

      }else{
        this.$message('id不存在无法进入详情页');
      }
      // alert('详情')
      // return
      // this.$router.push({ path: '/batchDetail/'+row.id })
    },
    handleRadioChange() {
      this.subStepConfigData = [];
      this.tripStepName = this.parameterData.step_key;
      this.setStep()
      this.get_substepList()// 获取小步骤列表


      this.$nextTick(() => {
        for (var i = 0; i < this.expands.length; i++) {
          // console.log(this.expands[i]);
          let row_key_id = this.expands[i]
          const { tree, treeNode, resolve } = this.maps.get(row_key_id)//取出对应的节点数据

          this.$set(this.$refs.singleTable.store.states.lazyTreeNodeMap, row_key_id, []); //将对应节点下的数据清空，从而实现数据的重新加载
          this.load( tree, treeNode, resolve ) //重新加载子任务数据

        }


        // this.expands.forEach(function(row_key_id) {
        //   console.log(row_key_id);
        //    // 处理子任务
        // });


        this.$refs.singleTable.doLayout();// 解决表格错位
      });
    },

    setStep() {
      // 修改步骤名字
      this.getKeyObject()
      return
    },


    getKeyObject(){
      // let value = this.tripStepKey;
      let value = this.parameterData.step_key
      // const targetObj = this.getStepConfigData.find(obj => obj.key === value);
      const targetObj = this.databStepList.find(obj => obj.value === value);

      if (targetObj) {
        const { value, display } = targetObj;
        // console.log(`Name: ${name}, Age: ${id}`);
        // this.tripStepId = id
        this.tripStepName = display
      }



      this.$nextTick(() => {
        this.$refs.singleTable.doLayout();// 解决表格错位
      });
      // return targetObj
    },

    // getFileList(trip_id){


    //   let param = {
    //     'step_id':this.parameterData.step_key,
    //     'trip_id':trip_id
    //   }
    //   trip_page_fileList(param).then(res => {
    //     this.fileListData = res.results || []
    //     // this.fileListData = res
    //     // const clonedData = JSON.parse(JSON.stringify(res.results));
    //     // // let data = res.results
    //     // this.subStepConfigData = []
    //     // this.subStepConfigData= [...res.results];
    //     console.log(res,'trip_page_fileList///');
    //   }).catch(err => {
    //     console.log(err)
    //   })
    // },
    getSubStepConfig() {
      this.get_substepList()
      return

      this.column_filter = {};
      substepDetail({'step_id':this.tripStepId}).then(res => {
        // console.log('step_id',this.tripStepId,);
        this.subStepConfigData = res.results
        this.subStepConfigData.forEach(item => {
          this.$set(this.column_filter,item.key+'_'+item.id,true)
        })
        // console.log('this.column_filter', this.column_filter)
        // const clonedData = JSON.parse(JSON.stringify(res.results));
        // // let data = res.results
        // this.subStepConfigData = []
        // this.subStepConfigData= [...res.results];
        // console.log(this.subStepConfigData,'getSubStepConfigthis');
      }).catch(err => {
        console.log(err)
      })
    },
    changeTrip(trip_id) {
      if (!trip_id) {
        return
      }
      this.$router.push(`${this.$route.path}?id=${trip_id}`)
      // console.log('changeTrip', trip_id)
      tripDetail({'id':trip_id}).then(res => {
        console.log(res, '111');
        this.ruleForm.customer = res.customer * 1
        this.ruleForm.batches = res.data_batches * 1
        this.ruleForm.trip = res.id * 1
        this.tripDetail_data = res

        this.getStepConfig(trip_id)

      }).catch(err => {
        console.log(err)
      })

    },
    //trip详情
    // getTripDetail(trip_id){
    //   tripDetail({'id':trip_id}).then(res => {

    //     this.tripDetail_data = res //获取Trip详情
    //     console.log(this.tripDetail_data,'获取Trip详情');

    //     this.ruleForm.customer = res.customer*1
    //     this.ruleForm.batches = res.data_batches*1
    //     // this.ruleForm.trip = res.id*1

    //     // this.init_trip_ihandle()
    //     this.ruleForm.trip = res.id * 1


    //   }).catch(err => {
    //     console.log(err)
    //   })
    // },

    // trip列表
    get_tripList() {
      // alert('trip列表')

      this.databatchesData_trip = []
      // this.ruleForm.trip = ''
      tripList({'data_batches':this.parameterData.data_batches_id}).then(res => {
        res.results.forEach(item => {
          item.hasChildren = true
          item.children = []
          item.node = 1
          item.row_key_id = 'tripList'+ item.id
        });
        // console.log(res, '111');
        this.databatchesData_trip = JSON.parse(JSON.stringify(res.results))


        console.log(this.databatchesData_trip, 'get_tripList');

      }).catch(err => {
        console.log(err)
      })
    },


    // 获取批次
    get_databatches() {
      this.databatchesData_batches = [] //patchList
      this.databatchesData_trip = [] //tripList

      databatches({'sort':'-id'}).then(res => {
        // console.log(res, '111');
        this.databatchesData_batches = res.results
        if (res.results.length>0) {
          this.parameterData.data_batches_id = res.results[0].id
        }

      }).catch(err => {
        console.log(err)
      })
    },

    // 获取客户
    // get_customers() {
    //   this.customersData = []
    //   this.databatchesData_batches = []
    //   this.databatchesData_trip = []
    //   customers().then(res => {
    //     console.log(res,'customers');
    //     this.customersData = res.results
    //   }).catch(err => {
    //     console.log(err)
    //   })
    // },
    getStepConfig(id = this.ruleForm.trip){
      this.tripStepKey = '';
      this.tripStepName = '';
      this.getStepConfigData = [];
      this.subStepConfigData = [];
      this.fileListData = [];
      console.log('this.tripStepKey-stepConfig', this.tripStepKey)
      tripDetail_get_step_config({'id':id}).then(res => {
        console.log(res,'tripDetail_get_step_config');
        this.getStepConfigData = res.results
        if (res.results.length) {
          this.tripStepKey = res.results[0].key
          this.handleRadioChange()
        }
        // console.log('this.tripStepKey', this.tripStepKey)
      }).catch(err => {
        console.log(err)
      })
    },
    // 跳转到错误详情页
    goDetail_ErrorDetai(row) {
      if (row.id) {
        // this.$router.push({ name: 'substepDetail', params: { id: row.id } })
        this.$router.push({ path: '/labelingPlatform/errorDetail/' + row.id });
      } else {
        this.$message('id不存在无法进入详情页');
      }

    },


  },
  // beforeDestroy() {
  //   clearInterval(this.timer);
  // }
}
</script>
<style>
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

.el-card__body {
  padding: 10px 20px;
}

body .el-table th.gutter {
  display: table-cell !important;
}
</style>
<style lang="scss">
// html body   .el-table__body-wrapper.is-scrolling-none {
//     min-height: 100% !important;
// }
html body .el-table__body-wrapper {
  height: 100% !important; //具体百分比可以根据自身情况调整
}

#moduledtail {
  .el-table {
    width: 360px !important;
  }
}


.margin {
  margin-right: 10px;
}

.cell {
  font-size: 13px;

  .el-table__indent {
    padding-left: 0 !important
  }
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

// .el-icon-circle-close::before{
//   color:red!important;
//   background: red!important;
// }
#copy:hover {
  color: blue;
}
</style>
<style scoped>
.st-table {
  padding: 10px;
}

table {
  border-collapse: collapse;
}

table,
th,
td {
  border: 0.5px solid rgba(204, 204, 204, 0.6)
}

td {
  height: 40px;
  min-width: 180px;
}

.bg {
  background: rgba(204, 204, 204, 0.6);
}

td {
  text-align: center;
  box-sizing: border-box;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
  word-break: break-all;
  line-height: 23px;
  padding-left: 10px;
  padding-right: 10px;
  font-size: 13px;
}

td:nth-child(odd) {
  background: rgba(137, 207, 240, 0.6);
  text-align: center;

}

.customers {
  margin-bottom: 10px;
}

#moduledtail button {
  margin-right: 20px;
}

/* 分隔样式 */
.custom-divider {
  border-top: 2px solid blue;
}
.gray-cell {
  background-color: #ccc; /* 灰色背景颜色 */
}

.align-left {
  text-align: left; /* 左对齐 */
}
html #tripDetail .el-table >>> .deleted-row {
  background-color: #ccc;
}
</style>
