<template>
  <div id="selectTag">
    <el-card class="box-card" id="tagBox">
      <div slot="header" class="clearfix">
        <span>{{$t('taskmanagementList.tags_assignment')}}</span>
      </div>
      <div>
        <div class="changeTag">
          <el-transfer
            style="text-align: left; display: inline-block"
            v-model="ruleForm.tagKay"
            filterable
            :titles="[$t('taskmanagementList.unselected_tags'), $t('taskmanagementList.selected_tags')]"
            :button-texts="['Left', 'Right']"
            :format="{
              noChecked: '${total}',
              hasChecked: '${checked}/${total}'
            }"
            :data="data">
            <span slot-scope="{ option }">{{ option.label }}</span>
          </el-transfer>
          <span class="changeTag-span" style="margin:0 30px">
            <el-button type="success" :disabled="true"><i class="el-icon-right"></i></el-button>
          </span>
          <div class="labellingTaskBox">
            <p class="labellomgTaskBox-header">
              {{$t('taskmanagementList.TaskInfo')}}
              <span><el-button type="success" @click="createLabellingTask" :disabled="createLimit" style="margin-right:10px" size="mini">{{$t('Labelling.generate')}}</el-button></span>
            </p>
            <div style="padding:7px">
              <el-collapse v-model="activeNames">
                <el-collapse-item :title="$t('taskmanagementList.enter_basic_information')" name="1">
                  <div style="margin:0 10px">
                    <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
                      <el-form-item :label="$t('taskmanagementList.TaskName')" prop="name">
                        <el-input v-model="ruleForm.name"></el-input>
                      </el-form-item>
                      <el-form-item :label="$t('taskmanagementList.TaskInfomation')" prop="desc">
                        <el-input type="textarea" :rows="4" v-model="ruleForm.desc"></el-input>
                      </el-form-item>
                    </el-form>
                  </div>
                </el-collapse-item>
                <el-collapse-item :title="$t('taskmanagementList.TagsInfomation')" name="2">
                  <div style="padding:0 10px">
                    <el-tag
                      v-for="tag in ruleForm.tagKay"
                      :key="tag"
                      closable
                      type="success"
                      style="margin-right:5px">
                      {{tag}}
                    </el-tag>
                  </div>
                </el-collapse-item>
                <el-collapse-item :title="$t('taskmanagementList.FilesInfomation')" name="3">
                  <div style="padding:0 10px">
                    <el-tag
                      v-for="(tag,index) in filelist"
                      :key="index"
                      closable
                      type="warning"
                      style="margin-right:5px;margin-bottom:5px">
                      {{tag.datauri}}
                    </el-tag>
                  </div>
                </el-collapse-item>
              </el-collapse>
            </div>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { createLabellingTaskAPI } from '@/api/labelling'
import { param } from 'jquery'
export default {
  data(){
    return{
      data: [
        {
          key: 'Duplicated ID',
          label: 'Duplicated ID',
          key_zh: '重复 ID',
          label_zh: '重复 ID',
          disabled: false
        },{
          key: 'Special Vehicle',
          label: 'Special Vehicle',
          key_zh: '特种车辆',
          label_zh: '特种车辆',
          disabled: false
        },{
          key: 'Lane',
          label: 'Lane',
          key_zh: '车道线',
          label_zh: '车道线',
          disabled: false
        },{
          key: 'Overlapped Object',
          label: 'Overlapped Object',
          key_zh: '目标重叠',
          label_zh: '目标重叠',
          disabled: false
        },{
          key: 'Pedestrian',
          label: 'Pedestrian',
          key_zh: '行人标注',
          label_zh: '行人标注',
          disabled: false
        },{
          key: 'Motocycle',
          label: 'Motocycle',
          key_zh: '摩托车、三轮车',
          label_zh: '摩托车、三轮车',
          disabled: false
        }
      ],
      activeNames: ['1','2','3'],
      ruleForm: {
        name: '',
        desc: '',
        tagKay:[]
      },
      rules: {
        name: [
          { required: true, message: '', trigger: 'blur' },
        ],
        desc: [
          { required: true, message: '', trigger: 'blur' }
        ]
      },
      filelist:[],
      createLimit:true
    }
  },
  watch:{
    ruleForm:{
      handler(newValue, oldValue) {
        if(newValue.name != '' && newValue.desc != '' && newValue.tagKay.length !=0){
          this.createLimit = false
        }else{
          this.createLimit = true
        }
      },
      deep: true
    }
  },
  created(){
    this.filelist = JSON.parse(this.$Base64.decode(this.$route.query.fileList))
  },
  mounted(){

  },
  methods:{
    createLabellingTask(){
      let params = {
        file_info:JSON.stringify(this.filelist),
        tag_info:this.ruleForm.tagKay.join(),
        description:this.ruleForm.name,
        task_info:this.ruleForm.desc
      }
      createLabellingTaskAPI(params).then(res=>{
        if(res.status_code == 200){
          this.$message({
            message: 'success',
            type: 'success'
          });
          this.$router.push({path:'/taskManage/markManage'})
        }else{
          this.$message({
            message: 'warning',
            type: 'warning'
          });
        }
      }).catch(err=>{
        console.log(err)
      })
    }
  }
}
</script>

<style lang="scss">
#selectTag{
  width: 100%;
  background-color: rgb(240, 242, 245);
  padding: 10px;
  #tagBox{
    height: 86.2vh;
    overflow: auto;
    .changeTag{
      display:flex;
      .changeTag-span{
        height: 73.3vh;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .labellingTaskBox{
        height: 73.3vh;
        border: 1px solid #e6ebf5;
        border-radius: 4px;
        background: #fff;
        display: inline-block;
        vertical-align: middle;
        flex:1;
        max-height: 100%;
        -webkit-box-sizing: border-box;
        box-sizing: border-box;
        position: relative;
        background-color: rgb(240, 242, 245);
        overflow: auto;
        .el-collapse-item__header{
          padding-left: 7px;
        }
        .labellomgTaskBox-header{
          height: 40px;
          line-height: 40px;
          background: #F5F7FA;
          margin: 0;
          padding-left: 15px;
          border-bottom: 1px solid #e6ebf5;
          -webkit-box-sizing: border-box;
          box-sizing: border-box;
          color: #000;
          display: flex;
          justify-content: space-between;
        }
        .el-form-item__content{
          margin-left: 120px!important;
        }
        .el-form-item__label{
          width: 120px!important;
        }
      }
      .el-transfer-panel{
        height: 73.3vh;
      }
      .el-transfer__buttons{
        .el-button{
          display: block;
        }
        .el-button+.el-button{
          margin-left: 0;
          margin-right: 0;
        }
        .el-icon-arrow-right{
          margin-left: 5px;
        }
      }
    }
  }
}
</style>
