<template>
  <div id="HIL_Devicelist">
    <el-card class="box-card">
      <div class="header_bar">
        <!-- deviceTotal -->
        <el-button size="mini">
          <svg-icon icon-class="deviceTotal"/>
          设备总数：<b>16</b>
        </el-button>
        <el-button size="mini">
          <svg-icon icon-class="HILRun"/>
          运行中设备：<b>5</b>
        </el-button>
        <el-button size="mini">
          <svg-icon icon-class="警告"/>
          出错设备：<b>6</b>
        </el-button>
        <el-button size="mini">
          <svg-icon icon-class="close"/>
          已关闭设备：<b>5</b>
        </el-button>
        <svg-icon icon-class="shu" style="margin:0 15px"/>
        <!-- <el-input placeholder="请输入所查找的设备ID" size="mini" clearable v-model="deviceId" class="input-with-select" style="width:250px">
          <el-button slot="append" icon="el-icon-search"></el-button>
        </el-input> -->
        <el-select
          v-model="value"
          multiple
          filterable
          remote
          size="mini"
          reserve-keyword
          placeholder="请输入所查找的设备ID"
          :remote-method="remoteMethod"
          :loading="loading">
          <el-option
            v-for="(item,index) in searchoptions"
            :key="index"
            :label="item.value"
            :value="item.value">
          </el-option>
        </el-select>
      </div>
      <div class="Device_list">
        <el-table
          :data="tableData"
          border
          :height="tableHeight"
          style="width: 100%">
          <el-table-column
            fixed
            type="index"
            align="center"
            width="50">
          </el-table-column>
          <el-table-column
            prop="ID"
            label="设备ID"
            align="center"
            width="120">
          </el-table-column>
          <el-table-column
            prop="name"
            align="center"
            label="设备名称"
            width="180">
          </el-table-column>
          <el-table-column
            prop="IP"
            label="局域IP"
            align="center"
            width="200">
          </el-table-column>
          <el-table-column
            align="center"
            label="设备状态">
            <el-table-column
              prop="taskTotal"
              label="任务总数"
              align="center"
              width="120">
            </el-table-column>
            <el-table-column
              prop="currentID"
              label="当前任务ID"
              align="center"
              width="140">
            </el-table-column>
            <el-table-column
              prop="surplusTask"
              label="剩余任务数"
              align="center"
              width="180">
            </el-table-column>
            <el-table-column
              align="center"
              label="运行状态">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.DeveceStatus=='正常运行'" type="success">{{scope.row.DeveceStatus}}</el-tag>
                <el-tag v-if="scope.row.DeveceStatus=='设备关闭'" type="warning">{{scope.row.DeveceStatus}}</el-tag>
                <el-tag v-if="scope.row.DeveceStatus=='程序报错'" type="danger">{{scope.row.DeveceStatus}}</el-tag>
                <el-link v-if="scope.row.DeveceStatus=='程序报错'" type="danger" style="font-size:10px">查看logs</el-link>
              </template>
            </el-table-column>
          </el-table-column>
          <el-table-column
            fixed="right"
            label="操作"
            align="center"
            width="350">
            <template slot-scope="scope">
              <el-button type="info" size="mini" icon="el-icon-info" plain>设备信息</el-button>
              <el-button type="primary" size="mini" icon="el-icon-setting"  @click="openSetpage(scope.row)" plain>设置</el-button>
              <el-button v-if="scope.row.DeveceStatus=='设备关闭'" type="success" icon="el-icon-switch-button" size="mini">启动</el-button>
              <el-button v-else type="danger" size="mini" icon="el-icon-switch-button">关闭</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[20, 30, 40]"
          :page-size="page_size"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
    </el-card>
    <HILSetPage :HILSetPageProps="HILSetPageProps" v-if="HILSetPageProps.dialogVisible"/>
  </div>
</template>

