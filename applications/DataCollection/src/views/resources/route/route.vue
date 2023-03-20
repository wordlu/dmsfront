<template>
  <div id="router">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('Resourcemanagement.Route_Management')}}</span>
      </div>
      <div class="operation">
        <el-card class="box-card">
          {{$t('Resourcemanagement.AddRoute')}}
          <el-button @click="openSetRouterModel" type="text" style="padding:0">{{$t('DocumentRetrieval.Add')}}</el-button>
        </el-card>

        <el-card class="box-card"></el-card>

        <el-card class="box-card"></el-card>
      </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span>{{$t('Resourcemanagement.RouteList')}}</span>
      </div>
      <div>
        <!-- :data="tableData.slice((currentPage - 1) * pagesize, currentPage * pagesize)" -->
        <el-table

          :data="tableData"
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
          border
          :height="tableHeight"
          style="width: 100%">
          <el-table-column
            fixed
            prop="route_id"
            :label="$t('Resourcemanagement.RouteId')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="route_name"
            :label="$t('Resourcemanagement.RouteName')"
            width="150">
          </el-table-column>
          <el-table-column
            prop="route_cities"
            :label="$t('Resourcemanagement.RouteCities')"
            width="120">
          </el-table-column>
          <el-table-column
            prop="route_desc_cn"
            :label="$t('Resourcemanagement.RouteDesc')">
          </el-table-column>
          <!-- <el-table-column
            fixed="right"
            :label="$t('Resourcemanagement.Operating')"
            width="120">
            <template slot-scope="scope">
              <el-button @click="displayRoute(scope.row)" type="text" size="small">{{$t('Resourcemanagement.ViewRoute')}}</el-button>
            </template>
          </el-table-column> -->
        </el-table>
      </div>
      <!-- 分页 -->
      <!-- <el-pagination
          background
          layout="prev, pager, next"
          page-size:pagesize
          current-page:currentPage
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :total="total">
      </el-pagination> -->


      </el-card>
      <setRouter :setRouterTransmit='setTransmit' @getNewRouter="getNewRouter" v-if="setTransmit.dialogVisible" />
      <displayRoute :setDisplayTransmit='displayTransmit' v-if="displayTransmit.dialogVisible" />
  </div>
</template>

<script>
import setRouter from './components/setRouter'
import displayRoute from './components/displayRoute'
import { getRouterList } from '@/api/resources'
export default {
  components:{ setRouter , displayRoute },
  data(){
    return{
      tableData: [],
      pagesize:9999,
      total:0,
      tableHeight: window.innerHeight * 0.82,
      currentPage:1,
      setTransmit:{
        dialogVisible: false
      },
      displayTransmit:{
        dialogVisible: false,
        data:[]
      }
    }
  },
  created(){
    getRouterList().then(res=>{
      this.tableData = res.message
      this.total = res.message.length

    }).catch((err)=>{
      console.log(err)
    })
  },
  methods:{
    handleClick(row) {
      console.log(row);
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
    openSetRouterModel(){
      this.setTransmit.dialogVisible = true
    },
    displayRoute(row){
      if(row.route_desc == ''){
        this.$notify({
          title: this.$store.getters.language === 'zh'?'警告':'Warning',
          message: '未设置此路线路径',
          type: 'warning'
        });
      }else{
        this.displayTransmit.data = row
        this.displayTransmit.dialogVisible = true
      }
    },
    getNewRouter(v){
      if(v=='ok'){
        this.setTransmit.dialogVisible = false
        getRouterList().then(res=>{
          this.tableData = res.message
          this.total = res.message.length
          this.$set(this.tableData)
          this.$set(this.total)
        }).catch((err)=>{
          console.log(err)
        })
      }
    }
  }
}
</script>

<style lang="scss">
#router{
  padding:10px;
  font-size: 14px;
  .cell{
    font-size: 13px;
  }
  .operation{
    width: 100%;
    display: flex;
    justify-content: space-around;
    .el-card{
      width: 33%;
      .el-card__body{
        display: flex;
        justify-content: space-between;
      }
    }
  }
}
</style>
