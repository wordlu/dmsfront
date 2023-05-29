<template>
  <div id="label">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        批次文件列表
      </div>
      <table class="customers" >

        <tr>

          <td>批次</td>
          <td>
            <el-select v-model="ruleForm.batches"  style="width:160px" @change="get_tripList();ruleForm.trip = ''">
            <el-option v-for="item in databatchesData_batches" :label="item.name" :value="item.id" :key="item.id"></el-option>
          </el-select>
          </td>
          <td>大步骤</td>
              <!-- <td>{{ databatches_detail.trip_mask }}</td> -->
              <td>
                <el-select v-model="change_buzou" style="width:160px" @change="change_id_detail(change_id)">
                <el-option label="全部" value="all"></el-option>
                <!-- <el-option label="全部" value="all"></el-option> -->
                <el-option v-for="item in batch_trip_configData" :label="item.display" :value="item.value"></el-option>
              </el-select>
              </td>
        </tr>
        <tr>


        </tr>
      </table>
      <table class="customers">
        <tr>
          <td>内容显示：</td>
          <td>
                <el-checkbox v-model="content_fiftter.status" >状态</el-checkbox>
                <el-checkbox v-model="content_fiftter.err" >错误</el-checkbox>
                <el-checkbox v-model="content_fiftter.other" >其他</el-checkbox>
              </td>
        </tr>
        <tr>
          <td>列显示：</td>
          <td>
                <el-checkbox v-model="content_fiftter.pre" >前处理</el-checkbox>
                <el-checkbox v-model="content_fiftter.label" >标注</el-checkbox>
                <el-checkbox v-model="content_fiftter.qa" >质检</el-checkbox>
                <el-checkbox v-model="content_fiftter.last" >后处理</el-checkbox>
              </td>

        </tr>
      </table>

    </el-card>

    <el-card class="box-card" style="margin-bottom:5px">




      <!-- table -->
      <el-table ref="stepTable_data" :data="stepTable_data" tooltip-effect="dark" border style="width: 100%;margin-top:10px" >
        <!-- 是否选中 -->
        <el-table-column type="selection" width="55">
        </el-table-column>
        <el-table-column prop="project_number" label="文件ID" width="120">
          <template slot-scope="scope">
            <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span>
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="文件短名" width="120">
          <template slot-scope="scope">
            <!-- <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span> -->
            <!-- customer_short_name -->
            {{ scope.row.customer_short_name }}
            <!-- <span v-for="(item, index) in scope.row.mask_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span> -->
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="基本汇总" width="120">
          <template slot-scope="scope">
            <!-- <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span> -->
            {{ scope.row.total_seconds }}秒
            <br />
            {{ scope.row.total_frames }}帧


          </template>
        </el-table-column>

        <!-- 接口获取 -->
        <!--  -->
        <el-table-column v-for="item in batch_trip_configData" prop="project_number" :label="item.display+''" width="120">
          <template slot-scope="scope">
            <span v-if="checked2status">
              {{scope.row.step_trip[item.value]?scope.row.step_trip[item.value].manager_name:''}}<br />
            </span>

            <span v-if="checked2date">
              下发：{{scope.row.step_trip[item.value]?scope.row.step_trip[item.value].issued_date:'暂无数据'}}<br />
            期待：{{scope.row.step_trip[item.value]?scope.row.step_trip[item.value].expect_delivery_date:'暂无数据'}}<br />
            完成{{scope.row.step_trip[item.value]?scope.row.step_trip[item.value].actual_delivery_date:'暂无数据'}}<br />
            工时：{{scope.row.step_trip[item.value]?scope.row.step_trip[item.value].total_work_seconds:'暂无数据'}}<br />
            </span>

            <span v-if="checked2jira">
              Jira:{{scope.row.step_trip[item.value]?scope.row.step_trip[item.value].jira_name:'暂无数据'}}<br />
            Error:{{scope.row.step_trip[item.value]?scope.row.step_trip[item.value].Error_FILE:'暂无数据'}}<br /></span>
            <span v-if="checked2status">
              <span @click="" v-if="scope.row.step_trip[item.value]&&scope.row.step_trip[item.value].status_display"><el-button type="text">{{ scope.row.step_trip[item.value]?scope.row.step_trip[item.value].status_display:'null'  }}</el-button></span>
            </span>
          </template>
        </el-table-column>
          <!--  -->
        <!-- 接口 -->
        <!-- <el-table-column v-if="item in batch_trip_configData" prop="project_number" label="预处理" width="120">
          <template slot-scope="scope">
            {{scope.row.step_trip.pretreatment?scope.row.step_trip.pretreatment.manager_name:'暂无数据'}}<br />
            下发：{{scope.row.step_trip.pretreatment?scope.row.step_trip.pretreatment.issued_date:'暂无下发数据'}}<br />
            期待：{{scope.row.step_trip.pretreatment?scope.row.step_trip.pretreatment.expect_delivery_date:'暂无期待数据'}}<br />
            完成{{scope.row.step_trip.pretreatment?scope.row.step_trip.pretreatment.actual_delivery_date:'暂无完成数据'}}<br />
            工时：{{scope.row.step_trip.pretreatment?scope.row.step_trip.pretreatment.total_work_seconds:'暂无工时数据'}}<br />
            Jira:{{scope.row.step_trip.pretreatment?scope.row.step_trip.pretreatment.jira_name:'null'}}<br />
            Error:{{scope.row.step_trip.pretreatment?scope.row.step_trip.pretreatment.Error_FILE:'null'}}<br />
            <span @click="" v-if="scope.row.step_trip.pretreatment&&scope.row.step_trip.pretreatment.status_display"><el-button type="text">{{ scope.row.step_trip.pretreatment?scope.row.step_trip.pretreatment.status_display:'null'  }}</el-button></span>
          </template>
        </el-table-column> -->

        <el-table-column  prop="project_number" label="后台处理1" width="120">
          <template slot-scope="scope">
            姓名：{{scope.row.creater_name}}<br>
            状态：{{scope.row.status}}<br>
            Jira：{{scope.row.jira_name}}<br>
            错误<br>
            输出<br>
          </template>
        </el-table-column>
        <el-table-column  prop="project_number" label="标注" width="120">
          <template slot-scope="scope">
            姓名：{{scope.row.creater_name}}<br>
            状态：{{scope.row.status}}<br>
            Jira：{{scope.row.jira_name}}<br>
            错误<br>
            输出<br>
          </template>
        </el-table-column>
        <el-table-column  prop="project_number" label="质检" width="120">
          <template slot-scope="scope">
            姓名：{{scope.row.creater_name}}<br>
            状态：{{scope.row.status}}<br>
            Jira：{{scope.row.jira_name}}<br>
            错误<br>
            输出<br>
          </template>
        </el-table-column>
        <el-table-column  prop="project_number" label="后台处理2" width="120">
          <template slot-scope="scope">
            姓名：{{scope.row.creater_name}}<br>
            状态：{{scope.row.status}}<br>
            Jira：{{scope.row.jira_name}}<br>
            错误<br>
            输出<br>
          </template>
        </el-table-column>
      </el-table>

    </el-card>

  </div>
