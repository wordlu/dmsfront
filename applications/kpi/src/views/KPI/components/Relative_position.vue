<template>
  <div id="realtive_position" >
    <el-dialog v-if="0"
      :title="$store.getters.language === 'zh'?'结果对比-相对位置':'Result comparison - relative position'"
      :visible.sync="relativeDataProps.dialogVisible"
      width="100%"
      top="0px"
      v-dialogDrag>
      <span class="spanBox" style="width:50%">
        <el-radio-group v-model="tabPosition" size="mini" style="margin-bottom: 30px;">
          <el-radio-button label="all">{{$t('KPI_management.All')}}</el-radio-button>
          <el-radio-button label="car">{{$t('KPI_management.car')}}</el-radio-button>
          <el-radio-button label="van">{{$t('KPI_management.van')}}</el-radio-button>
          <el-radio-button label="truck">{{$t('KPI_management.truck')}}</el-radio-button>
          <el-radio-button label="motorcycle">{{$t('KPI_management.motorcycle')}}</el-radio-button>
          <el-radio-button label="cyclist">{{$t('KPI_management.cyclist')}}</el-radio-button>
          <el-radio-button label="pedestrian">{{$t('KPI_management.pedestrian')}}</el-radio-button>
        </el-radio-group>
        <!-- 筛选 -->
        <el-checkbox-group v-model="checkList">
          <el-checkbox label="准确率">{{$store.getters.language === 'zh'?'准确率':'Precision'}}</el-checkbox>
          <el-checkbox label="召回率">{{$store.getters.language === 'zh'?'召回率':'Recall'}}</el-checkbox>
          <el-checkbox label="TP"></el-checkbox>
          <el-checkbox label="FP"></el-checkbox>
          <el-checkbox label="FN"></el-checkbox>
        </el-checkbox-group>
        <div id="realtive_position-label">

          <div v-for='(item,index) in tableData.data' :key="index">
            <el-row>
              <el-col :span="2" class="numcenter">
                {{84-7*index}}
              </el-col>
              <el-col :span="22" class="table_content">
                <el-col :span="8"  v-for='itemchildren in item' :key="'itemchildren'+index">
                  <div class="itembg  ego "  v-if="itemchildren.name=='EGO'" style="background:red">
                    EGO<br/>
                    <span v-if="checkList.includes('准确率')"  ><br/></span>
                    <span v-if="checkList.includes('召回率')"  ><br/></span>
                    <span v-if="checkList.includes('TP')"><br/></span>
                    <span v-if="checkList.includes('FP')"><br/></span>
                    <span v-if="checkList.includes('FN')"><br/></span>
                  </div>
                  <div class="itembg" v-else  v-bind:class="{bgpink: itemchildren.frames_count&&(((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )<3,
                  bgyellow:((((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )>=3)&&(((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )<5,
                  bgblue:((((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )>=5)&&(((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )<7,
                  bggreen:((((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )>=7),
                  bggary:(!itemchildren.frames_count)
                  }">
                    <span>{{$store.getters.language === 'zh'?'帧':'Frame'}}:{{itemchildren.frames_count}}<br/></span>
                    <span v-if="checkList.includes('准确率')"  >{{$store.getters.language === 'zh'?'准确':'Precision'}}:<span v-bind:class="{ green: (itemchildren.precisions>=0.95), blue: (itemchildren.precisions>=0.7&&itemchildren.precisions<0.9), red: itemchildren.precisions<0.7}"><span v-if="itemchildren.precisions||itemchildren.precisions ==0">{{ Math.round((itemchildren.precisions+Number.EPSILON)*1000)/10}}%</span></span><br/></span>
                    <span v-if="checkList.includes('召回率')"  >{{$store.getters.language === 'zh'?'召回':'Recall'}}:<span v-bind:class="{ green: itemchildren.recall>=0.95, blue: (itemchildren.recall>=0.7&&itemchildren.recall<0.9), red: itemchildren.recall<0.7}"><span v-if="itemchildren.recall||itemchildren.recall ==0">{{ Math.round((itemchildren.recall+Number.EPSILON)*1000)/10}}%</span></span><br/></span>
                    <span v-if="checkList.includes('TP')">TP:{{itemchildren.tp}}<br/></span>
                    <span v-if="checkList.includes('FP')">FP:{{itemchildren.fp}}<br/></span>
                    <span v-if="checkList.includes('FN')">FN:{{itemchildren.fn}}</span>
                  </div>

                </el-col>
              </el-col>
            </el-row>
          </div>
            <!-- 底部 -->
            <!-- 横轴 -->
            <el-row>
              <el-col :span="2" class="numcenter">
              <!--  -->
              </el-col>
              <el-col :span="22" class="table_content">
                <el-col :span="8" >
                  <div >-3.8</div>
                </el-col>
                <el-col :span="8" >
                  <div >0</div>
                </el-col>
                <el-col :span="8" >
                  <div >3.8</div>
                </el-col>
              </el-col>
            </el-row>
        </div>
      </span>
      <!-- <span slot="footer" class="dialog-footer">
        <el-button size="mini" type="primary" @click="relativeDataProps.dialogVisible = false">{{$t('table.confirm')}}</el-button>
      </span> -->
    </el-dialog>
    <!-- 全屏展示九宫格 -->
    <div class="wrap">
      <span class="spanBox" >
        <el-radio-group v-model="tabPosition" size="mini" style="margin-bottom: 30px;">
          <el-radio-button label="all">{{$t('KPI_management.All')}}</el-radio-button>
          <el-radio-button label="car">{{$t('KPI_management.car')}}</el-radio-button>
          <el-radio-button label="van">{{$t('KPI_management.van')}}</el-radio-button>
          <el-radio-button label="truck">{{$t('KPI_management.truck')}}</el-radio-button>
          <el-radio-button label="motorcycle">{{$t('KPI_management.motorcycle')}}</el-radio-button>
          <el-radio-button label="cyclist">{{$t('KPI_management.cyclist')}}</el-radio-button>
          <el-radio-button label="pedestrian">{{$t('KPI_management.pedestrian')}}</el-radio-button>
        </el-radio-group>
        <!-- 筛选 -->
        <el-checkbox-group v-model="checkList">
          <el-checkbox label="准确率">{{$store.getters.language === 'zh'?'准确率':'Precision'}}</el-checkbox>
          <el-checkbox label="召回率">{{$store.getters.language === 'zh'?'召回率':'Recall'}}</el-checkbox>
          <el-checkbox label="TP"></el-checkbox>
          <el-checkbox label="FP"></el-checkbox>
          <el-checkbox label="FN"></el-checkbox>
        </el-checkbox-group>
        <div id="realtive_position-label">

          <div v-for='(item,index) in tableData.data' :key="index">
            <el-row>
              <el-col :span="2" class="numcenter">
                {{84-7*index}}
              </el-col>
              <el-col :span="22" class="table_content">
                <el-col :span="4"  v-for='itemchildren in item' :key="'itemchildren'+index">
                  <div class="itembg  ego "  v-if="itemchildren.name=='EGO'" style="background:red">
                    EGO<br/>
                    <span v-if="checkList.includes('准确率')"  ><br/></span>
                    <span v-if="checkList.includes('召回率')"  ><br/></span>
                    <span v-if="checkList.includes('TP')"><br/></span>
                    <span v-if="checkList.includes('FP')"><br/></span>
                    <span v-if="checkList.includes('FN')"><br/></span>
                  </div>
                  <div class="itembg" v-else  v-bind:class="{bgpink: itemchildren.frames_count&&(((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )<3,
                  bgyellow:((((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )>=3)&&(((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )<5,
                  bgblue:((((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )>=5)&&(((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )<7,
                  bggreen:((((itemchildren.precisions>0.95)?4:((itemchildren.precisions>0.9&&itemchildren.precisions<=0.95)?3:(((itemchildren.precisions>0.7&&itemchildren.precisions<=0.9)?2:(((itemchildren.precisions>0.5&&itemchildren.precisions<=0.7)?1:((itemchildren.precisions<=0.5)?1:(0))))))))+( (itemchildren.recall>0.95)?4:((itemchildren.recall>0.9&&itemchildren.recall<=0.95)?3:(((itemchildren.recall>0.7&&itemchildren.recall<=0.9)?2:(((itemchildren.recall>0.5&&itemchildren.recall<=0.7)?1:((itemchildren.recall<=0.5)?1:(0)))))))) )>=7),
                  bggary:(!itemchildren.frames_count)
                  }">
                    <span>{{$store.getters.language === 'zh'?'帧':'Frame'}}:{{itemchildren.frames_count}}<br/></span>
                    <span v-if="checkList.includes('准确率')"  >{{$store.getters.language === 'zh'?'准确':'Precision'}}:<span v-bind:class="{ green: (itemchildren.precisions>=0.95), blue: (itemchildren.precisions>=0.7&&itemchildren.precisions<0.9), red: itemchildren.precisions<0.7}"><span v-if="itemchildren.precisions||itemchildren.precisions ==0">{{ Math.round((itemchildren.precisions+Number.EPSILON)*1000)/10}}%</span></span><br/></span>
                    <span v-if="checkList.includes('召回率')"  >{{$store.getters.language === 'zh'?'召回':'Recall'}}:<span v-bind:class="{ green: itemchildren.recall>=0.95, blue: (itemchildren.recall>=0.7&&itemchildren.recall<0.9), red: itemchildren.recall<0.7}"><span v-if="itemchildren.recall||itemchildren.recall ==0">{{ Math.round((itemchildren.recall+Number.EPSILON)*1000)/10}}%</span></span><br/></span>
                    <span v-if="checkList.includes('TP')">TP:{{itemchildren.tp}}<br/></span>
                    <span v-if="checkList.includes('FP')">FP:{{itemchildren.fp}}<br/></span>
                    <span v-if="checkList.includes('FN')">FN:{{itemchildren.fn}}</span>
                  </div>

                </el-col>
              </el-col>
            </el-row>
          </div>
            <!-- 底部 -->
            <!-- 横轴 -->
            <el-row>
              <el-col :span="2" class="numcenter">
              <!--  -->
              </el-col>
              <el-col :span="22" class="table_content">
                <el-col :span="4" >
                  <div >-7.6</div>
                </el-col>
                <el-col :span="4" >
                  <div >-3.8</div>
                </el-col>
                <el-col :span="4" >
                  <div >0</div>
                </el-col>
                <el-col :span="4" >
                  <div >3.8</div>
                </el-col>
                <el-col :span="4" >
                  <div >7.6</div>
                </el-col>
              </el-col>
            </el-row>
        </div>
      </span>
    </div>

  </div>
</template>

<script>
import {  getRelative_Position} from '@/api/kpi'
export default {
  props:{
    relativeDataProps:{
      type:Object
    }
  },
  data(){
    return{
      checkList:['准确率','召回率'],
      tabPosition:'all',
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
      tableData:{
        data:[]
      }
    }
  },
  watch:{
    tabPosition(newV,oldV){
      this.getrelativeData()
    }
  },
  // computed: {
  //   classObjectColor: function (item) {
  //     console.log(item,'class');
  //   return {
  //     bggreen: true,
  //   }
  // }},
  created(){

  },
  mounted(){
    this.$nextTick(()=>{
      this.getrelativeData()
    })
  },
  methods: {
    getrelativeData(){
      console.log('调用请求');
      let params={
        'obj_class':this.tabPosition,
        'computing_task_id':this.relativeDataProps.computing_task_id
      }
      console.log(params);
      getRelative_Position(params).then(res=>{
        this.tableData = res
        this.$nextTick(()=>{
          res.data.forEach((element,index) => {
            console.log(element,index);
            element[0].x_axis = res.x_axis[index]
          });

        })
        console.log(res,'数据');
      }).catch((err)=>{

        this.$message({
          message: err.error_message,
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
.wrap{
  width: 980px;
  // background: red;
  .spanBox{
    width: 50%;
  }
}
#realtive_position{
  .el-dialog__body{
    padding: 15px 20px;
  }
  #realtive_position-label{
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
      width:100px;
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
  .itembg{
    min-height:30px ;
    // margin-bottom: 2px;
    // background: yellowgreen;
    border: solid gray 1px;


  }
  .numcenter{
    // width: 100%;
    height: 100%;

    text-align: right;
    vertical-align: bottom;
    // position: relative;
    // top: 80%;
    padding-top: 3%;
    padding-right: 10px;
    // font-size: 16px;
    // font-weight: 400;
  }
  .table_content{
    text-align: center;
  }
  .green{
    color: green;
  }
  .blue{
    color: blue;
  }
  .red{
    color: red;
  }
  .bgpink{
    background: rgb(243, 216, 219);
  }
  .bgyellow{
    background: rgb(251, 249, 195);;
  }
  .bgblue{
    background: rgb(206, 231, 247);
  }
  .bggreen{
    background: #7DEDB3;
  }
  .bggary{
    background: rgb(232, 232, 232);
  }
}
</style>
