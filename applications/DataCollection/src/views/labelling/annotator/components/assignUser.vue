<template>
  <div id="createdTask">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>{{$t('taskmanagementList.task_analysis')}}</span>
      </div>
      <div>
        <div class="taskTotaloverView">
          <el-card class="box-card">
            <div slot="header" class="clearfix">
              <svg-icon class-name="size-icon nextIcon" icon-class="task" style="width:17px;height:17px;"/>
              <span style="size:14px">{{$t('taskmanagementList.task_statistics')}}:</span>
            </div>
            <div>
              <div class="taskList">
                <p>total：{{AssignTaskInfo.length}}</p>
              </div>
            </div>
          </el-card>
          <el-card class="box-card">
            <div slot="header" class="clearfix">
              <svg-icon class-name="size-icon nextIcon" icon-class="file" style="width:17px;height:17px;"/>
              <span>{{$t('taskmanagementList.file_statistics')}}:</span>
            </div>
            <div class="taskList">
              <p>total：{{AssignTaskInfo_file_length}}</p>
            </div>
          </el-card>

          <el-card class="box-card">
            <div slot="header" class="clearfix">
              <svg-icon class-name="size-icon nextIcon" icon-class="tag" style="width:17px;height:17px;"/>
              <span>{{$t('taskmanagementList.tags_statistics')}}:</span>
            </div>
            <div class="taskList">
              <p>total：{{tag_info.totalTag.length}}</p>
              <!-- <p>
                标签：
                <span>{{tag_info}}</span>
              </p> -->
            </div>
          </el-card>

        </div>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span>{{$t('taskmanagementList.Task_cycle')}}</span>
      </div>
      <div>
        <el-date-picker
          v-model="taskDate"
          type="daterange"
          range-separator="to"
          size="mini"
          :start-placeholder="$t('taskmanagementList.StartDate')"
          :end-placeholder="$t('taskmanagementList.EndDate')">
        </el-date-picker>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:10px">
      <div slot="header" class="clearfix">
        <span>{{$t('taskmanagementList.tagging_users_assignment')}}</span>
      </div>
      <div>
        <el-table
          :data="user_list"
          border
          :height="tableHeight"
          style="width: 100%">
          <el-table-column type="expand">
            <template slot-scope="props">
              <el-form label-position="left" inline class="demo-table-expand">
                <el-form-item label="User：">
                  <span>{{ props.row.user }}</span>
                </el-form-item>
                <el-form-item :label="$t('taskmanagementList.total_tagging_tasks')">
                  <span>{{ props.row.task }}</span>
                </el-form-item>
                <el-form-item :label="$t('taskmanagementList.total_tagging_files')">
                  <span>{{ props.row.file }}</span>
                </el-form-item>
                <el-form-item :label="$t('taskmanagementList.current_tasks_ongoing')">
                  <span>{{ props.row.AssignedTask }}</span>
                </el-form-item>
                <el-form-item :label="$t('taskmanagementList.current_files')">
                  <span>{{ props.row.Assignedfile }}</span>
                </el-form-item>
                <el-form-item label="Tags：">
                  <el-tag
                  v-for="(item,index) in props.row.tagTotal"
                  :key="index"
                  size="mini"
                  style="margin-right:5px"
                  :type="item.key === '标签一' ? 'primary' : (item.key === '标签二' ? 'success': 'warning' )">
                    {{item.key}}<span style="color:#F56C6C"> x {{item.value}}</span>
                  </el-tag>
                </el-form-item>
                <el-form-item label="效率：">
                  <el-progress style="width:300px;margin-top:10px" :percentage="props.row.efficiency" :format="format" :status="props.row.efficiency >= 80 ? 'success' : (props.row.efficiency>=60 && props.row.efficiency<80 ? 'warning' :'exception')"></el-progress>
                </el-form-item>
              </el-form>
            </template>
          </el-table-column>
          <el-table-column
            label="选择"
            width="60">
            <template scope="scope">
              <el-radio :label="scope.$index+1" v-model="changeUserValue" @change.native="getUserInfo(scope.$index,scope.row)"></el-radio>
            </template>
          </el-table-column>
          <el-table-column
            prop="user_name"
            label="User"
            width="150">
          </el-table-column>
          <el-table-column
            prop="task"
            :label="$t('taskmanagementList.total_tagging_tasks')"
            width="170">
          </el-table-column>
          <el-table-column
            prop="file"
            :label="$t('taskmanagementList.total_tagging_files')"
            width="170">
          </el-table-column>
          <el-table-column
            prop="Duration"
            :label="$t('taskmanagementList.Time_spent')"
            width="150">
          </el-table-column>
          <el-table-column
            prop="tagTotal"
            label="Tags">
              <template slot-scope="scope">
                <el-tag
                v-for="(item,index) in scope.row.tagTotal"
                :key="index"
                size="mini"
                style="margin-right:5px"
                :type="item.key === '标签一' ? 'primary' : (item.key === '标签二' ? 'success': 'warning' )">
                  {{item.key}}<span style="color:#F56C6C"> x {{item.value}}</span>
                </el-tag>
              </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="assign-box-foolter">
        <el-pagination
        style="margin-top:10px"
        background
        layout="prev, pager, next"
        page-size: pagesize
        current-page:currentPage
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :total="total">
      </el-pagination>
      <div>
        <el-button style="margin-top:10px" @click="lbl_task_assign_click()" type="primary" size="mini">{{$t('Labelling.Submit')}}</el-button>
      </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { lbl_users , lbl_task_assign } from '@/api/labelling'
