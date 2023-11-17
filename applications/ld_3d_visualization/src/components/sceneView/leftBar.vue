<template>
  <div id="leftBar">
    <div class="dataInfo">
      <div class="dataName">
        雨天高速记录
      </div>
      <div class="dataTime">
        YYYY-MM-DD 00:00:00
      </div>
      <div class="dataPathAndSize">
        <span>
          <i class="el-icon-edit"></i>
          <span>
            本地存储
          </span>
        </span>
        <span>
          <i class="el-icon-edit"></i>
          <span>
            3.23 GB
          </span>
        </span>
      </div>  

      <tagsVue :icons="icons" style="margin:29px 0px"/>

      <div class="setView">
        <div class="video_show">
          <span class="video_show_label">视频展示</span>
          <span class="video_show_btn">一键关闭</span>
        </div>

        <div class="setView-Item"> 
          <span class="setView-Item-label">
            前方主视角
          </span>
          <el-switch
            v-model="value1"
            active-color="#FF7900"
            inactive-color="#E1E3EB">
          </el-switch>
        </div>

        <div class="setView-Item"> 
          <span class="setView-Item-label">
            右侧方视角
          </span>
          <el-switch
            v-model="value2"
            active-color="#FF7900"
            inactive-color="#E1E3EB">
          </el-switch>
        </div>

        <div class="setView-Item"> 
          <span class="setView-Item-label">
            左侧方视角
          </span>
          <el-switch
            v-model="value3"
            active-color="#FF7900"
            inactive-color="#E1E3EB">
          </el-switch>
        </div>

        <div class="setView-Item"> 
          <span class="setView-Item-label">
            后方视角
          </span>
          <el-switch
            v-model="value4"
            active-color="#FF7900"
            inactive-color="#E1E3EB">
          </el-switch>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import tagsVue from '../tags/tags.vue'
export default {
  components:{
    tagsVue
  },
  data(){
    return{
      icons:[],
      value1:true,
      value2:false,
      value3:true,
      value4:true
    }
  },
  created(){
    // project:this.$route.params.id
    this.$api['findAll']('tags',{}).then(res=>{
      this.icons = res.data
    })
  }
}
</script>

<style lang="scss">
#leftBar{
  width: 280px;
  padding: 24px 0px;
  padding-right: 24px;
  .dataInfo{
    .dataName{
      /* Header/text-2xl/CN-Medium */

      font-family: 'PingFang SC';
      font-style: normal;
      font-weight: 600;
      font-size: 24px;
      line-height: 32px;
      /* identical to box height, or 133% */


      /* 01 Netural/N700 */

      color: #2D2F39;
    }
    .dataTime{
      margin-top: 4px;
      /* General/text-md/CN-Regular */

      font-family: 'PingFang SC';
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 22px;
      /* identical to box height, or 157% */


      /* 01 Netural/N300 */

      color: #8D91A5;
    }
    .dataPathAndSize{
      margin-top: 8px;
      font-family: 'Noto Sans SC';
      font-style: normal;
      font-weight: 400;
      font-size: 12px;
      line-height: 20px;
      /* identical to box height, or 167% */


      /* 01 Netural/N500 */

      color: #5A5E72;
    }

    .setView{
      margin-top: 49px;
      .video_show{
        display: flex;
        justify-content: space-between;
        margin-bottom: 18px;
        .video_show_label{
          /* General/text-md/CN-Medium */

          font-family: 'PingFang SC';
          font-style: normal;
          font-weight: 600;
          font-size: 14px;
          line-height: 22px;
          /* identical to box height, or 157% */

          display: flex;
          align-items: center;

          /* 01 Netural/N700 */

          color: #2D2F39;
        }
        .video_show_btn{
          /* Small/text-sm/CN-Regular */

          font-family: 'PingFang SC';
          font-style: normal;
          font-weight: 400;
          font-size: 12px;
          line-height: 20px;
          /* identical to box height, or 167% */

          display: flex;
          align-items: center;
          text-align: right;

          /* 02 Brand/P400 */

          color: #FF7900;
        }
      }

      .setView-Item{
        display: flex;
        justify-content: space-between;
        margin-bottom: 18px;
        .setView-Item-label{
          /* General/text-md/CN-Regular */

          font-family: 'PingFang SC';
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 22px;
          /* identical to box height, or 157% */

          display: flex;
          align-items: center;

          /* 01 Netural/N700 */

          color: #2D2F39;
        }
      }
    }
  }
}
</style>