<template>
  <div id="filechoose">
    <div class="choose-box">
      <div class="environment choose-item">
        <div class="environment-header choose-header">
          <b>环境筛选：</b>
        </div>
        <div class="environment-card-box choose-card-box">
          <el-card v-for="(item,index) in environmentList" :key="index" :shadow="item.isCheck?'always':'hover'" @click.native="isCheckEnv(index)">
            <svg-icon :class-name="item.isCheck?'environment-active':item.icon_class" :icon-class="item.icon_name"  style="font-size:36px"/>
            <b>{{item.dis_name}}</b>
          </el-card>
        </div>
      </div>
      <div class="vehicle choose-item">
        <div class="vehicle-header choose-header">
          <b>车型筛选：</b>
        </div>
        <div class="vehicle-card-box choose-card-box">
          <el-card v-for="(item,index) in vehicle" :key="index" :shadow="item.isCheck?'always':'hover'" @click.native="isCheckvehicle(index)">
            <img style="width:150px;height:150px" :src="item.icon_name" alt="">
            <b>{{item.dis_name}}</b>
          </el-card>
        </div>
      </div>
      <div class="fileList choose-item">
        <div class="fileList-header choose-header">
          <b>筛选结果：</b>
        </div>
        <div class="fileList-box">
          <el-table
            :data="tableData"
            :height="tableHeight"
            style="width: 100%">
            <el-table-column type="expand">
              <template slot-scope="props">
                <el-form label-position="left" inline class="demo-table-expand">
                  <el-form-item label="商品名称">
                    <span>{{ props.row.name }}</span>
                  </el-form-item>
                  <el-form-item label="所属店铺">
                    <span>{{ props.row.shop }}</span>
                  </el-form-item>
                  <el-form-item label="商品 ID">
                    <span>{{ props.row.id }}</span>
                  </el-form-item>
                  <el-form-item label="店铺 ID">
                    <span>{{ props.row.shopId }}</span>
                  </el-form-item>
                  <el-form-item label="商品分类">
                    <span>{{ props.row.category }}</span>
                  </el-form-item>
                  <el-form-item label="店铺地址">
                    <span>{{ props.row.address }}</span>
                  </el-form-item>
                  <el-form-item label="商品描述">
                    <span>{{ props.row.desc }}</span>
                  </el-form-item>
                </el-form>
              </template>
            </el-table-column>
            <el-table-column
              label="采集任务ID"
              prop="id">
            </el-table-column>
            <el-table-column
              label="路段"
              prop="name">
            </el-table-column>
            <el-table-column
              label="采集时间"
              prop="name">
            </el-table-column>
            <el-table-column
              label="采集时长"
              prop="name">
            </el-table-column>
            <el-table-column
              label="采集里程"
              prop="name">
            </el-table-column>
            <el-table-column
              label="车辆型号"
              prop="name">
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
    <div class="display-box" style="padding:15px">
      <div style="padding:15px">
        <b>详情显示</b>
      </div>
      <div>
        <el-collapse v-model="activeNames" @change="handleChange">
          <el-collapse-item title="已选环境信息" name="1">
            <el-tag type="success" v-for="(item,index) in environmentListActive" :key="index" style="margin-right:15px">
              {{item.dis_name}}
            </el-tag>
          </el-collapse-item>
          <el-collapse-item title="已选车辆类型" name="2">
            <el-tag type="warning" v-for="(item,index) in vehicleActive" :key="index" style="margin-right:15px">
              {{item.dis_name}}
            </el-tag>
          </el-collapse-item>
          <el-collapse-item title="已选采集任务信息" name="3">

          </el-collapse-item>
          <el-collapse-item title="已选采集任务文件信息" name="4">

          </el-collapse-item>
        </el-collapse>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data(){
    return{
      tableHeight:0,
      activeNames: ['1','2','3','4'],
      environmentList:[
        {
          icon_name:"烈日",
          dis_name:"晴天",
          icon_class:'sun',
          isCheck:false
        },{
          icon_name:"多云",
          dis_name:"多云",
          icon_class:'cloudy',
          isCheck:false
        },{
          icon_name:"小雨",
          dis_name:"雨天",
          icon_class:'rain',
          isCheck:false
        },{
          icon_name:"中雪",
          dis_name:"雪天",
          icon_class:'snow',
          isCheck:false
        },{
          icon_name:"雷电",
          dis_name:"雷电",
          icon_class:'thunder',
          isCheck:false
        },{
          icon_name:"风",
          dis_name:"大风",
          icon_class:'wind',
          isCheck:false
        }
      ],
      environmentListActive:[],
      vehicleActive:[],
      vehicle:[
        {
          icon_name:require("@/assets/kpi-car.png"),
          dis_name:"小汽车",
          icon_class:'car',
          isCheck:false
        },{
          icon_name:require("@/assets/kpi-suv.png"),
          dis_name:"SUV",
          icon_class:'car',
          isCheck:false
        },{
          icon_name:require("@/assets/kpi-truck.png"),
          dis_name:"货车",
          icon_class:'car',
          isCheck:false
        }
      ],
      tableData: [{
        id: '12987122',
        name: '好滋好味鸡蛋仔',
        category: '江浙小吃、小吃零食',
        desc: '荷兰优质淡奶，奶香浓而不腻',
        address: '上海市普陀区真北路',
        shop: '王小虎夫妻店',
        shopId: '10333'
      }, {
        id: '12987123',
        name: '好滋好味鸡蛋仔',
        category: '江浙小吃、小吃零食',
        desc: '荷兰优质淡奶，奶香浓而不腻',
        address: '上海市普陀区真北路',
        shop: '王小虎夫妻店',
        shopId: '10333'
      }, {
        id: '12987125',
        name: '好滋好味鸡蛋仔',
        category: '江浙小吃、小吃零食',
        desc: '荷兰优质淡奶，奶香浓而不腻',
        address: '上海市普陀区真北路',
        shop: '王小虎夫妻店',
        shopId: '10333'
      }, {
        id: '12987126',
        name: '好滋好味鸡蛋仔',
        category: '江浙小吃、小吃零食',
        desc: '荷兰优质淡奶，奶香浓而不腻',
        address: '上海市普陀区真北路',
        shop: '王小虎夫妻店',
        shopId: '10333'
      },{
        id: '12987122',
        name: '好滋好味鸡蛋仔',
        category: '江浙小吃、小吃零食',
        desc: '荷兰优质淡奶，奶香浓而不腻',
        address: '上海市普陀区真北路',
        shop: '王小虎夫妻店',
        shopId: '10333'
      }, {
        id: '12987123',
        name: '好滋好味鸡蛋仔',
        category: '江浙小吃、小吃零食',
        desc: '荷兰优质淡奶，奶香浓而不腻',
        address: '上海市普陀区真北路',
        shop: '王小虎夫妻店',
        shopId: '10333'
      }, {
        id: '12987125',
        name: '好滋好味鸡蛋仔',
        category: '江浙小吃、小吃零食',
        desc: '荷兰优质淡奶，奶香浓而不腻',
        address: '上海市普陀区真北路',
        shop: '王小虎夫妻店',
        shopId: '10333'
      }, {
        id: '12987126',
        name: '好滋好味鸡蛋仔',
        category: '江浙小吃、小吃零食',
        desc: '荷兰优质淡奶，奶香浓而不腻',
        address: '上海市普陀区真北路',
        shop: '王小虎夫妻店',
        shopId: '10333'
      }]
    }
  },
  created(){
    this.tableHeight = $('.fileList-box').height()
  },
  methods:{
    isCheckvehicle(index){
      if(this.vehicle[index].isCheck){
        this.vehicle[index].isCheck = false
        this.vehicleActive.forEach((item,idx) => {
          if(item.dis_name == this.vehicle[index].dis_name){
            this.vehicleActive.splice(idx,1)
          }
        });
      }else{
        this.vehicle[index].isCheck = true
        this.vehicleActive.push(this.vehicle[index])
      }
    },
    isCheckEnv(index){
      if(this.environmentList[index].isCheck){
        this.environmentList[index].isCheck = false
        this.environmentListActive.forEach((item,idx) => {
          if(item.dis_name == this.environmentList[index].dis_name){
            this.environmentListActive.splice(idx,1)
          }
        });
      }else{
        this.environmentList[index].isCheck = true
        this.environmentListActive.push(this.environmentList[index])
      }
    },
    handleChange(val) {
      console.log(val);
    }
  }
}
</script>

