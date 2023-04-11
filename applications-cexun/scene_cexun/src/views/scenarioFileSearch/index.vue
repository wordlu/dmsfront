<template>
  <div id="scenarioDatasets">
    <div class="checkBox">
      <!-- 场景筛选设置 scenario data set -->
      <div v-if="lang === 'en' || lang === 'ja'">
        <div v-for="(item,index) in dataList" :key="index">
          <el-card shadow="hover" v-if="item.scenariotopic_keylabel !=='Road Condition' && item.scenariotopic_keylabel !=='Auto-labeled Event' && item.scenariotopic_keylabel !=='Traffic Signs' " >
            <div slot="header" class="clearfix">
              <span>{{item.scenariotopicData[0].scenariotopic_keylabel}}</span>
            </div>
            <div class="text item">
              <el-checkbox-group v-model="checkList">
                <span
                  v-for="(items,indexs) in item.scenariotopicData"
                  :key="indexs">
                  <el-checkbox
                    style="margin:0 5px"
                    v-if="items.scenariotopic_desc !== 'DE'"
                    :value="items.scenariotopic_key"
                    :label="items.scenariotopic_valuelabel"
                    :keyName="items.scenariotopic_keylabel"
                    :valName="items.scenariotopic_valuelabel"
                    :scenarKey="items.scenariotopic_key"
                    :scenarVal="items.scenariotopic_value"
                    @change="checkBoxValue(checkList,index,items.scenariotopic_key,items.scenariotopic_value,items.scenariotopic_keylabel,items.scenariotopic_valuelabel)"
                  ></el-checkbox>
                </span>

              </el-checkbox-group>
            </div>
          </el-card>
        </div>

      </div>
      <div v-if="lang === 'zh'">
        <div v-for="(item,index) in dataList" :key="index">
          <el-card shadow="hover" v-if="item.scenariotopic_keylabel !=='Road Condition' && item.scenariotopic_keylabel !=='Auto-labeled Event' && item.scenariotopic_keylabel !=='Traffic Signs' " >
            <div slot="header" class="clearfix">
              <span>{{item.scenariotopicData[0].scenariotopic_keylabel_cn}}</span>
            </div>
            <div class="text item">
              <el-checkbox-group v-model="checkList">
                <span
                  v-for="(items,indexs) in item.scenariotopicData"
                  :key="indexs">
                  <el-checkbox
                    style="margin:0 5px"
                    v-if="items.scenariotopic_desc !== 'DE'"
                    :value="items.scenariotopic_key"
                    :label="items.scenariotopic_valuelabel_cn "
                    :keyName="items.scenariotopic_keylabel"
                    :valName="items.scenariotopic_valuelabel"
                    :scenarKey="items.scenariotopic_key"
                    :scenarVal="items.scenariotopic_value"
                    @change="checkBoxValue(checkList,index,items.scenariotopic_key,items.scenariotopic_value,items.scenariotopic_keylabel,items.scenariotopic_valuelabel)"
                  ></el-checkbox>
                </span>

              </el-checkbox-group>
            </div>
          </el-card>
        </div>
      </div>
      <div class="subBtn"><el-button type="primary" @click="postData()">Next</el-button></div>
    </div>
    <!-- 场景层级排序 priority rank -->
    <el-dialog
      title="Select the prioritization of scenarios"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>
        <draggable class="list-group" v-model="container" ghost-class="ghost" @start="dragging = true" @end="draggingStop" style="cursor:move">
          <el-card shadow="hover" v-for="(item,index) in container" :key="index" :body-style="{background:item.backgroundColor,color:'#fff'}">
            {{item.className}}
          </el-card>
        </draggable>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">Previous</el-button>
        <el-button type="primary" @click="sortingSuccess()">Next</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { Message } from 'element-ui';
import draggable from 'vuedraggable';
import { getDataList } from '@/api/dataManagement'

