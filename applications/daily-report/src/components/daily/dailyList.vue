<template>
  <div id="dailyList">
    <el-table
      :data="tableData"
      style="width: 100%;"
      row-key="id"
      :height="tableHeight"
      border
      default-expand-all
      :span-method="arraySpanMethod"
      lazy
      :load="load"
      :header-cell-style="{ color:'#000000', 'line-hight':'50px', 'text-align': 'center'}"
      :tree-props="{children: 'children', hasChildren: 'hasChildren'}">
      <el-table-column
        fixed
        align="center"
        width="150">
      </el-table-column>

      <el-table-column
        label="日报日期"
        align="center"
        width="150">
        <template slot-scope="scope">
          {{ scope.row.date?dateFormat('YYYY-mm-dd',scope.row.date):'' }}
        </template>
      </el-table-column>

      <el-table-column
        prop="status"
        label="状态"
        align="center"
        width="150">
        <template slot-scope="scope">
          <el-link :type="setReviewstatus(scope.row.reviewstatus).type" v-if="scope.row.reviewstatus">
            <i class="el-icon-success" v-if="setReviewstatus(scope.row.reviewstatus).status == '审核通过'" style="color:#13ce66"></i>
            <i class="el-icon-error" v-if="setReviewstatus(scope.row.reviewstatus).status == '审核不通过'" style="color:#F56C6C"></i>
            <i class="el-icon-edit-outline" v-if="setReviewstatus(scope.row.reviewstatus).status == '审核中'" style="color:#409EFF"></i>
            {{setReviewstatus(scope.row.reviewstatus).status}}
          </el-link>
          <span v-else>{{ scope.row.status }}</span>
        </template>
      </el-table-column>


      <el-table-column
        prop="account"
        label="任务详情"
        width="150">
        <el-table-column
          prop="projectkey"
          label="项目"
          style="padding: 0;"
          width="180">
          <template slot-scope="scope">
          <span v-if="scope.row.account">
            <el-tag v-for="(item,index) in scope.row.projects" :key="index" style="margin-right: 3px;" :type="filterName(item) == '售前项目'?'warning':''">{{filterName(item)}}</el-tag>
          </span>
          <span v-else>
            {{ filterName(scope.row.projectkey)}}
          </span>
        </template>
        </el-table-column>
        <el-table-column
          prop="worktype"
          label="工时类型"
          width="150">
        </el-table-column>
        <el-table-column
          prop="comments"
          label="进展描述"
          width="120">
          <template slot-scope="scope">
            <el-link type="info">详细信息</el-link>
          </template>
        </el-table-column>
        
      </el-table-column>

      <el-table-column
        prop="writeup"
        label="是否补签"
        align="center"
        width="150">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.writeup" type="warning">是</el-tag>
          <el-tag v-else type="success">否</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        prop="writeup"
        label="当天日报时长(小时)"
        align="center"
        width="150">
        <template slot-scope="scope">
          {{ scope.row.normaltime + scope.row.overtime }}
        </template>
      </el-table-column>


      
      <!-- <el-table-column
        prop="account"
        label="名称 "
        width="150">
        <template slot-scope="scope">
          <span v-if="scope.row.account">
            {{ scope.row.account}}
          </span>
          <span v-else>
            <b>任务名称:</b> {{ scope.row.summary }}
          </span>
        </template>
      </el-table-column>
      <el-table-column
        prop="department"
        label="部门"
        align="center"
        width="150">
      </el-table-column>
      <el-table-column
        prop="status"
        label="状态"
        align="center"
        width="150">
        <template slot-scope="scope">
          <el-link :type="setReviewstatus(scope.row.reviewstatus).type" v-if="scope.row.reviewstatus">
            <i class="el-icon-success" v-if="setReviewstatus(scope.row.reviewstatus).status == '审核通过'" style="color:#13ce66"></i>
            <i class="el-icon-error" v-if="setReviewstatus(scope.row.reviewstatus).status == '审核不通过'" style="color:#F56C6C"></i>
            <i class="el-icon-edit-outline" v-if="setReviewstatus(scope.row.reviewstatus).status == '审核中'" style="color:#409EFF"></i>
            {{setReviewstatus(scope.row.reviewstatus).status}}
          </el-link>
          <span v-else>{{ scope.row.status }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="secprojectname"
        label="售前项目"
        align="center"
        width="150">
      </el-table-column>
      <el-table-column 
        label="任务详情">
        <el-table-column
          prop="projectkey"
          label="项目"
          width="120">
          <template slot-scope="scope">
          <span v-if="scope.row.account">
            <el-tag v-for="(item,index) in scope.row.projects" :key="index" style="margin-right: 3px;">{{filterName(item)}}</el-tag>
          </span>
          <span v-else>
            {{ filterName(scope.row.projectkey)}}
          </span>
        </template>
        </el-table-column>
        <el-table-column
          prop="worktype"
          label="工时类型"
          width="120">
        </el-table-column>
        <el-table-column
          prop="comments"
          label="进展描述"
          width="300">
        </el-table-column>
      </el-table-column>
      <el-table-column
        prop="writeup"
        label="是否补签"
        align="center"
        width="150">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.writeup" type="warning">是</el-tag>
          <el-tag v-else type="success">否</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="日期"
        align="center"
        width="150">
        <template slot-scope="scope">
          {{ scope.row.date?dateFormat('YYYY-mm-dd',scope.row.date):'' }}
        </template>
      </el-table-column>
      <el-table-column
        prop="normaltime"
        label="正常工时(小时)"
        align="center"
        width="150">
        <template slot-scope="scope">
          <span v-if="isNaN(parseFloat(parseFloat(scope.row.normaltime).toFixed(1)))">0</span>
          <span v-else>{{ parseFloat(parseFloat(scope.row.normaltime).toFixed(1)) }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="overtime"
        label="加班工时(小时)"
        align="center"
        width="150">
        <template slot-scope="scope">
          <span v-if="isNaN(parseFloat(parseFloat(scope.row.overtime).toFixed(1)))">0</span>
          <span v-else>{{ parseFloat(parseFloat(scope.row.overtime).toFixed(1)) }}</span>
        </template>
      </el-table-column> -->
      <el-table-column
        fixed="right"
        align="center"
        label="操作"
        width="200">
        <template slot-scope="scope">
          <span v-if="scope.row.hasChildren && listType.name == 'dailyList'">
            <el-button @click="handleClick(scope.row)" type="text" size="small">查看</el-button>
            <el-button type="text" size="small" @click="editer(scope.row,'update')" :disabled="setReviewstatus(scope.row.reviewstatus).status == '已审核'?true:setReviewstatus(scope.row.reviewstatus).status == '审核不通过'?false:true">编辑</el-button>
          </span>
          <span v-if="scope.row.hasChildren && listType.name == 'dailyReview'">
            <el-button @click="handleClick(scope.row)" type="text" size="small">查看</el-button>
            <!-- 判断是不是审核人 -->
            <span v-if="isEgo(scope.row).isReviewers">
              <!-- 如果是审核人 -->
              <!-- 判断自己是否审核过 -->
              <span v-if="!isEgo(scope.row).review"> 
                <!-- 未审核过 -->
                <el-link type="primary" @click="pass(scope.row)">通过</el-link>
                <el-link type="primary" @click="noPass(scope.row)">不通过</el-link>
                <el-tooltip v-if="isEgo(scope.row).isNoPass" class="item" effect="dark" :content="`已被审核员 ${isEgo(scope.row).noPassName.toString()} 置为不通过`" placement="left">
                  <i class="el-icon-warning" style="color:#E6A23C"></i>
                </el-tooltip>
              </span>
              <span v-if="isEgo(scope.row).review">
                <!-- 审核过 -->
                <el-link type="primary" v-if="(scope.row.status == '已审核' || scope.row.status == '审核不通过' || scope.row.status == '审核中' || scope.row.status == '审核通过')" @click="rePass(scope.row)">重新审核</el-link>
                <el-tooltip v-if="isEgo(scope.row).isNoPass" class="item" effect="dark" :content="`已被审核员 ${isEgo(scope.row).noPassName.toString()} 置为不通过`" placement="left">
                  <i class="el-icon-warning" style="color:#E6A23C"></i>
                </el-tooltip>
              </span>
            </span>
          </span>
        </template>
      </el-table-column>
    </el-table>
    
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="currentPage"
      :page-sizes="[15, 20, 30, 40]"
      :page-size="options.limit"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total">
    </el-pagination>
  </div>
</template>

<script>
import Cookies from 'js-cookie'

export default {
  props:{
    listType:Object,
    reList:Number,
    searchInfo:Object
  },
  data() {
    return {
      options:{
        limit:10,
        offset:0
      },
      tableData: [],
      currentPage: 1,
      total:0,
      tableHeight:0
    }
  },
  watch:{
    reList(newVal,oldVal){
      this.getList(this.searchInfo)
    },
    searchInfo: {
      handler: function (val) {
        this.getList(val)
      },
      deep: true
    }
  },
  computed: {
    func_reviewers_info() {
      return this.$store.getters.func_reviewers_info
    }
  },
  created(){
    
  },
  mounted() {
    this.$nextTick(()=>{
      this.tableHeight = $('#dailyList').height() - 32;
    })
  },
  methods: {
    filterName(projectkey){
      let arr =  this.func_reviewers_info.projects.filter(item=>{
        return item.projectkey == projectkey
      })

      if(arr.length>0){
        return arr[0].name
      }else{
        returnprojectkey
      }
    },
    isEgo(row){
      let idx;
      let isNoPass = false
      let noPassName = []
      // 判断自己是否是审核人
      for(let i=0;i<row.reviewers.length;i++){
        if(row.reviewers[i] == Cookies.get('account')){
          idx = i
        }
      }
     
      for(let i=0;i<row.reviewstatus.length;i++){
        if(row.reviewstatus[i] == -1){
          isNoPass=true;
          noPassName.push(row.reviewers[i])
        }
      }
      
      //如果是审核人
      if(idx !== null){
        // 判断自己是否审核过 未审核 false  审核过 true
        if(row.reviewstatus[idx] == 0){
          return {
            isReviewers:true,
            review:false,
            isNoPass:isNoPass,
            noPassName:noPassName
          }
        }else{
          return {
            isReviewers:true,
            review:true,
            isNoPass:isNoPass,
            noPassName:noPassName
          }
        }
      }else{
        //不是审核人
        return {
          isReviewers:false,
          review:false
        }
      }
    },
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      if(row.summary){
        if(columnIndex == 1){
          return [1, 2];
        }else if(columnIndex == 2){
          return [0, 0];
        }
      }else{
        if(columnIndex == 3){
          return [1, 3];
        }else if(columnIndex == 4){
          return [0, 0];
        }else if(columnIndex == 5){
          return [0, 0];
        }
      }
    },
    setReviewstatus(reviewstatus){
      if(reviewstatus.filter((item)=>{
        return item == -1
      }).length > 0){
        return {
          status:"审核不通过",
          type:'danger'
        }
      }else if(reviewstatus.filter((item)=>{
        return item == 0
      }).length == reviewstatus.length){
        return {
          status:"待审核",
          type:'info'
        }
      }else if(reviewstatus.filter((item)=>{
        return item == 1
      }).length == reviewstatus.length){
        return {
          status:"审核通过",
          type:'success'
        }
      }else{
        return {
          status:"审核中",
          type:'primary'
        }
      }
    },
    pass(row){
      this.$confirm(`通过账户 ${row.account} 序号为 ${row.id} 的日报(${this.dateFormat('YYYY-mm-dd',row.date)}日)`, '操作提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        let index = null;
        for(let i=0;i<row.reviewers.length;i++){
          if(row.reviewers[i] == Cookies.get('account')){
            index = i;
          }
        }
        if(index !== null){
          let status;
          row.reviewstatus[index] = 1;
          let idx = row.reviewstatus.filter((item)=>{
            return item == 0
          })
          let noPass = row.reviewstatus.filter((item)=>{
            return item == -1
          })
          if(noPass.length > 0){
            status = "审核不通过"
          }else{
            if(idx.length > 0 ){
              status = "审核中"
            }else{
              status = "审核通过"
            }
          }
          this.$api['updateItem']('reports',row.id,{
            account:row.account,
            date:row.date,
            status:status,
            reviewers:row.reviewers,
            reviewstatus:row.reviewstatus,
            department:row.department,
            normaltime:row.normaltime,
            overtime:row.overtime,
            projects:row.projects
          }).then(res=>{
            this.getList(this.searchInfo)
          })
        }else{
          this.$message({
            message: '您没有审核权限',
            type: 'warning'
          });
        }
      }).catch(() => {
        
      });
    },
    noPass(row){
      this.$confirm(`不通过账户 ${row.account} 序号为 ${row.id} 的日报(${this.dateFormat('YYYY-mm-dd',row.date)}日)`, '操作提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error'
      }).then(() => {
        let index = null;
        for(let i=0;i<row.reviewers.length;i++){
          if(row.reviewers[i] == Cookies.get('account')){
            index = i;
          }
        }
        if(index !== null){
          row.reviewstatus[index] = -1;
          
          this.$api['updateItem']('reports',row.id,{
            account:row.account,
            date:row.date,
            status:"审核不通过",
            reviewers:row.reviewers,
            reviewstatus:row.reviewstatus,
            department:row.department,
            normaltime:row.normaltime,
            overtime:row.overtime,
            projects:row.projects
          }).then(res=>{
            this.getList(this.searchInfo)
          })
        }else{
          this.$message({
            message: '您没有审核权限',
            type: 'warning'
          });
        }
      }).catch(() => {
               
      });
    },
    rePass(row){
      this.$confirm(`重审账户 ${row.account} 序号为 ${row.id} 的日报(${this.dateFormat('YYYY-mm-dd',row.date)}日)`, '操作提示', {
        confirmButtonText: '通过',
        cancelButtonText: '不通过',
        type: 'error'
      }).then(() => {
        let index = null;
        
        for(let i=0;i<row.reviewers.length;i++){
          if(row.reviewers[i] == Cookies.get('account')){
            index = i;
          }
        }

        if(index !== null){
          row.reviewstatus[index] = 1;
          let status = ''
          let idx = row.reviewstatus.filter((item)=>{
            return item == 0
          })
          let noPass = row.reviewstatus.filter((item)=>{
            return item == -1
          })

          if(noPass.length > 0){
            status = "审核不通过"
          }else{
            if(idx.length > 0){
              status = "审核中"
            }else{
              status = "审核通过"
            }
          }

          this.$api['updateItem']('reports',row.id,{
            account:row.account,
            date:row.date,
            status:status,
            reviewers:row.reviewers,
            reviewstatus:row.reviewstatus,
            department:row.department,
            normaltime:row.normaltime,
            overtime:row.overtime,
            projects:row.projects
          }).then(res=>{
            this.getList(this.searchInfo)
          })
        }else{
          this.$message({
            message: '您没有审核权限',
            type: 'warning'
          });
        }
      }).catch(() => {
        let index = null;
        for(let i=0;i<row.reviewers.length;i++){
          if(row.reviewers[i] == Cookies.get('account')){
            index = i;
          }
        }
        if(index !== null){
          row.reviewstatus[index] = -1;
          
          this.$api['updateItem']('reports',row.id,{
            account:row.account,
            date:row.date,
            status:"审核不通过",
            reviewers:row.reviewers,
            reviewstatus:row.reviewstatus,
            department:row.department,
            normaltime:row.normaltime,
            overtime:row.overtime,
            projects:row.projects
          }).then(res=>{
            this.getList(this.searchInfo)
          })
        }else{
          this.$message({
            message: '您没有审核权限',
            type: 'warning'
          });
        }
      });
    },
    handleClick(row) {
      this.$emit('openReViewDaily',row)
    },
    editer(row,type){
      this.$emit('openEditerDaily',true,type,row)
    },
    handleSizeChange(val) {
      this.options.limit = val
      this.getList(this.searchInfo)
    },
    handleCurrentChange(val) {
      this.options.offset = (val - 1) * this.options.limit;
      this.getList(this.searchInfo)
    },
    getList(searchInfo){
      let self = this
      let options={
        'page[limit]':self.options.limit,
        'page[offset]':self.options.offset,
        "sort":"-updated",
        "include":"tasks"
      }
      if(this.listType.name == 'dailyReview'){
        options.reviewers = Cookies.get('account')
      }

      for(let key in searchInfo){
        if(searchInfo[key] != "全部"){
          if(key == 'date'){
            options['date_min'] = searchInfo[key][0]
            options['date_max'] = searchInfo[key][1]
          }else{
            options[key] = searchInfo[key]
          }
        }
      }
      this.$api['findAll']('reports',options).then(res=>{
        let list = JSON.parse(JSON.stringify(res.data))
        for(let i=0;i<list.length;i++){
          list[i].hasChildren = true;
        }
        self.tableData = list;
        self.total = res.count
      })
    },
    load(tree, treeNode, resolve) {
      this.$api['findAll'](`tasks`,{
        report:tree.id
      }).then(res=>{
        resolve(res.data)
      })
    },
    sum(arr,key) {
      var s = 0;
      for (var i=arr.length-1; i>=0; i--) {
        if(arr[i][key]!== '' && arr[i][key]!== null){
          s += arr[i][key];
        }
      }
      return s;
    },
    dateFormat(fmt, date) {
      let ret="";
      date = new Date(date);
      const opt = {
        'Y+': date.getFullYear().toString(),
        'm+': (date.getMonth() + 1).toString(),
        'd+': date.getDate().toString(),
        'H+': date.getHours().toString(),
        'M+': date.getMinutes().toString(),
        'S+': date.getSeconds().toString()
      }
      for (let k in opt) {
        ret = new RegExp('(' + k + ')').exec(fmt)
        if (ret) {
          fmt = fmt.replace(
            ret[1],
            ret[1].length == 1 ? opt[k] : opt[k].padStart(ret[1].length, '0')
          )
        }
      }
      return fmt
    },
  },
}
</script>

<style lang="scss">
#dailyList{
  height:67.5vh;
  .el-table--medium .el-table__cell {
      padding: 4px 0;
  }
}
</style>