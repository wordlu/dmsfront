<template>
  <div id="exportModalBox">
    <el-dialog
			:title="$t('sceanrioBank.scenarioSetImport')"
			:visible.sync="exportTransmit.dialogVisible"
			width="55%"
			top='50px'
			:before-close="handleClose">
			<div>
				<!-- 操作 -->
				<div class="operation">
					<el-button type="primary" icon="el-icon-document-add" size="mini" style="margin-bottom:10px" @click="openCreatedModalBox">{{$t('sceanrioBank.newScenrset')}}</el-button>
					<!-- 场景编号索引 -->
					<!-- <el-input v-model="input" placeholder="场景编号索引" size="mini">
						<el-button type="primary" slot="append" icon="el-icon-search"></el-button>
					</el-input> -->
				</div>
				<!-- 场景集列表 -->
				<el-table
					:data="tableData"
					border
					style="width: 100%">
					<el-table-column
						fixed
						prop="scene_group_id"
						:label="$t('sceanrioBank.scenarioSetNumber')"
						width="150">
					</el-table-column>
					<el-table-column
						prop="scene_group_name"
						:label="$t('sceanrioBank.scenarioSetName')"
						width="160">
					</el-table-column>
					<el-table-column
						prop="ct_time"
						:label="$t('sceanrioBank.creationDate')"
						width="200">
					</el-table-column>
					<el-table-column
						prop="desc_str"
						:label="$t('sceanrioBank.Description')"
						show-overflow-tooltip>
					</el-table-column>
					<el-table-column
						fixed="right"
						:label="$t('sceanrioBank.operating')"
						width="100">
						<template slot-scope="scope">
							<el-button @click="handleClick(scope.row)" type="text" size="small">{{$t('sceanrioBank.import')}}</el-button>
						</template>
					</el-table-column>
				</el-table>
				<!-- 分页 -->
				<el-pagination
          background
          layout="prev, pager, next"
          page-size:pagesize
          current-page:currentPage
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :total="total">
        </el-pagination>
				<!-- 新建场景集内嵌Modal BOX -->
				<createdScenarioModalBox :createdTransmit="createdTransmit" @getCreatedTransmit="getCreatedTransmit" v-if="createdTransmit.innerVisible" />
				<!-- <gotopath :gotopathTransmit="gotopathTransmit" @getGotopathTransmit="getGotopathTransmit" v-if="gotopathTransmit.innerVisible"/> -->
			</div>
			<span slot="footer" class="dialog-footer">
				<el-button @click="closeDom" size="small">{{$t('sceanrioBank.close')}}</el-button>
			</span>
		</el-dialog>
  </div>
</template>

<script>
//引入
import createdScenarioModalBox from './createdNewscenarioModal/craeatedModalBox'
import gotopath from './gotoPath/gotopath'
import { scene_group_list , add_scene_info } from '../../../api/scenario'
export default {
	components:{ createdScenarioModalBox , gotopath },
	props:{
		exportTransmit:{
			type:Object
		}
	},
	data(){
		return{
			tableData:[],
			pagesize:10,
      total:0,
      currentPage:1,
			input:'',
			total:0,
      pagination:{
        limit:10,
        offset:0
      },
			createdTransmit:{
				innerVisible:false
			},
			gotopathTransmit:{
				innerVisible:false
			},
      total:0,
		}
	},
	created(){
		let self = this
		scene_group_list(this.pagination).then(res=>{
      this.total = res.total
			self.tableData = res.results
		}).catch(err=>{
			console.log(err)
		})
	},
	mounted(){

	},
	methods:{
		handleSizeChange: function (size) {
      this.pagesize = size;
      this.pagination.limit = size
    },
    handleCurrentChange: function(currentPage){
      let self = this
      this.currentPage = currentPage;
      this.pagination.offset = (currentPage - 1) * this.pagination.limit
      scene_group_list(this.pagination).then(res=>{
        this.total = res.total
        self.tableData = res.results
      }).catch(err=>{
        console.log(err)
      })
    },
		handleClose(done) {
			this.$confirm(this.$t('Labelling.Confirmclosing'))
				.then(_ => {
					done();
				})
				.catch(_ => {});
		},
		handleClick(row) {
			let params = {
				scene_group_id:row.scene_group_id,
				scene_info:this.exportTransmit.scene_info,
        create_route:'UI'
      }
      // 取整
      params.scene_info.map(item => {
        if (item.duration_s) {
          item.duration_s = Math.round(Number(item.duration_s))
        }
        if (item.ego_drive_distance_m) {
          item.ego_drive_distance_m = Math.round(Number(item.ego_drive_distance_m))
        }

      })
			add_scene_info(params).then(res=>{
				this.$message({
          message: res.message+'成功导入'+res.import_count+'/'+this.exportTransmit.scene_info.length+'条',
          type: 'success'
				});
        this.$emit('getExportTransmit',1)
				// this.gotopathTransmit.innerVisible = true
				this.exportTransmit.dialogVisible = false
			}).catch(err=>{
				console.log(err)
			})
		},
		getCreatedTransmit(val){
			let self = this
      console.log('新建场景集')
			if(val == 1){
				scene_group_list(this.pagination).then(res=>{
					self.tableData = res.results
					self.total = total
					// self.$set(self.tableData)
					// self.$set(self.total)
				}).catch(err=>{
					console.log(err)
				})
			}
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
		getGotopathTransmit(val){
			if(val == 1){
				this.exportTransmit.dialogVisible = false
				this.$emit('getExportTransmit',val)
			}
		},
		openCreatedModalBox(){
			this.createdTransmit.innerVisible = true
		},
    closeDom(){
      this.exportTransmit.dialogVisible = false
      this.$emit('getExportTransmit',1)
    }
	}
}
</script>

<style lang="scss">
#exportModalBox{
	.cell{
		font-size: 13px;
	}
	.el-table th, .el-table td{
		padding: 9px 0;
	}
	.el-card__header{
		padding: 10px 20px;
	}
	.operation{
		display: flex;
		.el-input{
			width: 200px;
			margin-left: 15px;
		}
	}
	.el-dialog__body{
		padding-bottom: 0;
	}
}
body .el-table th.gutter{
	display: table-cell!important;
}
</style>