export default {
  components: {draggable},
  name: 'scenarioDatasets',
  data(){
    return{
      activeName: 'first',
      dataList:[],
      checkList:[],
      pushPostData:[],
      dialogVisible: false,
      priorityList:[],
      priorityIndex:0,
      container:[],
      enabled: true,
      dragging: false
    }
  },
  mounted(){
    this.getList()
  },
  computed: {
    lang() {
      return this.$store.getters.language
    },
    draggingInfo() {
      return this.dragging ? "under drag" : "";
    }
  },
  methods:{
    handleClick(tab, event) {

    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    // 获取每个场景里的复选框数据
    getList(){
      let self = this;
      getDataList().then((res)=>{
        console.log('121122')
        self.dataList = res.message
        self.dataList.splice(19,1)
      }).catch((err)=>{
        console.log(err)
      })
    },
    // 解析所选数据的信息
    checkBoxValue(checkList,index,key,value,keyName,valName){
      let container = this.container;//场景容器
      let containerClassName = this.containerClassName;//储存所选场景的名称
      let isPush = true;
      let idx = 0
      if(container.length == 0){
        isPush = true
      }else{
        for(let i=0;i<container.length;i++){
          if(container[i].scenariotopic_key == key){
            isPush = false
            idx = container[i].priority - 1
          }else{
            isPush = true
          }
        }
      }
      // 判断是否有这个场景类 有--会向当前类的item里继续添加场景或删除 没有--便会在容器里添加一个新的场景类的对象并添加层级
      if(isPush){
        this.priorityIndex++;
        container.push({item:[{scenariotopic_key:key,scenariotopic_value:value}],priority:this.priorityIndex,scenariotopic_key:key,className:keyName});
      }else{
        // 设定布尔值
        var Switch = false;
        var sliceNum = 0;
        for(let i=0;i<container[index].item.length;i++){
          if(value == container[index].item[i].scenariotopic_value){
            Switch = true;
            sliceNum = i;
          }
        }
        if(Switch == true){
          var newPriorty = [];
          for(let i=0;i<container[index].item.length;i++){
            if(i !== sliceNum){
              newPriorty.push(container[index].item[i])
            }
          }
          container[index].item=newPriorty;
        }else{
          container[index].item.push({scenariotopic_key:key,scenariotopic_value:value})
        }
        if(container[index].item.length == 0){
          container.splice(index,1)
        }
      }
    },
    draggingStop(e){
      let self = this;
      self.dragging = false;
      self.container.forEach((item,index) => {
        item.priority = index + 1
      });
    },
    // 将用户所选的所有场景提交到服务器
    postData(){
      let self = this;
      // 判断用户是否选择了场景
      if(self.container.length > 0){
        this.dialogVisible = true
        this.container = this.colorRendering(this.container)
      }else{//否则不允许提交
        this.$message({
          message: '您还没选择场景/no scenario selected.',
          type: 'warning'
        })
      }
    },
    //排序成功按钮
    sortingSuccess(){
      this.dialogVisible = false
      this.$router.push({path:'/dataManagement/fileDisplay',query:{scenario:JSON.stringify(this.container)}})
    }
  }
}
</script>

<style lang="stylus">
#scenarioDatasets{
  width 100%
  background-color: rgb(240, 242, 245);
  box-sizing border-box
  padding 10px;
  .el-breadcrumb{
    margin-bottom 15px
  }
  .el-card {
    margin-bottom 15px
  }
  .checkBox{
    padding-bottom 15px
    .subBtn{
      width 100%
      text-align right
    }
  }
  .text {
    font-size: 14px;
  }
  .item {
    margin-bottom: 18px;
  }
  .clearfix:before,
  .clearfix:after {
    display: table;
    content: "";
  }
  .clearfix:after {
    clear: both
  }
  .box-card {
    width: 480px;
  }
  .flip-list-move {
    transition: transform 1s;
  }
  .el-card__header{
    padding 15px
  }
  .el-card__body{
    padding 15px
  }
  .el-checkbox__label{
    font-size 12px
  }
}
</style>
