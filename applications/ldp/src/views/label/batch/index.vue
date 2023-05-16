<template>
  <div id="label">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        项目详情页
      </div>
      <!-- 应用模块详情 -->
      <table id="customers">
        <tr>
          <td>客户</td>
          <td>{{ project_detail.customer_name }}</td>
          <td>开始时间</td>
          <td>{{ project_detail.start_date }}</td>
          <td>统计-总时长</td>
          <td>{{ project_detail.total_seconds }}</td>
        </tr>

        <tr>
          <td>项目ID</td>
          <td>{{ project_detail.id }}</td>
          <td>结束</td>
          <td>{{ project_detail.end_date }}</td>
          <td>统计-总帧数</td>
          <td>{{ project_detail.total_frames }}</td>
        </tr>

        <tr>
          <td>项目名称</td>
          <td>{{ project_detail.name }}</td>
          <td>负责人</td>
          <td>{{ project_detail.manager_name }}</td>
          <td>统计-总人时</td>
          <td>{{ project_detail.total_work_seconds }}</td>
        </tr>

        <tr>
          <td>英文目录名</td>
          <td>{{ project_detail.dir_name_en }}</td>
          <td>项目状态</td>
          <td>{{ project_detail.status_display }}
            <!-- {{project_detail.status}}/ -->
          </td>
          <td>统计-时间</td>
          <td>{{ project_detail.statistics_update_time }}</td>
        </tr>
        <tr>
          <td>批次掩码</td>
          <td>{{ project_detail.mask }}</td>

        </tr>


      </table>
      <el-button type="success" size="mini" @click="">编辑</el-button>
      <el-button type="success" size="mini" @click="">重新统计</el-button>
    </el-card>
    <el-card class="box-card" style="margin-bottom:5px">
      <el-button type="primary" size="mini" @click="add_databatches()">新建批次</el-button>
      <el-button type="primary" size="mini" @click="">导出批次csv</el-button>
      <el-button type="primary" size="mini" @click="">重新统计Trips.csv</el-button>
      <el-button type="primary" size="mini" @click="">导出文件csv</el-button>
      <div style="margin-bottom:5px"></div>
      <!-- 表格 -->
      <el-table ref="multipleTable" :data="tableData" tooltip-effect="dark" border style="width: 100%">
        <!-- 是否选中 -->
        <!-- <el-table-column type="selection" width="55">
        </el-table-column> -->

        <!-- <el-table-column label="项目编号" width="120">
          <template slot-scope="scope">{{ scope.row.project_number }}</template>
        </el-table-column> -->
        <el-table-column prop="project_number" label="ID" width="120">
          <template slot-scope="scope">
            <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span>
          </template>
        </el-table-column>
        <el-table-column label="批次短名">
          <template slot-scope="scope">
            <!-- {{ scope.row.mask_short_name }} -->
            <span v-for="(item, index) in scope.row.mask_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column label="批次状态">
          <template slot-scope="scope">

            <span v-if="scope.row.status == 'Created'" style="color: blue;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Processing'" style="color: orange;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Finished'" style="color: green"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Error'" style="color: red;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Canceled'" style="color: gary;"> {{ scope.row.status_display }}</span>
            <span v-if="scope.row.status == 'Refuse'" style="color: gary;"> {{ scope.row.status_display }}</span>

          </template>
        </el-table-column>
        <el-table-column label="接收日期">
          <template slot-scope="scope">
            {{ scope.row.contracted_receive_date }}

          </template>
        </el-table-column>
        <el-table-column label="交付日期">
          <template slot-scope="scope">
            {{ scope.row.contracted_delivery_date }}
          </template>
        </el-table-column>
        <el-table-column label="数据时长">
          <template slot-scope="scope">
            {{ scope.row.total_seconds }}
          </template>
        </el-table-column>
        <el-table-column label="数据帧数">
          <template slot-scope="scope">
            {{ scope.row.total_frames }}
          </template>
        </el-table-column>
        <el-table-column label="总人数">
          <template slot-scope="scope">
            {{ scope.row.total_work_count }}

          </template>
        </el-table-column>
        <el-table-column label="总人时">
          <template slot-scope="scope">
            {{ scope.row.total_work_seconds }}
          </template>
        </el-table-column>

      </el-table>
    </el-card>

    <!-- 编辑模块 -->
    <!-- <el-dialog title="编辑" :visible.sync="createTask.dialogVisible" width="650px" :before-close="handleClose">
        <span slot="footer" class="dialog-footer">
          <el-button @click="cancelsub">取 消</el-button>
          <el-button type="primary" @click="submitForm('ruleForm')">确 定</el-button>
        </span>
      </el-dialog> -->



  </div>
