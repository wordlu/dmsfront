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
            <el-select filterable v-model="parameterData.data_batches_id"  style="width:160px" @change="parameterData.step_key = ''">
              <!-- <el-option label="全部" value=""></el-option> -->
            <el-option v-for="item in databatchesData_batches" :label="item.name" :value="item.id" :key="item.id"></el-option>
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
          <td>内容显示：</td>
          <td>
                <el-checkbox v-model="content_fiftter.status" >状态</el-checkbox>
                <el-checkbox v-model="content_fiftter.err" >错误</el-checkbox>
                <el-checkbox v-model="content_fiftter.other" >其它</el-checkbox>
              </td>
        </tr>
        <tr>
          <td>列显示：</td>
          <td>
            <el-checkbox v-model="column_filter[item.key+'_'+item.id]" v-for="item in subStepConfigData" :key="item.id" :label="item.name_display"></el-checkbox>
          </td>
        </tr>

      </table>
      <el-divider class="custom-divider"></el-divider>


    </el-card>
    <el-card class="box-card" style="margin-bottom:5px">
      步骤页签：<div style="margin-top: 20px">
      <el-radio-group v-model="tripStepKey" @change="handleRadioChange()" size="small">

        <el-radio-button v-for="item in getStepConfigData" :label="item.key"  :key="item.id" >{{item.name}}</el-radio-button>
      </el-radio-group>
    </div>
    </el-card>


    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        文件列表
      </div>



      <!-- <el-button type="success" size="mini" @click="">编辑</el-button>


      <el-button type="info" disabled  size="mini" @click="">创建文件</el-button>
      <el-button type="success" size="mini" @click="cxzc()">重新注册文件</el-button>
      <el-button type="danger" size="mini" @click="deleteFile()">删除文件</el-button>
      <el-button type="success" size="mini" @click="recheck_files()">重新检查文件</el-button>
      <el-button type="success" size="mini" @click="edit_jira()">重读JIRA结果</el-button>
      <el-button type="success" size="mini" @click="">批量改状态</el-button> -->

      <!-- table -->
      <el-table ref="stepTable_data" :data="fileListData" tooltip-effect="dark" border style="width: 100%;margin-top:10px" @selection-change="handleSelectionChange" :row-class-name="getRowClassName" :cell-style="getCellStyle">
        <!-- 是否选中 -->
        <el-table-column type="selection" width="55" align="center">
        </el-table-column>
        <el-table-column prop="project_number" label="文件短名" width="120" align="center">
          <template slot-scope="scope">
            <!-- <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span> -->
            <!-- customer_short_name -->
            <!-- {{ scope.row.name }} -->
            <!-- <div style="text-align: center;"> -->
              <span v-for="(item, index) in scope.row.name">
                <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
                <span v-else>{{ item.word }}</span>
              </span>
              <div><span v-if="!scope.row.is_exists" style="color: red;">丢失</span></div>
              <div><span v-if="scope.row.delete_time" style="color: red;">已删除</span></div>
            <!-- </div> -->
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="信息汇总" width="130" header-align="center">
          <template slot-scope="scope">

            时长：{{ scope.row.duration_seconds === null ? '' : formattedTime(scope.row.duration_seconds) }}
            <br />
            帧数：{{ scope.row.frames }}
            <br />
            下发：{{ step_data.issued_date }}


          </template>
        </el-table-column>


        <el-table-column :label="tripStepName" header-align="center">
              <el-table-column v-for="item in subStepConfigData" v-if="column_filter[item.key+'_'+item.id]" :label="item.name_display" :key="item.id" :column-key="item.key" width="150" header-align="center">
              <template slot-scope="scope">

                姓名：{{ (scope.row.child_step[item.key] || {}).manager_name }} {{ formattedTime((scope.row.child_step[item.key] || {}).total_work_seconds) }}<br>
                <span v-if="content_fiftter.status">状态：{{ (scope.row.child_step[item.key] || {}).status_display}}<br></span>
                <span v-if="content_fiftter.err">错误：
                  <span v-for="(item, index) in (scope.row.child_step[item.key] || {}).label_error">
                    <el-link  @click="goDetail_ErrorDetai(item)">{{ item.error_type_display ? item.error_type_display : '无' }}</el-link>&nbsp;
                  </span>
                  <br/>
                </span>
                <span v-if="content_fiftter.other">

                  Jira：<span v-if="(scope.row.child_step[item.key] || {}).jira_link">
                      <el-link :href="scope.row.child_step[item.key].jira_link" target="_blank">{{ scope.row.child_step[item.key].jira_name }}</el-link>
                    </span><br/>

                  输出：{{ (scope.row.child_step[item.key] || {}).output_file }}<br>
                </span>
                <el-button type="text" icon="el-icon-edit" v-if="(scope.row.child_step[item.key] || {}).id" @click="goDetail((scope.row.child_step[item.key] || {}).id)"></el-button>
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
  customers,
  projects,
  tripList,
  tripDetail,
  get_one_databatches_detail,
  stepDetail ,
  tripDetail_get_step_config,
  substepDetail,
  trip_page_fileList,
  get_user,
  edit_tripDetail,
  register_file,
  delete_file,
  statistics_trip,
  check_files,
  getCompanys,
  get_trip_status_list,
  read_jira,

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
      databSubStepList:[],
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
      ruleFormJira:{
        id:'',
        jira_link:'',
        // "jira_link": "https://liangdao.atlassian.net/jira/software/projects/DLMC/boards/45?selectedIssue=DLMC-12906&text=LJ19537_20230421_013555_76-85"
      },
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
      step_data:{},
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
      tripStepName:'',//大步骤名
      tripStepId:'',//大步骤ID
      getStepConfigData:[],//大步骤配置
      subStepConfigData:[],//小步骤配置
      fileListData: [],
      multipleSelection: [],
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
        this.getList()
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

    this.getList()
  },
  methods: {
    get_stepList(){
      patchGetStep({
        'id':this.parameterData.data_batches_id
      }).then(res => {
        this.databStepList = res.results

        console.log(this.databStepList,'step')

      }).catch(err => {
        console.log(err)
      })
    },
    getList(){
      my_tasks(this.parameterData).then(res=>{
        console.log( this.tableData,'my_tasks');

        this.tableData = JSON.parse(JSON.stringify(res.results?res.results.task_list:[]));
        this.statistics_infoData = res.results.statistics_info
      })
    },
    get_substepList(){
      patchGetSubStep({
        'id':this.parameterData.data_batches_id,
        'step_key':this.parameterData.step_key
      }).then(res => {
        this.databSubStepList = res.results

        console.log(this.databStepList,'substep')

      }).catch(err => {
        console.log(err)
      })
    },












    //重读jira 获取小步骤
    jira_sub(){
      // this.tripStepId  1549
      substepDetail({'step_id':this.tripStepId,'categories':'background'}).then(res => {
        this.ruleFormJiraSubstepDetail =JSON.parse(JSON.stringify(res.results));


        this.ruleFormJira.id= this.ruleFormJiraSubstepDetail[0].id||'';
        // console.log( this.ruleFormJira.id,' this.ruleFormJira.id');



        console.log(res,'jira_sub');
      }).catch(err => {
        console.log(err)
      })

    },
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
    handleSelectionChange(val) {
      this.multipleSelection = val;
      // this.filtersData[0].value = this.multipleSelection
      console.log(this.multipleSelection);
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
    statistics() {
      statistics_trip(this.ruleForm.trip).then(res => {
        this.$message({
          message: '后台正在重新统计',
          type: 'success'
        });
      }).catch(err => {
        console.log(err)
      })
    },
    cxzc(){
      register_file(this.tripStepId).then(res => {
        this.getFileList();
        this.$message({
          message: '重新注册已执行',
          type: 'success'
        });

      }).catch(err => {
        console.log(err)
      })
    },
    deleteFile(){
      if (this.multipleSelection.length < 1) {
        this.$message({
          message: '请选中文件',
          type: 'warning'
        });
        return
      }
      let idList = []
      this.multipleSelection.forEach(item => {
        if (item.id) {
          idList.push(item.id)
        }
      });
      delete_file(idList.join(',')).then(res => {
        this.getFileList();
        this.$message({
                message: '已经删除',
                type: 'success'
              });

      }).catch(err => {
        console.log(err)
      })
    },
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

    // edit() {
    //   // 编辑  写入数据
    //   this.createTask.dialogVisible = true
    //   this.ruleFormEdit =JSON.parse(JSON.stringify(this.tripDetail_data));
    // },

    // 编辑模块
    // submitForm(formName) {
    //   this.$refs[formName].validate(valid => {
    //     if (valid) {
    //       edit_tripDetail(this.ruleFormEdit)
    //         .then(res => {
    //           this.$message({
    //             message: '编辑成功',
    //             type: 'success'
    //           });
    //           // 刷新列表页
    //           this.createTask.dialogVisible = false;
    //           this.changeTrip(this.ruleForm.trip)//获取trip详情

    //         })
    //         .catch(err => {
    //           this.$message({
    //             message: err.message_cn,
    //             type: 'error'
    //           });

    //           console.log(err);
    //           // this.getList()
    //         });
    //     } else {
    //       console.log("error submit!!");
    //       return false;
    //     }
    //   });
    // },
    // edit_jira() {
    //   // 重读jira
    //   this.createTask.jira = true
    //   this.jira_sub()

    // },
    // cancelsubJira(){
    //   this.createTask.jira = false
    // },
    // 重读jira
    // submitFormJira(formName) {
    //   this.$refs[formName].validate(valid => {
    //     if (valid) {
    //       read_jira(this.ruleFormJira)
    //         .then(res => {
    //           this.$message({
    //             message: '正在重读jira',
    //             type: 'success'
    //           });
    //           // 刷新列表页
    //           this.createTask.jira = false;
    //           this.changeTrip(this.ruleForm.trip)//获取trip详情

    //         })
    //         .catch(err => {
    //           this.$message({
    //             message: err.message,
    //             type: 'error'
    //           });

    //           console.log(err);
    //           // this.getList()
    //         });
    //     } else {
    //       console.log("error submit!!");
    //       return false;
    //     }
    //   });
    // },
    // get_child_step(){
    //   substepDetail().then(res => {
    //     console.log(res,'user');
    //     // this.user_options = res.data
    //     // todo

    //   }).catch(err => {
    //     console.log(err)
    //   })
    // },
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
      this.step_data = {};
      this.fileListData = [];
      // this.$refs.stepTable_data.data = [];
      this.tripStepName = '';
      this.subStepConfigData = [];
      // console.log('页签变化', this.tripStepKey, val)
      if (!this.tripStepKey) {
        return
      }
      this.setStep()
      this.getSubStepConfig()
    },

    setStep() {
      if (!this.tripStepKey) {
        return
      }
      this.step_data= this.tripDetail_data[this.tripStepKey]; //大步骤信息
      console.log('大步骤页签改变了，当前选中的值为：', this.tripStepKey,this.tripDetail_data[this.tripStepKey]);
      // 修改步骤名字
      this.getKeyObject()
      // this.tripStepName = obj.name
      // console.log(obj,'obj');
      // this.tripStepId = obj.id

       // 获取小步骤列表
      // this.getSubStepConfig()
      this.getFileList()

    },


    getKeyObject(){
      let value = this.tripStepKey;
      const targetObj = this.getStepConfigData.find(obj => obj.key === value);

      if (targetObj) {
        const { name, id } = targetObj;
        // console.log(`Name: ${name}, Age: ${id}`);
        this.tripStepId = id
        this.tripStepName = name
      }
      // return targetObj
    },

    getFileList(){

      let param = {
        'step_id':this.tripStepId,
        'trip_id':this.ruleForm.trip
      }
      trip_page_fileList(param).then(res => {
        this.fileListData = res.results || []
        // this.fileListData = res
        // const clonedData = JSON.parse(JSON.stringify(res.results));
        // // let data = res.results
        // this.subStepConfigData = []
        // this.subStepConfigData= [...res.results];
        console.log(res,'getSubStepConfig///');
      }).catch(err => {
        console.log(err)
      })
    },
    getSubStepConfig() {
      this.column_filter = {};
      substepDetail({'step_id':this.tripStepId}).then(res => {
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
      if (!this.ruleForm.batches) {
        return
      }
      this.databatchesData_trip = []
      // this.ruleForm.trip = ''
      tripList({'data_batches':this.ruleForm.batches}).then(res => {
        // console.log(res, '111');
        this.databatchesData_trip = res.results
        console.log(res, 'get_tripList');

      }).catch(err => {
        console.log(err)
      })
    },


    // 获取批次
    get_databatches() {
      this.databatchesData_batches = []
      this.databatchesData_trip = []
      databatches({'sort':'-id'}).then(res => {
        // console.log(res, '111');
        this.databatchesData_batches = res.results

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
      this.step_data = {};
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
