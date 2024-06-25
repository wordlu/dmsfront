<template>
  <div id="searchFromBtn">
    <div class="from-item-btn" >
      <el-button type="primary" size="mini" icon="el-icon-plus" @click="exportData">导 出 该 月</el-button>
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
      date:{
        startDate:'',
        endDate:''
      },
    }
  },
  mounted() {

  },
  methods:{
    exportData() {
      this.$emit('exportData')
    }
  }
}
</script>

<style lang="scss">
.btn-wrapper {
  display: inline-block;
  margin: 5px;
}

#searchFromBtn{
  .from-item-btn{
    // display: inline-block;
    // margin-right: 15px;
    padding: 5px 0;

    .el-button--primary {
      color: #fff;
      border-radius: 4px;
      background-color: #FF7900;
      border-color: #FF7900;
    }

    .button-normal:hover, .button-normal:active, .button-normal:focus {
      color: #FF7900;
      border-radius: 4px;
      border-color: #FF7900;
    }

    .complete-btn {
      width: 100px;
      padding: 7px 30px 7px 15px;
      margin-right: -14px;
    }

    .drop-btn {
      position: relative;
      left: -30px;
      top: 1px;
    }

    .complete-btn:hover + .drop-btn, .complete-btn:active + .drop-btn, .complete-btn:focus + .drop-btn {
      color: #FF7900;
      border-radius: 4px;
      border-color: #FF7900;
    }

  }



}
</style>
