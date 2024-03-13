<template>
  <div id="scriptList">
    <!-- 头部 -->
    <div class="header">
      <div class="title">
        <div class="Grey-Background-box">
          <img src="/icon/default/算法首页小图标.svg" style="width: 40px;height: 40px;" alt="">
        </div>
        <span>{{ $t(`labelMenu['项目配置']`) }}</span>
      </div>
      <div class="btn-add">
        <!-- <el-button @click="contactDialog('add')" type="primary" icon="el-icon-plus">{{ $t(`script['新增算法']`) }}</el-button> -->
        <!-- <el-button type="info" icon="el-icon-plus" @click="clickAdd">新增算法</el-button> -->
      </div>
    </div>
    <div class="scriptList">
      <div class="step-area">
        <div v-for="(item,index) in steplist" :key="item.id+index" class="step-content-item">
          <div class="step-item">
            <div class="step-title">{{ item.name }}</div>
            <div class="step-groups">
              <div class="step-groups-list" >
                <el-collapse v-model="activeNames" @change="handleChange" v-for="it in item.hierarchies" 
                    :key="it.id">
                  <el-collapse-item
                    :name="it.id" 
                    :title="it.name"
                    >
                    <template slot="title">
                      <span class="name">
                        <svg-icon icon-class="Arrow_drop_top" v-show="!activeNames.includes(it.id)" class="Arrow_drop_top" style="margin-right: 8px;"/>
                        <svg-icon icon-class="Arrow_drop_down" v-show="activeNames.includes(it.id)" class="Arrow_drop_down" style="margin-right: 8px;"/>
                        {{it.name}}
                      </span>
                      <svg-icon icon-class="remove_svg" class="remove_svg" @click.stop="delHierarchies(it, item)"/>
                      
                      <!-- <el-button icon="el-icon-delete" size="mini" circle @click.stop="delHierarchies(it, item)"></el-button> -->
                    </template>
                    <div
                      class="drop-area"
                      @dragover="allowDrop" 
                      @drop="fileDrop($event, it, item)"
                    >
                      <el-tag 
                        @click="selectTag(group)"
                        :closable="currentTag.id === group.id"
                        @close="deleteTag(it, group)"
                        class="drag-tag" effect="dark" color="#ff7700"
                        v-for="(group,index) in it.groups" 
                        :key="group.id+index"
                        type="warning">
                        <svg-icon icon-class="drag-1" class="drag-1"/>
                        {{ group.name }}
                      </el-tag>
                    </div>
                  <!-- <el-button type="danger" icon="el-icon-delete" size="mini" circle></el-button> -->
                  </el-collapse-item>
                </el-collapse>
              </div>
            </div>
            <div class="btn-area" @click="addGroup(item)">
              <svg-icon icon-class="addNew" class="addNew" style="width: 20px;height:20px"/>
              {{ $t(`common['新增']`) }}
              <!-- <el-button type="success" icon="el-icon-plus" size="mini" circle></el-button> -->
            </div>
          </div>
        </div>
      </div>
      <div class="drag-area">
        <div class="drag-area-header">
          {{ $t(`projectConfig['用户组']`) }}
        </div>
        <div class="drag-area-container">
          <div v-for="(groupsItem,index) in groupList" :key="groupsItem.cat+index" class="drag-area-item">
            <div class="group-cat">{{ groupsItem.name }}</div>
            <div class="drag-tags">
              <div 
                draggable="true"
                @dragover="allowDrop"
                @dragstart="dragStart($event, index, item)"
                v-for="(item,index) in groupsItem.groups" :key="item.id">
                <el-tag class="drag-tag" type="warning" effect="dark" color="#ff7700">
                  <svg-icon icon-class="drag-1" class="drag-1"/>
                  {{ item.name }}
                </el-tag>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <el-dialog
      :title="$t(`projectConfig['新增步骤']`)"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose">
      <el-form :model="ruleForm" :rules="rules" size="mini" ref="ruleForm" label-width="100px" class="demo-ruleForm">
        <el-form-item :label="$t(`projectConfig['步骤名称']`)" prop="name">
          <el-input v-model.trim="ruleForm.name" @keyup.native="trimLR"></el-input>
        </el-form-item>
        <el-form-item :label="$t(`projectConfig['所属组']`)" prop="resource">
          <el-radio-group v-model="ruleForm.resource">
            <el-radio :label="$t(`projectConfig['标注']`)"></el-radio>
            <el-radio :label="$t(`projectConfig['质检']`)"></el-radio>
            <el-radio :label="$t(`projectConfig['验收']`)"></el-radio>
            <el-radio :label="$t(`projectConfig['挑选']`)"></el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">{{$t(`common['取消']`)}}</el-button>
        <el-button type="primary" @click="addGroupSubmit">{{$t(`common['确认']`)}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTags.vue'
import scriptTable from '@/components/script/table.vue'
import { findAllJsonapiData } from '@/api/script';
import zTreeVue from '@/components/ztree/index.vue'
import jsCookie from 'js-cookie'
// import draggable from 'vuedraggable'

export default {
  components:{
    tagsVue , filterTagsVue , scriptTable , zTreeVue
  },
  data(){
    return{
      groupList:[],
      activeNames:  [],
      steplist: [],
      users:[],
      currentTag: {},
      dialogVisible: false,
      rules: {
        name: [
            { required: true, message: this.$t(`projectConfig['请输入步骤名称']`), trigger: 'blur' }
        ],
        resource: [
            { required: true, message: this.$t(`projectConfig['请选择所属组']`), trigger: 'change' }
        ],
      },
      ruleForm:{
        name: '',
        resource: '',
      },
      currentAddGroupData: {}
    }
  },
  created() {
    this.getSteps()
  },
  methods:{
    trimLR() {
      this.ruleForm.name = this.ruleForm.name.replace(/\s/g,"")
    },
    handleClose() {
      this.$refs.ruleForm.resetFields()
      this.dialogVisible = false
    },
    deleteTag(data, group) {
      const groups = data.groups.filter(it => it.id !== group.id)
      if (groups.length === 0) {
        this.$message({
            type: 'warning',
            message: this.$t(`common['每个小步骤至少保留一个组']`)+'!'
          });
          return;
      }
      data.groups = groups
      this.updataGroup(data)
    },
    selectTag(data) {
      this.currentTag = data
    },
    delHierarchies(data, step) {
      this.$confirm(this.$t(`common['确认删除']`)+'？','',{
        confirmButtonText:this.$t(`common['确认']`),
        cancelButtonText:this.$t(`common['取消']`),
      })
      .then(_ => {
        if (step.hierarchies.length === 1) {
          this.$message({
            type: 'warning',
            message: this.$t(`common['请至少保留一个小步骤']`)+'!'
          });
          return;
        }
        this.getFlowId(step, 'delSubStep', data)
      })
      .catch(_ => {console.log(_)});
    },
    handleChange(data) {
      console.log(data)
    },
    getSteps() {
      this.$labelApi['findAll']('steps', {
        "include":"hierarchies",
        "sort": "index"
        // 'filter[project]': jsCookie.get('projectId')
      })
      .then(res=>{
        this.steplist = res.data.map(step => {
          const hierarchiesIds = step.relationships.hierarchies.data.map(it => it.id)
          const hierarchiesDatas = res.included.filter(it => hierarchiesIds.includes(it.id))
          step.hierarchies = hierarchiesDatas
          return step
        })
        this.$labelApi['findAll']('groups').then(res=>{
          if (res.data.length > 0) {
            const groupsLevel1 = res.data.filter(it => it.index === 1)
            this.groupList = groupsLevel1.map(it => {
              const childs = it.relationships.children.data.map(child => child.id)
              it.groups = res.data.filter(item => childs.includes(item.id))
              return it
            })
            // const groups = Array.from(new Set(res.data.map(it => it.cat)))
            // //处理拖拽组
            // this.groupList = groups.map(it => {
            //   return {
            //     cat: it,
            //     groups: res.data.filter(item => item.cat === it)
            //   }
            // })
            this.steplist = this.steplist.map(item => {
              item.hierarchies = item.hierarchies.map(it => {
                const groupIds = it.relationships.groups.data.map(it => it.id)
                if (groupsLevel1 && groupsLevel1.length > 0) {
                  it.groups = res.data.filter(group => groupIds.includes(group.id))
                }
                return it
              })
              return item
            })
          }
        })
      })
    },
    
    //拖拽结果
    fileDrop(e, data, step){
      this.allowDrop(e);
      const groupIds = data.groups.map(it => it.id)
      if (groupIds.includes(this.fileMiddleData.id)) {
        this.$message({
          type: 'warning',
          message: this.fileMiddleData.name+this.$t(`projectConfig['已经存在']`)
        });
      } else {
        data.groups.push(this.fileMiddleData)
        this.updataGroup(data)
      }
      // this.relativeList.push(this.fileMiddleData)
      // this.infoList.splice(this.fileMddleIndex,1,JSON.parse(JSON.stringify(this.fileMiddleData))
      this.clearBakData()
    },
    dragStart(e, index, field){
      this.clearBakData()
      //设置中间数据
      this.fileMiddleData= field
      this.fileMddleIndex = index
    },
    //清除中间数据
    clearBakData(){
      this.middleData={}
      this.middleIndex=-1
      this.fileMiddleData={}
      this.fileMddleIndex=-1
    },
    //取消默认行为
    allowDrop(e){
      e.preventDefault()
    },
    updataGroup(groupData) {
      this.$labelApi['updateItem']('hierarchies',groupData.id, {
        groups: groupData.groups.map(it => it.id)
      }).then(res=>{
        this.getSteps()
      })
    },
    addGroupSubmit() {
      let maxLevel = 0
      if (this.currentAddGroupData.hierarchies) {
        const levels = this.currentAddGroupData.hierarchies.map(it => it.level ? parseInt(it.level) : 0)
        if (levels.length > 0) {
          maxLevel = Math.max(...levels)
        }
      }
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          this.$labelApi['addItem']('hierarchies',{
            step: this.currentAddGroupData.id,
            name: this.ruleForm.name,
            cat: this.ruleForm.resource,
            level: maxLevel + 1
          }).then(res=>{
            this.getSteps()
            this.$refs['ruleForm'].resetFields();
            this.dialogVisible = false
          }).catch((err) => { 
            this.$message({
              type: 'error',
              message: this.$t(`projectConfig['添加失败']`)
            });       
          })
        } else {
          console.log('请填写完整信息')  
          return false;
        }
      });
    },
    getStepDescription(flowId, type, subStep, data) {
      const sourceuri = `${data.sourceuri}/api/ca_dms/models/executions`
      const params = {
        'filter[flow]': flowId
      }
      // this.$api['findAll']('executions', {
      //   'filter[flow]': flowId
      // })
      findAllJsonapiData(sourceuri, params)
      .then((res) => {
        if (res.meta.count === 0 && type === 'addStep') {
          this.dialogVisible = true
          return;
        } else if (res.meta.count === 0 && type === 'delSubStep') {
          this.$labelApi['removeitem']('hierarchies',subStep.id).then(res=>{
            this.$message({
              type: 'success',
              message: this.$t(`common['删除成功']`)+'!'
            });
            this.getSteps()
          })
          return;
        }
        // 根据executions的数量判断是否可以添加删除，>0不能添加删除
        const msg = type === 'addStep' ? this.$t(`common['当前项目存在未完成的作业，无法添加小步骤']`)+'！' : this.$t(`common['当前项目存在未完成的作业，无法删除小步骤']`)+'！'
        this.$message({
          type: 'error',
          message: msg
        });
      }).catch(error=>{
        this.$message({
          type: 'error',
          message: error.errors[0].detail
        });
      })
    },
    async getFlowId(data, type, subStep) {
      const sourceuri = `${data.sourceuri}/api/ca_dms/models/flows`
      const params = {
        'filter[project]': data['res-id']
      }
      const flowData = await findAllJsonapiData(sourceuri, params).catch(error=>{
        this.$message({
          type: 'error',
          message: error.errors[0].detail
        });
      })
      // const flowData = await this.$api['findAll']('flows', {
      //   'filter[project]': data['res-id']
      // })
      const flowId = flowData['data'][0] ? flowData['data'][0]['id'] : ''
      flowId && this.getStepDescription(flowId, type, subStep, data)
    },
    addGroup(data) {
      this.currentAddGroupData= data
      this.getFlowId(data, 'addStep')
    },
  }
}
</script>

