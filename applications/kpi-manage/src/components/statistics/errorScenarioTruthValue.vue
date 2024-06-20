<template>
  <div class="error-scenario-content">
    <div class="check-type">
      <div class="radio-area">
        <el-radio-group v-model="radioData" class="ml-4">
          <el-radio label="" size="large"> {{ $t(`kpi['全部']`) }}</el-radio>
          <el-radio v-for="item in redioArray" :key="item.key+item.value" :label="item.key" size="large">{{ $t(`kpi['${item.value}']`) }}</el-radio>
        </el-radio-group>
      </div>
      <div class="videos">
        <img 
          v-show="errorImg !== ''"
          class="error-img"
          :src="errorImg"
          alt="errorImage">
        <div class="no-more"  v-show="errorImg === ''">{{ $t(`kpi['暂无图片']`) }}</div>
      </div>
    </div>
    <div class="error-list" ref="box">
      <div class="title">{{ $t(`kpi['错误列表']`) }}</div>
      <div class="list-area">
        <div class="list" 
          v-for="item in errorList" :key="getItemText(item, '_id')"
          :class="{'bg-active': activeId == getItemText(item, '_id')}"
          @click="clickItem(item)"
        >
          <div class="list-item">
            <span class="list-item-title">{{ $t(`kpi['时间']`) }}:</span> 
            <span class="time-content">{{ getItemText(item, 'cn_time') }}</span>
          </div>
          <div  class="list-item">
            <span class="list-item-title">Title:</span> 
            <span class="title-content">{{ getItemText(item, 'title') }}</span>
          </div>
        </div>
      </div>
      <div v-if ='isShow' class="no-more">{{ $t(`kpi['暂无更多']`) }}</div>
    </div>
  </div>
</template>
<script>
import { func_kpi_error_cases } from '@/api/scene'

export default {
  components: {
    
  },
  watch:{
    radioData(n, o) {
      this.offset = 0
      this.isShow = false
      this.errorList = []
      this.activeId = ''
      // this.$nextTick(() => {
      //   this.$refs.box.scrollTop = 10
      // }) 
      this.getData()
    },
  },
  mounted() {
    let box = this.$refs.box;
    const urlParams = new URLSearchParams(window.location.search);
    this.reqip= urlParams.get('reqip');

    box.addEventListener('scroll',this.handleScroll,true);
  },
  props: {
    runid: String
  },
  data() {
    return {
      reqip: '',
      radioData: '',
      errorList: [],
      activeId: '',
      errorImg: '',
      limit: 10,
      isShow: false,
      offset: 0,
      redioArray: [
        {key: 'Collision', value: '物体碰撞'},
        {key: 'Low PR', value: '低召回率、低准确率'},
        {key: 'Distance', value: '物体距离差超限'},
        {key: 'Velocity', value: '物体速度差超限'},
        {key: 'FN', value: '连续多帧漏识别FN'},
        {key: 'FP', value: '连续多帧多识别FP'},              
      ]
    }
  },
  updated () { 
  },
  methods: {
    handleScroll(e){
      const scrollTop = e.target.scrollTop;
      const windowHeight = e.target.clientHeight;
      const scrollHeight = e.target.scrollHeight;
      if(scrollTop + windowHeight >= scrollHeight){
        this.getData();
      }
    },
    clickItem(data) {
      if (!data) {
        this.errorImg = ''
      } else {
        this.activeId = data.attributes ? data.attributes._id : ''
        this.errorImg = data.attributes ? `${this.reqip}${data.attributes.image_path}` : ''
      }
    },
    getData() {
      const params = {
        offset: this.offset,
        limit: this.limit,
        runid: this.runid,
        cat: this.radioData
      }
      func_kpi_error_cases(params).then(res=>{
        // if (n) {
        //   this.errorList = []
        // }
        if (res.data.length === 0) {
          this.isShow = true
        }
        // 偏移量
        this.offset += res.data.length
        this.errorList = [...this.errorList, ...res.data]
        if (!this.activeId) {
          this.clickItem(this.errorList[0])
        }
      })
    },
    getItemText(data, title) {
      return data.attributes ? data.attributes[title] : '--'
    }
  }
}
</script>
<style lang="scss">
  .error-scenario-content {
    display: flex;
    overflow: auto;
    height: calc(100vh - 430px);

    .no-more {
      color: var(--01-netural-n-500, #5A5E72);
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 24px; /* 150% */
      text-align: center;
      margin-top: 20px;
    }

    .error-list {
      width: 20%;
      min-width: 330px;
      height: 100%;
      overflow: auto;
      padding: 16px 0px;
      // background: #FCFCFD;
      border-radius: 16px;

      .title {
        color: #2D2F39;
        font-size: 20px;
        font-style: normal;
        font-weight: 600;
        margin-bottom: 16px;
      }

      .list-area {
        display: flex;
        flex-direction: column;

        .list {
          height: 102px;
          background: linear-gradient(90deg, #F9F9FB 0%, rgba(249, 249, 251, 0.00) 100%);;
          margin-bottom: 10px;
          padding: 12px 16px;
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          cursor: pointer;

          .list-item {
            display: flex;
            // justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
            align-items: flex-start;
          }
          .list-item-title {
            color: #5A5E72;
            font-size: 16px;
            margin-right: 10px;
          }

          .time-content {
            color:#2D2F39;
            font-size: 18px;
            font-style: normal;
            font-weight: 600;
          }

          .title-content {
            color:#2D2F39;
            font-size: 14px;
            font-style: normal;
            font-weight: 400;
          }
        }

        .bg-active {
          background: linear-gradient(90deg, #FFF1E5 0%, rgba(255, 241, 229, 0.00) 100%);
        }
      }
    }

    .check-type {
      display: flex;
      flex-direction: column;
      margin-right: 24px;
      flex: 1;
      height: 100%;

      .radio-area {
        margin-bottom: 16px;

        .el-radio {
          margin-bottom: 6px;
        }
      }
      
      .videos {
        height: 100%;
        border-radius: 12px;
        background: var(--01-netural-n-020, #F9F9FB);
        overflow: auto;

        .error-img {
          width: 100%;
        }
      }
      // .el-radio.el-radio--large .el-radio__inner {
      //   background-color: #FF7900 !important;
      //   border-color:#FF7900 !important;
      // }

      .el-radio.is-checked {
        border: 1px solid #FF7900;
        .el-radio__label {
          color: #FF7900;
          font-size: 16px;
        }

        .el-radio__inner {
          background-color: #FF7900;
          border-color:#FF7900;
        }
      }

      .el-radio {
        margin-right: 20px;
        padding: 10px;
        border-radius: 99px;
        border: 1px solid #E1E3EB;
        height: 32px;

        .el-radio__label {
          color: #2D2F39;
          font-size: 16px;
          font-style: normal;
          font-weight: 400;
        }
        
      }
    }
  }
</style>