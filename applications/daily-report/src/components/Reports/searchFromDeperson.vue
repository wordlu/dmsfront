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
            <b>BU</b>
            <el-select v-model="bu" filterable placeholder="请选择" size="mini" >
              <el-option
                v-for="item in bus"
                :key="item"
                :label="item"
                :value="item">
              </el-option>
            </el-select>
          </span>
          <span class="from-item">
            <b>部门</b>
            <el-select v-model="dep" filterable placeholder="请选择" size="mini" :clearable="showClear">
              <el-option
                v-for="item in deps"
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
  import { func_structures_tree } from '@/api/dailyReport'
  import Cookies from 'js-cookie'

  export default {
    created(){
      this.getGroups()
    },
    data(){
      return {
        bu: "",
        bus:[],
        dep:"",
        deps:[],
        showClear: false,
        structures: [],
        date: new Date()
      }
    },
    methods:{
      getGroups(){
        func_structures_tree({account: Cookies.get('account')}).then(res=>{
          this.structures = res.data.children
          this.bus = this.structures.map(it => it.name)
          this.bu = this.bus[0]
        })
      },
    },
    watch: {
      date: function(n, o) {
        this.$emit("dateChange", n)
      },
      bu: function(n, o) {
        const depData = this.structures.find(it => it.name == n)
        this.showClear = depData.has_permission
        this.deps = depData.children.map(it => it.name)
        this.dep = this.deps[0]
      },
      dep: function(n, o) {
        this.$emit("depChange", n, this.bu)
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
  