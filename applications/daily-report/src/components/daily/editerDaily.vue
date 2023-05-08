<template>
  <div id="editerDaily">
    <el-dialog
      title="填写日报"
      :visible.sync="editerDailyProps.dialogVisible"
      width="70%"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-form :model="ruleForm" :inline="true" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm" size="mini">
          <el-form-item label="小组" prop="region">
            <el-select v-model="ruleForm.region" placeholder="请选择活动区域">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="姓名" prop="region">
            <el-select v-model="ruleForm.region" placeholder="请选择活动区域">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="日期" prop="region">
            <el-date-picker
              v-model="date1"
              type="date"
              placeholder="选择日期">
            </el-date-picker>
          </el-form-item>

          <br>

          <div style="padding:7px 45px">
            <el-table
              :data="tableData"
              style="width: 100%"
              :default-sort = "{prop: 'date', order: 'descending'}"
              >
              <el-table-column
                prop="date"
                label="序号"
                sortable
                fixed
                width="80">
              </el-table-column>
              <el-table-column
                prop="date"
                label="项目"
                width="120">
              </el-table-column>
              <el-table-column
                prop="name"
                label="任务"
                width="180">
              </el-table-column>
              <el-table-column
                prop="name"
                label="工时类型"
                width="180">
              </el-table-column>
              <el-table-column
                prop="name"
                label="正常工时"
                width="120">
              </el-table-column>
              <el-table-column
                prop="name"
                label="加班工时"
                width="120">
              </el-table-column>
              <el-table-column
                prop="name"
                label="状态"
                width="120">
              </el-table-column>
              <el-table-column
                prop="name"
                label="进展描述"
                width="350">
              </el-table-column>
              <el-table-column
                prop="address"
                fixed="right"
                label="操作"
                width="120"
                :formatter="formatter">
                <template slot-scope="scope">
                  <el-button
                    size="mini"
                    type="danger"
                    @click="handleDelete(scope.$index, scope.row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page="currentPage"
              :page-sizes="[100, 200, 300, 400]"
              :page-size="100"
              layout="total, sizes, prev, pager, next, jumper"
              :total="400">
            </el-pagination>
          </div>
            
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
          </el-form-item>
        </el-form>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="editerDailyProps.dialogVisible = false">取 消</el-button>
        <el-button size="mini" type="primary" @click="editerDailyProps.dialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    editerDailyProps:Object
  },
  data(){
    return{
      ruleForm: {
        name: '',
        region: '',
        date1: '',
        date2: '',
        delivery: false,
        type: [],
        resource: '',
        desc: ''
      },
      rules: {
        name: [
          { required: true, message: '请输入活动名称', trigger: 'blur' },
          { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
        ],
        region: [
          { required: true, message: '请选择活动区域', trigger: 'change' }
        ],
        date1: [
          { type: 'date', required: true, message: '请选择日期', trigger: 'change' }
        ],
        date2: [
          { type: 'date', required: true, message: '请选择时间', trigger: 'change' }
        ],
        type: [
          { type: 'array', required: true, message: '请至少选择一个活动性质', trigger: 'change' }
        ],
        resource: [
          { required: true, message: '请选择活动资源', trigger: 'change' }
        ],
        desc: [
          { required: true, message: '请填写活动形式', trigger: 'blur' }
        ]
      },
      tableData: [{
        date: '1',
        name: '王小虎',
        address: '上海市普陀区金沙江路 1518 弄'
      }, {
        date: '2',
        name: '王小虎',
        address: '上海市普陀区金沙江路 1517 弄'
      }, {
        date: '3',
        name: '王小虎',
        address: '上海市普陀区金沙江路 1519 弄'
      }, {
        date: '4',
        name: '王小虎',
        address: '上海市普陀区金沙江路 1516 弄'
      }],
      currentPage: 1
    }
  },
  methods:{
    handleClose(){

    },
    formatter(row, column) {
      return row.address;
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
    }
  }
}
</script>

<style>

</style>