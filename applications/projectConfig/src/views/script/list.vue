<template>
  <div id="scriptList">
    <div class="step-area">
      <div v-for="(item,index) in steplist" :key="item.title+index" class="step-content-item">
        <div class="step-item">
          <div class="step-title">{{ item.title }}</div>
          <div class="step-groups">
            <div class="step-groups-list" v-for="it in item.list" :key="it.id">
              <div class="group-item-name">{{ it.group.name }}：</div>
              <div class="group-item-name" v-for="(name,index) in it.groups" :key="name+index">{{ name }}，</div>
            </div>
          </div>
          <div class="btn-area">
            <el-button type="success" @click="addGroup" icon="el-icon-plus" size="mini" circle></el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="drag-area">
      <div v-for="item in nameList" :key="item">
        <div class="group-item">{{ item }}</div>
      </div>
    </div>
    <el-dialog
      title="提示"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose">
      <div>
        <el-select v-model="value" placeholder="请选择">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import tagsVue from '@/components/tags/tags.vue'
import filterTagsVue from '@/components/tags/filterTags.vue'
import scriptTable from '@/components/script/table.vue'
import { contactMessageBox } from "@/utils/messageBox"
import zTreeVue from '@/components/ztree/index.vue'

export default {
  components:{
    tagsVue , filterTagsVue , scriptTable , zTreeVue
  },
  data(){
    return{
      nameList:['xsdzfsdf','sdf','222','sadsadasd阿斯顿', '电视购物萨维'],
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
    addGroup(data) {
      this.dialogVisible = true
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
          border: 1px solid #E1E3EB;
          border-top: 0px;
          display: flex;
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
  .group-item {
    width: auto;
    height: 32px;
    display: flex;
    padding: 6px;
    align-items: center;
    margin: 4px;
    background: #ff7700;
    color: #fff;
    border-radius: 4px;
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