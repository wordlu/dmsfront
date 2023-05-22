<template>
  <div id="label">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        Trip详情页
      </div>
      <table class="customers" >

        <tr>
          <td>客户</td>

          <el-select v-model="ruleForm.customer" style="width:160px"  @change="get_databatches()" >
            <el-option v-for="item in customersData" :label="item.short_name" :value="item.id"> </el-option>
          </el-select>


          <td>
            <el-select v-model="change_id" style="width:160px" @change="change_id_detail(change_id)">
              <el-option v-for="item in customersData" :label="item.short_name" :value="item.id"> </el-option>
          </el-select>
          </td>
          <td>批次</td>
          <td>
            <el-select v-model="change_id" style="width:160px" @change="change_id_detail(change_id)">
            <el-option v-for="item in databatchesData_batches" :label="'id-'+item.id+','+item.name" :value="item.id" :key="item.id"></el-option>
          </el-select>
          </td>
          <td>Trip名称</td>
          <td>
            <el-select v-model="change_id" style="width:160px" @change="change_id_detail(change_id)">
            <el-option v-for="item in databatchesData_trip" :label="'id-'+item.id+','+item.name" :value="item.id" :key="item.id"></el-option>
          </el-select>
          </td>
        </tr>
        <tr>


        </tr>
      </table>

      <table class="customers">


        <tr>
          <td>批次ID</td>
          <td>{{ databatches_detail.id }}</td>
          <td>总包负责人</td>
          <td>{{ databatches_detail.contracted_manager_name }}</td>
          <td>数据时长</td>
          <td>{{ databatches_detail.total_seconds }}</td>
        </tr>

        <tr>
          <td>批次名称</td>
          <td>{{ databatches_detail.name }}</td>
          <td>批次状态</td>
          <td>{{ databatches_detail.status_display }}</td>
          <td>数据帧数</td>
          <td>{{ databatches_detail.total_frames }}</td>
        </tr>

        <tr>
          <td>客户名称</td>
          <td>{{ databatches_detail.customer_name }}</td>
          <td>接受日期</td>
          <td>{{ databatches_detail.contracted_receive_date }}</td>
          <td>总人数</td>
          <td>{{ databatches_detail.total_work_count }}</td>
        </tr>

        <tr>
          <td>标注标准</td>
          <td>{{ databatches_detail.label_standard }}</td>
          <td>交付日期</td>
          <td>{{ databatches_detail.contracted_delivery_date }}
            <!-- {{databatches_detail.status}}/ -->
          </td>
          <td>总人时</td>
          <td>{{ databatches_detail.total_work_seconds }}</td>
        </tr>

        <tr>
          <td>标注内容</td>
          <td>{{ databatches_detail.标注内容 }}</td>
          <td>交付批次名</td>
          <td>{{ databatches_detail.delivery_batch_name }}
            <!-- {{databatches_detail.status}}/ -->
          </td>
          <td></td>
          <td></td>
        </tr>

        <tr>
          <td>流程文件地址</td>
          <td>{{ databatches_detail.config_file_path }}</td>

        </tr>
        <tr>
          <td>原始数据原始根目录</td>
          <td>{{ databatches_detail.raw_data_init_dir }}</td>

        </tr>
        <tr>
          <td>原始数据下载根目录</td>
          <td>{{ databatches_detail.raw_data_download_dir }}</td>

        </tr>
        <tr>
          <td>交付数据根目录</td>
          <td>{{ databatches_detail.delivery_data_dir }}</td>

        </tr>



      </table>


      <el-button type="success" size="mini" @click="">编辑</el-button>
      <el-button type="success" size="mini" @click="">重新统计</el-button>
    </el-card>



    <el-card class="box-card" style="margin-bottom:5px">

      <table class="customers">

        <tr>
          <td>Trip短名掩码</td>
          <td>{{ databatches_detail.trip_mask }}</td>

        </tr>
        <tr>
          <td>文件短名掩码</td>
          <td>{{ databatches_detail.file_mask }}</td>

        </tr>




      </table>


      <el-button type="success" size="mini" @click="">编辑</el-button>

    </el-card>

  </div>
</template>

<script>
// import labelingTable from './components/labelingTable.vue'
import { customers,databatches,projects,tripList,tripDetail,get_one_databatches_detail } from '@/api/labeling_ldp.js'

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

      ruleForm:{
        customer:'',
        batches:'',
        trip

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
    //trip详情
    //
    getTripDetail(){
      tripDetail().then(res => {
        // console.log(res, '111');
        this.tableData = res.results
        console.log(this.tableData, 'ttt');

      }).catch(err => {
        console.log(err)
      })
    },

    // trip列表
    get_tripList(){
      tripList().then(res => {
        // console.log(res, '111');
        this.tableData = res.results
        console.log(this.tableData, 'ttt');

      }).catch(err => {
        console.log(err)
      })
    },


    // 获取批次
    get_databatches() {

      databatches({'sort':'-id','customer':this.ruleForm.customer}).then(res => {
        // console.log(res, '111');
        this.databatchesData_batches = res.results
        console.log(this.tableData, 'ttt');

      }).catch(err => {
        console.log(err)
      })
    },
    // 获取项目
    getpreject() {
      projects().then(res => {
        // console.log(res,'ppp');
        this.project_detail = res.results[0]
        this.ruleForm = this.project_detail
        console.log(this.project_detail);
      }).catch(err => {
        console.log(err)
      })
    },
    // 获取客户
    get_customers(){
      customers().then(res => {
        console.log(res,'customers');
        this.customersData = res.results

      }).catch(err => {
        console.log(err)
      })
    },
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

      this.init_trip_ihandle(id)
    },
    init_trip_ihandle(id){
      this.get_customers()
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
