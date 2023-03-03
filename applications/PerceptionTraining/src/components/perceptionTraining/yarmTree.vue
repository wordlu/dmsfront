<template>
  <div id="yarmTree">
    <!-- <div id="treeDemo" class="ztree"></div>
    <div id="Table"></div> -->
    <el-table
      :data="zNodes"
      style="width: 100%;margin-bottom: 20px;"
      row-key="id"
      border
      :cell-style	="tableRowStyle"
      default-expand-all
      :tree-props="{children: 'children', hasChildren: 'hasChildren'}">
      <el-table-column
        prop="name"
        label=""
        sortable
        width="300">
      </el-table-column>
      <el-table-column
        prop="alias"
        :label="$t('Perception_training.Alias')"
        sortable
        width="180">
      </el-table-column>
      <el-table-column
        prop="array_index"
        :label="$t('Perception_training.Array_index')"
        sortable
        width="180">
        <template slot-scope="scope">
          {{ scope.row.array_index == null?'-':scope.row.array_index }}
        </template>
      </el-table-column>
      <el-table-column
        prop="data_type"
        :label="$t('Perception_training.Data_type')"
        sortable
        width="180">
      </el-table-column>
      <el-table-column
        prop="simple_example"
        :label="$t('Perception_training.Sample')"
        sortable
        width="180">
      </el-table-column>
      <el-table-column
        prop="adjustable"
        :label="$t('Perception_training.Parameter_adjustable')"
        sortable
        width="180">
        <template slot-scope="scope">
          {{ scope.row.adjustable == false?'false':'true' }}
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
export default {
  props:{
    yarmTreeVueProps:{
      type:Object
    }
  },
  data(){
    return{
      zNodes:[]
    }
  },
  watch:{
    yarmTreeVueProps:{
      handler:function(newV,oldV){
        this.zNodes = [this.yarmTreeVueProps]
        for(let i=0;i<this.zNodes.length;i++){
          this.hasChildrens(this.zNodes[i])
        }
      },
      deep:true
    }
  },
  mounted(){
    this.$nextTick(()=>{
      this.zNodes = [this.yarmTreeVueProps]
      for(let i=0;i<this.zNodes.length;i++){
        this.hasChildrens(this.zNodes[i])
      }
    })
  },
  methods:{
    tableRowStyle(item){
      
      if(item.columnIndex == 2){
        if(item.row.array_index == null){
          return 'background:#E4E7ED;text-align: center;'
        }else{
          return 'text-align: center;'
        }
      }

      if(item.columnIndex == 3){
        if(item.row.data_type == null){
          return 'background:#E4E7ED;text-align: center;'
        }else{
          return 'text-align: center;'
        }
      }
      if(item.columnIndex == 4){
        if(item.row.simple_example == null){
          return 'background:#E4E7ED;text-align: center;'
        }else{
          return 'text-align: center;'
        }
      }
      if(item.columnIndex == 5){
        if(item.row.adjustable == null){
          return 'background:#E4E7ED;text-align: center;'
        }else{
          return 'text-align: center;'
        }
      }
    },
    hasChildrens(item){
      if(item.childs){
        item.children = item.childs
        for(let i=0;i<item.childs.length;i++){
          this.hasChildrens(item.childs[i])
        }
      }else{
        return;
      }
    }
  }
}
</script>

<style lang="scss">
#yarmTree{
  height: 100%;
  #treeDemo{
    width: 300px;
    height: 100%;
    overflow: auto;
    li{
      max-width:100%;
      position: relative;
    }
    .arg_Table{
      max-width: calc(100% - 300px);
      display: flex;
      position: absolute;
      right: 60px;
      top: 2px;
      .arg_Table_item{
        // overflow: hidden;
      }
    }
  }
}
</style>