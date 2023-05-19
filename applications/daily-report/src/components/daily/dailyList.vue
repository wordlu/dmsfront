<template>
  <div id="dailyList">
    <el-table
      :data="tableData"
      style="width: 100%;height:calc(100% - 32px);"
      row-key="id"
      :height="tableHeight"
      border
      lazy
      :load="load"
      :header-cell-style="{background:'#DCDFE6', color:'#000000', 'line-hight':'50px', 'text-align': 'center'}"
      :tree-props="{children: 'children', hasChildren: 'hasChildren'}">
      <el-table-column
        fixed
        prop="id"
        label="序号"
        align="center"
        width="150">
      </el-table-column>
      <el-table-column
        prop="account"
        label="名称"
        align="center"
        width="150">
        <template slot-scope="scope">
          {{ scope.row.account?scope.row.account:scope.row.summary }}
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
          <el-link :type="setReviewstatus(scope.row.reviewstatus).type" v-if="scope.row.reviewstatus">{{setReviewstatus(scope.row.reviewstatus).status}}</el-link>
          <span v-else>{{ scope.row.status }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="日期"
        align="center"
        width="150">
        <template slot-scope="scope">
          {{ dateFormat('YYYY-mm-dd',scope.row.date?scope.row.date:scope.row.updated) }}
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
      </el-table-column>
      <el-table-column
        prop="comments"
        label="进展描述"
        align="center"
        width="300">
      </el-table-column>
      <el-table-column
        fixed="right"
        align="center"
        label="操作"
        width="200">
        <template slot-scope="scope">
          <span v-if="scope.row.hasChildren && listType.name == 'dailyList'">
            <el-button @click="handleClick(scope.row)" type="text" size="small">查看</el-button>
            <el-button type="text" size="small" @click="editer(scope.row)" :disabled="setReviewstatus(scope.row.reviewstatus).status == '已审核'?true:setReviewstatus(scope.row.reviewstatus).status == '审核不通过'?false:true">编辑</el-button>
          </span>

          <span v-if="scope.row.hasChildren && listType.name == 'dailyReview'">
            <el-button @click="handleClick(scope.row)" type="text" size="small">查看</el-button>
            <el-link type="primary" v-if="scope.row.status == '未审核'" @click="pass(scope.row)">通过</el-link>
            <el-link type="primary" v-if="scope.row.status == '未审核'" @click="noPass(scope.row)">不通过</el-link>
            <el-link type="primary" v-if="scope.row.status == '已审核' || scope.row.status == '审核不通过' || scope.row.status == '审核中'" @click="rePass(scope.row)">重新审核</el-link>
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
  created(){
    
  },
  mounted() {
    this.$nextTick(()=>{
      this.tableHeight = $('#dailyList').height() - 32;
    })
  },
  methods: {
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
          row.reviewstatus[index] = 1;
          this.$api['updateItem']('reports',row.id,{
            account:row.account,
            date:row.date,
            status:"已审核",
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
        console.log(row.reviewers,Cookies.get('account'),'row.reviewers')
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
      console.log(row.reviewers,Cookies.get('account'),'row.reviewers')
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
          
          this.$api['updateItem']('reports',row.id,{
            account:row.account,
            date:row.date,
            status:"已审核",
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
    editer(row){
      this.$emit('openEditerDaily',true,row)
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
        // "include":"tasks"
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
        console.log(res.data,'resresresresres zi ')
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
  // height: calc(100% - 150px);
}
</style>