<script>
import HILSetPage from './components/HILSetPage.vue'
export default {
  components:{ HILSetPage },
  data(){
    return{
      searchoptions: [],
      value: [],
      list: [],
      loading: false,
      currentPage: 1,
      deviceId:'',
      total:0,
      page_size:20,
      tableHeight: window.innerHeight-50-34-20-45-20-40,
      tableData:[
        {
          ID:"HIL001-196",
          name:'HIL 001 1000196',
          IP:'http://192.168.1.111:10001',
          taskTotal:14,
          currentID:'H001-196-8',
          surplusTask:6,
          DeveceStatus:'正常运行',
        },{
          ID:"HIL002-197",
          name:'HIL 002 1000197',
          IP:'http://192.168.1.111:10002',
          taskTotal:24,
          currentID:'H001-197-14',
          surplusTask:10,
          DeveceStatus:'设备关闭',
        },{
          ID:"HIL003-121",
          name:'HIL 003 1000121',
          IP:'http://192.168.1.111:10003',
          taskTotal:5,
          currentID:'H002-121-2',
          surplusTask:3,
          DeveceStatus:'程序报错',
        },{
          ID:"HIL004-196",
          name:'HIL 004 1000196',
          IP:'http://192.168.1.111:10004',
          taskTotal:14,
          currentID:'H001-196-8',
          surplusTask:6,
          DeveceStatus:'正常运行',
        },{
          ID:"HIL005-197",
          name:'HIL 005 1000197',
          IP:'http://192.168.1.111:10005',
          taskTotal:24,
          currentID:'H001-197-14',
          surplusTask:10,
          DeveceStatus:'设备关闭',
        },{
          ID:"HIL006-121",
          name:'HIL 006 1000121',
          IP:'http://192.168.1.111:10006',
          taskTotal:5,
          currentID:'H002-121-2',
          surplusTask:3,
          DeveceStatus:'程序报错',
        },{
          ID:"HIL007-196",
          name:'HIL 007 1000196',
          IP:'http://192.168.1.111:10007',
          taskTotal:14,
          currentID:'H001-196-8',
          surplusTask:6,
          DeveceStatus:'正常运行',
        },{
          ID:"HIL008-197",
          name:'HIL 008 1000197',
          IP:'http://192.168.1.111:10008',
          taskTotal:24,
          currentID:'H001-197-14',
          surplusTask:10,
          DeveceStatus:'设备关闭',
        },{
          ID:"HIL009-121",
          name:'HIL 009 1000121',
          IP:'http://192.168.1.111:10009',
          taskTotal:5,
          currentID:'H002-121-2',
          surplusTask:3,
          DeveceStatus:'程序报错',
        },{
          ID:"HIL010-196",
          name:'HIL 010 1000196',
          IP:'http://192.168.1.111:10010',
          taskTotal:14,
          currentID:'H001-196-8',
          surplusTask:6,
          DeveceStatus:'正常运行',
        },{
          ID:"HIL011-197",
          name:'HIL 011 1000197',
          IP:'http://192.168.1.111:10011',
          taskTotal:24,
          currentID:'H001-197-14',
          surplusTask:10,
          DeveceStatus:'设备关闭',
        },{
          ID:"HIL012-121",
          name:'HIL 012 1000121',
          IP:'http://192.168.1.111:10012',
          taskTotal:5,
          currentID:'H002-121-2',
          surplusTask:3,
          DeveceStatus:'程序报错',
        },{
          ID:"HIL013-196",
          name:'HIL 013 1000196',
          IP:'http://192.168.1.111:10013',
          taskTotal:14,
          currentID:'H001-196-8',
          surplusTask:6,
          DeveceStatus:'正常运行',
        },{
          ID:"HIL014-197",
          name:'HIL 014 1000197',
          IP:'http://192.168.1.111:10014',
          taskTotal:24,
          currentID:'H001-197-14',
          surplusTask:10,
          DeveceStatus:'设备关闭',
        },{
          ID:"HIL015-121",
          name:'HIL 015 1000121',
          IP:'http://192.168.1.111:10015',
          taskTotal:5,
          currentID:'H002-121-2',
          surplusTask:3,
          DeveceStatus:'程序报错',
        },{
          ID:"HIL016-121",
          name:'HIL 016 1000121',
          IP:'http://192.168.1.111:10016',
          taskTotal:5,
          currentID:'H002-121-2',
          surplusTask:3,
          DeveceStatus:'程序报错',
        }
      ],
      HILSetPageProps:{
        dialogVisible:false,
        row:{}
      }
    }
  },
  mounted(){
    this.total = this.tableData.length
    this.list = this.tableData.map(item => {
      return { value: `ID:${item.ID}`, label: `设备名称:${item.name} ` };
    });
    console.log(this.list)
  },
  methods: {
    handleClick(row) {
      console.log(row);
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.page_size = val
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
    },
    openSetpage(row){
      this.HILSetPageProps.row = row
      this.HILSetPageProps.dialogVisible = true
    },
    openInfoPage(row){
      this.$router.push({
        name: 'HILInfoPage',
        params: {
          id: row.ID
        }
      })
    },
    remoteMethod(query) {
      if (query !== '') {
        this.loading = true;
        setTimeout(() => {
          this.loading = false;
          this.searchoptions = this.list.filter(item => {
            return item.label.toLowerCase()
              .indexOf(query.toLowerCase()) > -1;
          });
        }, 200);
      } else {
        this.searchoptions = [];
      }
    }
  }
}
</script>

<style lang="scss">
#HIL_Devicelist{
  width: 100%;
  height: calc(100vh - 50px - 36px);
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);
  .header_bar{
    padding: 10px;
    border-bottom: 1px solid rgb(238, 234, 234);
    display: flex;
    align-items: center;
  }
  .Device_list{
    padding: 7px;
    .el-table--medium th, .el-table--medium td{
      padding: 5px 0;
    }
  }
  .el-card{
    height: 100%;
    .el-card__body{
      padding: 0;
    }
  }
}
</style>
