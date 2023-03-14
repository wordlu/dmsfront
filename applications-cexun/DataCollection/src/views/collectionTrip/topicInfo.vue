<template>
  <div id="tripTopiceInfo">
    <el-dialog
      :title="$t('new.File_content_Topic')"
      :visible.sync="topicInfoProps.dialogVisible"
      width="30%"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <!-- 3.06.1 -->
        <!-- <el-descriptions class="margin-top" :column="1" :size="size" border>
          <el-descriptions-item v-for="(item,index) in topicInfoProps.row.topic_info" :key="index">
            <template slot="label">
              {{index+1}}
            </template>
            {{item.topic}}
          </el-descriptions-item>
        </el-descriptions> -->

        <el-table
          :data="topicInfoProps.row.topic_info"
          border
          :header-cell-style="getRowClass"
          style="width: 100%">
          <el-table-column
            prop="id"
            align="center"
            :label="$t('new.contentID')">
          </el-table-column>
          <el-table-column
            prop="topic"
            align="center"
            :label="$t('new.contentName')">
          </el-table-column>
          <el-table-column
            prop="frames"
            align="center"
            :label="topicInfoProps.datauri.indexOf('.csv') == -1?$t('new.frame'):$t('new.Number_of_rows')">
          </el-table-column>
        </el-table>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" type="primary" @click="topicInfoProps.dialogVisible = false"> <!-- 确 定 -->
          {{$t("table.confirm")}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    topicInfoProps:{
      type:Object
    }
  },
  methods:{
    handleClose(){
      this.topicInfoProps.dialogVisible = false
    },
    getRowClass({ rowIndex }) {
      return "background:#b3aeae;color:#1a1919 ";
    },
  }
}
</script>

<style>
*{
  /* color: #ee0a69; */
}
</style>