<style lang="scss">
.el-message-box{
  .el-button--primary{
    background: #FF7900!important;
    border-color: #FF7900!important;
  }
}
.el-radio{
  margin-bottom: 4px!important;
}
#scriptList{
  height: calc(100% - 35px);
  overflow: auto;
  padding: 0 24px;
  padding-top: 0px;
  display: flex;
  flex-direction: column;
  padding: 20px;
  
  // 头部
  .header{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40px;
    .btn-add{
      .el-button--primary{
        background: #FF7900;
        border-color: #FF7900;
        border-radius: 8px;
      }
    }
    .title{
      display: flex;
      align-items: center;
      .Grey-Background-box{
        width: 40px;
        height: 40px;
        background: #F3F4F7;
        border-radius: 8px;
      }
      span{
        /* Header/text-3xl/I-EL-Medium */
        font-family: 'Poppins';
        font-style: normal;
        font-weight: 600;
        font-size: 28px;
        line-height: 40px;
        /* identical to box height, or 143% */
        /* 01 Netural/N700 */
        color: #2D2F39;
        margin-left: 12px;
      }
    }
  }
  .scriptList{
    width: 100%;
    height: 100%;
    padding: 10px;
    overflow: auto;
    display: flex;
    .step-area {
      width: 100%;
      display: flex;
      justify-content: space-between;

      .step-content-item {
        width: 100%;
        height: 100%;
        border-radius: 12px;
        background: var(--01-netural-n-020, #F9F9FB);
        margin: 4px;
        box-shadow: 0 2px 12px 0 rgba(0,0,0,.1);
      }

      .step-item {
        width: 100%;
        height: 100%;
        padding: 16px;

        .step-title {
          color: var(--01-netural-n-700, #2D2F39);
          text-align: center;
          
          /* Header/text-18/CN-Medium */
          font-family: PingFang SC;
          font-size: 18px;
          font-style: normal;
          font-weight: 600;
          line-height: 28px; /* 155.556% */
        }

        .step-groups {
          height: calc(100% - 100px);
          // max-height: calc(100% - 100px);
          overflow: auto;
          margin-bottom: 26px;

          .step-groups-list {
            height: 100%;
            padding: 10px;
            min-height: 100px;
            // border: 1px solid #E1E3EB;
            border-top: 0px;
            display: flex;
            flex-direction: column;

            .el-collapse {
              width: 100%;
              border-top: none;
              border-bottom: none;
              margin-bottom: 12px;
            }

            .drop-area {
              // min-height: 40px;
              padding: 14px 8px;
            }

            .el-collapse-item__content{
              padding-bottom: 0px;
            }

            .name {
              // max-width: 100px;
              // width: 100px;
              // overflow: hidden;
              margin-right: 20px;
            }
          }
        }

        .btn-area {
          width: 100%;
          margin-top: 10px;
          display: flex;
          padding: 5px 12px 5px 10px;
          justify-content: center;
          align-items: center;
          gap: 4px;

          border-radius: 8px;
          background: var(--02-brand-p-50, #FFF1E5);

          color: var(--02-brand-p-400, #FF7900);
          text-align: center;

          /* General/text-md/CN-Medium */
          font-family: PingFang SC;
          font-size: 14px;
          font-style: normal;
          font-weight: 500;
          line-height: 22px; /* 157.143% */
          align-items: center;
          cursor: pointer;
        }
      }

      .btn-area:hover{
        background-color: rgba(255, 119, 0,.5);
        // color: #ffffff;
      }
    }
    .el-icon-arrow-right:before{
      display: none;
    }
    .el-collapse{
      border-radius: 8px;
      // background: var(--01-netural-n-000, #FFF);

      /* Light/Depth-Z100 */
      box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.04), 0px 0px 1px 0px rgba(0, 0, 0, 0.04);
      overflow: hidden;
    }
    .el-collapse-item__header{
      padding: 8px;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between!important;
      border-bottom: none!important;
      position: relative;
      .remove_svg{
        position: absolute;
        right: 10px;
        top: 18px;
      }
    }
    .drag-tag {
      // margin: 4px;
      margin-right: 8px;
      cursor: pointer;
    }
    .drag-area {
      width: 320px;
      display: flex;
      padding: 20px;
      border-top: 1px solid #eee;
      flex-direction: column;
      // background: #fff;
      overflow: auto;

      border-radius: 12px;
      background: var(--01-netural-n-000, #FFF);
      box-shadow: 0 2px 12px 0 rgba(0,0,0,.1);
      .drag-area-item {
        // display: flex;
        // align-items: center;
        margin-bottom: 10px;

        .drag-tags{
          display: flex;
          flex-wrap: wrap;
          padding: 4px 0;
        }

        .group-cat {
          color: var(--01-netural-n-700, #2D2F39);

          /* General/text-lg/CN-Medium */
          font-family: PingFang SC;
          font-size: 16px;
          font-style: normal;
          font-weight: 600;
          line-height: 24px; /* 150% */

          // color: #2D2F39;
          // font-size: 16px;
          // font-style: normal;
          // font-weight: 600;
          // margin-right: 10px;
        }
      }

      .drag-area-container{
        flex: 1;
        overflow: auto;
      }

      .drag-area-header{
        color: var(--01-netural-n-700, #2D2F39);

        /* Header/text-xl/CN-Medium */
        font-family: PingFang SC;
        font-size: 20px;
        font-style: normal;
        font-weight: 550;
        line-height: 28px; /* 140% */
        margin-bottom: 20px;
      }
    }
  }
}

</style>