<style lang="scss">
#filechoose{
  padding: 10px;
  display: flex;
  width: 100%;
  height: calc(100vh - 86px);
  overflow: hidden;

  .choose-box{
    width: 75%;
    display: flex;
    flex-direction: column;
    .environment{
      background: #ffffff;
      border-radius: 15px;
    }

    .vehicle{
      background: #ffffff;
      border-radius: 15px;
    }

    .fileList{
      flex: 1;
      background: #ffffff;
      border-radius: 15px;
      overflow: hidden;
      .fileList-box{
        height: calc(100% - 33.39px);
        overflow: auto;
      }
      .demo-table-expand {
        font-size: 0;
      }
      .demo-table-expand label {
        width: 90px;
        color: #99a9bf;
      }
      .demo-table-expand .el-form-item {
        margin-right: 0;
        margin-bottom: 0;
        width: 50%;
      }
    }

    .environment-active{
      fill:#eb5e24
    }
    .choose-card-box{
      .el-card:hover{
        .sun{
          fill:#eb5e24
        }
        .cloudy{
          fill:#eb5e24
        }
        .rain{
          fill:#eb5e24
        }
        .snow{
          fill:#eb5e24
        }
        .thunder{
          fill:#eb5e24
        }
        .wind{
          fill:#eb5e24
        }
      }
    }
    .choose-item{
      width: 100%;
      padding: 25px;
      margin-bottom: 7px;
      .choose-header{
        // padding: 15px;
        padding-bottom: 15px;
      }
      .choose-card-box{
        width: 100%;
        display: flex;
        justify-content: space-around;
        .el-card{
          border: 2px solid #e6ebf5;
        }
        .is-always-shadow{
          border: 2px solid #eb5e24;
        }
        .is-hover-shadow:hover{
          border: 2px solid #eb5e24;
        }
        .el-card{
          cursor:pointer;
        }
      }
    }
    .fileList{
      margin-bottom: 0;
    }
  }
  .display-box{
    width: 40%;
    margin-left: 15px;
    background: #ffffff;
    padding: 15px;
  }
}
</style>
