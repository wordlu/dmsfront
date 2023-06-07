<template>
	<div id="substepDetail">
		<el-card class="box-card" style="margin-bottom:5px">
			<div slot="header" style="color:#303313;font-size:14px">
				子步骤详情页
			</div>

			<!-- <el-divider class="custom-divider"></el-divider> -->
			<table class="customers">

				<tr>
					<td>客户</td>
					<td>
						{{subData.customer_short_name}}
					</td>
					<td>步骤ID</td>
					<td>
						{{subData.id}}
					</td>
					<td>下发时间</td>
					<td>
            {{subData.create_time}}
					</td>
				</tr>

        <tr>
					<td>项目</td>
					<td>
						{{subData.project_name}}
					</td>
					<td>小步骤</td>
					<td>
						{{subData.child_step_name_display}}
					</td>
					<td>认领日期</td>
					<td>
            {{subData.claim_time}}
					</td>
				</tr>
        <tr>
					<td>批次</td>
					<td>
						{{subData.data_batches}}
					</td>
					<td>编辑人</td>
					<td>
						{{subData.creator_name}}
					</td>
					<td>结束日期</td>
					<td>
            {{subData.current_end_time}}
					</td>
				</tr>
        <tr>
					<td>Trip</td>
					<td>

            <span v-for="(item, index) in subData.trip_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
						<!-- {{subData.trip_name}} -->
					</td>
					<td>状态</td>
					<td>
						{{subData.status}}
					</td>
					<td>时长-小时</td>
					<td>
            {{subData.total_seconds}}
					</td>
				</tr>
        <tr>
					<td>大步骤</td>
					<td>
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

			<table class="customers">

				<tr>
					<td>原始文件短名</td>
					<td>
						{{subData.raw_file_name}}
					</td>
				</tr>
				<tr>
					<td>下发目录</td>
					<td>
						{{subData.customer_short_name}}
					</td>
				</tr>
				<tr>
					<td>输入文件-路径</td>
					<td>
						{{subData.input_file}}
					</td>
				</tr>
				<tr>
					<td>输出文件-路径</td>
					<td>
						{{subData.output_file}}
					</td>
				</tr>
				<tr>
					<td>Jira链接</td>
					<td>
						{{subData.jira_link}}
					</td>
				</tr>

			</table>

			<el-button type="success" size="mini" @click="">编辑</el-button>
			<el-button type="success" size="mini" @click="">重新统计</el-button>
		</el-card>

    <el-card class="box-card" style="margin-bottom:5px">
			<div slot="header" style="color:#303313;font-size:14px">
        小步骤错误列表
			</div>
      <el-button type="success" size="mini" @click="">新建错误</el-button>
        <!-- 表格 -->
        <el-table ref="multipleTable" :data="errListData" tooltip-effect="dark" border style="width: 100%">
        <!-- 是否选中 -->
        <!-- <el-table-column type="selection" width="55">
        </el-table-column> -->

        <!-- <el-table-column label="项目编号" width="120">
          <template slot-scope="scope">{{ scope.row.project_number }}</template>
        </el-table-column> -->
        <el-table-column prop="project_number" label="错误类型" width="120">
          <template slot-scope="scope">
            <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.error_type }}</el-button></span>
          </template>
        </el-table-column>
        <el-table-column label="错误状态">
          <template slot-scope="scope">
            {{ scope.row.status_display }}
            <!-- {{ scope.row.status }} -->

            <!-- <span v-for="(item, index) in scope.row.mask_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span> -->
          </template>
        </el-table-column>
        <el-table-column label="错误截图">
          <template slot-scope="scope">

            <a :href="scope.row.error_img_url" target="_blank">{{ scope.row.error_img_url }}</a>

          </template>
        </el-table-column>
        <el-table-column label="报错人">
          <template slot-scope="scope">
            {{ scope.row.creater_name }}

          </template>
        </el-table-column>
        <el-table-column label="修改次数">
          <template slot-scope="scope">
            {{ scope.row.modify_count }}
          </template>
        </el-table-column>
        <el-table-column label="描述">
          <template slot-scope="scope">
            {{ scope.row.remark }}
          </template>
        </el-table-column>

      </el-table>
		</el-card>

	</div>
</template>

<script>
// import labelingTable from './components/labelingTable.vue'
import {
	child_step_file,
  label_error_List
} from "@/api/labeling_ldp.js";

export default {
	components: {
		// videoConent,
		// labelingTable,
		// labelingChart,
		// labelingDialog
	},
	data() {
		return {
      subData:{},
      tableData:[],
      errListData:[],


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
  },
	methods: {
    getChildStepFile(){
      child_step_file({id:'23'}).then(res=>{
        console.log(res);
        this.subData = res
        if (this.subData.id) {
          this.getErrList(this.subData.id)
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
