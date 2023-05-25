<template>
  <div id="batchDetail">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        批次详情页
      </div>
      <table class="customers" >

        <tr>
          <td>选择当前批次</td>
          <td>
            <el-select  filterable  v-model="change_id" style="width:160px" @change="change_id_detail(change_id)">
            <el-option v-for="item in databatchesData" :label="'id-'+item.id+','+item.name" :value="item.id" :key="item.id"></el-option>
          </el-select>
          </td>

        </tr>
      </table>
      <!--  -->
      <el-collapse v-model="activeNames">
        <el-collapse-item title="基本信息" name="1">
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
          </table>
          <table class="customers">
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
        </el-collapse-item>

        <el-collapse-item title="掩码搭配" name="2">
                <!-- table -->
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
        </el-collapse-item>
      </el-collapse>

    </el-card>



    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        批次详情下属Trip列表
      </div>


      <table class="customers">
            <tr>
              <td>大步骤</td>
              <td>
                <el-select filterable v-model="change_buzou" style="width:160px" @change="change_id_detail(change_id)">
                <el-option label="全部" value="all"></el-option>
                <!-- <el-option label="全部" value="all"></el-option> -->
                <el-option  v-for="item in batch_trip_configData" :label="item.display" :value="item.value"></el-option>
              </el-select>
              </td>
              <td>状态筛选</td>
              <td>
                <el-select filterable v-model="change_status" style="width:160px" @change="change_(change_id)">
                <el-option label="全部" value="all"></el-option>
                <el-option v-for="item in status_Data" :label="item.display" :value="item.value"></el-option>
              </el-select>
              </td>
              <!-- <td>{{ databatches_detail.trip_mask }}</td> -->

            </tr>
            <tr>
              <td>内容显示：</td>
              <td>
                <el-checkbox v-model="checked2status" >状态公司负责人</el-checkbox>
                <el-checkbox v-model="checked2date" >日期工时</el-checkbox>
                <el-checkbox v-model="checked2jira" >Jira+ErrFile</el-checkbox>
              </td>
            </tr>
      </table>


      <el-button type="success" size="mini" @click="">创建</el-button>
      <el-button type="success" size="mini" @click="">批量下发</el-button>
      <el-button type="success" size="mini" @click="">批量编辑状态</el-button>
      <el-button type="primary" size="mini" @click="">导出跨Trip文件进度表</el-button>
        <!-- <br /> -->
      <el-button type="danger" size="mini" @click="">注册</el-button>

      <!-- table -->
      <el-table ref="tripListData" :data="tripListData" tooltip-effect="dark" border style="width: 100%;margin-top:10px" >
        <!-- 是否选中 -->
        <el-table-column type="selection" width="55">
        </el-table-column>
        <el-table-column prop="project_number" label="Trip ID" width="120">
          <template slot-scope="scope">
            <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span>
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="Trip短名" width="120">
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
        <el-table-column prop="project_number" label="基本信息" width="120">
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









      </el-table>

    </el-card>

  </div>
</template>

<script>
// import labelingTable from './components/labelingTable.vue'
import { get_one_databatches_detail,databatches ,get_trip_from_databatches ,batch_trip_config} from '@/api/labeling_ldp.js'

export default {
  components: {
    // videoConent,
    // labelingTable,
    // labelingChart,
    // labelingDialog
  },
  data() {
    return {
      checked2status:true,
      checked2date:false,
      checked2jira:false,
      project_id: '',
      data: [],
      databatches_detail: {},
      databatchesData:[],
      change_id:'',
      activeNames:['1'],
      tripListData:[],
      batch_trip_configData:[],
      change_buzou:'all',
      change_status:'all',
      status_Data: [
        {
          "value": "Created",
          "display": "已创建"
        },
        {
          "value": "Processing",
          "display": "进行中"
        },
        {
          "value": "Finished",
          "display": "已完成"
        },
        {
          "value": "Error",
          "display": "错误"
        },
        {
          "value": "Canceled",
          "display": "取消"
        },
        {
          "value": "Refuse",
          "display": "被退回"
        }
      ],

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

    this.init_id()//初始化id

  },
  methods: {
    change_id_detail(id){
        this.init_handle(id)
    },
    // 跳转到详情页
    goDetail(row) {
      if (row.id) {
        this.$router.push({ name: 'tripList', params: { id: row.id } })
      }else{
        this.$message('id不存在无法进入详情页');
      }
      // alert('详情')
      // return
      // this.$router.push({ path: '/batchDetail/'+row.id })
    },

    init_id() {
      let cookie_id
      const cookies = document.cookie.split(';');
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.startsWith('batchDetailID=')) {
          cookie_id = cookie.substring(14);
          console.log('ID:', cookie_id);
          // alert(cookie_id)
          // 在这里可以将获取的 ID 值赋给组件的属性或进行其他操作
          break;
        }
      }
      // 获取路由中传递的参数
      const id = this.$route.params.id ? this.$route.params.id : cookie_id;
      this.project_id = id
      console.log(id); // 输出路由传递的 id 值
      // alert(id)
      if (id) {
        document.cookie = `batchDetailID=${id}`;
      }

      this.init_handle(id)
    },
    init_handle(id){
      if (id) {
        get_one_databatches_detail({ 'id': id }).then(res => {
          this.databatches_detail = res
          console.log(res, 'get_one_databatches_detail111');
          // alert(111)
        }).catch(err => {
          // alert(222)
          console.log(err)
        })
      }
      this.get_databatches(id)//批次列表
      this.get_tripList(id) //Trip列表
      this.get_batch_trip_config(id)//获取配置
    },
    get_batch_trip_config(id){
      // let
      batch_trip_config({'id':id}).then(res => {
          this.batch_trip_configData = res.results
          // alert(111)
        }).catch(err => {
          // alert(222)
          console.log(err)
        })
    },
    // 获取批次
    get_databatches(id) {
      databatches({'sort':'-id','is_completed':false}).then(res => {
        // console.log(res, '111');
        this.databatchesData = res.results
        console.log(this.databatchesData, 'get_databatches');
        this.change_id = id*1
      }).catch(err => {
        console.log(err)
      })
    },
    //获取列表
    get_tripList(id) {
      get_trip_from_databatches({'data_batches':id}).then(res => {

        this.tripListData = res.results
        console.log(this.tripListData, 'get_tripList');

        this.change_id = id*1

      }).catch(err => {
        console.log(err)
      })
    },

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

/* 分隔样式 */
.custom-divider {
  border-top: 2px solid blue;
}
.gray-cell {
  background-color: #ccc; /* 灰色背景颜色 */
}

.align-left {
  text-align: left; /* 左对齐 */
}
</style>
