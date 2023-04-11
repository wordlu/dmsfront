<template>
  <div id="gotopath">
    <el-dialog
      title="操作提示"
      :visible.sync="gotopathTransmit.innerVisible"
      width="35%"
      :before-close="handleClose"
      append-to-body>
      <span>
        <!-- <el-button @click="gotoPath('/scenario/search')" size="mini" type="primary">{{$t('sceanrioBank.ContinueImport')}}</el-button> -->
        <el-button @click="gotoPath('/scenarioManage/scenarioLibraryManage')" size="mini" type="primary">{{$t('route.scenarioBank')}}</el-button>
        <el-button @click="gotoPath('/scenarioManage/scenarioLibraryReview')" size="mini" type="primary">{{$t('route.scenarioBankReview')}}</el-button>
      </span>
      <span slot="footer" class="dialog-footer">
        <!-- <el-button @click="gotopathTransmit.innerVisible = false">{{$t('sceanrioBank.cancel')}}</el-button>
        <el-button type="primary" @click="gotopathTransmit.innerVisible = false">{{$t('sceanrioBank.confirm')}}</el-button> -->
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    gotopathTransmit:{
			type:Object
		}
  },
  methods:{
    handleClose(done) {
      this.gotopathTransmit.innerVisible = false
    },
    gotoPath(el){
      if(el == '/scenario/search' ){
        // this.$router.replace({path:el})
        this.$emit('getGotopathTransmit',1)
        this.gotopathTransmit.innerVisible = false
      }else{
        this.$router.push({path:el})
      }
    }
  }
}
</script>

<style>

</style>
