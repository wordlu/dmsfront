<template>
  <div id="labeling-label">
    <el-table
      :data="markListArr.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
      border
      :height="tableHeight"
      style="width: 100%">
      <el-table-column
        fixed
        prop="scene_id"
        label="scene id"
        width="80">
      </el-table-column>
      <!-- 物体id -->
      <el-table-column
        :label="$t('sceanrioBank.objectid')"
        width="70">
        <template slot-scope="scope">
          <span v-if="scope.row.edit">
            <el-input v-model="scope.row.rel_obj_id"></el-input>
          </span>
          <span v-else>
            {{
              scope.row.rel_obj_id
            }}
          </span>
        </template>
      </el-table-column>
      <!-- 开始时间 -->
      <el-table-column
        prop="video_start"
        :label="$t('sceanrioBank.startTime')"
        width="100">
        <template slot-scope="scope">
          <span v-if="scope.row.edit">
            <el-input v-model="scope.row.video_start"></el-input>
          </span>
          <span v-else>
            {{
              formatSeconds(scope.row.video_start)
            }}
          </span>
        </template>
      </el-table-column>
      <!-- 触发时间 -->
      <el-table-column
        prop="video_trigger_time"
        :label="$t('sceanrioBank.Triggeringtime')"
        width="100">
        <template slot-scope="scope">
          <span v-if="scope.row.edit">
            <el-input v-model="scope.row.video_trigger_time"></el-input>
          </span>
          <span v-else>
            {{
            formatSeconds(scope.row.video_trigger_time)
          }}
          </span>
        </template>
      </el-table-column>
      <el-table-column
        prop="video_end"
        :label="$t('sceanrioBank.endTime')"
        width="100">
        <template slot-scope="scope">
          <span v-if="scope.row.edit">
            <el-input v-model="scope.row.video_end"></el-input>
          </span>
          <span v-else>
            {{
              formatSeconds(scope.row.video_end)
            }}
          </span>
        </template>
      </el-table-column>
      <!-- 时长 -->
      <el-table-column
        prop="duration_s"
        :label="$t('sceanrioBank.duration')"
        width="100">
      </el-table-column>
      <!-- 操作 -->
      <el-table-column
        fixed="right"
        :label="$t('sceanrioBank.operation')"
        width="90">
        <template slot-scope="scope">
          <el-button v-if="scope.row.edit" @click="updateLabellingInfo(scope.row)" type="text" style="color:#409EFF" size="small">保存</el-button>
          <el-button v-if="scope.row.edit" @click="cancelLabellingInfo(scope.row)" type="text" style="color:#409EFF" size="small">取消保存</el-button>
          <el-button v-if="!scope.row.edit" @click="editLabellingInfo(scope.row)" type="text" style="color:#409EFF" size="small">编辑</el-button>
          <el-button @click="handleClick(scope.row)" type="text" size="small" slot="reference">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page.sync="currentPage"
      :page-size="pagesize"
      layout="prev, pager, next, jumper"
      :total="total">
    </el-pagination>
    <el-dialog
      title="提示"
      :visible.sync="visible"
      width="20%"
      :before-close="handleClose">
      <span>这段场景确定删除嘛？</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false" size="mini">{{$t('sceanrioBank.cancel')}}</el-button>
        <el-button type="primary" @click="isDelete" size="mini">{{$t('sceanrioBank.confirm')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>

import { mark_scen_delete , mark_scene_update , mark_scene_obj } from '@/api/scenario'
import { parse } from 'path-to-regexp'

export default {
  props:{
    dialogInfo:Object,
    mark_list:Array,
    isFromTrip:Number,
    fileId:String
  },
  data(){
    return{
      pagesize:5,
      total:0,
      tableHeight: 0,
      currentPage:1,
      visible:false,
      markListArr:[]
    }
  },
  watch:{
    mark_list:{
      deep:true,
      handler:function(val){
        this.mark_list.forEach(item=>{
          item.edit = false
        })
        let stringMark = JSON.stringify(this.mark_list)
        this.markListArr = JSON.parse(stringMark)
        this.total = this.mark_list.length
      }
    }
  },
  created(){
    this.tableHeight = $('#labeling-label').height() - 32
  },
  mounted(){
    console.log(this.mark_list,'this.mark_list')
    this.mark_list.forEach(item=>{
      item.edit = false
    })
    let stringMark = JSON.stringify(this.mark_list)
    this.markListArr = JSON.parse(stringMark)
    this.total = this.mark_list.length
  },
  methods:{
    updateLabellingInfo(row){
      console.log(row,'修改保存')
      let self = this
      if(row.video_trigger_time !== null){
        let options = {
          trip_id:this.isFromTrip,
          file_name:this.fileId,
          trigger_time:row.video_trigger_time
        }
        mark_scene_obj(options).then(res=>{
          console.log(res.message,'res')
          let switchs = false
          res.message.forEach((item,index)=>{
            if(item == parseInt(row.rel_obj_id)){
              switchs = true
            }
          })
          if(switchs){
            self.markListArr.forEach((item,index)=>{
              if(row.scene_id == item.scene_id){
                if(self.markListArr[index].edit){
                  self.markListArr[index].edit = false
                  self.$set(self.markListArr,index,self.markListArr[index])
                }else{
                  self.markListArr[index].edit = true
                  self.$set(self.markListArr,index,self.markListArr[index])
                }
              }
            })
            let options = {
              scene_id:row.scene_id,
              file_name:this.fileId,
              trip_id:this.isFromTrip,
              start_time:parseInt(row.video_start),
              end_time:parseInt(row.video_end),
              trigger_time:parseInt(row.video_trigger_time)
            }
            mark_scene_update(this.delUndefined(options)).then(res=>{
              this.$notify({
                title: '成功',
                message: res.message,
                type: 'success'
              });
            }).catch(err=>{
              console.log(err,'err')
            })
          }else{
            this.$message({
              message: '当前时长内未找到相应物体ID:',
              type: 'warning'
            });
          }
        }).catch(err=>{
          console.log(err,'err')
        })
      }else{
        this.$message({
          message: '请输入触发时间',
          type: 'warning'
        });
      }
    },
    cancelLabellingInfo(row){
      let self = this
      self.markListArr.forEach((item,index)=>{
        if(row.scene_id == item.scene_id){
          console.log(self.markListArr[index],'self.markListArr[index].edit')
          if(self.markListArr[index].edit){
            self.markListArr[index] = self.markListArr[index].oldVal
            self.markListArr[index].edit = false
            self.$set(self.markListArr,index,self.markListArr[index])
          }else{
            self.markListArr[index].edit = true
            self.$set(self.markListArr,index,self.markListArr[index])
          }
        }
      })
    },
    delUndefined(ob) {
        for (let e in ob) {
            if (typeof(ob[e]) === 'undefined' || ob[e] === null) {
                delete ob[e];
            }
            else if (ob[e].constructor === Object) {
                if (Object.keys(ob[e]).length === 0) {
                    delete ob[e];
                } else {
                    delUndefined(ob[e]);
                }
            }
            else if (ob[e].constructor === Array) {
                ob[e].map(function (seg) {
                    if (typeof(seg) === 'object') {
                        delUndefined(seg);
                    }
                });
            }
        }
        return ob;
    },
    editLabellingInfo:function(row){
      let self = this
      console.log(row,'row')
      self.markListArr.forEach((item,index)=>{
        if(row.scene_id == item.scene_id){
          if(self.markListArr[index].edit){
            self.markListArr[index].edit = false
            self.$set(self.markListArr,index,self.markListArr[index])
          }else{
            self.markListArr[index].edit = true
            self.markListArr[index].oldVal = JSON.parse(JSON.stringify(row))
            self.$set(self.markListArr,index,self.markListArr[index])
          }
        }
      })
    },
    handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
    handleClick(row){
      this.scene_id = row.scene_id
      this.visible = true
    },
    handleClose(){
      this.visible = false
    },
    isDelete(){
      let options = {
        scene_id:this.scene_id
      }
      mark_scen_delete(options).then(res=>{
        this.$emit('deleteList',true)
        this.$notify({
          title: '成功',
          message: '删除成功',
          type: 'success'
        });
        this.visible = false
      }).catch(err=>{
        console.log(err)
      })
    },
    formatSeconds(value) {
      let result = parseInt(value)
      let h = Math.floor(result / 3600) < 10 ? '0' + Math.floor(result / 3600) : Math.floor(result / 3600);
      let m = Math.floor((result / 60 % 60)) < 10 ? '0' + Math.floor((result / 60 % 60)) : Math.floor((result / 60 % 60));
      let s = Math.floor((result % 60)) < 10 ? '0' + Math.floor((result % 60)) : Math.floor((result % 60));
      let res = '';
      if(h !== '00') {
        res += `${h}:`
      }else{
        res+='00:'
      }
      if(m !== '00') {
        res += `${m}:`
      }else{
        res+='00:'
      }
      res += `${s}`;
      if(res == 'NaN:NaN:NaN'){
        return '--:--:--'
      }else{
        return res;
      }
    }
  }
}
</script>

<style lang="scss">
#labeling-label{
  height: 100%;
  .el-table th, .el-table td{
    padding: 3px 0;
  }
  .el-input__inner{
    height: 30px;
    line-height: 30px;
  }
  .cell{
    .el-button{
      color: crimson;
    }
  }
  .el-dialog__body{
    padding: 0 20px;

  }
}

</style>
