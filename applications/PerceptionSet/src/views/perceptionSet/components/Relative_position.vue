<template>
  <div id="realtive_position" >
    <!-- 全屏展示九宫格 -->
    <div class="wrap">
      <span class="spanBox" >
        <el-radio-group id="jggsx" v-model="tabPosition" size="mini" style="margin-bottom: 10px;">
          <el-radio-button label="All">{{$t('KPI_management.All')}}</el-radio-button>
          <el-radio-button label="Car">{{$t('KPI_management.car')}}</el-radio-button>
          <el-radio-button label="Van">{{$t('KPI_management.van')}}</el-radio-button>
          <el-radio-button label="Truck">{{$t('KPI_management.truck')}}</el-radio-button>
          <el-radio-button label="Motorcycle">{{$t('KPI_management.motorcycle')}}</el-radio-button>
          <el-radio-button label="Cyclist">{{$t('KPI_management.cyclist')}}</el-radio-button>
          <el-radio-button label="Pedestrian">{{$t('KPI_management.pedestrian')}}</el-radio-button>
        </el-radio-group>
        <!-- 筛选 -->
        <el-checkbox-group id="jggcheck" v-model="checkList">
          <el-checkbox label="个数">{{$store.getters.language === 'zh'?'个数和帧数':'Number and frame number'}}</el-checkbox>
          <!-- <el-checkbox label="帧数">{{$store.getters.language === 'zh'?'帧数':'Recall'}}</el-checkbox> -->
          <el-checkbox label="长宽高和yaw">{{$store.getters.language === 'zh'?'长宽高和yaw':'LWH and yaw'}}</el-checkbox>
          <!-- <el-checkbox label="FP"></el-checkbox>
          <el-checkbox label="FN"></el-checkbox> -->
        </el-checkbox-group>
        <div id="realtive_position-label">

          <div v-for='(item,index) in tableData.data' :key="index">
            <el-row>
              <el-col :span="2" class="numcenter">
                {{154-7*index}}
              </el-col>
              <el-col :span="22" class="table_content">
                <!-- :key="'itemchildren'+index" -->
                <el-col :span="4"  v-for='(itemchildren,index2) in item'  :key="'itemchildren'+index2">
                  <!-- EGO -->
                  <div class="itembg  ego "  v-if="itemchildren.name=='EGO'" style="background:red">
                    EGO<br/>
                    <span v-if="checkList.includes('个数')"  ><br/></span>
                    <span v-if="checkList.includes('个数')"  ><br/></span>
                    <span v-if="checkList.includes('长宽高和yaw')"><br/></span>
                    <!-- <span v-if="checkList.includes('FP')"><br/></span>
                    <span v-if="checkList.includes('FN')"><br/></span> -->
                    <span v-if="checkList.includes('长宽高和yaw')"><br/></span>
                    <span v-if="checkList.includes('长宽高和yaw')"><br/></span>
                  </div>
                  <!-- 非EGO -->
                  <div class="itembg" v-else  v-bind:class="{bgorange:(itemchildren.object_count<50&&itemchildren.object_count>0)||(itemchildren.frame_count<500&&itemchildren.frame_count>0),
                  bgyellow:((itemchildren.object_count>=50&&itemchildren.object_count<100)||(itemchildren.frame_count>=500&&itemchildren.frame_count<1000)),
                  bgblue:((itemchildren.object_count>=100&&itemchildren.object_count<200)||(itemchildren.frame_count>=100&&itemchildren.frame_count<2000)),
                  bggreen:(itemchildren.object_count>=200||itemchildren.frame_count>=2000),
                  bggary:(itemchildren.object_count==0||itemchildren.frame_count==0||!itemchildren.object_count||!itemchildren.frame_count),
                  }">
                    <span v-if="checkList.includes('个数')">{{$store.getters.language === 'zh'?'个数':'Number'}}:{{itemchildren.object_count}}<br/></span>
                    <span v-if="checkList.includes('个数')">{{$store.getters.language === 'zh'?'帧':'Frame'}}:{{itemchildren.frame_count}}<br/></span>
                    <span v-if="checkList.includes('长宽高和yaw')">{{$store.getters.language === 'zh'?'长':'Length'}}:{{itemchildren.dimension_x_cm}}<br/></span>
                    <span v-if="checkList.includes('长宽高和yaw')">{{$store.getters.language === 'zh'?'宽':'Width'}}:{{itemchildren.dimension_y_cm}}<br/></span>
                    <span v-if="checkList.includes('长宽高和yaw')">{{$store.getters.language === 'zh'?'高':'Height'}}:{{itemchildren.dimension_z_cm}}<br/></span>
                    <span v-if="checkList.includes('长宽高和yaw')">{{$store.getters.language === 'zh'?'yaw':'yaw'}}:{{itemchildren.yaw}}<br/></span>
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
                  <div >7.6</div>
                </el-col>
                <el-col :span="4" >
                  <div >3.8</div>
                </el-col>
                <el-col :span="4" >
                  <div >0</div>
                </el-col>
                <el-col :span="4" >
                  <div >-3.8</div>
                </el-col>
                <el-col :span="4" >
                  <div >-7.6</div>
                </el-col>
              </el-col>
            </el-row>
        </div>
      </span>
    </div>

  </div>
</template>

<script>
import {  perceptionRelative_Position} from '@/api/PerceptionSet'
import { string } from 'clipboard'
export default {
  props:{
    relativeDataProps:{
      type:string
    }
  },
  data(){
    return{
      checkList:['个数'],
      tabPosition:'All',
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
      let params={
        'classification':this.tabPosition,
        // 'computing_task_id':this.relativeDataProps.computing_task_id
        'perception_set_id':this.relativeDataProps,
        'y_plus':2,
        'y_minus':2,
        'x_plus':22,
        'x_minus':7
      }
      perceptionRelative_Position(params).then(res=>{
        console.log(res,'res');
        this.tableData = res
        this.$nextTick(()=>{
          res.data.forEach((element,index) => {
            element[0].x_axis = res.x_axis[index]
          });

        })
        console.log(res,'数据');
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
.wrap{
  width: 980px;
  // background: red;
  .spanBox{
    #jggsx{
      width: 100%;
      // text-align: center;
      margin-left: 40px;
      margin-bottom: -20px;
    }
    #jggcheck{
      // text-align: center;
      margin-left: 80px;
      margin-bottom: 10px;
    }
    width: 100%;
    // background-color: green;
    // margin: auto;
    // text-align: center;
    margin-left: 40px;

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
    min-height: 60px;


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
  // .bgpink{
  //   background: rgb(243, 216, 219);
  // }
  // .bgyellow{
  //   background: rgb(251, 249, 195);;
  // }
  // .bgblue{
  //   background: rgb(206, 231, 247);
  // }
  // .bggreen{
  //   background: #7DEDB3;
  // }
  .bggary{
    background: rgb(232, 232, 232);
  }

  .bggreen{
    background: #7DEDB3;
  }
  .bgblue{
    // background: rgb(170, 254, 254);
    background: rgb(206, 231, 247);

  }
  .bgyellow{

    background: LightYellow;
    background: rgb(251, 249, 195);;
  }
  .bgorange{
    background: orange
  }
}
</style>
