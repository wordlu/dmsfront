<template>
  <div id="setParameter">
    <el-dialog
      :title="$t('KPI_management.Operation')"
      :visible.sync="setParameterProps.dialogVisible"
      width="70%"
      top="50px"
      :before-close="handleClose">
      <span>
        <!-- yarm 文件选择 -->
        <el-radio-group v-model="tabPosition.param" style="margin-bottom: 30px;" size="small">
          <el-radio-button style="margin-top:5px" v-for="(item,index) in yarmList" :label="item.param" :key="index" @click.native="setTabPosition($event,item)"><b>{{item.param}}</b></el-radio-button>
        </el-radio-group>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="setParameterProps.dialogVisible = false">{{ $t('KPI_management.Cancel') }}</el-button>
        <el-button type="primary" size="mini" @click="submitFrom">{{ $t('Labelling.Submit') }}</el-button>
      </span>
      <div>
        <el-table
          :data="setYarmTree"
          style="width:100%;margin-bottom:20px;"
          row-key="id"
          height="500px"
          :header-cell-style="{background:'#EBEEF5',color:'#303133'}"
          default-expand-all
          border
          :cell-style	="tableRowStyle"
          :tree-props="{children: 'children', hasChildren: 'hasChildren'}">
          <el-table-column
            prop="name">
          </el-table-column>
          <el-table-column
            prop="alias"
            :label="$t('Perception_training.Alias')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="array_index"
            :label="$t('Perception_training.Parameter_range')"
            width="300">
            <template slot-scope="scope">
              <span v-if="!scope.row.children">
                <span style="display:flex" v-if="scope.row.data_type == 'int' || scope.row.data_type == 'float'">
                  <el-input v-model="scope.row.min" 
                  size="mini" @change="getValue(scope.row.min,'min',scope.row)" @clear="delete scope.row.min" label=""></el-input>
                  -
                  <el-input v-model="scope.row.max" 
                  size="mini" @change="getValue(scope.row.max,'max',scope.row)" @clear="delete scope.row.max" label=""></el-input>
                </span>
                <el-input size="mini" v-else-if="scope.row.data_type == 'bool'" 
                v-model="scope.row.value" @change="getValue(scope.row.value,'value',scope.row)" @clear="delete scope.row.value" placeholder="false or true"></el-input>
                <el-input size="mini" v-else-if="scope.row.data_type == 'str'" 
                v-model="scope.row.value" @change="getValue(scope.row.value,'value',scope.row)" @clear="delete scope.row.value" placeholder=""></el-input>
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="data_type"
            :label="$t('Perception_training.Step')"
            width="180">
            <template slot-scope="scope">
              <span v-if="!scope.row.children && (scope.row.data_type == 'int' || scope.row.data_type == 'float')">
                <el-input size="mini" v-model="scope.row.step"
                 @change="getValue(scope.row.step,'step',scope.row)" @clear="delete scope.row.step" :step="0.01" :precision="2" label=""></el-input>
              </span>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-dialog>
  </div>
</template>

<script>

import {
  training_params , training_params_arg
} from '@/api/perception_training'

