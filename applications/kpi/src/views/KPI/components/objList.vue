<template>
  <div id="objList" v-if="isShow">
    <el-dialog
      :title="$t('KPI_management.list_of_objects')"
      top='50px'
      :visible.sync="objListProps.dialogVisible"
      width="50%"
      v-dialogDrag
      :before-close="handleClose">
      <div>
        <el-radio-group v-model="tabPosition" size="mini" style="margin-bottom: 30px;">
          <el-radio-button label="all">{{$t('KPI_management.All')}}</el-radio-button>
          <el-radio-button label="fp">{{lang=='zh'?'仅':''}}FP</el-radio-button>
          <el-radio-button label="fn">{{lang=='zh'?'仅':''}}FN</el-radio-button>
          <el-radio-button label="tp">{{lang=='zh'?'仅':''}}TP</el-radio-button>
        </el-radio-group>
        <br>
        <el-radio-group v-model="tabPositionObj" size="mini" style="margin-bottom: 30px;">
          <el-radio-button label="all">{{$t('KPI_management.AllObjects')}}</el-radio-button>
          <el-radio-button v-for="(item,index) in objlist" :key="index" :label="item.class_name">{{$t(`KPI_management.${item.class_name}`) }}-{{item.class_count}}</el-radio-button>
        </el-radio-group>
        <el-table
          :data="tableData"
          border
          :cell-style="rowStyle"
          @row-click="rowClick"
          :header-cell-style="{ textAlign: 'center',background:'#cccccc' }"
          :height="36 * 11 + 1"
          style="width: 100%">
          <el-table-column
            prop="obj_class"
            label="OBJ"
            width="150">
            <template slot-scope="scope">
              {{'obj'+scope.row.obj_id}} {{$t(`KPI_management.${scope.row.obj_class}`)}}
            </template>
          </el-table-column>
          <el-table-column
            prop="obj_src"
            :label="$t('KPI_management.IdSource')"
            width="100">
            <template slot-scope="scope">
              <span>
                {{scope.row.obj_src}}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="gt_frames"
            width="100">
            <template slot="header">
              <div>{{$t('KPI_management.GT')}}</div>
              <div>( {{lang == 'zh'?'帧':'Frame'}} )</div>
            </template>
            <template slot-scope="scope">
              <span :class="scope.row.gt_frames == 0?'redColor':''" v-if="scope.row.gt_frames!==null">
                {{scope.row.gt_frames}}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            v-for="(item,index) in tableHeader"
            :prop="item.algo_version"
            :key="index">
            <template slot="header">
              <div>{{item.algo_version}}</div>
              <div>( {{lang == 'zh'?'帧':'Frame'}} )</div>
            </template>
            <template slot-scope="scope">
              <span :class="scope.row.gt_frames == null?'redColor':scope.row.gt_frames / 2 > scope.row.dut_frames[index]?'warnColor':''" v-if="scope.row.dut_frames[index]!==null">
                {{scope.row.dut_frames[index]}}
              </span>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          style="margin-top:10px"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[50]"
          :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total">
        </el-pagination>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="mini" @click="objListProps.dialogVisible = false">{{$t('table.confirm')}}</el-button>
      </span>
      <timeChartVue :timeChartProps="timeChartProps" v-if="timeChartProps.innerVisible"/>
    </el-dialog>
  </div>
</template>

<script>
import timeChartVue from './timeChart.vue';
import { obj_class , obj_List , verify_file_path} from '@/api/kpi'
export default {
  components: { timeChartVue },
  props:{
    objListProps:{
      type:Object
    }
  },
  data(){
    return{
      tabPosition:'all',
      tabPositionObj:'all',
      currentPage: 1,
      pagesize:50,
      objlist:[],
      tableHeader:[],
      timeChartProps:{
        innerVisible:false
      },
      tableData:[],
      total:0,
      isShow:false,
      submitList:{
        size:50,
        page:1
      }
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  watch:{
    tabPosition(newVal,oldVal){
      this.submitList.page = 1
      this.currentPage = 1
      if(newVal == 'all'){
        delete this.submitList.result_type;
      }else{
        this.submitList.result_type = newVal;
      }
      this.getLabelList()
    },
    tabPositionObj(newVal,oldVal){
      this.submitList.page = 1
      this.currentPage = 1
      if(newVal == 'all'){
        delete this.submitList.obj_class;
      }else{
        this.submitList.obj_class = newVal;
      }
      this.getLabelList()
    }
  },
  created(){
    verify_file_path({kpi_task_id:this.objListProps.ids}).then(res=>{
      this.isShow = true
      obj_class(this.objListProps.ids).then(res=>{
        this.objlist = res.data
        this.submitList.kpi_task_id = this.objListProps.ids
        this.getLabelList()
      })
    }).catch(err=>{
      this.objListProps.dialogVisible = false

      let trips
      if (this.$store.getters.language === 'zh') {
        trips =  err.error_message_cn
      }else{
        trips =  err.error_message
      }
      this.$message({
        message: trips,
        type: 'warning'
      });
    })
  },
  methods: {
    getLabelList(){
      obj_List(this.submitList).then(res=>{
        this.tableHeader = res.dut_attrs
        for(let i=0;i<res.data.length;i++){
          for(let j=0;j<res.data[i].dut_frames.length;j++){
            res.data[i][this.tableHeader[j].algo_version] = res.data[i].dut_frames[j]
            res.data[i][this.tableHeader[j].algo_version+'_'+j] = res.data[i].dut_frames[j]
          }
        }
        this.tableData = res.data
        this.total = res.total
      }).catch((err)=>{
        this.$message({
          message:this.$store.getters.language == 'zh' ?err.error_message_cn||err.error_message:err.error_message,
          type: 'warning'
        });
      })
    },
    handleSizeChange(val) {
      this.submitList.size = val
      if(Math.ceil(this.total / val) >= this.submitList.page){
        this.getLabelList()
      }
    },
    handleCurrentChange(val) {
      this.submitList.page = val
      this.getLabelList()
    },
    rowClick(row){
      if(row.obj_src == 'gt' || row.obj_src == 'GT'){
        this.timeChartProps.row = row
        this.timeChartProps.kpi_task_id = this.objListProps.ids
        this.timeChartProps.taskIDs = this.objListProps.taskIDs
        this.timeChartProps.innerVisible = true
      }else{
        this.timeChartProps.row = row
        this.timeChartProps.kpi_task_id = this.objListProps.ids
        this.timeChartProps.taskIDs = this.objListProps.taskIDs
        this.timeChartProps.innerVisible = true
      }
    },
    rowStyle(row) {
      if(row.columnIndex>0){
        if(row.columnIndex == 2){
          if(row.row.gt_frames == null || row.row.gt_frames == null){
            return "text-align:center;background: #cccccc;";
          }
        }
        let isNull = false
        if(row.columnIndex > 2){
          row.row.dut_frames.forEach((item,index) => {
            let dutIndex = row.columnIndex-3
            if(item == null && row.row[row.column.label+'_'+dutIndex] == null ){
              isNull = true
            }
          });
        }
        if(isNull){
          return "text-align:center;background: #cccccc;";
        }else{
          return "text-align:center";
        }
      }else{
        return "text-align:center";
      }
    },
    handleClose(done) {
      this.$confirm(this.$t('Labelling.Confirmclosing'))
        .then(_ => {
          done();
        })
        .catch(_ => {});
    }
  }
}
</script>

<style lang="scss">
#objList{
  .redColor{
    color:red;
  }
  .warnColor{
    color:#E6A23C;
  }
}
</style>