</template>

<script>
// import labelingTable from './components/labelingTable.vue'
import { customers,databatches,projects,tripList,tripDetail,get_one_databatches_detail,stepDetail } from '@/api/labeling_ldp.js'

export default {
  components: {
    // videoConent,
    // labelingTable,
    // labelingChart,
    // labelingDialog
  },
  data() {
    return {
      project_id: '',
      data: [],
      databatches_detail: {},
      customersData:[],
      databatchesData_batches:[],
      databatchesData_trip:[],
      tripDetail_data:{},

      ruleForm:{
        customer:'',
        batches:'',
        trip:''

      },
      step_data:{},
      stepTable_data:{},
      content_fiftter:{
        status:true,
        err:true,
        other:true,
        pre:true,
        label:true,
        qa:true,
        last:true,
      }

    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  watch: {
    lang(val) {
      console.log(val, 'val')
      // if(val !== 'zh'){
      //   this.setting.data.key.name = 'code_name'
      //   let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      //   treeObj.expandAll(true);
      // }else{
      //   this.setting.data.key.name = 'name'
      //   let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      //   treeObj.expandAll(true);
      // }
    }
  },
  created() {

    this.init_trip_id()//处理初始化值

  },
  methods: {
    getTripDetail2(trip_id){
      tripDetail({'id':trip_id}).then(res => {
        // console.log(res, '111');
        this.tripDetail_data = res
        // this.init_trip_ihandle()
      }).catch(err => {
        console.log(err)
      })
    },
    //trip详情
    getTripDetail(trip_id){
      tripDetail({'id':trip_id}).then(res => {
        // console.log(res, '111');
        this.tripDetail_data = res

        this.ruleForm.customer = res.customer*1
        this.ruleForm.batches = res.data_batches*1
        // this.ruleForm.trip = res.id*1

        this.init_trip_ihandle()
        this.ruleForm.trip = res.id*1


      }).catch(err => {
        console.log(err)
      })
      stepDetail({'trip_id':trip_id}).then(res => {
        // console.log(res, '111');
        console.log(res,'stepDetail');
        this.step_data = res.results[0]
        this.stepTable_data = res.results


      }).catch(err => {
        console.log(err)
      })
    },

    // trip列表
    get_tripList(){
      this.ruleForm.trip = ''
      tripList({'data_batches':this.ruleForm.batches}).then(res => {
        // console.log(res, '111');
        this.databatchesData_trip = res.results
        console.log(res, 'get_tripList');

      }).catch(err => {
        console.log(err)
      })
    },


    // 获取批次
    get_databatches() {


      databatches({'sort':'-id','customer':this.ruleForm.customer}).then(res => {
        // console.log(res, '111');
        this.databatchesData_batches = res.results

      }).catch(err => {
        console.log(err)
      })
    },
    // 获取项目
    // getpreject() {
    //   projects().then(res => {
    //     // console.log(res,'ppp');
    //     this.project_detail = res.results[0]
    //     this.ruleForm = this.project_detail
    //     console.log(this.project_detail);
    //   }).catch(err => {
    //     console.log(err)
    //   })
    // },
    // 获取客户
    get_customers(){
      customers().then(res => {
        console.log(res,'customers');
        this.customersData = res.results


      }).catch(err => {
        console.log(err)
      })
    },
    // 接收id后初始化
    init_trip_id() {
      let cookie_id
      const cookies = document.cookie.split(';');
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.startsWith('btripDetailID=')) {
          cookie_id = cookie.substring(14);
          console.log('ID:', cookie_id);
          break;
        }
      }
      // 获取路由中传递的参数
      const id = this.$route.params.id ? this.$route.params.id : cookie_id;
      this.project_id = id
      console.log(id); // 输出路由传递的 id 值
      // alert(id)
      if (id) {
        document.cookie = `btripDetailID=${id}`;
      }


      this.getTripDetail(id)//获取trip详情


    },
    // 初始化条件
    init_trip_ihandle(){

      this.get_customers()
      this.get_databatches()
      this.get_tripList()




    }

  }
}
</script>
<style>
.cell {
  font-size: 13px;
}

