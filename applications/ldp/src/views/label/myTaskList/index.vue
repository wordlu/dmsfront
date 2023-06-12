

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
					{{errData.data_batches_name}}
					</td>
					<td>大步骤</td>
					<td>
					{{errData.id}}
					</td>
				</tr>

        <tr>
					<td>小步骤</td>
					<td>
					{{errData.mask_short_name}}
					</td>
					<td>小步骤状态</td>
					<td>
					{{errData.error_type}}
					</td>
				</tr>

        <tr>
					<td>认领日期范围</td>
					<td>
					{{errData.step_name_display}}
					</td>
					<td>至</td>
					<td>
					{{errData.creater_name}}
					</td>
				</tr>
        <tr>
					<td>状态性质</td>
					<td>
					{{errData.child_step_name_display}}
					</td>

				</tr>



			</table>



			<el-button type="success" size="mini" @click="">编辑</el-button>
		</el-card>

    <el-card class="box-card" style="margin-bottom:5px">
			<div slot="header" style="color:#303313;font-size:14px">
        统计
			</div>
      <table class="customers">

        <tr>
          <td>文件数</td>
          <td>
          {{errData.data_batches_name}}
          </td>
          <td>总时长</td>
          <td>
          {{errData.id}}
          </td>
          <td>总帧数</td>
          <td>
          {{errData.id}}
          </td>
        </tr>




      </table>
      <el-button type="success" size="mini" @click="">认领新任务</el-button>
      <el-button type="success" size="mini" @click="">批量修改状态</el-button>
      <!-- table -->
      <el-table ref="tripListData" :data="tripListData" tooltip-effect="dark" border style="width: 100%;margin-top:10px"  @selection-change="handleSelectionChange">
        <!-- 是否选中 -->
        <el-table-column type="selection" width="55">
        </el-table-column>
        <el-table-column prop="project_number" label="小步骤ID" width="120">
          <template slot-scope="scope">
            <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span>
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="原始文件短名" width="120">
          <template slot-scope="scope">

            <span v-for="(item, index) in scope.row.mask_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="步骤" width="120">
          <template slot-scope="scope">

            {{ formattedTime(scope.row.total_seconds) }}
            <br />
            {{ scope.row.total_frames }}帧


          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="小步骤状态" width="120">
          <template slot-scope="scope">

            {{ formattedTime(scope.row.total_seconds) }}
            <br />
            {{ scope.row.total_frames }}帧


          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="负责人" width="120">
          <template slot-scope="scope">

            {{ formattedTime(scope.row.total_seconds) }}
            <br />
            {{ scope.row.total_frames }}帧


          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="前后小步骤" width="120">
          <template slot-scope="scope">

            {{ formattedTime(scope.row.total_seconds) }}
            <br />
            {{ scope.row.total_frames }}帧


          </template>
        </el-table-column>


      </el-table>
		</el-card>

	</div>
</template>

<script>


import {
	error_detail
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
      errData:{}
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
    }
  },
  created(){
    return

  },
  mounted() {
    const id = this.$route.params.id;
    this.getErrorData(id)

    // 使用 id 进行相应的操作
  },
  methods:{
    getErrorData(id){
      error_detail({'id':id}).then(res=>{
        console.log(res);
        this.errData = res


      })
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
