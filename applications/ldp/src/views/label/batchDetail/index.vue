<template>
  <div id="batchDetail">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        批次详情页
      </div>
      <table class="customers" >

        <tr>
          <td>选择当前批次</td>
          <!-- <td>{{ databatches_detail.name }}</td> -->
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
import { get_one_databatches_detail } from '@/api/labeling_ldp.js'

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
      databatches_detail: {}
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
    //

    // 获取路由中传递的参数
    const id = this.$route.params.id ? this.$route.params.id : cookie_id;

    this.project_id = id

    console.log(id); // 输出路由传递的 id 值
    // alert(id)
    if (id) {
      document.cookie = `batchDetailID=${id}`;
      // alert(id)
      get_one_databatches_detail({ id: id }).then(res => {
        // alert('qing')
        this.databatches_detail = res
        console.log(res, 'get_one_databatches_detail111');
        // alert(111)
      }).catch(err => {
        // alert(222)
        console.log(err)
      })
    }



  },
  methods: {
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
