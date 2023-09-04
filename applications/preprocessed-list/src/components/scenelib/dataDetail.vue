<template>
  <div class="connector-detail">
    <el-dialog
    v-model="show"
    title="详情"
    width="400px"
    :before-close="handleClose"
    >
        <div class="detail">
          <el-row class="detail-item">
            <el-col :span="6" class="detail-label">数据集名称</el-col>
            <el-col :span="18" class="detail-val">{{ detail.name }}</el-col>
          </el-row>
          <el-row class="detail-item">
            <el-col :span="6" class="detail-label">任务ID</el-col>
            <el-col :span="18" class="detail-val">{{ detail.datades?.execution_id }}</el-col>
          </el-row>
          <el-row class="detail-item">
            <el-col :span="6" class="detail-label">路径</el-col>
            <el-col :span="18" class="detail-val">{{  detail.prefix }}</el-col>
          </el-row>
          <el-row class="detail-item">
            <el-col :span="6" class="detail-label">创建时间</el-col>
            <el-col :span="18" class="detail-val">{{ formatter(detail.updated, 'yyyy-MM-dd hh:mm:ss') }}</el-col>
          </el-row>
        </div>
      <!-- <template #footer>
        <span class="dialog-footer">
          <el-button @click="show = false">Cancel</el-button>
          <el-button type="primary" @click="show = false">
            Confirm
          </el-button>
        </span>
      </template> -->
    </el-dialog>
  </div>
</template>

<script>
export default {
  props: {
    detail: Object,
    show: Boolean
  },
  data(){
    return{
      
      show:true
     
    }
  },

  methods: {
    handleClose() {
      this.$emit('hide')
    },
    formatter(thistime, fmt) {
      if (!thistime) return '--'
      const isUTC = thistime.indexOf('Z') > -1 ? 'UTC' : ''
      let $this = new Date(thistime)
      let o = {
        'M+': $this[`get${isUTC}Month`]() + 1,
        'd+': $this[`get${isUTC}Date`](),
        'h+': $this[`get${isUTC}Hours`](),
        'm+': $this[`get${isUTC}Minutes`](),
        's+': $this[`get${isUTC}Seconds`](),
        'q+': Math.floor(($this[`get${isUTC}Month`]() + 3) / 3),
        'S': $this[`get${isUTC}Milliseconds`]()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this[`get${isUTC}FullYear`]() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    },
  }
}
</script>

<style scoped lang="scss">
  .detail {
    // padding: 24px;
    max-height: 300px;
    overflow: auto;
    &-item {
      margin-bottom: 18px;
    }
    &-label {
      text-align: right;
      font-size: 14px;
      color: #606266;
      padding: 0 12px 0 0;
      line-height: 28px;
    }
    &-val {
      color:#2D2F39;
      font-size:14px;
      line-height: 28px;
      font-weight: 600;
    }
  }
</style>

<style lang="scss">
  .connector-detail .el-dialog__title{
    font-family: 'PingFang SC';
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    color: #313235;
  }
</style>