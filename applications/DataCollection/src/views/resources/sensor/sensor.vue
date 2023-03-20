<template>
  <div id="sonser">
    <!-- device management  -->
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('Resourcemanagement.device_management')}}</span>
      </div>
      <div class="operation">
        <!-- add device -->
        <el-card class="box-card">
          {{$t('Resourcemanagement.Add_device')}}
          <el-button type="text" style="padding:0" @click="openAddDeviceModel()">{{$t('DocumentRetrieval.Add')}}</el-button>
        </el-card>
        <!-- add device combination -->
        <el-card class="box-card">
          {{$t('Resourcemanagement.Device_combination')}}
          <el-button type="text" style="padding:0" @click="openAddDeviceComdinationModel()">{{$t('DocumentRetrieval.Add')}}</el-button>
        </el-card>
        <el-card class="box-card"></el-card>
      </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px">
      <el-tabs v-model="activeName" type="card" @tab-click="TabhandleClick">
        <!-- device list -->
        <el-tab-pane :label="$t('Resourcemanagement.Device_list')" name="first">
          <deviceList :updateNewList="updateNewList" v-if="activeName == 'first'" />
        </el-tab-pane>
        <!-- device combination list -->
        <el-tab-pane :label="$t('Resourcemanagement.Device_combination_list')" name="second">
          <deviceCombinationList :updateNewList="updateNewList"  v-if="activeName == 'second'" />
        </el-tab-pane>
      </el-tabs>
    </el-card>
    <!-- components :add device model、modify device model、add device combination -->
    <addDeviceMoDel :transmit="transmit" @getDialogVisible="getDialogVisible" v-if="transmit.dialogVisible" />
    <modifyDeviceMoDel :modifyTransmit="modifyTransmit" @getmodifyDialogVisible="getmodifyDialogVisible" v-if="modifyTransmit.dialogVisible"/>
    <deviceCombination :addDeviceTransmit="addDeviceTransmit" @getDialogAddDevice="getDialogAddDevice" v-if="addDeviceTransmit.dialogVisible" />
  </div>
</template>

<script>
import addDeviceMoDel from './components/addDeviceMoDel'
import modifyDeviceMoDel from './components/modifyDeviceMoDel'
import deviceCombination from './components/deviceCombination'
import deviceList from './components/deviceList'
import deviceCombinationList from './components/deviceCombinationList'
import { lookDeviceList , deleteDeviceList } from '@/api/resources'

export default {
  components:{ addDeviceMoDel , modifyDeviceMoDel , deviceCombination , deviceList , deviceCombinationList },
  data(){
    return{
      activeName: 'first',
      transmit:{
        dialogVisible:false,
        mode:''
      },
      modifyTransmit:{
        dialogVisible:false,
        mode:'',
        data:[]
      },
      addDeviceTransmit:{
        dialogVisible:false,
      },
      updateNewList:0
    }
  },
  methods:{
    handleClick(row) {
      this.$confirm('此操作将永久删除该设备, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        let params = {
          device_id:row.device_id
        }
        deleteDeviceList(params).then(res=>{
          this.$notify({
            title:  this.$store.getters.language === 'zh'?'成功':'successfully',
            message: this.$store.getters.language === 'zh'?'删除成功':'Delete successfully',
            type: 'success'
          });
        }).catch(err=>{
          console.log(err)
        })
      }).catch(() => {
        this.$message({
          type: 'info',
           message: this.$store.getters.language === 'zh'?'已取消删除!':'Delete Cancelled'
        });
      });
    },
    openAddDeviceModel(){
      let self = this;
      // self.$alert('由于设备添加后可能会与各类数据所联系，暂不支持删除操作，望谨慎添加！', '提示', {
      //   confirmButtonText: '确定',
      //   callback: action => {

      //   }
      // });
      self.transmit.dialogVisible = true;
      self.transmit.mode = 'add'
    },
    TabhandleClick(tab, event) {
      console.log(tab, event);
    },
    prohibit(row){

    },
    getDialogVisible(v){
      let self = this;
      self.transmit.dialogVisible = v;
      self.updateNewList++
      // lookDeviceList().then(res=>{
      //   this.tableData = res.message
      //   this.total = res.message.length
      //   this.$set(this.tableData)
      //   this.$set(this.total)
      // }).catch(err=>{
      //   console.log(err)
      // })
    },
    modifyDevice(s){
      let self = this;
      self.modifyTransmit.data = s
      self.modifyTransmit.dialogVisible = true
    },
    getmodifyDialogVisible(v){
      console.log('执行了')
      let self = this;
      self.modifyTransmit.dialogVisible = v;
      self.updateNewList++
    },
    getDialogAddDevice(v){
      // this.updateNewList = true
      console.log('执行了呢')
      let self = this
      self.updateNewList++
    },
    openAddDeviceComdinationModel(){
      this.addDeviceTransmit.dialogVisible = true
    }
  }
}
</script>

<style lang="scss">
#sonser{
  padding:10px;
  font-size: 14px;
  .operation{
    width: 100%;
    display: flex;
    justify-content: space-around;
    .el-card{
      width: 33%;
      .el-card__body{
        display: flex;
        justify-content: space-between;
      }
    }
  }
}
</style>
