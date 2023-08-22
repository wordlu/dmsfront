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
                    <el-button icon="el-icon-delete" size="mini" circle @click.stop="delHierarchies(it)"></el-button>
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
        <div class="group-cat">{{ groupsItem.cat }} </div>
        <div 
          draggable="true"
          @dragover="allowDrop"
          @dragstart="dragStart($event, index, item)"
          v-for="(item,index) in groupsItem.groups" :key="item.id"
        >
          <el-tag class="drag-tag" type="warning" effect="dark" color="#ff7700">
            {{ item.name }}
          </el-tag>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTags.vue'
import scriptTable from '@/components/script/table.vue'
import { contactMessageBox } from "@/utils/messageBox"
import zTreeVue from '@/components/ztree/index.vue'
// import draggable from 'vuedraggable'

export default {
  components:{
    tagsVue , filterTagsVue , scriptTable , zTreeVue
  },
  data(){
    return{
      groupList:[],
      activeNames:  ['1'],
      dialogVisible: false,
      steplist: [],
      users:[],
      currentTag: {},
    }
  },
  created() {
    this.getSteps()
  },
  methods:{
    deleteTag(data, group) {
      const groups = data.groups.filter(it => it.id !== group.id)
      data.groups = groups
      this.updataGroup(data)
    },
    selectTag(data) {
      this.currentTag = data
    },
    delHierarchies(data) {
      this.$confirm('是否确认删除？')
      .then(_ => {
        this.$labelApi['removeitem']('hierarchies',data.id).then(res=>{
          this.$message({
            type: 'success',
            message: '删除成功!'
          });
          this.getSteps()
        })
      })
      .catch(_ => {});
    },
    handleChange(data) {
      console.log(data)
    },
    getSteps() {
      this.$labelApi['findAll']('steps', {"include":"hierarchies"})
      .then(res=>{
        this.steplist = res.data.map(step => {
          const hierarchiesIds = step.relationships.hierarchies.data.map(it => it.id)
          const hierarchiesDatas = res.included.filter(it => hierarchiesIds.includes(it.id))
          step.hierarchies = hierarchiesDatas
          return step
        })
        this.$labelApi['findAll']('groups').then(res=>{
          if (res.data.length > 0) {
            const groups = Array.from(new Set(res.data.map(it => it.cat)))
            //处理拖拽组
            this.groupList = groups.map(it => {
              return {
                cat: it,
                groups: res.data.filter(item => item.cat === it)
              }
            })
            this.steplist = this.steplist.map(item => {
              item.hierarchies = item.hierarchies.map(it => {
                const groupIds = it.relationships.groups.data.map(it => it.id)
                if (groups && groups.length > 0) {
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
          message: this.fileMiddleData.name+'已经存在'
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
    addGroup(data) {
      this.$prompt('请输入名称', '新增', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(({ value }) => {
        if (!value) {
          this.$message({
            type: 'info',
            message: '请输入名称'
          });  
        }
        // 添加新的hierarchies
        this.$labelApi['addItem']('hierarchies',{
          step: data.id,
          name: value,
          groups: []
        }).then(res=>{
          this.getSteps()
        }).catch((err) => { 
          this.$message({
            type: 'error',
            message: '添加失败'
          });       
        })
      }).catch((err) => { 
        console.log(err)      
      });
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
    justify-content: space-between;

    .step-content-item {
      width: 100%;
    }

    .step-item {
      width: 100%;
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
    bottom: 0;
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