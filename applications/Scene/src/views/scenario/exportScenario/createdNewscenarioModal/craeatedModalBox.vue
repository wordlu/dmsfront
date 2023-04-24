<template>
  <div id="createdModalBox">
		<el-dialog
			width="50%"
			:title="$t('sceanrioBank.newSceneSet')"
			v-dialogDrag
			:visible.sync="createdTransmit.innerVisible"
			append-to-body>
				<div class="created_container">
					<div class="created_container_from">
						<label for="">{{$t('sceanrioBank.scenarioSetName')}}:</label>
						<el-input v-model="params.groupName" :placeholder="$t('sceanrioBank.scenarioSetName')" size="mini"></el-input>
					</div>
					<div class="created_container_from textaareaBox">
						<div class="textarea_label">
							<label for="">{{$t('sceanrioBank.Description')}}:</label>
						</div>
						<div class="textarea_info">
							<el-input
								type="textarea"
								:rows="2"
								:placeholder="$t('sceanrioBank.Description')"
								size="mini"
								v-model="params.textarea">
							</el-input>
						</div>
					</div>
					<div class="footer">
						<label for="" style="width:100px;display:inline-block"></label>
						<el-button type="primary" size="mini" @click="createSceneGroup">{{$t('sceanrioBank.create')}}</el-button>
						<el-button size="mini" @click="cancel">{{$t('sceanrioBank.cancel')}}</el-button>
					</div>
				</div>
		</el-dialog>
  </div>

</template>

<script>
import { createScene_group , scene_group_list } from '../../../../api/scenario'
export default {
	props:{
		createdTransmit:{
			type:Object
		}
	},
	data(){
		return{
			params:{
				groupName:'',
				textarea: '',
				creater:'',
				version:''
			}
		}
	},
	methods:{
		cancel(){
			this.createdTransmit.innerVisible = false
		},
		createSceneGroup(){
			let self = this;
			let params = {
				scene_group_name:self.params.groupName,
				desc_str:self.params.textarea,
				version:'v_2.01',
        		create_route:'UI'
			}
			createScene_group(params).then(res=>{
				if(res.status_code == 401){
					this.$message({
						message: self.message,
						type: 'warning'
					});
				}else{
					self.$emit('getCreatedTransmit',1)
          self.createdTransmit.innerVisible = false
          if (res.message == 'Create Successful') {
            self.$message({
              message: this.$store.getters.language === 'zh'?res.message_cn:res.message,
              type: 'success'
            });
          }

				}
			}).catch(err=>{
        console.log(err.scene_group_name);

        if (err.scene_group_name[0] == "This field may not be blank.") {
          this.$message({
            message: this.$store.getters.language === 'zh'?'此字段不能为空白':'This field may not be blank.',
            type: 'warning'
          });
        } else {
          this.$message({
            message: err,
            type: 'warning'
          });
        }

			})
		}
	}
}
</script>

<style lang="scss">
.created_container_from{
	padding-bottom: 10px;
	label{
		display: inline-block;
		width: 130px;
		text-align: right;
	}
	.el-input{
		width:200px!important;
	}
}
.textaareaBox{
	display: flex;
	.textarea_info{
		flex: 1;
		margin-left: 4px;
	}
}
</style>
