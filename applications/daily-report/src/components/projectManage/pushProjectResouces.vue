<template>
  <div id="push-resource">
    <el-dialog
      :title='calTitle'
      :visible.sync="pushProps.dialogVisible"
      width="850px"
      top="50px"
      v-dialogDrag
      :before-close="handleClose">
      <span>
        <el-select v-model="sbu" placeholder="人员所在BU">
          <el-option v-for="(item,index) in bus" :key="index" :label="item.name" :value="item.id"></el-option>
        </el-select>
        
        <el-select v-model="sdt" placeholder="人员所在部门">
          <el-option key="---" label="---" value="---"></el-option>
          <el-option v-for="(item,index) in departments" :key="index" :label="item.name" :value="item.name"></el-option>
        </el-select>

        <el-transfer
          filterable
          :filter-method="filterMethod"
          filter-placeholder="请输入人名拼音"
          v-model="value"
          :data="data">
        </el-transfer>
      </span>
      <el-button type="primay">确定</el-button>
    </el-dialog>
  </div>
</template>
  
  <script>
// import ElementUI from "element-ui";//这里是引入 element 
// import { ElNotification } from 'element-ui'

  // todo
  export default {
    props:{
      pushProps: {
        type: Object
      }
    },
    data() {
      const generateData = _ => {
        const data = [];
        const cities = ['上海', '北京', '广州', '深圳', '南京', '西安', '成都'];
        const pinyin = ['shanghai', 'beijing', 'guangzhou', 'shenzhen', 'nanjing', 'xian', 'chengdu'];
        cities.forEach((city, index) => {
          data.push({
            label: city,
            key: index,
            pinyin: pinyin[index]
          });
        });
        return data;
      };
      return {
        bus: [],
        departments: [],
        sbu: null,
        sdt: null,
        data: generateData(),
        value: [],
        filterMethod(query, item) {
          return item.pinyin.indexOf(query) > -1;
        }
      };
    },
    async mounted(){
      this.bus = (await this.$api['findAll']('structures', { 'filter[level]': 2 })).data
      console.log(this.bus)
    },
    computed: {
      calTitle() {
        return `向项目添加人员：${this.pushProps.project}`
      }
    },
    watch: {
      sbu: async function(n, o) {
        this.departments = (await this.$api['findAll']('structures', { 'filter[level]': 3, 'filter[parent]': n })).data
        console.log(this.departments)
      },
      sdt: async function(n, o) {
        console.log(n)
        console.log(o)
        let tmp = n
        if (n === '---') {
          tmp = this.sbu
        }
        
        const users = (await this.$api['findAll']('users', { 'filter[department]': tmp, 'filter[isdeleted]': false })).data
        console.log(users)

        this.data = []
        users.forEach((x) => {
          this.data.push({
            label: x.name,
            key: x.account,
            pinyin: x.account
          })
        })
      }
    },
    methods: {
      handleClose(done) {
        console.log(this.value)
        this.pushProps.dialogVisible = false
        // this.emit('reList')
      },
    }
  }
  
  </script>
  <style scoped>
  </style>
  
  <style>
  
  #addProject .el-form-item__label {
    color:rgba(141, 145, 165, 1) !important; /* 修改为你想要的颜色 */
  }
  
  
  #peopleEditP input.el-input__inner {
      width: 135px !important;
  }
  </style>
  