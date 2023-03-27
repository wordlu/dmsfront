<template>
  <!-- Created device combination -->
    <div id="deviceCombination">
      <div>
        <el-dialog
          :title="$t('Resourcemanagement.createdDeviceCombination')"
          top="50px"
          :visible.sync="addDeviceTransmit.dialogVisible"
          width="60%"
          :before-close="handleClose">
          <div>
            <el-form size="mini" :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
              <!-- device combination name -->
              <el-form-item :label="$t('sceanrioBank.name')" prop="name">
                <el-input v-model.trim="ruleForm.name"></el-input>
              </el-form-item>
              <!-- select device -->
              <el-form-item :label="$t('Resourcemanagement.Device_list')" prop="device">
                <el-select
                  v-model="ruleForm.device"
                  multiple
                  filterable
                  remote
                  reserve-keyword
                  :placeholder="$t('Resourcemanagement.Can_search_for_devices')"
                  :remote-method="remoteMethod"
                  :loading="loading">
                  <el-option
                    v-for="item in options"
                    :key="item.device_id"
                    :label="item.device_sn !==''?item.device_model +' - '+ item.device_sn:item.device_model"
                    :value="item.device_id">
                  </el-option>
                </el-select>
                <!-- Tips -->
                <el-tooltip class="item" effect="dark" :content="$t('Resourcemanagement.Support_keyword_search_and_select_multiple_devices')" placement="right">
                  <el-button  class="el-icon-warning" circle></el-button>
                </el-tooltip>
              </el-form-item>
              <!-- device combination desc -->
              <el-form-item :label="$t('TableListName.Info')" prop="desc">
                <el-input
                  type="textarea"
                  :rows="3"
                  size="mini"
                  v-model="ruleForm.desc">
                </el-input>
              </el-form-item>

              <el-form-item>
                <el-button type="primary" @click="submitForm('ruleForm')">{{$t('KPI_management.Created')}}</el-button>
                <!-- <el-button @click="resetForm('ruleForm')">{{$t('KPI_management.Reset')}}</el-button> -->
                <el-button @click="addDeviceTransmit.dialogVisible = false">{{$t('KPI_management.Cancel')}}</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-dialog>
      </div>
    </div>
  </template>

  <script>
  // import bus from './bus'
  import { createdDevicecombination , lookDeviceList , device_combination } from '@/api/resources'
  export default {
    props:{
      addDeviceTransmit:{
        type:Object
      }
    },
    data(){
      return{
        deviceList:[],
        options: [],
        value: [],
        loading: false,
        ruleForm: {
          name: '',
          device: [],
          date:'',
          desc:''
        },
        rules: {
          name: [
            { required: true, trigger: 'blur' ,message:this.$store.getters.language === 'zh'?"请输入组合名称":'Please enter a combination name'},
            { min: 1, max: 50, message: this.$store.getters.language === 'zh'?'长度在 1 到 50 个字符':'The value contains 1 to 50 characters', trigger: 'blur' }
          ],
          device: [
            { type:'array',required: true, trigger: 'change',message:this.$store.getters.language === 'zh'?"请选择设备":'Please select device'}
          ],
          desc:[
            { min: 0, max: 250, message: this.$store.getters.language === 'zh'?'长度在 0 到 250 个字符':'The value contains 0 to 250 characters', trigger: 'blur' }
          ]
        },
        date:new Date()
      }
    },
    created(){
      // get device list
      let self = this;
      this.$api['findAll']('device',{
        'page[limit]':0
      }).then(res=>{
        self.deviceList = res.data
        self.options = res.data
      })
    },
    mounted(){

    },
    methods:{
      handleClose(done) {
        this.$confirm(this.$t('Labelling.Confirmclosing'))
          .then(_ => {
            done();
          })
          .catch(_ => {});
      },
      // created device combination
      submitForm(formName) {
        this.$refs[formName].validate((valid) => {
          if (valid) {
            this.ruleForm.date = this.dateFormat(this.date)
            let params = {
              device_info:this.ruleForm.device.join(','),
              name_user_def:this.ruleForm.name,
              type:'Ref',
              device_combination_desc:this.ruleForm.desc
            }

            this.$api['addItem']('device_combination',params).then(res=>{
              this.$refs[formName].resetFields();
              this.addDeviceTransmit.dialogVisible = false
              this.$emit('getDialogAddDevice', false);
            })

            // device_combination(params).then(res=>{
            //   this.$message({
            //     message: `组合 ${this.ruleForm.name} 新增成功`,
            //     type: 'success'
            //   });
            //   this.addDeviceTransmit.dialogVisible = false
            //   // bus.$emit('success',true)
            //   this.$emit('getDialogAddDevice', false);
            // }).catch(err=>{
            //   if(err.error_message == 'name_user_def 该字段必须唯一'){
            //     this.$notify({
            //       title: this.$store.getters.language === 'zh'?'警告':'Warning',
            //       message: '请检查组合名称是否重复',
            //       type: 'warning'
            //     });
            //   }else if(err.error_message == 'name_user_def This field must be unique.'){
            //     this.$notify({
            //       title: this.$store.getters.language === 'zh'?'警告':'Warning',
            //       message: '组合名称已存在  ',
            //       type: 'warning'
            //     });
            //   }else{
            //     this.$notify({
            //       title: this.$store.getters.language === 'zh'?'警告':'Warning',
            //       message: '创建失败',
            //       type: 'warning'
            //     });
            //   }
            // })
          } else {
            // this.$message.error('error submit!!');
            return false;
          }
        });
      },
      resetForm(formName) {
        this.$refs[formName].resetFields();
      },
      remoteMethod(query) {
        if (query !== '') {
          this.loading = true;
          setTimeout(() => {
            this.loading = false;
            this.options = this.deviceList.filter(item => {
              return item.device_model.toLowerCase()
                .indexOf(query.toLowerCase()) > -1;
            });
          }, 200);
        } else {
          this.options = this.deviceList;
        }
      },
      dateFormat(time) {
        var date=new Date(time);
        var year=date.getFullYear();
        var month= date.getMonth()+1<10 ? "0"+(date.getMonth()+1) : date.getMonth()+1;
        var day=date.getDate()<10 ? "0"+date.getDate() : date.getDate();
        var hours=date.getHours()<10 ? "0"+date.getHours() : date.getHours();
        var minutes=date.getMinutes()<10 ? "0"+date.getMinutes() : date.getMinutes();
        var seconds=date.getSeconds()<10 ? "0"+date.getSeconds() : date.getSeconds();
        return year+"-"+month+"-"+day+" "+hours+":"+minutes+":"+seconds;
      }
    }
  }
  </script>

  <style lang="scss">
  #deviceCombination{
    .el-form-item__label{
      width: 250px!important;
    }
    .el-form-item__content{
      margin-left: 250px!important;
    }
    .el-input__inner{
      width: 250px;
    }
  }
  </style>
