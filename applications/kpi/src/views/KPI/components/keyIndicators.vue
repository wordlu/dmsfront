<template>
  <div id="keyIndicators" v-if="isShow">
    <el-dialog
      :title="$t('KPI_management.IndexComparison')"
      :visible.sync="keyIndicatorsProps.dialogVisible"
      width="40%"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
      <span class="spanBox" style="width:100%">
        <el-radio-group v-model="tabPosition" size="mini" style="margin-bottom: 30px;">
          <el-radio-button label="alls">{{$t('KPI_management.All')}}</el-radio-button>
          <el-radio-button label="car">{{$t('KPI_management.car')}}</el-radio-button>
          <el-radio-button label="van">{{$t('KPI_management.van')}}</el-radio-button>
          <el-radio-button label="truck">{{$t('KPI_management.truck')}}</el-radio-button>
          <el-radio-button label="motorcycle">{{$t('KPI_management.motorcycle')}}</el-radio-button>
          <el-radio-button label="cyclist">{{$t('KPI_management.cyclist')}}</el-radio-button>
          <el-radio-button label="pedestrian">{{$t('KPI_management.pedestrian')}}</el-radio-button>
        </el-radio-group>
        <div id="keyIndicators-label">
          <ul class="ul-label" v-for="(item,index) in labelHeader" :style="{width:item.value.length<=3?ulWidth+'px':250 * item.value.length + 'px'}" :key="index">
            <li class="label-left-header">{{item.name == 'gt_addr'?$t('KPI_management.GT'):item.name == 'algo_version'?$t('KPI_management.algoVersion'):item.name=='task_id'?$t('KPI_management.taskID'):item.name}}</li>
            <li class="label-cell" :style="{width:item.value.length<=3?(ulWidth - 100) / item.value.length + 'px':'250px'}" v-for="(items,indexs) in item.value" :key="indexs">
              <el-tooltip class="item" effect="dark" :content="`${items}`" placement="top-start">
                <span :class="max(item.value) == items?'redColor':filter(items,item.value[indexs - 1],indexs)?'greenColor':''" v-if="item.name !== 'task_id' && item.name !== 'gt_addr' && item.name !== 'algo_version'">
                  {{
                    items
                  }}
                  <span v-if="item.type == '%'">%</span>
                </span>
                <span v-else>
                  {{
                    items
                  }}
                </span>
              </el-tooltip>
            </li>
          </ul>
        </div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" type="primary" @click="keyIndicatorsProps.dialogVisible = false">{{$t('table.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { key_indicators , verify_file_path } from '@/api/kpi'
export default {
  props:{
    keyIndicatorsProps:{
      type:Object
    }
  },
  data(){
    return{
      tabPosition:'alls',
      labelHeader:[

      ],
      obj_type_list:[
        {
          name:'汽车',
          key:'car'
        },
        {
          name:'行人',
          key:'person'
        },
        {
          name:'摩托车',
          key:'motorcycle'
        },
        {
          name:'自行车',
          key:'bicycle'
        },
        {
          name:'卡车',
          key:'truck'
        },
        {
          name:'公交车',
          key:'bus'
        },
        {
          name:'火车',
          key:'train'
        }
      ],
      ulWidth:0,
      isShow:false
    }
  },
  watch:{
    tabPosition(newV,oldV){
      this.getKeyList()
    }
  },
  created(){

  },
  mounted(){
    this.$nextTick(()=>{
      verify_file_path({kpi_task_id:this.keyIndicatorsProps.ids}).then(res=>{
        this.isShow = true
        this.getKeyList()
      }).catch(err=>{
        this.keyIndicatorsProps.dialogVisible = false
        let trips
        if (this.$store.getters.language === 'zh') {
          trips =  err.error_message_cn
        }else{
          trips =  err.error_message
        }
        this.$message({
          message: trips,
          type: 'warning'
        });
      })
    })
  },
  methods: {
    getKeyList(){
      this.labelHeader = []
      let ids = []
      let taskIds = []
      console.log(this.keyIndicatorsProps.taskIDs,'this.keyIndicatorsProps.taskIDs')
      if(this.keyIndicatorsProps.taskIDs){
        for(let i=0;i<this.keyIndicatorsProps.taskIDs.length;i++){
          ids.push(this.keyIndicatorsProps.taskIDs[i].kpi_task_id)
          taskIds.push(this.keyIndicatorsProps.taskIDs[i].perception_set_task_id?this.keyIndicatorsProps.taskIDs[i].perception_set_task_id:this.keyIndicatorsProps.taskIDs[i].kpi_task_id)
        }
      }else{
        ids = this.keyIndicatorsProps.ids
        taskIds = this.keyIndicatorsProps.ids
      }

      key_indicators({ids:ids,task_id:taskIds,class_type:this.tabPosition}).then(res=>{
        this.$nextTick(()=>{
          this.ulWidth = $('.spanBox').width()

          this.labelHeader = res.data
          // this.labelHeader.unshift({
          //   name:'task_id',
          //   value:res.data[0].value
          // })

          console.log(this.labelHeader,'this.labelHeader')
        })
      }).catch((err)=>{

        this.$message({
          message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          type: 'warning'
        });
      })
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    filter(current,previous,index){
      if(index!==0 && current!==null){
        if(current < previous){
          return true
        }else{
          return false
        }
      }
    },
    max(list){
      let arr = []
      list.forEach((item,index) => {
        if(item !== null){
          arr.push(item)
        }
      });
      return Math.max(...arr)
    }
  }
}
</script>

<style lang="scss">
#keyIndicators{
  .el-dialog__body{
    padding: 15px 20px;
  }
  #keyIndicators-label{
    width: 100%;
    overflow: auto;
  }
  .ul-label{
    width: 100%;
    border: 1px solid #cccccc;
    border-bottom: none;
    display: flex;
    overflow: auto;
    li{
      height: 30px;
      line-height: 30px;
      text-align: center;
    }
    .label-left-header{
      width:112px;
      border-right: 1px solid #cccccc;
      background: rgba($color: #cccccc, $alpha: .6);
    }
    .label-cell{
      display: inline-block;
      border-right: 1px solid #cccccc;
      font-size: 12px;
      overflow: hidden; //超出宽度隐藏
      white-space: nowrap;  //强制文字在一行
      text-overflow: ellipsis; //文字溢出显示省略号
    }
    li:nth-last-of-type(0){
      border-right: none;
    }
  }
  .redColor{
    color:red
  }
  .greenColor{
    color:green
  }
  .ul-label:nth-last-of-type(1){
    border-bottom: 1px solid #cccccc;
  }
  li{
    list-style: none;
  }
}
</style>
