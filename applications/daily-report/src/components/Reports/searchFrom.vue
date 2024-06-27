<template>
    <div id="searchFrom">
      <div class="from">
        <div class="form-area">
          <span class="from-item">
            <b>统计时间</b>
            <el-date-picker
              size="mini"
              :editable="false"
              v-model="date"
              type="month"
              value-format="yyyy-MM"
              :clearable="false"
              placeholder="选择月">
            </el-date-picker>
          </span>
          <span class="from-item">
            <b>统计维度</b>
            <el-select v-model="cat" filterable placeholder="请选择" size="mini" >
              <el-option
                v-for="item in cats"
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
        cat: "项目维度",
        cats:[ "项目维度", "部门维度" ],
        date: new Date()
      }
    },
    mounted() {

    },
    methods:{
     
    },
    watch: {
      date: function(n, o) {
        console.log(n)
        this.$emit("dateChange", n)
      },
      cat: function(n, o) {
        console.log(n)
        this.$emit("catChange", n)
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
  