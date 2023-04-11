<template>
  <div id="selectTags">
    <el-dialog
      title="场景标签筛选"
      :visible.sync="selectTagsVueProps.dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>
        <div style="text-indent:2em;margin-bottom: 10px;">
          <b>
            当前文件中包含场景维度树未定义的场景标签，请选择需要增加到维度树中的场景标签(未选择的场景标签将不会生成场景)
          </b>
        </div>
        <div>
          <el-table
            ref="multipleTable"
            :data="selectTagsVueProps.tags"
            :header-cell-style="{background:'rgba(35, 129, 143, 0.8)',color:'#FFFFFF'}"
            tooltip-effect="dark"
            style="width: 100%"
            @selection-change="handleSelectionChange">
            <el-table-column
              type="selection"
              width="55">
            </el-table-column>
            <el-table-column
              label="class_item_ID"
              width="120">
              <template slot-scope="scope">{{ scope.row.class_item_ID }}</template>
            </el-table-column>
            <el-table-column
              prop="class_item_en_name"
              label="class_item_en_name"
              width="180">
            </el-table-column>
            <el-table-column
              prop="class_item_name"
              label="class_item_name"
              show-overflow-tooltip>
            </el-table-column>
          </el-table>
        </div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="selectTagsVueProps.dialogVisible = false">取 消</el-button>
        <el-button size="mini" type="primary" @click="selectTagsVueProps.dialogVisible = false;$emit('setTags',multipleSelection)">确 定 选 择</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    selectTagsVueProps:{
      type:Object
    }
  },
  data() {
    return {
      dialogVisible: false,
      tableData:[],
      multipleSelection: []
    };
  },
  methods: {
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    toggleSelection(rows) {
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    }
  }
}
</script>

<style>

</style>