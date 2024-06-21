<template>
    <div id="searchFrom">
      <div class="from">
        <div class="form-area">
          <span class="from-item">
            <b>审批类型</b>
            <el-select v-model="cat" filterable placeholder="请选择" size="mini" >
              <el-option
                v-for="item in cats"
                :key="item"
                :label="item"
                :value="item">
              </el-option>
            </el-select>
          </span>
          <span class="from-item" >
            <b>工作流类型</b>
            <el-select v-model="searchs.account" filterable placeholder="请选择" size="mini"  @change="changeAccount" >
              <el-option
                v-for="item in members"
                :key="item.name"
                :label="item.cn_name"
                :value="item.name">
              </el-option>
            </el-select>
          </span>
          <span class="from-item" >
            <b>审核状态</b>
            <el-select v-model="auditState" placeholder="请选择" size="mini" >
              <el-option
                v-for="item in auditStatus"
                :key="item"
                :label="item"
                :value="item">
              </el-option>
            </el-select>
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
      }
    },
    methods:{
      getNowTime() {
        let now = new Date();
        let year = now.getFullYear(); //得到年份
        let month = now.getMonth(); //得到月份
        let date = now.getDate(); //得到日期
        month = month + 1;
        month = month.toString().padStart(2, "0");
        date = date.toString().padStart(2, "0");
  
        // 上月一号开始
          // 获取当前日期
        var currentDate = new Date();
        // 将日期设置为上个月
        currentDate.setMonth(currentDate.getMonth() - 1);
        // 将日期设置为1号
        currentDate.setDate(1);
        //endDate.setTime(currentDate) // 修改为上月1号开始
        let endDate = now.setTime(currentDate);
  
        // 原时间 30天
        // let endDate = now.setTime(now.getTime() - 3600 * 1000 * 24 * 30);
        let defaultDate = `${year}-${month}-${date}`;
        this.defaultDate = defaultDate
  
        this.searchs.date = [this.dateFormat('YYYY-mm-dd',endDate),defaultDate]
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
    watch: {
      flow: function(n, o) {

      },
      cat: function(n, o) {

      },
      auditState: function(n, o) {
        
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
  