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
          <b>项目</b>
          <el-select v-model="project" filterable placeholder="请选择" size="mini" >
            <el-option
              v-for="item in projects"
              :key="item.name"
              :label="item.name"
              :value="item.name">
            </el-option>
          </el-select>
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import Cookies from 'js-cookie'

export default {
  components:{
  
  },
  props:{
  
  },
  data(){
    return {
      project: "全部",
      projects:[],
      date: new Date()
    }
  },
  async mounted() {
    const params = { 
      "filter[leaders]": Cookies.get('account'),
      "status": '实施,售前'
    }
    this.projects = (await this.$api['findAll']('manager-projects', params)).data
    console.log(this.projects)
    this.project = this.projects[0] ? this.projects[0].name : ''
  },
  methods:{
  },
  watch: {
    date: function(n, o) {
      this.$emit("dateChange", n)
    },
    project: function(n, o) {
      this.$emit("projectChange", n)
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