</template>

<script>
// import labelingTable from './components/labelingTable.vue'
import { customers, projects, databatches, post_databatches } from '@/api/labeling_ldp'

export default {
  components: {
    // videoConent,
    // labelingTable,
    // labelingChart,
    // labelingDialog
  },
  data() {
    return {
      repeat: {
        dialogVisible: false
      },
      dialogInfo: {
        dialogVisible: false,
        restaurants: []
      },
      FromTripList: [

      ],
      ToGroupList: [

      ],
      mark_list: [],
      fileList: [],
      ObjId: '',
      ObjIdList: [],
      isFromTrip: '',
      isToGroup: '',
      fileId: '',
      scene_name: {
        name: "切入",
        scene_node_id: 5,
        code_name: "CutIn"
      },
      //场景标签
      filterText: '',
      data: [],
      treeNodeId: '',
      treeNode: [],
      searchInput: '',
      hiddenNodes: [],
      chengeArr: [],
      scenarioFileMatchingData: {
        dialogVisible: false,
        data: []
      },
      setting: {
        check: {
          enable: true,
          chkStyle: "radio",
          radioType: "all"
        },
        data: {
          simpleData: {
            enable: true,
            removeTitle: "删除节点",
            renameTitle: "编辑节点名称",
          },
          key: {
            name: 'name'
          }
        },
        view: {
          addDiyDom: this.addDiyDom,
          addHoverDom: this.addHoverDom,
          removeHoverDom: this.removeHoverDom,
          selectedMulti: false
        },
        callback: {
          beforeClick: this.beforeClick,
          onCheck: this.zTreeOnCheck,
          onRightClick: this.onRightClick,
          beforeRemove: this.deleteNodeBefore,
          beforeEditName: this.zTreeBeforeEditName,
          beforeExpand: this.zTreeBeforeExpand
        },
      },
      datas: {},
      zNodes: [],
      isSetect: false, //当前选中显示开关
      isSrc: false,
      isStop: false,
      videoTime: '',
      timeupdate: 0,
      controlVideoStatus: '',
      pagination: {
        limit: 999999999,
        offset: 0
      },
      //
      project_detail: {},
      tableData: [],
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
    // alert(1)
    databatches().then(res => {
      console.log(res, '111');
      this.tableData = res.results
      console.log(this.tableData, 'ttt');

    }).catch(err => {

      console.log(err)
    })

    this.getpreject()

    // this.get_databatches()







  },
  methods: {
    // 新建批次
    add_databatches() {
      post_databatches({
        project:this.project_detail.id,
        // customer:this.project_detail.customer,
        // config_file_path:this.project_detail.config_file_path,
        name:null,
      }).then(res => {
        console.log(res, '批次');
        // this.project_detail = res.results[0]
        this.get_databatches()
      }).catch(err => {
        console.log(err)
      })
    },
    // 获取项目
    getpreject() {
      projects().then(res => {
        // console.log(res,'ppp');
        this.project_detail = res.results[0]
        console.log(this.project_detail);
      }).catch(err => {
        console.log(err)
      })
    },

    // 获取批次
    get_databatches() {
      databatches().then(res => {
        console.log(res, '111');
        this.tableData = res.results
        console.log(this.tableData, 'ttt');

      }).catch(err => {

        console.log(err)
      })
    },

    // 跳转到详情页
    goDetail(row) {
      // alert('详情')
      // return
      this.$router.push({ name: 'tripList', params: { id: row.id } })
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

  #customers {
    margin-bottom: 10px;
  }

  #moduledtail button {
    margin-right: 20px;
  }
</style>
