<template>
	<div id="myTaskList">
		<el-card class="box-card" style="margin-bottom:5px">
			<div slot="header" style="color:#303313;font-size:14px">
				我的任务
			</div>

			<!-- <el-divider class="custom-divider"></el-divider> -->
			<table class="customers">

				<tr>
					<td>批次</td>
					<td>
            <el-select filterable v-model="ruleForm.data_batches_id"  style="width:160px" @change="ruleForm.step_key = '';ruleForm.child_step_key = '';ruleForm.status = ''">
              <el-option label="全部" value=""></el-option>
            <el-option v-for="item in databatchesData_batches" :label="item.name" :value="item.id" :key="item.id"></el-option>
          </el-select>
					</td>
					<td>大步骤</td>
					<td>
            <el-select filterable v-model="ruleForm.step_key"  style="width:160px" @change="ruleForm.child_step_key = '';ruleForm.status = ''">
              <el-option label="全部" value=""></el-option>
            <el-option v-for="item in databStepList" :label="item.display" :value="item.value" :key="item.value"></el-option>
          </el-select>
					</td>
				</tr>

        <tr>
					<td>小步骤</td>
					<td>
            <el-select filterable v-model="ruleForm.child_step_key"  style="width:160px" @change="ruleForm.status = ''">
              <el-option label="全部" value=""></el-option>
            <el-option v-for="item in databSubStepList" :label="item.display" :value="item.value" :key="item.value"></el-option>
          </el-select>
					</td>
					<td>小步骤状态</td>
					<td>
            <el-select filterable v-model="ruleForm.status"  style="width:160px" >
              <el-option label="全部" value=""></el-option>
            <el-option v-for="item in databSubStepListStatus" :label="item.display" :value="item.value" :key="item.value"></el-option>
          </el-select>
					</td>
				</tr>

        <tr>
					<td>认领日期范围</td>
					<td>
            <el-date-picker style="width:160px"
              v-model="ruleForm.claim_time_after"
              type="date"
              value-format="yyyy-MM-dd">
            </el-date-picker>
					</td>
					<td>至</td>
					<td>
            <el-date-picker style="width:160px"
              v-model="ruleForm.claim_time_before"
              type="date"
              value-format="yyyy-MM-dd">
            </el-date-picker>
					</td>
				</tr>
        <tr>
					<td>状态性质</td>
					<td colspan="3" >
            <el-checkbox-group v-model="checkList">
              <el-checkbox v-for="item in databatches_enumsData" :label="item.value">{{item.display}}</el-checkbox>
            </el-checkbox-group>
					</td>


				</tr>
			</table>
      <table>

      </table>
		</el-card>

    <el-card class="box-card" style="margin-bottom:5px">
			<div slot="header" style="color:#303313;font-size:14px">
        统计
			</div>
      <table class="customers">

        <tr>
          <td>文件数</td>
          <td>
          {{statistics_infoData.field_count}}
          </td>
          <td>总时长</td>
          <td>
            {{statistics_infoData.total_seconds}}
          </td>
          <td>总帧数</td>
          <td>
            {{statistics_infoData.total_frames}}
          </td>
        </tr>




      </table>
      <el-button type="success" size="mini" @click="">认领新任务</el-button>
      <el-button type="success" size="mini" @click="">批量修改状态</el-button>
      排序：
      <el-select filterable v-model="sort_sort"  style="width:160px" @change="ruleForm.child_step_key = '';ruleForm.status = ''">
          <el-option label="认领时间" value="start_time"></el-option>
          <el-option label="结束时间" value="end_time"></el-option>
          <el-option label="大步骤顺序" value="step"></el-option>
          <el-option label="小步骤顺序" value="child_step"></el-option>
          <el-option label="原始文件名" value="raw_file_name"></el-option>
          <el-option label="小步骤状态" value="child_step_status"></el-option>
      </el-select>

      <el-select filterable v-model="sort_pre"  style="width:160px" @change="ruleForm.child_step_key = '';ruleForm.status = ''">
          <el-option label="从大到小" value=""></el-option>
          <el-option label="从小到大" value="-"></el-option>

      </el-select>
      <!-- table -->
      <el-table ref="tableData" :data="tableData" tooltip-effect="dark" border style="width: 100%;margin-top:10px"  @selection-change="handleSelectionChange">
        <!-- 是否选中 -->
        <el-table-column type="selection" width="55">
        </el-table-column>
        <el-table-column prop="id" label="小步骤ID" width="120" align="center">
          <template slot-scope="scope">
            <span @click="goDetail_substepDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span>
          </template>
        </el-table-column>
        <el-table-column prop="raw_file_short_name" label="批次" width="120" header-align="center">
          <template slot-scope="scope">

            <span v-for="(item, index) in scope.row.data_batches_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="raw_file_short_name" label="原始文件短名" width="120" align="center">
          <template slot-scope="scope">

            <span v-for="(item, index) in scope.row.raw_file_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="step_name_display" label="步骤" width="120" align="center">
          <template slot-scope="scope">
            {{scope.row.step_name_display}}
            <br>
            {{scope.row.child_step_name_display}}

          </template>
        </el-table-column>
        <el-table-column prop="status_display" label="小步骤状态" width="120" align="center">
          <template slot-scope="scope">
            <!-- 背景颜色 -->
            <!-- <span  @click="goDetail_substepDetail(scope.row)" :style="{ color: scope.row.status_backgroud_color }" > {{scope.row.status_display}}</span> -->
            <!-- 字体颜色 -->
            <span  @click="goDetail_substepDetail(scope.row)" :style="{ color: scope.row.status_font_color }" > {{scope.row.status_display}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="小步骤错误" width="120" align="center">
          <template slot-scope="scope">
            <span v-for="(item, index) in scope.row.label_errors">

              <el-link  @click="goDetail_ErrorDetai(item)">{{ item.error_type_display?item.error_type_display:'无' }}</el-link>
              <br>
            </span>
            <el-link  @click="addErr( scope.row.id)">
              <i  class="el-icon-plus"></i>
            </el-link>

          </template>
        </el-table-column>
        <el-table-column prop="manager_name" label="负责人" width="120" align="center">
        </el-table-column>
        <el-table-column prop="project_number" label="前后小步骤" width="120" align="center">
          <template slot-scope="scope">
            {{scope.row.previous_child_step_file?scope.row.previous_child_step_file.child_step_name_display:'无前小步骤'}}   {{scope.row.previous_child_step_file?scope.row.previous_child_step_file.manager_name:''}}
            {{scope.row.next_child_step_file?scope.row.next_child_step_file.child_step_name_display:'无后小步骤'}} {{scope.row.next_child_step_file?scope.row.next_child_step_file.manager_name:''}}



          </template>
        </el-table-column>


      </el-table>
		</el-card>

	</div>
</template>

<script>


import {
  my_tasks,
  databatches,
  add_label_error,
  databatches_enums,
  patchGetStep,
  patchGetSubStep,
  patchGetSubStepStatus,
  statistics_info
} from "@/api/labeling_ldp.js";
export default {
  components:{
    // videoConent,
    // labelingTable,
    // labelingChart,
    // labelingDialog
  },
  data(){
    return{
      errData:{},
      tableData:[],
      ruleForm:{
        data_batches_id:'',//批次ID
        step_key:"",//大步骤
        child_step_key:"",//小步骤
        status:"",//小步骤状态
        claim_time_after:'',//认领时间范围
        claim_time_before:'',//认领时间范围
        status_type:"",//状态性质
        sort:'start_time'
      },
      sort_sort:'start_time',
      sort_pre:'',
      checkList:[],
      databatchesData_batches:[],
      databStepList:[],
      databSubStepList:[],
      databSubStepStatusList:[],
      databSubStepListStatus:[],
      multipleSelection: [],
      table_list:[],
      databatches_enumsData:[],
      statistics_infoData:{},

    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  watch: {
    lang(val){
      console.log(val,'val')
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

    'ruleForm.claim_time_after': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        // this.get_databatches()
        this.getList()

      }
    },
    'ruleForm.claim_time_before': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        // this.get_databatches()
        this.getList()

      }
    },


    'ruleForm.data_batches_id': {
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
    'ruleForm.step_key': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        this.get_substepList()
        this.getList()
      }
    },
    'ruleForm.child_step_key': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        this.get_substepListStatus()
        this.getList()
      }
    },
    'ruleForm.status': {
      handler(new_val, old_val) {
        if (new_val == old_val) {
          return
        }
        this.getList()
        console.log(this.checkList,'list');
      }
    },
    'checkList': {
      handler(new_val, old_val) {
        console.log(new_val);
        this.ruleForm.status_type =this.checkList.join(',');
        this.getList()
      }
    },
    'sort_sort': {
      handler(new_val, old_val) {
        this.ruleForm.sort =this.sort_pre+this.sort_sort
        this.getList()
      }
    },
    'sort_pre': {
      handler(new_val, old_val) {
        this.ruleForm.sort =this.sort_pre+this.sort_sort
        this.getList()
      }
    },



  },
  created(){
    this.get_databatches()


    this.get_status_type()
    this.setTime()


    this.get_statistics_info()



  },
  mounted() {

    this.getList()
  },
  methods:{
    get_statistics_info(){

      statistics_info({
      }).then(res => {
        // this.databStepList = res.results
        this.statistics_infoData = res
        console.log(res,'statistics_info')

      }).catch(err => {
        console.log(err)
      })
    },
    // patchGetSubStepStatus

    get_stepList(){
      patchGetStep({
        'id':this.ruleForm.data_batches_id
      }).then(res => {
        this.databStepList = res.results

        console.log(this.databStepList,'step')

      }).catch(err => {
        console.log(err)
      })
    },
    get_substepList(){
      patchGetSubStep({
        'id':this.ruleForm.data_batches_id,
        'step_key':this.ruleForm.step_key
      }).then(res => {
        this.databSubStepList = res.results

        console.log(this.databStepList,'substep')

      }).catch(err => {
        console.log(err)
      })
    },
    get_substepListStatus(){
      patchGetSubStepStatus({
        'id':this.ruleForm.data_batches_id,
        'step_key':this.ruleForm.step_key,
        'child_step_key':this.ruleForm.child_step_key,
      }).then(res => {
        this.databSubStepListStatus = res.results

        console.log(this.databStepList,'substep')

      }).catch(err => {
        console.log(err)
      })
    },
    get_status_type(){
      databatches_enums().then(res => {
        this.databatches_enumsData = res.status.choices
        console.log(res,'性质状态')
        this.checkList = this.databatches_enumsData.map(obj => obj.value);

      }).catch(err => {
        console.log(err)
      })
    },
    addErr(id){
      add_label_error({'child_step_file':id}).then(res => {
        this.goDetail_ErrorDetai(res)

      }).catch(err => {
        console.log(err)
      })
    },
    getStatusStyle(status) {
      // 根据状态返回对应的样式对象 to do
      // if (status === 'Active') {
      //   return { color: 'green' };
      // } else if (status === 'Inactive') {
      //   return { color: 'red' };
      // }
      // 默认样式
      return {};
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
      this.table_list = [];
      this.multipleSelection.forEach(item => {
        if (item.id) {
          this.data_batches_id_list.push(item.id)
        }
      });
      // console.log(this.multipleSelection);
    },

    // 获取批次
    get_databatches() {
      databatches({'sort':'-id'}).then(res => {
        this.databatchesData_batches = res.results

      }).catch(err => {
        console.log(err)
      })
    },

    getList(){
      my_tasks(this.ruleForm).then(res=>{
        console.log( this.tableData,'my_tasks');
        this.tableData = JSON.parse(JSON.stringify(res.results));



      })
    },
    setTime(){
      // 获取当前时间
      const currentDate = new Date();

      // 格式化当前时间为 'yyyy-MM-dd' 的字符串
      const currentDateString = currentDate.toISOString().split('T')[0];

      // 获取 31 天前的日期
      const thirtyOneDaysAgo = new Date();
      thirtyOneDaysAgo.setDate(currentDate.getDate() - 31);
      const thirtyOneDaysAgoString = thirtyOneDaysAgo.toISOString().split('T')[0];

      // 将 31 天前的日期作为认领日期范围的开始时间，当前日期作为结束时间
      this.ruleForm.claim_time_after = thirtyOneDaysAgoString;
      this.ruleForm.claim_time_before = currentDateString;
    },
    // http://localhost:1024/labelingPlatform/substepDetail/13
    goDetail_ErrorDetai(row) {
      if (row.id) {
        // this.$router.push({ name: 'substepDetail', params: { id: row.id } })
        this.$router.push({ path: '/labelingPlatform/errorDetail/' + row.id });

      }else{
        this.$message('id不存在无法进入详情页');
      }

    },
    goDetail_substepDetail(row) {
      if (row.id) {
        // this.$router.push({ name: 'substepDetail', params: { id: row.id } })
        this.$router.push({ path: '/labelingPlatform/substepDetail/' + row.id });

      }else{
        this.$message('id不存在无法进入详情页');
      }

    },
  }
}
</script>
<style>
body{
  padding-right: 0 !important
}
</style>

<style lang="scss">
body{
  padding-right: 0 !important
}

</style>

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
		padding-left: 0 !important;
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
	border: 0.5px solid rgba(204, 204, 204, 0.6);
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
</style>

