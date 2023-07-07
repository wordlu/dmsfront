<template>
	<div id="substepDetail">
		<el-card class="box-card" style="margin-bottom:5px">
			<div slot="header" style="color:#303313;font-size:14px">
				子步骤详情页
			</div>

			<!-- <el-divider class="custom-divider"></el-divider> -->
			<table id="base-info" class="customers">

				<tr>
					<td>客户</td>
					<td class="gray-cell">
						{{subData.customer_name}}
					</td>
					<td>步骤ID</td>
					<td class="gray-cell">
						{{subData.id}}
					</td>
					<td>下发日期</td>
					<td class="gray-cell">
            {{subData.issued_date }}
					</td>
				</tr>

        <tr>
					<td>项目</td>
					<td class="gray-cell">
						{{subData.project_name}}
					</td>
					<td>小步骤</td>
					<td class="gray-cell">
						{{subData.child_step_name_display}}
					</td>
					<td>认领日期</td>
					<td>
            {{subData.claim_time}}
					</td>
				</tr>
        <tr>
					<td>批次</td>
					<td class="gray-cell">
						{{subData.data_batches}}
					</td>
					<td>负责人</td>
					<td>
						{{subData.manager_name}}
					</td>
					<td>结束日期</td>
					<td>
            {{subData.current_end_time}}
					</td>
				</tr>
        <tr>
					<td>Trip</td>
					<td class="gray-cell">

            <span v-for="(item, index) in subData.trip_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
						<!-- {{subData.trip_name}} -->
					</td>
					<td>状态</td>
  				<td :style="subData.status_font_color ? ('color: ' + subData.status_font_color) : ''">
						{{subData.status_display}}
					</td>
					<td>时长</td>
					<td class="gray-cell">
            {{ subData.total_seconds === null ? '' : formattedTime(subData.total_seconds) }}
            <!-- {{(subData.total_seconds/3600).toFixed(1)}} -->
					</td>
				</tr>
        <tr>
					<td>大步骤</td>
					<td class="gray-cell">
						{{subData.step_name_display}}
					</td>
					<td>返工次数</td>
					<td>
						{{subData.rework_nums}}
					</td>
					<td>框数</td>
					<td>
            {{subData.boxes_count}}
					</td>
				</tr>


			</table>

			<table id="path-info" class="customers">
        <thead>
          <tr>
            <td></td>
            <td>区域</td>
            <td>地址</td>
            <td>状态</td>
          </tr>
        </thead>
				<tr>
					<td>原始文件短名</td>
          <td>{{ subData.raw_file_zone_name }}</td>
					<td class="align-left">
            <span v-for="(item, index) in subData.raw_file_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
					</td>
          <td class="gray-cell">
            <span :style="subData.raw_file_exists ? '' : 'color: red;'">
              {{ subData.raw_file_exists ? '存在' : '不存在' }}
            </span>
            <span v-if="subData.raw_file_exists">
              {{ formatBytes(subData.raw_file_size_kb, 1) }}
            </span>
          </td>
				</tr>
				<tr>
					<td>下发目录</td>
          <td>{{ subData.issued_dir_zone_name }}</td>
					<td class="align-left">
						{{subData.issued_dir }}
					</td>
          <td class="gray-cell">
            <span :style="subData.issued_dir_exists ? '' : 'color: red;'">
              {{ subData.issued_dir_exists ? '存在' : '不存在' }}
            </span>
          </td>
				</tr>
				<tr v-for="(file_item, file_index) in subData.input_files_list" :key="'输入文件' + file_item.id">
					<td>输入文件{{ file_index +1 }}-路径</td>
          <td>{{ file_item.zone__name }}</td>
					<td class="align-left">
            <span v-for="(item, index) in file_item.short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
					</td>
          <td class="gray-cell">
            <span :style="file_item.is_exists ? '' : 'color: red;'">
              {{ file_item.is_exists? '存在':'不存在' }}
            </span>
            <span v-if="file_item.is_exists">
              {{ formatBytes(file_item.size_kb, 1) }}
            </span>
          </td>
				</tr>

        <tr v-for="(file_item, file_index) in subData.output_files_list" :key="'输出文件' + file_item.id">
          <td>输出文件{{ file_index + 1 }}-路径</td>
          <td>{{ file_item.zone__name }}</td>
          <td class="align-left">
            <span v-for="(item, index) in file_item.short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
          </td>
          <td class="gray-cell">
            <span :style="file_item.is_exists ? '' : 'color: red;'">
              {{ file_item.is_exists ? '存在' : '不存在' }}
            </span>
            <span v-if="file_item.is_exists">
              {{ formatBytes(file_item.size_kb, 1) }}
            </span>
          </td>
        </tr>
				<tr>
					<td>Jira链接</td>
          <td class="gray-cell">-</td>
					<td class="align-left">
						{{subData.jira_link}}
					</td>
          <td class="gray-cell">-</td>
				</tr>

			</table>

			<el-button type="success" size="mini" @click="edit()">编辑</el-button>
			<el-button type="success" size="mini" @click="statistics()">重新统计</el-button>
		</el-card>

    <el-card class="box-card" style="margin-bottom:5px">
			<div slot="header" style="color:#303313;font-size:14px">
        小步骤错误列表
			</div>
      <el-button type="success" size="mini" @click="addErr()">新建错误</el-button>
        <!-- 表格 -->
        <el-table ref="multipleTable" :data="errListData" tooltip-effect="dark" border style="width: 100%">
        <!-- 是否选中 -->
        <!-- <el-table-column type="selection" width="55">
        </el-table-column> -->

        <!-- <el-table-column label="项目编号" width="120">
          <template slot-scope="scope">{{ scope.row.project_number }}</template>
        </el-table-column> -->
        <el-table-column prop="project_number" label="错误类型" width="120" align="center">
          <template slot-scope="scope">
            <span style="text-decoration: underline; color: blue;"   @click="goDetail(scope.row)"><span type="text">{{ scope.row.error_type_display?scope.row.error_type_display:'无' }}</span></span>
          </template>
        </el-table-column>
        <el-table-column label="错误状态" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.status == 'Created'" style="color: blue;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Processing'" style="color: orange;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Finished'" style="color: green"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Error'" style="color: red;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Canceled'" style="color: gray;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Refuse'" style="color: gray;"> {{ scope.row.status_display }}</span>
          </template>
        </el-table-column>
        <el-table-column label="错误截图" align="center">
          <template slot-scope="scope">
            <el-link  style="text-decoration: underline"   v-if="scope.row.access_url" type="primary" :href="scope.row.access_url" target="_blank">URL</el-link>
            <span v-if="!scope.row.access_url" style="color: red;">无</span>
          </template>
        </el-table-column>
        <el-table-column label="报错人" align="center">
          <template slot-scope="scope">
            {{ scope.row.creater_name }}

          </template>
        </el-table-column>
        <el-table-column label="修改次数" align="center">
          <template slot-scope="scope">
            {{ scope.row.modify_count }}
          </template>
        </el-table-column>
        <el-table-column label="描述" align="center">
          <template slot-scope="scope">
            {{ scope.row.remark }}
          </template>
        </el-table-column>

      </el-table>
		</el-card>
      <!-- 编辑 -->
      <el-dialog title="编辑" :visible.sync=" createTask.dialogVisible " width="650px">
        <el-form :model=" ruleForm "  ref="ruleForm" label-width="140px" class="demo-ruleForm"
            style="width: 600px">

            <el-form-item label="认领时间"  v-if="fromList()">
              <el-date-picker
                v-model="ruleForm.claim_time"
                type="datetime"
                placeholder="认领时间"
                value-format="yyyy-MM-dd HH:mm:ss">
              </el-date-picker>
            </el-form-item>
            <el-form-item label="结束时间"  v-if="fromList()">
              <el-date-picker
                v-model="ruleForm.current_end_time"
                type="datetime"
                placeholder="结束时间"
                value-format="yyyy-MM-dd HH:mm:ss">
              </el-date-picker>
            </el-form-item>
            <el-form-item label="负责人"  v-if="fromList()">
                <el-select
                  v-model=" ruleForm.manager_id "
                  filterable
                  remote
                  placeholder="请输入邮箱"
                  :remote-method=" searchUser ">
                  <el-option
                    v-for="  item   in   user_options  "
                    :key=" item.id "
                    :label=" item.name "
                    :value=" item.id ">
                  </el-option>
                </el-select>
              </el-form-item>
            <el-form-item label="状态" >
              <!-- <el-input v-model=" ruleForm.status "></el-input> -->

              <el-select
                  v-model=" ruleForm.status "
                  >
                  <el-option
                    v-for="  item   in   ruleForm.status_list "
                    :key=" item.value "
                    :label=" item.display "
                    :value=" item.value ">
                  </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="返工次数"  v-if="fromList()">
              <el-input v-model=" ruleForm.rework_nums "></el-input>
            </el-form-item>
            <el-form-item label="框数"  v-if="fromList()">
              <el-input v-model=" ruleForm.boxes_count "></el-input>
            </el-form-item>
            <!-- 下部 -->
            <el-form-item label="原始文件短名"  v-if="fromList()">
              <el-select v-model="ruleForm.file_id">
                  <el-option
                    v-for="item in trip_raw_files"
                    :key="item.id"
                    :label="item.short_name"
                    :value="item.id">
                  </el-option>
                </el-select>
            </el-form-item>

            <el-form-item label="下发目录"  v-if="fromList()">
              <el-input v-model=" ruleForm.issued_dir "></el-input>
            </el-form-item>
            <el-form-item v-for="(file_item, file_index) in ruleForm.input_files_list" :key="'输入文件' + file_item.id" :label="'输入文件' + (file_index+1) + '-路径'"   v-if="fromList()">
              <el-col :span="6">
                <el-select v-model="file_item.zone_id" placeholder="请选择域">
                  <el-option
                    v-for="item in agent_zones"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                  </el-option>
                </el-select>
                <!-- <el-input v-model="file_item.zone__name"></el-input> -->
              </el-col>
              <el-col :span="18"><el-input v-model="file_item.path" placeholder="请输入文件路径"></el-input></el-col>
            </el-form-item>
            <el-form-item v-for="(file_item, file_index) in ruleForm.output_files_list" :key="'输出文件' + file_item.id" :label="'输出文件' + (file_index + 1) + '-路径'"   v-if="fromList()">
              <el-col :span="6">
                <el-select v-model="file_item.zone_id" placeholder="请选择域">
                  <el-option
                    v-for="item in agent_zones"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                  </el-option>
                </el-select>
                <!-- <el-input v-model="file_item.zone__name"></el-input> -->
              </el-col>
              <el-col :span="18"><el-input v-model="file_item.path" placeholder="请输出文件路径"></el-input></el-col>
            </el-form-item>
            <el-form-item label="Jira链接"  v-if="fromList()">
              <el-input v-model=" ruleForm.jira_link "></el-input>
            </el-form-item>

        </el-form>
        <!-- 表单结束 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click=" cancelsub ">取 消</el-button>
          <el-button type="primary" @click=" submitForm('ruleForm') ">确 定</el-button>
        </span>
      </el-dialog>

	</div>
