<template>
    <div id="searchFrom">
      <div class="from">
        <div class="form-area">
          <span class="from-item">
            <b>日报统计时间</b>
            <el-date-picker
              v-model="date"
              type="month"
              placeholder="选择月">
            </el-date-picker>
          </span>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    components:{
    
    },
    props:{
    
    },
    data(){
      return {
        flow: null,
        flows: [{ label: "项目创建", value: "flow-create-project" }, { label: "人员调入", value: "flow-project-add-users" }, { label: "人员调出", value: "flow-project-remove-users" }],
        cat: null,
        cats:[ "我提交的", "我审批的" ],
        auditState: null,
        auditStatus:["审核中","审核通过","待提交","已取消",],
        date: null
      }
    },
    methods:{
     
    },
    watch: {
      date: function(n, o) {
        console.log(n)
      }
    }
  }
  </script>
  
  <style lang="scss">
  .btn-wrapper {
    display: inline-block;
    margin: 5px;
  }
  
  #searchFrom{
    border-radius: 12px;
    background: #F9F9FB;
    padding: 12px;
  
    .form-area {
      display: flex;
  
      .from-item{
        // display: inline-block;
        display: flex;
        flex-direction: column;
        margin-right: 15px;
        padding: 5px 0;
  
         b {
          color: #8D91A5;
          font-size: 12px;
          margin-bottom: 4px;
         }
      }
    }
  
  }
  </style>
  