export default {
  props:{
    setParameterProps:{
      type:Object
    }
  },
  watch:{
    setYarmTree:{
      handler:function(newV,oldV){
        if(oldV.length>0){
          if(newV[0].id == oldV[0].id){
            this.argList[`arg${this.tabPosition.id}`] = newV
          }
        }
      },
      deep:true
    }
  },
  data(){
    return{
      tabPosition:{
        param:null
      },
      yarmList:[], // yarm文件列表
      setYarmTree:[], // 设置当前yarm参数的容器
      argList:{}, // yarm文件参数存储修改后 用于保留yarm切换后上一文件的修改内容
      defargList:{}, //yarm原参数 用于与修改后的进行对比
      setArgObj:{} //存储所有yarm文件的改动 仅仅存储修改过参数的行信息
    }
  },
  created(){
    this.$nextTick(()=>{
      training_params().then(res=>{
        this.yarmList = res;
        this.tabPosition = JSON.parse(JSON.stringify(res[0]));
        if(this.setParameterProps.argList){
          this.argList = this.setParameterProps.argList
          this.setArgObj = this.setParameterProps.setArgObj
        }
        let params = {
          id:this.tabPosition.id,
          adjustable:true
        }
        this.getYarmTree(params,this.tabPosition);
      })
    })
  },
  methods:{
    tableRowStyle(item){
      if(item.row.childs){
        if(item.columnIndex == 2 || item.columnIndex == 3){
          return 'background:#E4E7ED'
        }
      }else if(item.row.data_type == 'str' || item.row.data_type == 'bool'){
        if(item.columnIndex == 3){
          return 'background:#E4E7ED'
        }
      }
    },
    submitFrom(){
      if(Object.keys(this.setArgObj).length==0){
        this.$confirm(this.$t('Perception_training.You_have_not_filled_in_any_parameters'), this.$t('KPI_management.Tips'), {
          confirmButtonText: this.$t('table.confirm'),
          cancelButtonText: this.$t('table.cancel'),
          type: 'warning'
        }).then(() => {
          this.setParameterProps.dialogVisible = false
        })
      }else{
        if(this.monitoringParams(this.setArgObj)){
          this.$emit('setArgList',this.setArgObj)
          this.setParameterProps.setArgObj = this.setArgObj
          this.setParameterProps.argList = this.argList
          this.setParameterProps.dialogVisible = false
        }
      }
    },
    getValue(val,attr,row){
      if(val !== '' && val !== undefined){
        if(!this.setArgObj[`arg${this.tabPosition.id}`]){
          this.setArgObj[`arg${this.tabPosition.id}`] = {
            config_file_path:this.tabPosition.param,
            parameter_list:[]
          }
          this.setArgObj[`arg${this.tabPosition.id}`].parameter_list.push(row)
        }else{
          let list = this.setArgObj[`arg${this.tabPosition.id}`].parameter_list
          let switchStatus = false
          for(let i=0;i<list.length;i++){
            if(list[i].id == row.id){
              list[i] = row
              switchStatus = true
            }
          }
          if(!switchStatus){
            this.setArgObj[`arg${this.tabPosition.id}`].parameter_list.push(row)
          }
        }
      }else{
        row[attr] = undefined
        if(!row.min && !row.max && !row.step && !row.value ){
          let list = this.setArgObj[`arg${this.tabPosition.id}`].parameter_list
          for(let i=0;i<list.length;i++){
            if(list[i].id == row.id){
              list.splice(i,1);
            }
          }
        }
      }
    },
    handleChange(value) {
      console.log(value);
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    getYarmTree(params,row){
      if(this.argList[`arg${row.id}`]){
        this.setYarmTree = this.argList[`arg${row.id}`]
      }else{
        training_params_arg(params).then(res=>{
          this.setYarmTree = [res]
          this.defargList[`arg${row.id}`] = JSON.parse(JSON.stringify([res]))
          for(let i=0;i<this.setYarmTree.length;i++){
            this.hasChildrens(this.setYarmTree[i])
          }
        })
      }
    },
    setTabPosition(e,row){
      e.preventDefault();
      this.tabPosition = row
      let params={
        id:row.id,
        adjustable:true
      }
      this.getYarmTree(params,this.tabPosition)
    },
    hasChildrens(item){
      if(item.childs){
        item.children = item.childs
        for(let i=0;i<item.childs.length;i++){
          this.hasChildrens(item.childs[i])
        }
      }else{
        if(item.data_type == 'int' || item.data_type == 'float'){
          this.$set(item,'min',undefined)
          this.$set(item,'max',undefined)
          this.$set(item,'step',undefined)
        }else{
          this.$set(item,'value',undefined)
        }
      }
    },
    isObjectEqual(obj1, obj2){
      let o1 = obj1 instanceof Object;
      let o2 = obj2 instanceof Object;
      if(!o1 || !o2) {
        return obj1 === obj2
      }
      if(Object.keys(obj1).length !== Object.keys(obj2).length) {
        return false;
      }
      for(let attr in obj1) {
        let a1 = Object.prototype.toString.call(obj1[attr]) == '[object Object]'
        let a2 = Object.prototype.toString.call(obj2[attr]) == '[object Object]'
        let arr1 = Object.prototype.toString.call(obj1[attr]) == '[object Array]'
        if(a1 && a2) {
          return this.isObjectEqual(obj1[attr], obj2[attr])
        } else if(arr1){
          if(obj1[attr].toString() != obj2[attr].toString()){
            return false;
          }
        } else if(obj1[attr] !== obj2[attr]) {
          return false
        }
      }
      return true
    },
    monitoringParams(setArgObj){
      for(let key in setArgObj){
        for(let i=0;i<setArgObj[key].parameter_list.length;i++){
          if(setArgObj[key].parameter_list[i].data_type == 'int' || setArgObj[key].parameter_list[i].data_type == 'float'){
            if(setArgObj[key].parameter_list[i].min == undefined || setArgObj[key].parameter_list[i].max == undefined){
              this.$confirm(`${setArgObj[key].parameter_list[i].name} ${this.$t('Perception_training.Parameter_range_cannot_be_empty')}`, this.$t("KPI_management.Tips"), {
                confirmButtonText: this.$t('table.confirm'),
                showCancelButton:true,
                type: 'warning'
              })
              return false;
            }

            if(setArgObj[key].parameter_list[i].step == undefined){
              this.$confirm(`${setArgObj[key].parameter_list[i].name} ${this.$t('Perception_training.Step_cannot_be_empty')}`, this.$t("KPI_management.Tips"), {
                confirmButtonText: this.$t('table.confirm'),
                showCancelButton:true,
                type: 'warning'
              })
              return false;
            }

            if(isNaN(Number(setArgObj[key].parameter_list[i].min)) || isNaN(Number(setArgObj[key].parameter_list[i].max))){
              this.$confirm(`${setArgObj[key].parameter_list[i].name} ${this.$t('Perception_training.Parameter_range_type_error')}`, this.$t("KPI_management.Tips"), {
                confirmButtonText: this.$t('table.confirm'),
                showCancelButton:true,
                type: 'warning'
              })
              return false;
            }

            if(isNaN(Number(setArgObj[key].parameter_list[i].step))){
              this.$confirm(`${setArgObj[key].parameter_list[i].name} ${this.$t('Perception_training.Step_type_error')}`, this.$t("KPI_management.Tips"), {
                confirmButtonText: this.$t('table.confirm'),
                showCancelButton:true,
                type: 'warning'
              })
              return false;
            }

            if(Number(setArgObj[key].parameter_list[i].min) > Number(setArgObj[key].parameter_list[i].max)){
              this.$confirm(`${setArgObj[key].parameter_list[i].name} ${this.$t('Perception_training.Reenter_a_value_that_is_less_than_or_equal_to_the_maximum_value')}`, this.$t("KPI_management.Tips"), {
                confirmButtonText: this.$t('table.confirm'),
                showCancelButton:true,
                type: 'warning'
              })
              return false;
            }
          }else if(setArgObj[key].parameter_list[i].data_type == 'bool'){
            if(setArgObj[key].parameter_list[i].value != "true" && setArgObj[key].parameter_list[i].value != "false"){
              this.$confirm(`${setArgObj[key].parameter_list[i].name} ${this.$t('Perception_training.Only_input_is_supported')}true or false`, this.$t("KPI_management.Tips"), {
                confirmButtonText: this.$t('table.confirm'),
                showCancelButton:true,
                type: 'warning'
              })
              return false;
            }
          }
        }
      }
      return true;
    }
  }
}
</script>

<style>

</style>