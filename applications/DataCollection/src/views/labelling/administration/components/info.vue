<template>
  <div id="accountinfo">
    <el-dialog
      :title="$t('route.taskDescription')"
      :visible.sync="infoProps.dialogVisible"
      top="50px"
      width="70%">
      <span>
        <div class="container">
          <div class="task_info">
            <span class="item_header">
              <label style="margin-right:10px">{{$t('taskmanagementList.TaskInfo')}}</label>
            </span>

            <el-collapse v-model="activeNames">
              <el-collapse-item :title="$t('Labelling.Annotator')" name="1">
                <div v-if="infoProps.row.user_name !== 'null'">
                  {{infoProps.row.user_name}}
                </div>
                <div v-else>
                  {{$t('taskmanagementList.UnassignedTask')}}
                </div>
              </el-collapse-item>
              <el-collapse-item :title="$t('Labelling.Status')" name="2">
                <div v-if="infoProps.row.status !== 'null'">
                  <el-tag type="success">{{infoProps.row.status}}</el-tag>
                </div>
                <div v-else>
                  <el-tag type="danger">{{$t('taskmanagementList.UnassignedTask')}}</el-tag>
                </div>
              </el-collapse-item>
              <el-collapse-item :title="$t('Labelling.createTime')" name="3">
                <div>
                  {{infoProps.row.create_datetime}}
                </div>
              </el-collapse-item>
              <el-collapse-item :title="$t('Labelling.desc')" name="4">
                <div>
                  {{infoProps.row.description}}
                </div>
              </el-collapse-item>
              <el-collapse-item :title="$t('Labelling.tags')" name="5">
                <div>
                  <el-tag v-for="(item,index) in infoProps.row.tag_info.split(',')" :key="index" style="margin-right:5px">{{item}}</el-tag>
                </div>
              </el-collapse-item>
            </el-collapse>
          </div>
          <div class="timeLine">
            <span class="item_header" style="padding-left:35px">
              <label style="margin-right:10px">{{$t('Labelling.timeLine')}}</label>
            </span>
            <el-timeline>
              <el-timeline-item
                v-for="(activity, index) in activities"
                :key="index"
                :icon="activity.icon"
                :type="activity.type"
                :color="activity.color"
                :size="activity.size"
                :timestamp="activity.timestamp">
                {{activity.content}}
              </el-timeline-item>
            </el-timeline>
          </div>
        </div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="infoProps.dialogVisible = false" size="mini">{{$t('KPI_management.Cancel')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props:{
    infoProps:{
      type:Object
    }
  },
  data(){
    return{
      activeNames: ['1','2','3','4','5'],
      activities: []
    }
  },
  created(){
    if(this.infoProps.row.user_name !== 'null'){
      this.activities = [
       {
          content: 'start datetime',
          timestamp: this.infoProps.row.start_datetime,
          size: 'large',
          color: '#0bbd87'
        }, {
          content: 'create date time',
          timestamp: this.infoProps.row.create_datetime
        }
      ]
    }else{
      this.activities = [
        {
          content: 'create date time',
          timestamp: this.infoProps.row.create_datetime,
          color: '#0bbd87'
        }
      ]
    }
  }
}
</script>

<style lang="scss">
#accountinfo{
  .container{
    display: flex;
    .task_info{
      width: 50%;
      height: 60vh;
      display: flex;
      flex-direction: column;
      padding: 5px;
      .item{
        margin-bottom: 5px;
      }
    }
    .item_header{
      font-size: 18px;
      padding: 5px 0;
    }
    .timeLine{
      width: 50%;
      height: 60vh;
      padding: 5px;
      .el-timeline{
        margin-top: 8px;
        height: calc(100% - 20px);
        overflow: auto;
      }
    }
    .el-collapse{
      margin-top: 8px;
      height: calc(100% - 20px);
      overflow: auto;
    }
  }
  .el-timeline-item__wrapper{
    top: 0!important;
  }
  .el-dialog__body{
    padding: 10px;
  }

}
</style>
