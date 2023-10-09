<template>
  <div id="addProject" style="height: 100%;">
    <el-dialog title="编辑人员" :visible.sync="editPersonProps.dialogVisible"  width="1200px" top="50px" v-dialogDrag :before-close="handleClose" :show-close="false">
      <span style="height: 100%;" id="peopleEditAll">
        <el-table max-height="600px" :data="tableData" style="width: 100%">
          <el-table-column
            fixed
            label="名称"
            >
            <template slot-scope="scope">
              {{ scope.row.account }}
              <span v-if="editPersonProps.row.department !== scope.row.userdepartment" style="color: red;">(借调)</span>
              <!-- {{editPersonProps.row.department}}-{{scope.row.userdepartment}} -->
            </template>

          </el-table-column>
          <el-table-column

            label="部门"
            >
            <template slot-scope="scope">
              {{ scope.row.userdepartment }}
            </template>
          </el-table-column>
          <el-table-column label="计划加入时间">
            <template #header>
              <div style="display: flex; align-items: center;">
                计划加入时间
                <span style="color: red; margin-left: 4px;">*</span>
              </div>
            </template>
            <template #default="scope">
              <!-- 在这里放置单元格的内容 -->
              <!-- 示例：在单元格中添加必填标志 -->
              <div>
                <el-date-picker
                      v-model="scope.row.planjoindate"
                      type="date"
                      value-format="yyyy-MM-dd"
                      placeholder="计划加入时间"

                      size="mini"
                      clearable
                  >
                </el-date-picker>
                <span v-if="isCellRequired(scope.column.property)" style="color: red;">*</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="计划撤离时间">
            <template #header>
              <div style="display: flex; align-items: center;">
                计划撤离时间
                <span style="color: red; margin-left: 4px;">*</span>
              </div>
            </template>
            <template #default="scope">
              <!-- 在这里放置单元格的内容 -->
              <!-- 示例：在单元格中添加必填标志 -->
              <div>
                <el-date-picker
                      v-model="scope.row.planleavedate"
                      type="date"
                      value-format="yyyy-MM-dd"
                      placeholder="计划撤离时间"

                      size="mini"
                      clearable
                  >
                </el-date-picker>
                <span v-if="isCellRequired(scope.row.planleavedate)" style="color: red;">*</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column    label="计划撤离时间">
              <template #default="scope">
                  <span>
                      <el-date-picker
                          v-model="scope.row.planleavedate"
                          type="date"
                          value-format="yyyy-MM-dd"
                          placeholder="计划撤离时间"

                          size="mini"
                          :clearable="false">
                    </el-date-picker>
                  </span>
              </template>
          </el-table-column>
          <el-table-column    label="实际加入时间">
              <template #default="scope">
                  <span>
                      <el-date-picker
                          v-model="scope.row.realjoindate"
                          type="date"
                          value-format="yyyy-MM-dd"
                          placeholder="实际加入时间"

                          size="mini"
                          :clearable="true">
                    </el-date-picker>
                  </span>
              </template>
          </el-table-column>
          <el-table-column    label="实际撤离时间">
              <template #default="scope">
                  <span>
                      <el-date-picker
                          v-model="scope.row.realleavedate"
                          type="date"
                          value-format="yyyy-MM-dd"
                          placeholder="实际撤离时间"

                          size="mini"
                          clearable>
                    </el-date-picker>
                  </span>
              </template>
          </el-table-column>
          <el-table-column    label="备注">
              <template #default="scope">
                  <span>
                    <el-input v-model="scope.row.notes" placeholder="请输入内容" size="mini"
                          clearable></el-input>
                  </span>
              </template>
          </el-table-column>
          <el-table-column
            fixed="right"
            label="操作"
            width="60">
            <template slot-scope="scope">
              <el-link style="margin-left: 10px;" type="danger" size="small" @click="deletePersonne(scope.row)">移出</el-link>
            </template>
          </el-table-column>
        </el-table>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" type="primary" @click="openEditUser()">配置人员</el-button>
        <!-- <el-button size="mini" clearable @click="editPersonProps.dialogVisible = false">取 消</el-button> -->
        <el-button size="mini" clearable type="primary" @click="submitForm('ruleForm')">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 配置人员 -->
    <el-dialog
      :title="'配置项目人员'"
      :visible.sync="editUserProps.dialogVisible2"
      width="950px"
      top="30px"
      v-dialogDrag
      :before-close="handleClose3">
      <span id="peopleEdit">
        <personneList :editPersonProps="editPersonProps" @childEvent="addPerson2Project"></personneList>
      </span>

      <span slot="footer" class="dialog-footer">
            <el-button size="mini" clearable type="primary" @click="editUserProps.dialogVisible2 = false">确 定</el-button>
          </span>
    </el-dialog>

    <!--  -->
  </div>
</template>

