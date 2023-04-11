<template>
  <div>
    <!-- datas modal box -->
    <el-dialog :title="transmit.search+'-'+$t('sceanrioBank.Searchcriteriasetting')"
      :visible.sync="transmit.dialogVisible" width="90%" top="10px" :cell-style="changeCellStyle"
      :before-close="handleClose">
      <div class="Datas_box_Operation">
        <div class="Datas_box_condition">
          <span>
            <label for="">{{$t('sceanrioBank.sematicsType')}}：</label>
            <el-select v-model="semanticsValue" :placeholder="$t('sceanrioBank.choose')"
              @change="searchList(semanticsValue,eventValue)" size="mini">
              <el-option v-for="item in semantics" :key="item.value" :label="item.value" :value="item.value">
              </el-option>
            </el-select>
          </span>
          <span style="margin-left:25px">
            <label for="">{{$t('sceanrioBank.eventType')}}：</label>
            <el-select v-model="eventValue" :disabled="true" @change="searchList(semanticsValue,eventValue)"
              :placeholder="$t('sceanrioBank.choose')" size="mini">
              <el-option v-for="item in event" :key="item.value" :label="item.value" :value="item.value">
              </el-option>
            </el-select>
          </span>
        </div>
      </div>
      <div style="margin-top:10px" v-if="lang == 'en' || lang == 'ja'">
        <el-table :data="param" :header-cell-style="{ background: '#eef1f6', color: '#606266' }" border
          v-if="labelShow == true" style="width: 100%">
          <el-table-column fixed prop="display_name" width="180px">
          </el-table-column>
          <el-table-column v-for="(item,index) in statistic_method" align="center" :key="index" :prop="item.code_name"
            :label="item.code_name">
            <template slot-scope="scope">
              <input :id="scope.row.code_name+''+scope.column.property" onkeyup="let regu = /^[\d,-]*$/;"
                @input="changeScope(scope.row,scope.column,scope.row.code_name+''+scope.column.property)" type="text"
                style="width:100%;text-align:center">
            </template>
          </el-table-column>
        </el-table>
        <span style="font-size:12px;margin-top:10px">
          <span style="color:red">*</span>
          {{$t('sceanrioBank.massage')}}
        </span>
      </div>
      <div style="margin-top:10px" v-if="lang == 'zh' ">
        <el-table :data="param" align="center" :header-cell-style="{ background: '#eef1f6', color: '#606266' }" border
          v-if="labelShow == true" style="width: 100%">
          <el-table-column fixed prop="display_name_cn" width="180px">
          </el-table-column>
          <el-table-column v-for="(item,index) in statistic_method" :key="index" :prop="item.code_name"
            :label="item.display_name_cn">
            <template slot-scope="scope">
              <input :id="scope.row.code_name+''+scope.column.property" onkeyup="let regu = /^[\d,-]*$/;"
                @input="changeScope(scope.row,scope.column,scope.row.code_name+''+scope.column.property)"
                @change="changeScope(scope.row,scope.column,scope.row.code_name+''+scope.column.property)" type="text"
                style="width:100%;text-align:center">
            </template>
          </el-table-column>
        </el-table>
        <span style="font-size:12px;margin-top:10px">
          <span style="color:red">*</span>
          {{$t('sceanrioBank.massage')}}
        </span>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="transmit.dialogVisible = false">{{$t('sceanrioBank.cancel')}}</el-button>
        <!-- <el-button size="mini" type="primary" @click="searchDatas()">{{$t('sceanrioBank.search')}}</el-button> -->
        <el-button size="mini" type="primary" @click="searchDatas()">{{$t('sceanrioBank.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { scene_search_params, search_sce } from '../../../api/scenario' // scene_search_params获取ego obj的搜索参数
export default {
	props:{
		transmit:{
			type:Object
    },
    searchArg: {
      type:Object
    },
    echoCheckedID: {
      type: Array
    }
	},
	data(){
    return {
      datas:[],
			semantics:[
				{value:'StatusE'}
			],
			event:[
				{value:'obj'}
			],
			semanticsValue:'',
			eventValue:'',
			tableData:[],
			param:[],
			statistic_method:[],
			labelShow:false,
		}
	},
  watch:{
    lang(val){
      console.log(val,'val')
      if(val !== 'zh'){
        // this.setting.data.key.name = 'code_name'
        // let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
        // treeObj.expandAll(true);
      }else{
        // this.setting.data.key.name = 'name'
        // let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
        // treeObj.expandAll(true);
      }
    }
    // $store.getters.language == 'en'
  },
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
  mounted(){
    console.log(this.datas,'datas')
    console.log(this.$store.getters.language);
  },
	methods:{
		handleClose(done) {
			this.transmit.dialogVisible = false
		},
		changeCellStyle(row, column, rowIndex, columnIndex){
			console.log(column)
    },
    // 获取搜索条件列表
		searchList(semanticsValue,eventValue){
			let params = {}
			if(semanticsValue != ''){
        if(this.transmit.search == 'OBJ'){
          params = {
            sce_node_type: semanticsValue,
            main_obj_type: 'obj'
          }
          this.datas = this.searchArg.obj
        }else if(this.transmit.search == 'EGO'){
          params = {
            sce_node_type: semanticsValue,
            main_obj_type: 'ego'
          }
          this.datas = this.searchArg.ego
        }
      }
      // 获取ego obj的搜索参数
      scene_search_params(params.main_obj_type).then(res => {
        this.param = res.results.direct_ids  //代表几行 行数据
        this.statistic_method = res.results.statistic_methods; //表头几列
        // this.statistic_method = res.direct_ids; //new
				let statLangth = this.statistic_method.length;
        this.labelShow = true;
        console.log('表格渲染了', this.searchArg)
        setTimeout(() => {
          this.datas.forEach((item, index) => {
            console.log(item, 'item', $('#' + item.id), '#' + item.id)
            $('#' + item.id).attr('value', item.value)
          })
        }, 0);

			}).catch(err=>{
				console.log(err)
			})
    },
    // 搜索条件输改变 触发函数
    changeScope(row, column, id) {
      console.log(row, column, 'changeScope');
      let name_cn_all = row.display_name_cn + '' + column.label;
			let regu = /^[\d,-]*$/
			// let val = ($('#'+id).val().replace(/\D/g,'')==''?'':parseFloat($('#'+id).val()))
      let val = $('#' + id).val()

      // if (regu.test($('#' + id).val())) {}

        if (this.datas.length == 0 && val !== '') {
          // push
					this.datas.push({
						// param:row.code_name,
						statistic_method:column.property,
            value: val,
            direct_id: row.direct_id || column.direct_id,//新增direct_id
            id: id,
            allname: name_cn_all
            // display_name_cn:row.display_name_cn,
            // display_name:row.display_name,
            // column:column.label,
            // search: this.transmit.search

					})
				}else{
					for(let i=0;i<this.datas.length;i++){
						var switchs = false
						if(id == this.datas[i].id){
							switchs = true
							if(val == ''){
								this.datas.splice(i,1);
							}else{
								this.datas[i].value = val;
							}
							break;
						}
          }
          // 非空 push
					if(switchs == false){
						this.datas.push({
							// param:row.code_name,
							statistic_method:column.property,
              value: val,
              direct_id: row.direct_id || column.direct_id,//新增direct_id
              id: id,
              allname: name_cn_all
              // display_name_cn:row.display_name_cn,
              // display_name:row.display_name,
              // column:column.label,
              // search:this.transmit.search
						})
					}
				}

    },
    // 确认输入条件后操作
		searchDatas(){
			// 对象深入拷贝
      var copyData = JSON.parse(JSON.stringify(this.datas))
      console.log(this.datas,'this.datas---------');
			if(this.datas.length !==0){ //允许空
        this.datas.forEach((item,index) => {
          if (item.value =='') {
            // delete item.id
            this.datas.splice(index,1)
          }

				})


        let datsValue = []
        this.datas.map((item, i) => {

          datsValue[i] =  ''+ item.value
        })

        if (this.transmit.search == 'OBJ') {
          if (this.searchArg.obj.length) {
            this.datas = this.searchArg.obj
          }

          this.$emit('checkedValue', this.datas, datsValue, 'obj_param', 'object',undefined)

        } else if (this.transmit.search == 'EGO') {
          if (this.searchArg.ego.length) {
            this.datas = this.searchArg.ego
          }
          this.$emit('checkedValue', this.datas, datsValue, 'ego_param', 'ego',undefined)
        }
        this.transmit.dialogVisible = false

        return

        console.log(params, '选择');


        this.transmit.params = params


        search_sce(params).then(res => {


					this.$message({
						message: this.$t('sceanrioBank.messageTotal')+res.message.length,
						type: 'success'
					});
					this.$emit('getTransmit',res.message,this.datas)

				}).catch(err=>{
					this.datas = copyData
					this.$message({
						message: err,
						type: 'warning'
					});
				})
			}else{
				// this.$message({
        //   message: '您未填写参数',
        //   type: 'warning'
        // });
        console.log('长度0');
        this.transmit.dialogVisible = false
        let datsValue = []
        if (this.transmit.search == 'OBJ') {
          if (this.searchArg.obj.length) {
            this.datas = this.searchArg.obj
          }

          this.$emit('checkedValue', this.datas, datsValue, 'obj_param', 'object', undefined)

        } else if (this.transmit.search == 'EGO') {
          if (this.searchArg.ego.length) {
            this.datas = this.searchArg.ego
          }
          this.$emit('checkedValue', this.datas, datsValue, 'ego_param', 'ego', undefined)
        }
			}
		}
	}
}
</script>

<style>

</style>