</template>

<script>
// import labelingTable from './components/labelingTable.vue'
import {
	child_step_file,
  label_error_List,
  get_user,
  put_child_step,
  add_label_error,
  statistics_child_step,
  trip_raw_file_list,
  agent_zone_list
} from "@/api/labeling_ldp.js";

export default {
	components: {
		// videoConent,
	},
	data() {
		return {
      subData:{},
      tableData:[],
      errListData:[],
       // 编辑模块
      createTask: {
        dialogVisible: false,
      },
      //编辑
      ruleForm: {
        // customer:'',
      },
      user_options: [],
      // 原始文件列表
      trip_raw_files: [],
      agent_zones: []

    };
	},
	computed: {
		lang() {
			return this.$store.getters.language;
		},
	},
	watch: {
		lang(val) {
			console.log(val, "val");
		},
	},
  created() {
    this.getChildStepFile()
    this.get_agent_zone_list()

    this.searchUser()

    this.fromList() //来源


  },
  methods: {
    fromList(){
      return this.$route.query.form=='myList'?false :true
    },
    // 秒转化时间
    formattedTime(seconds) {
      if (!seconds) {
        return seconds
      }
      seconds = Math.floor(seconds)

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
    // 自适应文件大小单位
    formatBytes(file_size, float_len = 2) {
      // file_size单位为kb
      if (!file_size) return "0KB";
      const size_list = ["KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
      let size_pos = Math.floor(Math.log(file_size) / Math.log(1024));
      return parseFloat((file_size / Math.pow(1024, size_pos)).toFixed(float_len)) + size_list[size_pos];
    },
    //重新统计
    statistics() {
      statistics_child_step(this.$route.params.id).then(res => {
        this.$message({
          message: '后台正在重新统计,大约1分钟后刷新查看',
          type: 'success'
        });
      }).catch(err => {
        // console.log(err)
        // this.$message({
        //   message: err.error_message,
        //   type: 'error'
        // });
      })
    },


    addErr(){
      add_label_error({'child_step_file':this.subData.id}).then(res => {
        console.log(res,'user');
        this.goDetail(res)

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
    edit() {
      // 编辑  写入数据
      this.createTask.dialogVisible = true
      this.ruleForm = JSON.parse(JSON.stringify(this.subData));
    },
    cancelsub(){
      this.createTask.dialogVisible = false
      // this.init_handle(this.ruleForm.id)

    },
    //
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          // todo
          put_child_step(this.ruleForm)
            .then(res => {
              this.$message({
                message: '编辑成功',
                type: 'success'
              });
              // 刷新列表页
              this.createTask.dialogVisible = false;

              // this.init_handle(this.ruleForm.id)
              this.getChildStepFile()
            })
            .catch(err => {
              // this.$message({
              //   message: err.error_message,
              //   type: 'error'
              // });

              console.log(err);
              // this.getList()
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    getChildStepFile(){
      // 当前写死 todo 需要从trip详情获取id--------------
      let child_step_file_id = this.$route.params.id;
      this.get_trip_raw_file_list(child_step_file_id);
      child_step_file({id: child_step_file_id }).then(res=>{
        console.log(res);
        this.subData = res
        if (this.subData.id) {
          this.getErrList(this.subData.id)
        }

      }).catch(err=>{
        console.log();
        if (err.detail =="list index out of range") {
          this.$message('当前id无数据');
          // setTimeout(() => {

          //   history.back();
          // }, 3000);

        }
      })
    },
    getErrList(id){
      // let id = 1
      label_error_List({'child_step_file_id':id}).then(res=>{
        console.log(res);
        this.errListData = res.results
      })
    },
        // 跳转到详情页
    goDetail(row) {
      if (row.id) {
        // this.$router.push({ name: 'substepDetail', params: { id: row.id } })
        this.$router.push({ path: '/labelingPlatform/errorDetail/' + row.id });

      }else{
        this.$message('id不存在无法进入详情页');
      }
      // alert('详情')
      // return
      // this.$router.push({ path: '/batchDetail/'+row.id })
    },

    // 获取可选的原始文件下拉列表
    get_trip_raw_file_list(child_step_file_id) {
      trip_raw_file_list({'child_step_file_id': child_step_file_id }).then(res => {
        console.log(res, 'trip_raw_file_list');
        this.trip_raw_files = res.results.map(item => {
          return {
            'id': item.id, 'short_name': item.short_name.map(c => {
              return c.word
            }).join('')
          }
        })
      }).catch(err => {
        console.log(err)
      })
    },
    // 获取所有空间域下拉列表
    get_agent_zone_list() {
      agent_zone_list().then(res => {
        console.log(res, 'agent_zone_list');
        this.agent_zones = res.results;
      }).catch(err => {
        console.log(err)
      })
    }
  },
};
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

#base-info td:nth-child(odd) {
	background: rgba(137, 207, 240, 0.6);
	text-align: center;
}

#path-info td:nth-child(1) {
	background: rgba(137, 207, 240, 0.6);
	text-align: center;
}
#path-info thead td:nth-child(n+1) {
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
