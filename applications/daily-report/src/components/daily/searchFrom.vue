<template>
  <div id="searchFrom">
    <div class="from">
      <span class="from-item">
        <b>日期：</b>
        <el-date-picker
          v-model="value2"
          align="right"
          type="date"
          size="mini"
          placeholder="选择日期"
          :picker-options="pickerOptions">
        </el-date-picker>
      </span>
      <span class="from-item">
        <b>项目：</b>
        <el-select v-model="value" placeholder="请选择" size="mini">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </span>
      <span class="from-item">
        <b>组：</b>
        <el-select v-model="value" placeholder="请选择" size="mini">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </span>
      <span class="from-item">
        <b>用户名称：</b>
        <el-select v-model="value" placeholder="请选择" size="mini">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </span>
      <span class="from-item">
        <b>审核状态：</b>
        <el-select v-model="value" placeholder="请选择" size="mini">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </span>
      <span class="from-item">
        <el-button type="primary" size="mini" icon="el-icon-search">
          搜索
        </el-button>
      </span>
      <span class="from-item">
        <el-button size="mini" icon="el-icon-refresh">重置</el-button>
      </span>
      
      <span class="from-item">
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="openEditerDaily" plain>新 增</el-button>
      </span>
      
    </div>
  </div>
</template>

<script>
export default {
  data(){
    return {
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
        shortcuts: [{
          text: '今天',
          onClick(picker) {
            picker.$emit('pick', new Date());
          }
        }, {
          text: '昨天',
          onClick(picker) {
            const date = new Date();
            date.setTime(date.getTime() - 3600 * 1000 * 24);
            picker.$emit('pick', date);
          }
        }, {
          text: '一周前',
          onClick(picker) {
            const date = new Date();
            date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', date);
          }
        }]
      },
      options: [{
        value: '选项1',
        label: '黄金糕'
      }, {
        value: '选项2',
        label: '双皮奶'
      }, {
        value: '选项3',
        label: '蚵仔煎'
      }, {
        value: '选项4',
        label: '龙须面'
      }, {
        value: '选项5',
        label: '北京烤鸭'
      }],
      value: '',
      value2:''
    }
  },
  methods:{
    openEditerDaily(){
      this.$emit('openEditerDaily',true)
    }
  }
}
</script>

<style lang="scss">
#searchFrom{
  .from-item{
    display: inline-block;
    margin-right: 15px;
    padding: 5px 0;
  }
}
</style>