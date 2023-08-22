<template>
  <div id="scriptList">
    <div class="step-area">
      <div v-for="(item,index) in steplist" :key="item.title+index" class="step-content-item">
        <div class="step-item">
          <div class="step-title">{{ item.title }}</div>
          <div class="step-groups">
            <div class="step-groups-list" >
              <!-- <div class="group-item-name">{{ it.group.name }}：</div>
              <div class="group-item-name" v-for="(name,index) in it.groups" :key="name+index">{{ name }}，</div> -->
              <el-collapse v-model="activeNames" @change="handleChange">
                <el-collapse-item :title="it.group.name" :name="it.id" v-for="it in item.list" :key="it.id">
                  <el-tag class="drag-tag"
                    v-for="(name,index) in it.groups" :key="name+index"
                    type="warning">{{ name }}</el-tag>
                </el-collapse-item>
              </el-collapse>
            </div>
          </div>
          <div class="btn-area">
            <el-button type="success" @click="addGroup" icon="el-icon-plus" size="mini" circle></el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="drag-area">
      <div v-for="(item,index) in nameList" :key="item">
        <el-tag class="drag-tag" 
          type="warning" 
          :draggable="true"
          @dragover="allowDrop"
          @dragstart="dragStart($event, index, item)"
          @drop="drop($event, index, item)"
        >{{ item }}</el-tag>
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
import draggable from 'vuedraggable'

export default {
  components:{
    tagsVue , filterTagsVue , scriptTable , zTreeVue, draggable
  },
  data(){
    return{
      nameList:['xsdzfsdf','sdf','222','sadsadasd阿斯顿', '电视购物萨维'],
      activeNames:  ['1'],
      dialogVisible: false,
      options: [{
          value: '选项1',
          label: '黄金糕'
        }, {
          value: '选项2',
          label: '双皮奶'
      }],
      steplist: [
        {
          title: '123', 
          list: [{
            id: '123_1',
            group: {name: '作业组'},
            groups: ['sadsadasd阿斯顿', '电视购物萨维']
          },{
            id: '123_2',
            group: {name: '作业组'},
            groups: ['szxd']
          }]
        },
        {
          title: '1asdas23', 
          list: []
        },
        {
          title: 'dsfd', 
          list: []
        },
        {
          title: '双方的', 
          list: []
        },
      ]
    }
  },
  methods:{
    allowDrop(e){
      debugger
      e.preventDefault()
    },
    drop(e, index,field){
      debugger
      // 取消默认行为
      this.allowDrop(e);
      // 判断拖起的元素是映射表中的数据，还是当前备选表中的数据
      if(JSON.stringify(this.middleData)!=='{}'){
      //  此处是映射表中的数据
        // ... 此次写你们的逻辑
        this.clearBakData()
        
        // 放置到当前的数组中
        this.infoList.splice(index, 1, JSON.parse(JSON.stringify(this.middleData)))
        // 清除当前拖动的在另一个表中的数据
        if(this.middleIndex!==-1){
          this.relativeList.splice(this.middleIndex, 1)
        }
      }else{
      // 拖动的元素在当前张表时，交换两个数据的位置
          this.clearBakData()
        //使用一个新数组重新排序后赋给原变量
        let arr = this.infoList.concat([])
        let temp = arr[index];
        arr[index] = arr[this.fileMddleIndex];
        arr[this.fileMddleIndex] = temp;

        this.infoList = arr;
      }
      this.clearBakData()
    },
    dragStart(e, index, field){
      debugger
      this.clearBakData() // 清空上一次拖动时保存的数据
      e.dataTransfer.setData('Text', index);
      this.fileMiddleData= field // 设置此次拖动时保存的数据
      this.fileMddleIndex = index //设置此次拖动时保存的数据Index
    },
    addGroup(data) {
      this.$prompt('请输入组名称', '新增组', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(({ value }) => {
        if (!value) {
          this.$message({
            type: 'info',
            message: '请输入名称'
          });  
        }
        // this.$labelApi['addItem']('groups',{name:value}).then(res=>{
        //   this.getGroups()
        // })
      }).catch(() => {
        // this.$message({
        //   type: 'info',
        //   message: '取消输入'
        // });       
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
    margin: 0 4px;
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

    
  }
}

</style>