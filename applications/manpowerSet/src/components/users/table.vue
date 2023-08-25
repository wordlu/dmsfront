<template>
  <div class="script_table">
    <!-- task -->
    <div style="text-align: right;position: relative;top:0px" >
      <el-button type="success" @click="addUser" icon="el-icon-plus" size="mini" circle></el-button>
    </div>
    <!-- 列表 -->
    <el-table 
      ref="multipleTable"
      :data="tableData"
      stripe
      style="width: calc(100%-56px);height: calc(100% - 0px);overflow: auto;">


      <!-- 公司名称 -->
      <el-table-column
        label="taskname" >
        <template slot-scope="scope">
        {{scope.row?.tenant}}
        </template>
      </el-table-column>

      <!-- 用户名称 -->
      <el-table-column
        label="用户名称" >
        <template slot-scope="scope">
        {{scope.row?.name}}
        </template>
      </el-table-column>
      <el-table-column
        prop="id"
        label="id" >
        <template slot-scope="scope">
        {{scope.row.id}}
        </template>
      </el-table-column>
      <!-- 数据集名称 -->
      <el-table-column >
        <template slot-scope="scope">
          <!-- {{scope.row.relationships.groups}} -->
          <span v-for="item2 in (scope.row.relationships.groups?.data?scope.row.relationships.groups?.data:[])">{{groupsMap[item2.id]}} </span>
        </template>
      </el-table-column>

      <!-- 状态 -->
      <!-- <el-table-column >
        <template slot-scope="scope">
        <span style="color: red;" v-if="scope.row.attributes?.status=='failed'">失败</span>
        <span style="color: blue;" v-else-if="scope.row.attributes?.status=='running'">进行中</span> 
        <span style="color: green;" v-else-if="scope.row.attributes?.status=='success'">已通过</span> 
        <span style="color: yellow;" v-else-if="scope.row.attributes?.status=='queued'">排队中</span>
        <span v-else >{{scope.row.attributes?.status}}</span>  
        </template>
      </el-table-column> -->


    
      <el-table-column
        prop="name"
        label="操作"
        width="50">
        <template slot-scope="scope">
          <el-dropdown @command="(val) => handleCommand(val, scope.row)">
            <span class="el-dropdown-link">
              <el-button type="text" size="small" icon="el-icon-more"></el-button>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item   command="changePwd" icon="el-icon-more">修改密码</el-dropdown-item>
              <el-dropdown-item   command="edit" icon="el-icon-more">编辑</el-dropdown-item>
              <el-dropdown-item   command="del" icon="el-icon-more">删除</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    <!-- 翻页 -->
    <div class="paging">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="currentPage"
        :page-size="10"
        layout="prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </div>
    <!-- dialog -->
    <el-dialog title="新建用户" width="500px" :visible.sync="addDialog">
      <el-input v-model="addData.name" placeholder="姓名"></el-input>
      <br>
      <el-input v-model="addData.tenant" placeholder="公司"></el-input>
      <span slot="footer" class="dialog-footer">
        <el-button @click="addDialog = false">取 消</el-button>
        <el-button type="primary" @click="addUserhandle">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 编辑 -->
    <el-dialog title="编辑用户" width="500px" :visible.sync="editDialog">
      <el-input v-model="editData.name" placeholder="姓名"></el-input>
      <br>
      <el-input v-model="editData.tenant" placeholder="公司"></el-input>

      <el-select v-model="editDataGroups" multiple  placeholder="用户组">
            <el-option
              v-for="item in treesOptions"
              @change="$forceUpdate()"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
      <span slot="footer" class="dialog-footer">
        <el-button @click="editDialog = false">取 消</el-button>
        <el-button type="primary" @click="editHandle()">确 定</el-button>
        
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { label_tasks,label_tasks_user_remove,groups_children } from '@/api/label_dms'
import tags from '@/components/tags/tags.vue'
import Cookies from 'js-cookie'
export default {
  components:{
    tags
  },
  props:{
    search:Object,
    iconsall:Array,
    dataFromZTREE:Object,
    // treesOptions:Array,
    // activeIndex:String
  },
  data(){
    return{
      editDataGroups:[],
      editDataGroupsold:[],
      editDataGroupsUserId:'',
      treesOptions:[],
      addDialog:false,
      editDialog:false,
      addData:{

      },
      editData:{
      },
      runArridList:[],//标记已执行的 id列表
      // activeIndex:'single',
      tableData:[],
      currentPage:0,
      total:0,
      params:{
        offset:0,
        limit:10,
        // project:this.$route.params.id
        // type:'标注'
      },
      groupsMap:{

      },

    }
  },
  watch:{
    search:{
      handler(newVal){

        // this.params = newVal
        // let tags = []
        // newVal.icons.forEach(item => {
        //   tags.push(item.id)
        // });
        if(newVal.name !== '' || newVal.name){
          this.params.name = newVal.name
        }else{
          if (this.params.name) {
            delete this.params.name
          }
          
        }

        if(newVal.tenant !== '' || newVal.tenant){
          this.params.tenant = newVal.tenant
        }else{
          if (this.params.tenant) {
            delete this.params.tenant
          }
        }
        if(newVal.groups !== '' || newVal.groups){
          this.params.groups = newVal.groups
        }else{
          if (this.params.groups) {
            delete this.params.groups
          }
        }
        // this.params.tags = tags.toString()
        this.getListInit()
        this.getList()
      },
      deep: true
    },
    dataFromZTREE(newValue, oldValue) {
      console.log('dataFromZTREE:', newValue);
      
    },
    treesOptions(newValue, oldValue){
      console.log('treesOptions:', newValue);
    }
  },
  created(){
    this.getList()
    this.getgroups1()
  },
  methods: {
    arraysHaveCommonElements(array1, array2) {
      return array1.every(element => array2.includes(element));
    },
    compareArrays(array1, array2) {
      const added = array2.filter(item => !array1.includes(item));
      const removed = array1.filter(item => !array2.includes(item));
      return { added, removed };
    },
    getgroups1(){
      this.$labelApi['findAll']('groups',{index:2}).then(res=>{
  
        this.treesOptions = res.data;
        
        console.log(this.treesOptions,'所有二级')
      })
    },
    editHandle(){
      // if (this.arraysHaveCommonElements(this.editDataGroups, this.editDataGroupsold)) {
        
      // }else{
      //   const diff = this.compareArrays(this.editDataGroups, this.editDataGroupsold);
      //   let Added = diff.added
      //   let Removed = diff.removed
      //   Added.forEach(number => {
      //     alert(number,'Added')
      //     this.$labelApi['updateItem']('groups',number,{

      //     }).then(res=>{
      //      console.log(res,'gggg');
      //       // this.getList(this.searchInfo)
      //     }).catch(err=>{
      //       console.log(ree,'err');
      //     })

      //   });

      //   Removed.forEach(number => {

      //     alert(number,'Removed')

      //     this.$labelApi['findAll']('groups',number,{
      //     }).then(res=>{
      //     console.log(res,'gggg');
      //       // this.getList(this.searchInfo)
      //     }).catch(err=>{
      //       console.log(ree,'err');
      //     })
      //     return
      //     this.$labelApi['updateItem']('groups',number,{

      //     }).then(res=>{
      //     console.log(res,'gggg');
      //       // this.getList(this.searchInfo)
      //     }).catch(err=>{
      //       console.log(ree,'err');
      //     })
          
      //   });

      // }

      // console.log(this.editDataGroups,'editHandle');
      this.editData.groups = this.editDataGroups
      // return
      this.$labelApi['updateItem']('users',this.editData.id,this.editData).then(res=>{
          this.getList()
          this.$message({
            message: '编辑成功',
            type: 'success'
          });
        }).catch(err=>{
          this.getList()
          // console.log(err);
          // this.$message({
          //   message: '编辑失败',
          //   type: 'warning'
          // });
        })
        this.editDialog = false


        // this.$labelApi['addItem']('users',this.editData).then(res=>{
        // // this.getGroups()
        // this.getList()
        // this.$message({
        //     message: '编辑用户成功',
        //     type: 'success'
        //   });
        //   this.editDialog= false

        // })
    },
    addUserhandle(){
      
       // alert('添加用户')
        this.$labelApi['addItem']('users',this.addData).then(res=>{
        // this.getGroups()
        this.getList()
        this.$message({
            message: '新增用户成功',
            type: 'success'
          });
          this.addDialog= false

      })
    },
    editUserhandle(){
       // alert('添加用户')
        this.$labelApi['addItem']('users',this.addData).then(res=>{
        // this.getGroups()
        this.getList()
        this.$message({
            message: '新增用户成功',
            type: 'success'
          });
          this.addDialog= false

      })
    },

    
    addUser(){
      this.addDialog=true
      this.addData={
        name:'',
        tenant:''
      }
    },

    //数组差异检测
    // arraysEqual(array1, array2) {
    //   return array1.length === array2.length && array1.every((value, index) => value === array2[index]);
    // },
    toggleSelection(rows) {
      console.log(rows);
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
   
    formatter(thistime, fmt) {
      if (!thistime) return 'null'
      const isUTC = thistime.indexOf('Z') > -1 ? 'UTC' : ''
      let $this = new Date(thistime)
      let o = {
        'M+': $this[`get${isUTC}Month`]() + 1,
        'd+': $this[`get${isUTC}Date`](),
        'h+': $this[`get${isUTC}Hours`](),
        'm+': $this[`get${isUTC}Minutes`](),
        's+': $this[`get${isUTC}Seconds`](),
        'q+': Math.floor(($this[`get${isUTC}Month`]() + 3) / 3),
        'S': $this[`get${isUTC}Milliseconds`]()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this[`get${isUTC}FullYear`]() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    },
    // filterTags(tags){
    //   // console.log(this.iconsall.length,tags,'filterTags');
    //   if (tags ==undefined) {
    //     return []
    //   }
    //   let tagsArr = []
    //   let iconsall = this.iconsall;
    //   for(let i=0;i<tags.length;i++){

    //     for(let j=0;j<iconsall.length;j++){
    //       if(iconsall[j].id == tags[i]){
    //         tagsArr.push(iconsall[j])
    //       }
    //     }
    //   }
    //   return tagsArr;
    // },
    getListInit(){
      this.params.limit = 10
      this.params.offset = 0
    },
    getList(task_type){
      let params={
        // 'type':'标注'
        // 'project_id':this.params.project,
        'limit':this.params.limit,        
        'offset':this.params.offset,
        // 'page[limit]':this.params.limit,        
        // 'page[offset]':this.params.offset,
        // '[created][min]':'',
        'filter[name][fuzzy-match]':this.params.name,
        'filter[tenant][fuzzy-match]':this.params.tenant,
        'filter[groups]':this.params.groups,
        'include':'groups'//附加组信息
        // 'task_type':task_type||this.activeIndex,
        // 'search_text':this.search.input||undefined
      }

      // label_tasks(params)
      this.$labelApi['findAll']('users',params)
      // this.$api['findAll']('datasets',this.params).then(res=>{
      // this.$api['findAll']('scripts',this.params)
      .then(res=>{
        let data =  JSON.parse(JSON.stringify(res))

        console.log(res,'func_alt_kpi_tasks');
        this.total = res.meta?.count||res.count
        console.log(res,'rrr,11111');
        // res.included.


        // const array1 = [
        //   { id: 1, name: 'Alice' },
        //   { id: 2, name: 'Bob' },
        //   { id: 3, name: 'Charlie' }
        // ];

        // const array2 = [
        //   { id: 2, age: 30 },
        //   { id: 3, age: 25 },
        //   { id: 4, age: 28 }
        // ];

        // const mergedArray = res.included.map(item1 => {
        //   const matchingItem = res.data.find(item2 => item2.id === item1.id);
        //   return matchingItem ? { ...item1, ...matchingItem } : item1;
        // });

        // console.log(mergedArray,'mergedArray');
        this.tableData = JSON.parse(JSON.stringify(res.data))

        const resultObject = JSON.parse(JSON.stringify(res.included)).reduce((acc, current) => {
          // console.log(acc, current,'------');
          acc[current.id] = current.name;
          return acc;
        }, {});

        // const resultObject = res.included.reduce((acc, current) => {
        //   acc[current.id] = current.attributes.name;
        //   console.log(current,'current');
        //   return acc;
        // }, {});
        
        this.groupsMap = resultObject
        console.log(resultObject,'resultObject');

      }).catch(err=>{

      })
    },

    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.params.offset = this.params.limit * (val - 1)
      console.log(`当前页: ${val}`);
      this.getList()
    },
    handleClick(){
      
    },
    byteToTB(e){
        let byte = e
        if(byte > 0){
            let kb = byte / 1024
            if(kb >= 1024){
                let mb = kb / 1024
                if(mb >= 1024){
                    let gb = mb / 1024
                    if(gb >= 1024){
                      let tb = gb / 1024
                      return tb.toFixed(1) + 'TB'
                    }else{
                      return gb = gb.toFixed(1)+'GB'
                    }
                }else{
                  return mb = mb.toFixed(1)+'MB'
                }
            }else{
              return kb = kb.toFixed(1)+'KB'
            }
        }else{
            return '0KB'
        }
    },
    handleCommand(command, row) {
      if (command === 'changePwd') {
        //修改密码
        console.log('修改密码');
      } else if(command == 'edit'){
        this.editDataGroups = []
        this.editDataGroups = []
        this.editDataGroupsUserId = ''
        // edit
        console.log('编辑');
        // this.$labelApi['addItem']('users', {name: "宋佳1修改", tenant: "1快讯信息有限公司修改"}).then(res=>{
          // this.getGroups()
          // })
          this.editDialog = true

          this.editData = row
          this.editDataGroupsold = [...JSON.parse(JSON.stringify(row.relationships.groups?.data?row.relationships.groups?.data:[])).map(item => item.id)]
          this.editDataGroups = [...JSON.parse(JSON.stringify(row.relationships.groups?.data?row.relationships.groups?.data:[])).map(item => item.id)]
          this.editDataGroupsUserId = row.id
          console.log(row,'edit111');
        


      }else if(command == 'del'){
        // del

        
        
        

        this.$confirm('此操作将会永久删除用户信息，是否删除？')
        .then(_ => {

          label_tasks_user_remove(row)
          // this.$emit('closeAddDataDom')
          // this.$labelApi['removeitems']('users',row.id)
          .then(res=>{
            this.getList()
            this.$message({
              message: '删除用户成功',
              type: 'success'
            });
          }).catch(err=>{
            console.log(err);
            this.$message({
              message: '删除用户失败',
              type: 'warning'
            });
          })
          console.log('删除',row);
          
        })
        .catch(_ => {});
      }
    },
  },
}
</script>

<style lang="scss">
.script_table{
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
    // width: 240px;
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