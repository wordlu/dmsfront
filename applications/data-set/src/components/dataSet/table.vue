<template>
  <div class="dataSet_table">
    <el-table
      :data="tableData"
      stripe
      style="width: 100%;height: calc(100% - 70px);">
      <el-table-column
        prop="name"
        label="数据集名称">
      </el-table-column>
      <el-table-column
        label="标签">
        <template slot-scope="scope">
          <!-- <tags :icons="scope.row.tags"/> -->
        </template>
      </el-table-column>
      <el-table-column
        prop="size"
        align="center"
        label="数据大小">
      </el-table-column>
      <el-table-column
        prop="date"
        label="时间">
      </el-table-column>
      <el-table-column
        prop="name"
        label="操作"
        width="50">
        <template slot-scope="scope">
          <el-button @click="handleClick(scope.row)" type="text" size="small" icon="el-icon-more"></el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="paging">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="currentPage"
        :page-size="100"
        layout="prev, pager, next, jumper"
        :total="1000">
      </el-pagination>
    </div>
  </div>
</template>

<script>
export default {
  data(){
    return{
      tableData:[{
        date: '2016-05-02',
        name: '二十字标题二十字标题二十字标题二十字标题',
        tags: ['晴','大雨'],
        size:"32GB"
      }, {
        date: '2016-05-04',
        name: '二十字标题二十字标题二十字标题二十字标题',
        tags: ['晴','大雨'],
        size:"32GB"
      }, {
        date: '2016-05-01',
        name: '二十字标题二十字标题二十字标题二十字标题',
        tags: ['晴','大雨'],
        size:"32GB"
      }, {
        date: '2016-05-03',
        name: '二十字标题二十字标题二十字标题二十字标题',
        tags: ['晴','大雨'],
        size:"32GB"
      }],
      currentPage:0
    }
  },
  methods: {
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
    },
    handleClick(){
      
    }
  },
}
</script>

<style lang="scss">
.dataSet_table{
  height: 100%;
  padding-top: 15px;
  .el-table__header-wrapper{
    display: none;
  }
  .paging{
    display: flex;
    justify-content: center;
    align-items: center;
    padding-top: 20px;
  }
  .cell{
    width: 240px;
    font-family: 'Noto Sans SC';
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    /* or 157% */

    /* 01 Netural/N700 */

    color: #2D2F39;


    /* Inside auto layout */

    flex: none;
    order: 0;
    flex-grow: 0;
  }
}

</style>