export default {
  data(){
    return{
      AssignTaskInfo:[],
      AssignTaskInfo_file_length:'',
      tableData: [{
        user: 'test1',
        Duration: '20',
        tagTotal: [
          {
            key:'标签一',
            value:4
          },
          {
            key:'标签三',
            value:5
          },
        ],
        task:1,
        file:3,
        AssignedTask:2,
        Assignedfile:5,
        efficiency:80
      }, {
        user: 'test2',
        Duration: '25',
        tagTotal: [
          {
            key:'标签一',
            value:4
          },
          {
            key:'标签二',
            value:6
          },
        ],
        task:3,
        file:5,
        AssignedTask:2,
        Assignedfile:5,
        efficiency:70
      }, {
        user: 'test3',
        Duration: '30',
        tagTotal: [
          {
            key:'标签一',
            value:4
          },
          {
            key:'标签二',
            value:6
          },
          {
            key:'标签三',
            value:5
          },
        ],
        task:2,
        file:5,
        AssignedTask:2,
        Assignedfile:5,
        efficiency:60
      }, {
        user: 'test4',
        Duration: '24',
        tagTotal: [
          {
            key:'标签二',
            value:6
          },
          {
            key:'标签三',
            value:5
          },
        ],
        task:2,
        file:4,
        AssignedTask:2,
        Assignedfile:5,
        efficiency:78
      }, {
        user: 'test5',
        Duration: '17',
        tagTotal: [
          {
            key:'标签三',
            value:5
          },
        ],
        task:1,
        file:4,
        AssignedTask:2,
        Assignedfile:5,
        efficiency:88
      }, {
        user: 'test6',
        Duration: '40',
        tagTotal: [
          {
            key:'标签二',
            value:6
          },
        ],
        task:3,
        file:6,
        AssignedTask:2,
        Assignedfile:5,
        efficiency:64
      }, {
        user: 'test7',
        Duration: '33',
        tagTotal: [
          {
            key:'标签一',
            value:4
          },
        ],
        task:2,
        file:5,
        AssignedTask:2,
        Assignedfile:5,
        efficiency:33
      }, {
        user: 'test8',
        Duration: '37',
        tagTotal: [
          {
            key:'标签一',
            value:4
          },
          {
            key:'标签三',
            value:5
          },
        ],
        task:2,
        file:6,
        AssignedTask:2,
        Assignedfile:5,
        efficiency:71
      }, {
        user: 'test9',
        Duration: '40',
        tagTotal: [
          {
            key:'标签一',
            value:4
          },
          {
            key:'标签二',
            value:6
          },
        ],
        task:3,
        file:7,
        AssignedTask:2,
        Assignedfile:5,
        efficiency:45
      }, {
        user: 'test10',
        Duration: '12',
        tagTotal: [
          {
            key:'标签一',
            value:4
          },
          {
            key:'标签二',
            value:6
          },
          {
            key:'标签三',
            value:5
          },
        ],
        task:1,
        file:3,
        AssignedTask:2,
        Assignedfile:5,
        efficiency:66
      }],
      changeUserValue:'',
      pagesize:50,
      total:0,
      tableHeight: window.innerHeight * 0.62,
      currentPage:1,
      taskDate:'',
      tag_info:{},
      user_list:[],
      user_id:'',
      tasks_id:[]
    }
  },
  created(){
    this.AssignTaskInfo = JSON.parse(sessionStorage.getItem('AssignTaskInfo'))
    let tag_info = {
      totalTag:[],
      classification:[]
    }
    this.AssignTaskInfo.forEach(item=>{
      this.tasks_id.push(item.id)
      item.tag_info.split(',').forEach(items=>{
        tag_info.totalTag.push(items)
      })
      this.AssignTaskInfo_file_length += item.file_info.length
      this.AssignTaskInfo_file_length += '+'
    })
    let arr = []
    for(let i=0;i<tag_info.totalTag.length;i++){
      if(tag_info.totalTag[i] in tag_info.classification){
        tag_info.classification[tag_info.totalTag[i]]=tag_info.classification[tag_info.totalTag[i]]+1
      }else{
        tag_info.classification[tag_info.totalTag[i]]=1
      }
    }
    this.tag_info=tag_info
    console.log(this.tag_info.totalTag,'this.tag_info')
    this.AssignTaskInfo_file_length = this.AssignTaskInfo_file_length.substring(0,this.AssignTaskInfo_file_length.length - 1)
    this.AssignTaskInfo_file_length = eval(this.AssignTaskInfo_file_length)
    lbl_users().then(res=>{
      this.user_list = res.message
    }).catch(err=>{
      console.log(err)
    })
  },
  methods:{
    getUserInfo(index,row){
      this.changeUserValue = index+1
      this.user_id = row.id
    },
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
    format(percentage) {
      return percentage >= 80 ? '优' : (percentage >= 60 && percentage < 80 ? '良' :(percentage < 60 ? '差' : "特差"));
    },
    dateFormat(time) {
      var date=new Date(time);
      var year=date.getFullYear();
      var month=date.getMonth()+1<10 ? "0"+(date.getMonth()+1) : date.getMonth()+1;
      var day=date.getDate()<10 ? "0"+date.getDate() : date.getDate();
      var hours=date.getHours()<10 ? "0"+date.getHours() : date.getHours();
      var minutes=date.getMinutes()<10 ? "0"+date.getMinutes() : date.getMinutes();
      var seconds=date.getSeconds()<10 ? "0"+date.getSeconds() : date.getSeconds();
      return year+"-"+month+"-"+day+" "+hours+":"+minutes+":"+seconds;
    },
    lbl_task_assign_click(){
      let self = this
      let params = {
        user_id:this.user_id,
        status:2,
        deadline_datetime:this.dateFormat(this.taskDate[1]),
        start_datetime:this.dateFormat(this.taskDate[0]),
        end_datetime:this.dateFormat(this.taskDate[1]),
        id:this.tasks_id,
        priority:[]
      }
      for(let i = 0;i<this.tasks_id.length;i++){
        params.priority.push(1)
      }
      console.log(params,'params')
      if(params.start_datetime !== 'NaN-NaN-NaN NaN:NaN:NaN' || params.end_datetime !== 'NaN-NaN-NaN NaN:NaN:NaN' || params.deadline_datetime !== 'NaN-NaN-NaN NaN:NaN:NaN' || params.user_id !== ''){
        lbl_task_assign(params).then(res=>{
          sessionStorage.removeItem('AssignTaskInfo')
          self.$message({
            message: this.$store.getters.language === 'zh'? (res.message_cn|| res.message):res.message,
            type: 'success'
          })
          window.close();
          this.$router.push({path:'/taskManage/annotation'})
        }).catch(err=>{
          self.$message.error(err);
        })
      }else{
        this.$message({
          message: this.$t('Labelling.Pleasecompletethesubmittedinformation'),
          type: 'warning'
        });
      }
    }
  }
}
</script>

<style lang="scss">
#createdTask{
  padding: 10px;
  .taskTotaloverView{
    display: flex;
    justify-content: space-around;
    .el-card{
      width: 32%;
    }
  }
  .assign-box-foolter{
    display: flex;
    justify-content: space-between;
  }
  .taskList{
    font-size: 13px;
    p{
      margin:0 0 5px 0;
    }
  }
}
body .el-table th.gutter{
  display: table-cell!important;
}
.demo-table-expand {
  font-size: 0;
}
.demo-table-expand label {
  width: 100px;
  color: #99a9bf;

}
.el-form--label-left .el-form-item__label{
  text-align: right;
}
.demo-table-expand .el-form-item {
  margin-right: 0;
  margin-bottom: 0;
  width: 57%;
}
</style>
