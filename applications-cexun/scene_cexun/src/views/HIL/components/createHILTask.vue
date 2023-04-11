<template>
  <div id="HILtask">
    <el-dialog
      title="HIL测试任务创建"
      :visible.sync="createHILTask.dialogVisible"
      width="35%"
      :before-close="handleClose">
      <span>
        <el-tabs v-model="activeName" @tab-click="handleClick">
          <el-tab-pane label="SETP1 设备选择方式" name="first">
            <label for="" style="margin-right:5px">选择需要进行测试的HIL设备:</label>
            <el-select v-model="deviceId" size="mini" placeholder="请选择对应的HIL设备">
              <el-option
                v-for="item in deviceList"
                :key="item.deviceId"
                :label="item.label"
                :value="item.deviceId">
              </el-option>
            </el-select>
          </el-tab-pane>
          <el-tab-pane label="SETP2 文件导入方式" name="second">
            <el-upload
              class="upload-demo"
              drag
              action="https://jsonplaceholder.typicode.com/posts/"
              multiple>
              <i class="el-icon-upload"></i>
              <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
            </el-upload>
          </el-tab-pane>
        </el-tabs>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="createHILTask.dialogVisible = false">{{$t('sceanrioBank.cancel')}}</el-button>
        <el-button size="mini" type="primary" @click="createHILTask.dialogVisible = false">{{$t('sceanrioBank.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    createHILTask:{
      type:Object
    }
  },
  data() {
    return {
      activeName: 'first',
      deviceList: [{
        deviceId: 1,
        label: 'HIL1  192.168.1.101'
      }, {
        deviceId: 2,
        label: 'HIL1  192.168.1.101'
      }, {
        deviceId: 3,
        label: 'HIL1  192.168.1.101'
      }, {
        deviceId: 4,
        label: 'HIL1  192.168.1.101'
      }, {
        deviceId: 5,
        label: 'HIL1  192.168.1.101'
      }],
      deviceId: ''
    };
  },
  methods: {
    handleClick(tab, event) {
      console.log(tab, event);
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    }
  }
}
</script>

<style lang="scss">
#HILtask{
  .el-dialog__body{
    padding: 5px 20px!important;
  }
  .el-upload{
    width: 100%;
    .el-upload-dragger{
      width: 100%;
    }
  }
}
</style>