<script>
import personneList from '@/views/projectManage/personne'
import { getProject_new ,addProject_new } from '@/api/dailyReport'
export default {
  props:{
    editPersonProps:{
      type:Object
    }
  },
  components:{
    personneList
  },
  data() {
    return {
      tableData:[],
      requiredColumns: ['planjoindate'],
      editUserProps:{
        dialogVisible2:false,
        dialogVisible:false,
        type:'edit'
      },
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },

    };
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  created(){

    let projectId =  ''
    if(this.editPersonProps.type == 'edit'){
      let row = JSON.parse(JSON.stringify(this.editPersonProps.row))
      projectId = row.id
    }
    this.getProject_person(projectId) //获取项目当前人员


  },
  methods: {
    isCellRequired(columnProperty) {
      return this.requiredColumns.includes(columnProperty);
    },
    // 添加人员到项目
    addPerson2Project(row){

      const hasId =  this.tableData.some(item => item.user == row.id);

      if (hasId) {
        this.$message({
              message: ` 当前人员已存在`,
              type: 'success'
            });
      }else{
        addProject_new({
          project_id: this.editPersonProps.row.id,
          // project:options,
          users: [...this.tableData,{'user':row.id,
              "planjoindate": null,
              "planleavedate": null,
              "realjoindate":  null,
              "realleavedate":  null}]
          // users: this.tableData
        })
          .then(res => {
            // this.editPersonProps.dialogVisible = false;
            this.$message({
              message: `增加成功`,
              type: 'success'
            });
            this.$emit('reList')
            this.editUserProps.dialogVisible2 = false
            this.getProject_person(this.editPersonProps.row.id)

          })
      }
    },
    // 获取当前项目借员
    getProject_person(projectId){

      getProject_new({
        'project':projectId
      }).then(res=>{
        console.log(res,'获取当前项目借调人员');
        this.tableData = res.data.map(item => {

          return {
              'account':item.attributes.account,
              'userdepartment':item.attributes.userdepartment,

              'user':item.attributes.user,
              "notes":item.attributes.notes,
              "planjoindate": item.attributes.planjoindate,
              "planleavedate": item.attributes.planleavedate,
              "realjoindate": item.attributes.realjoindate,
              "realleavedate": item.attributes.realleavedate,
          }; // 如果没有找到匹配的id，保持不变

        });

        // 清除无计划开始时间人员
        // this.tableData = this.tableData.filter(item => item.planjoindate !== null);


      })
    },
    // 删除人员
    deletePersonne(row){
      let usrId = row.user

      this.$confirm('确定要在项目中移出'+row.account+'吗？'+(row.realleavedate?'':'无撤离时间，当前时间将作为人员实际撤离时间') , '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
        // 用户点击了确定按钮，执行删除操作
        // this.deleteItem(); // 调用删除操作的方法
        this.tableData = this.tableData.filter(item => item.user !== usrId);

        // 更新
        // 新版编辑
        addProject_new({
          project_id: this.editPersonProps.row.id,
          users:this.tableData
        })
          .then(res => {
            // this.editPersonProps.dialogVisible = false;
            this.$message({
              message: `编辑成功`,
              type: 'success'
            });
            this.$emit('reList')
          })


      })
      .catch(() => {
        // 用户点击了取消按钮，不执行任何操作
      });




    },
    // 配置人员
    openEditUser(){
      this.editUserProps.dialogVisible2 = true
    },

    // 关闭 人员配置弹窗
    handleClose(done) {
      return
      this.$confirm('未填写计划加入时间的人员将不会被保存，确认关闭？')
        .then(_ => {
          this.editPersonProps.dialogVisible = false;

          this.tableData = this.tableData.filter(item => item.planjoindate !== null);

        // 更新
        // 新版编辑
          addProject_new({
            project_id: this.editPersonProps.row.id,
            users:this.tableData
          })
          .then(res => {
            // this.editPersonProps.dialogVisible = false;
            // this.$message({
            //   message: `编辑成功`,
            //   type: 'success'
            // });
            this.$emit('reList')
          })

        })
        .catch(_ => {});
    },
    handleClose2(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          this.editUserProps.dialogVisible = false;
        })
        .catch(_ => {});
    },
    handleClose3(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          this.editUserProps.dialogVisible2 = false;
        })
        .catch(_ => {});
    },
    submitForm(formName) {
      let nostart= []
      let noleave= []

      let usersData = this.tableData.map(item => {
        if (!item.planjoindate) {
          nostart.push(item.account)
        }

        if (!item.planleavedate) {
          noleave.push(item.account)
        }

        return {'user':item.user,
            "notes":item.notes,
            "planjoindate": item.planjoindate,
            "planleavedate": item.planleavedate,
            "realjoindate": item.realjoindate,
            "realleavedate": item.realleavedate,
        }; // 如果没有找到匹配的id，保持不变

      });
      console.log(nostart,'nostart');
      if (nostart.length>=1) {

        this.$message({
          showClose:true,
          message:nostart.length+'人未填写"计划加入时间"不允许保存',
          duration:5000
        });
        return
      }
      if (noleave.length>=1) {
      this.$message({
        showClose:true,
        message:noleave.length+'人未填写"计划撤离时间"不允许保存',
        duration:5000
      });
      return
      }
       // 新版编辑
      addProject_new({
        project_id: this.editPersonProps.row.id,
        users: usersData
      }).then(res => {
        this.editPersonProps.dialogVisible = false;
        this.$message({
          message: `编辑成功`,
          type: 'success'
        });
        this.$emit('reList')
      })
    },
    // 提交user
    resetForm(formName) {
      this.$refs[formName].resetFields();
    }
  }
}
</script>

<style>
#peopleEditP input.el-input__inner {
    width: 135px !important;
}
#peopleEditAll input.el-input__inner {
    width: 135px !important;
}


</style>
