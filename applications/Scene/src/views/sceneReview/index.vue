<template>
  <div id="sceneReview">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span> {{$store.getters.language === 'zh'?'场景审核':'Scenario review'}} Dashboard</span>
      </div>
      <div style="height:calc(100% - 20px)">
        <el-table
          :data="tableData"
          border
          height="calc(100% - 20px)"
          :cell-style="rowStyle"
          :header-cell-style="{ backgroundColor: '#eef5ff',   textAlign: 'center' }"
          @selection-change="handleSelectionChange"
          style="width: 100%">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <el-table-column
            :prop="lang == 'zh'?'display_name':'code_name'"
            :label="$store.getters.language === 'zh'?'场景类型':'Scene type'">
          </el-table-column>
          <el-table-column
            prop="group_count"
            :label="$store.getters.language === 'zh'?'送标场景集数':'Number of scenario sets sent to label'">
          </el-table-column>
          <el-table-column
            prop="scene_total_count"
            :label="$store.getters.language === 'zh'?'场景总数':'Total number of scenarios'">
          </el-table-column>
          <el-table-column
            :label="$store.getters.language === 'zh'?'待标注场景':'Scenarios to be labeled'">
            <template slot-scope="scope">
            <b style="color:#409eff">{{ scope.row.not_review_count }}</b>
            <br>
            <b style="color:#409eff">{{ scope.row.not_review_percent }}%</b>
            </template>
          </el-table-column>
          <el-table-column
            :label="$store.getters.language === 'zh'?'正确场景':'Correct scenariosd'">
            <template slot-scope="scope">
            <b style="color:#67c23a">{{ scope.row.right_count }}</b>
            <br>
            <b style="color:#67c23a">{{ scope.row.right_percent }}%</b>
            </template>
          </el-table-column>
          <el-table-column
            :label="$store.getters.language === 'zh'?'错误场景':'Error scenarios'">
            <template slot-scope="scope">
            <b style="color:#F56C6C">{{ scope.row.wrong_count }}</b>
            <br>
            <b style="color:#F56C6C">{{ scope.row.wrong_percent }}%</b>
            </template>
          </el-table-column>
          <el-table-column
            :label="$store.getters.language === 'zh'?'瑕疵场景':'Flaw scenarios'">
            <template slot-scope="scope">
            <b style="color:#E6A23C">{{ scope.row.flaw_count }}</b>
            <br>
            <b style="color:#E6A23C">{{ scope.row.flaw_percent }}%</b>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script>
import { sceneReview } from '@/api/sceneView'
export default {
  data(){
    return{
      tableData:[],
      multipleSelection:[]
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  created(){
    sceneReview().then(res=>{
      this.tableData = res.results
    })
  },
  methods: {
    rowStyle() {
      return "text-align:center";
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    }
  }
}
</script>

<style lang="scss">
#sceneReview{
  padding:10px;
  font-size:14px;
  height: calc(90vh + 10px);
  background-color:rgb(240, 242, 245);
  overflow: auto;
  .el-card{
    margin: 0;
    height: 100%;
    .el-card__body{
      height: 100%;
    }
  }
}
</style>
