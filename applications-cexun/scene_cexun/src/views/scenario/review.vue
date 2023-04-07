<template>
  <div id="scenarioBankReview">
    <el-card class="box-card">
			<div slot="header" class="clearfix">
				<span>{{$t('sceanrioBank.scenaioSetReview')}}</span>
			</div>
			<div class="Review_container">
				<div class="select_scenario">
					<label for="">{{$t('sceanrioBank.selectScenarioSet')}}：</label>
					<el-select v-model="value" @change="selectList(value)" size="mini">
						<el-option
							v-for="item in sceneGroupList"
							:key="item.scene_group_id"
							:label="item.scene_group_name"
							:value="item.scene_group_id">
						</el-option>
					</el-select>
				</div>
			</div>
		</el-card>

		<el-card class="box-card" style="margin-top:10px;overflow: auto;">
			<el-table
				:data="tableData"
				stripe
				style="width: 100%">
				<el-table-column
					prop="id"
					:label="$t('sceanrioBank.scenarioId')"
					width="100">
				</el-table-column>
				<el-table-column
					prop="name"
					align="center"
					:label="$t('sceanrioBank.speedDistanceChart')">
					<template slot-scope="scope">
						<el-tooltip class="item" effect="dark" content="click" placement="top">
							<el-image
								style="width: 350px; height: 350px"
								:src="scope.row.speed_img_url"
								:preview-src-list="[scope.row.speed_img_url,scope.row.speed_img_url]">
							</el-image>
						</el-tooltip>
					</template>
				</el-table-column>
				<el-table-column
					prop="name"
          			align="center"
					:label="$t('sceanrioBank.trajectoryChart')">
					<template slot-scope="scope">
							<el-tooltip class="item" effect="dark" content="click" placement="top">
								<el-image
									style="width: 350px; height: 350px"
									:src="scope.row.trajectory_img_url"
									:preview-src-list="[scope.row.trajectory_img_url,scope.row.trajectory_img_url]">
								</el-image>
							</el-tooltip>
						</template>
				</el-table-column>
				<!-- <el-table-column
					prop="address"
					label="触发点俯视图"
					width="100px"> -->
					<!-- <template slot-scope="scope">

					</template> -->
				<!-- </el-table-column> -->
			</el-table>
			<el-pagination
				@size-change="handleSizeChange"
				@current-change="handleCurrentChange"
				:current-page="currentPage"
				:page-size="10"
				layout="total, sizes, prev, pager, next, jumper"
				:total="total">
			</el-pagination>
		</el-card>
  </div>
</template>

<script>
import {  scene_group_list , get_image } from '../../api/scenario'
export default {
	data(){
		return{
			options:[],
			sceneGroupList:[],
			value:'',
			tableData:[],
			pagesize:[10, 20, 30, 40],
      total:0,
			tableHeight: window.innerHeight * 0.85,
			currentPage:1,
			size:10,
      pagination:{
        limit:1000,
        offset:0
      },
	 
		}
	},
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
	created(){
		scene_group_list(this.pagination).then(res=>{
			console.log(res,'res')
			this.sceneGroupList = res.results
			this.value = res.results[0].scene_group_id
			this.currentPage = 1
			let params = {
				data:this.value,
				offset:(this.currentPage -1) * 10,
				limit:this.size
			}
			this.get_imageList(params)
		}).catch(err=>{
			console.log(err)
		})
	},
	methods:{
		handleSizeChange(val) {
			let self = this
			self.size=val
			if(self.value != ''){
				let params = {
					data:self.value,
					offset:(this.currentPage -1) * 10,
					limit:val
				}
				self.get_imageList(params)
				this.$message({
					message: this.$t('sceanrioBank.messageTo') +` ${self.size} `+ this.$t('sceanrioBank.messageitems_page'),
					type: 'success'
				});
			}else{
				this.$message({
					message: this.$t('sceanrioBank.messageTo') +` ${self.size} `+ this.$t('sceanrioBank.messageitems_page'),
					type: 'success'
				});
			}
		},
		handleCurrentChange(val){
			let self = this
			self.currentPage = val
			if(self.value != ''){
				let params = {
					data:self.value,
					offset:(this.currentPage -1) * 10,
					limit:self.size
				}
				self.get_imageList(params)
				this.$message({
					message: this.$t('sceanrioBank.current') +` ${self.currentPage} `+this.$t('sceanrioBank.page'),
					type: 'success'
				});
			}
		},
		selectList(el){
			let self = this
      		self.currentPage = 1
			let params = {
				data:el,
				offset:(this.currentPage -1) * 10,
				limit:self.size
			}
			self.get_imageList(params)
		},
		download(url){
			this.downloadIamge(url,'OBJ')
		},
		get_imageList(params){
			let self = this
			get_image(params).then(res=>{
				console.log(res,'res')
				self.total = res.total
				// this.$message(this.$t('sceanrioBank.messageNotImport'));
				self.tableData =res.results
			}).catch(err=>{
				console.log(err)
			})
		}
	}
}
</script>

<style lang="scss">
#scenarioBankReview{
	width: 100%;
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);
  .el-icon-circle-close{
    color: #ffffff;
  }
	.el-card__header{
		padding: 10px 20px;
	}
	.Review_container{
		.select_scenario{
			label{
				font-size: 14px;
				display: inline-block;
				text-align: right;
			}
		}
	}
}
</style>

