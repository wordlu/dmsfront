<template>
  <div id="scriptList">
    <div class="step-area">
      <div v-for="(item,index) in steplist" :key="item.id+index" class="step-content-item">
        <div class="step-item">
          <div class="step-title">{{ item.name }}</div>
          <div class="step-groups">
            <div class="step-groups-list" >
              <el-collapse v-model="activeNames" @change="handleChange">
                <el-collapse-item
                  :name="it.id" 
                  :title="it.name"
                  v-for="it in item.hierarchies" 
                  :key="it.id">
                  <template slot="title">
                    <span class="name">{{it.name}}</span>
                    <el-button icon="el-icon-delete" size="mini" circle @click.stop="delHierarchies(it, item)"></el-button>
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
                      {{ group.name }}
                    </el-tag>
                  </div>
                <!-- <el-button type="danger" icon="el-icon-delete" size="mini" circle></el-button> -->
                </el-collapse-item>
              </el-collapse>
            </div>
          </div>
          <div class="btn-area">
            <el-button type="success" @click="addGroup(item)" icon="el-icon-plus" size="mini" circle></el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="drag-area">
      <div v-for="(groupsItem,index) in groupList" :key="groupsItem.cat+index" class="drag-area-item">
        <div class="group-cat">{{ groupsItem.name }}: </div>
        <div 
          draggable="true"
          @dragover="allowDrop"
          @dragstart="dragStart($event, index, item)"
          v-for="(item,index) in groupsItem.groups" :key="item.id">
          <el-tag class="drag-tag" type="warning" effect="dark" color="#ff7700">
            {{ item.name }}
          </el-tag>
        </div>
      </div>
    </div>
    <el-dialog
      :title="$t(`overview['新增步骤']`)"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose">
      <el-form :model="ruleForm" :rules="rules" size="mini" ref="ruleForm" label-width="100px" class="demo-ruleForm">
        <el-form-item :label="$t(`overview['步骤名称']`)" prop="name">
          <el-input v-model="ruleForm.name" ></el-input>
        </el-form-item>
        <el-form-item :label="$t(`overview['所属组']`)" prop="resource">
          <el-radio-group v-model="ruleForm.resource">
            <el-radio :label="$t(`overview['标注']`)"></el-radio>
            <el-radio :label="$t(`overview['质检']`)"></el-radio>
            <el-radio :label="$t(`overview['验收']`)"></el-radio>
            <el-radio :label="$t(`overview['挑选']`)"></el-radio>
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
      activeNames:  ['1'],
      steplist: [],
      users:[],
      currentTag: {},
      dialogVisible: false,
      rules: {
        name: [
            { required: true, message: this.$t(`overview['请输入步骤名称']`), trigger: 'blur' }
        ],
        resource: [
            { required: true, message: this.$t(`overview['请选择所属组']`), trigger: 'change' }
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
    handleClose() {
      this.$refs.ruleForm.resetFields()
      this.dialogVisible = false
    },
    deleteTag(data, group) {
      const groups = data.groups.filter(it => it.id !== group.id)
      if (groups.length === 0) {
        this.$message({
            type: 'warning',
            message: this.$t(`overview['每个小步骤至少保留一个组!']`)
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
      this.$confirm(this.$t(`overview['是否确认删除？']`))
      .then(_ => {
        if (step.hierarchies.length === 1) {
          this.$message({
            type: 'warning',
            message: this.$t(`overview['请至少保留一个小步骤!']`)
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
          message: this.fileMiddleData.name+this.$t(`overview['已经存在']`)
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
              message: this.$t(`overview['添加失败']`)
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
              message: this.$t(`overview['删除成功!']`)
            });
            this.getSteps()
          })
          return;
        }
        // 根据executions的数量判断是否可以添加删除，>0不能添加删除
        const msg = type === 'addStep' ? this.$t(`common['当前项目存在未完成的作业，无法添加小步骤！']`) : this.$t(`overview['当前项目存在未完成的作业，无法删除小步骤！']`)
        this.$message({
          type: 'error',
          message: msg
        });
      })
    },
    async getFlowId(data, type, subStep) {
      const sourceuri = `${data.sourceuri}/api/ca_dms/models/flows`
      const params = {
        'filter[project]': data['res-id']
      }
      const flowData = await findAllJsonapiData(sourceuri, params)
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
#scriptList{
  height: 100%;
  overflow: auto;
  padding: 0 24px;
  display: flex;
  padding: 20px;

  .step-area {
    width: 100%;
    display: flex;
    height: calc(100vh - 360px);
    justify-content: space-between;

    .step-content-item {
      width: 100%;
      height: 100%;
    }

    .step-item {
      width: 100%;
      height: 100%;
      padding: 0 10px;

      .step-title {
        background: #F9F9FB;
        border: 1px solid #E1E3EB;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 40px;
      }

      .step-groups {
        max-height: calc(100% - 100px);
        overflow: auto;
        margin-bottom: 26px;

        .step-groups-list {
          height: auto;
          padding: 10px;
          min-height: 100px;
          // border: 1px solid #E1E3EB;
          border-top: 0px;
          display: flex;

          .el-collapse {
            width: 100%;
            border-top: none;
            border-bottom: none;
          }

          .drop-area {
            min-height: 40px;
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
        margin-top: 10px;
        text-align: right;

        .el-button {
          background: #ff7700;
          border: 1px solid #ff7700;
        }
      }
    }
  }
  .drag-tag {
    margin: 4px;
    cursor: pointer;
  }

  .drag-area {
    width: calc(100% - 240px);
    position: absolute;
    height: 200px;
    display: flex;
    bottom: 20px;
    padding: 20px;
    border-top: 1px solid #eee;
    flex-direction: column;
    background: #fff;
    overflow: auto;
    
    .drag-area-item {
      display: flex;
      align-items: center;
      margin-bottom: 10px;

      .group-cat {
        color: #2D2F39;
        font-size: 16px;
        font-style: normal;
        font-weight: 600;
        margin-right: 10px;
      }
    }
  }
}

</style>