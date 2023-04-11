<template>
  <div id="checkboxList">
		<el-dialog
			:title="$t('sceanrioBank.Selected')"
			:visible.sync="transmitCheckbox.dialogVisible"
			width="60%"
			top="50px"
			:before-close="handleClose">
			<div class="checkboxList_label">
				<el-table
					ref="multipleTable"
					:data="transmitCheckbox.selectData.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
					:height="tableHeight"
					tooltip-effect="dark"
					style="width: 100%">
					<el-table-column
						prop="trip_id"
						label="TripId"
						width="100">
					</el-table-column>
					<el-table-column
						prop="start_time"
						:label="$t('sceanrioBank.startTime')"
						show-overflow-tooltip>
					</el-table-column>
					<el-table-column
						prop="end_time"
						:label="$t('sceanrioBank.endTime')"
						show-overflow-tooltip>
					</el-table-column>
					<el-table-column
						prop="duration_s"
						:label="$t('sceanrioBank.duration_s')"
						show-overflow-tooltip>
					</el-table-column>
					<el-table-column
						prop="ego_drive_distance_m"
						:label="$t('sceanrioBank.distance_m')"
						show-overflow-tooltip>
					</el-table-column>
				</el-table>
				<el-pagination
					background
					layout="prev, pager, next"
					page-size: pagesize
					current-page:currentPage
					@current-change="handleCurrentChange"
					:current-page="currentPage"
					:total="total">
				</el-pagination>
			</div>
			<span slot="footer" class="dialog-footer">
        <el-tooltip class="item" effect="dark" :content="transmitCheckbox.exportContent" placement="bottom">
          <span @click="exportSimulationXML()">
              <el-button type="success" size="mini" style="margin-left:20px" :disabled="!transmitCheckbox.isCheck">导出Openx</el-button>
          </span>
        </el-tooltip>
				<el-button type="primary" size="mini" @click="transmitCheckbox.dialogVisible = false">{{$t('sceanrioBank.confirm')}}</el-button>
			</span>
		</el-dialog>
  </div>
</template>

<script>
export default {
  props:{
		transmitCheckbox:{
			type:Object
		}
	},
	data(){
		return{
			pagesize:10,
      total:0,
			currentPage:1,
			tableHeight: window.innerHeight * 0.55,
		}
	},
	mounted(){
		this.total = this.transmitCheckbox.selectData.length
	},
	methods:{
    exportSimulationXML(){
    //将数据提交
    this.$emit('exportOpenX', this.transmitCheckbox)
      console.log(this.transmitCheckbox);
    },
		handleSizeChange: function (size) {
			this.pagesize = size;
		},
		handleCurrentChange: function(currentPage){
			this.currentPage = currentPage;
		},
		handleClose(done) {
			this.$confirm(this.$t('Labelling.Confirmclosing'))
				.then(_ => {
					done();
				})
				.catch(_ => {});
		}
	}
}
</script>

<style lang="scss">
#checkboxList{
	.cell{
		font-size: 13px;
	}
	.el-table th, .el-table td{
		padding: 9px 0!important;
	}
	.el-card__header{
		padding: 10px 20px;
	}
}

</style>