.el-table th,
.el-table td {
  padding: 9px 0;
}

.el-card__header {
  padding: 10px 20px;
}

.el-card__body {
  padding: 10px 20px;
}

body .el-table th.gutter {
  display: table-cell !important;
}
</style>
<style lang="scss">
// html body   .el-table__body-wrapper.is-scrolling-none {
//     min-height: 100% !important;
// }
html body .el-table__body-wrapper {
  height: 100% !important; //具体百分比可以根据自身情况调整
}

#moduledtail {
  .el-table {
    width: 360px !important;
  }
}


.margin {
  margin-right: 10px;
}

.cell {
  font-size: 13px;

  .el-table__indent {
    padding-left: 0 !important
  }
}

.el-table th,
.el-table td {
  padding: 9px 0;
}

.el-card__header {
  padding: 10px 20px;
}

body .el-table th.gutter {
  display: table-cell !important;
}

// .el-icon-circle-close::before{
//   color:red!important;
//   background: red!important;
// }
#copy:hover {
  color: blue;
}
</style>
<style scoped>
.st-table {
  padding: 10px;
}

table {
  border-collapse: collapse;
}

table,
th,
td {
  border: 0.5px solid rgba(204, 204, 204, 0.6)
}

td {
  height: 40px;
  min-width: 180px;
}

.bg {
  background: rgba(204, 204, 204, 0.6);
}

td {
  text-align: center;
  box-sizing: border-box;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
  word-break: break-all;
  line-height: 23px;
  padding-left: 10px;
  padding-right: 10px;
  font-size: 13px;
}

td:nth-child(odd) {
  background: rgba(137, 207, 240, 0.6);
  text-align: center;

}

.customers {
  margin-bottom: 10px;
}

#moduledtail button {
  margin-right: 20px;
}
</style>
