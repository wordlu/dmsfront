<template>
  <div id="list">
    <el-card class="box-card" style="margin-bottom: 4px;" shadow="never">
      <div slot="header" class="clearfix-card">
        <div class="left-area">
          <span class="title">日报填写</span>
          <div class="tips">
            <span v-if="not_write.length < 1" style="margin-left: 10px;">您有{{ not_write.length }}条日报需要补填</span>
            <el-tooltip  v-if="not_write.length" :content="not_write.slice(0, 5).join(',') + (not_write.length && not_write.length > 6 ? '...' : '')" effect="dark">
              <!-- 鼠标悬浮时显示 tooltip 的触发元素 -->
              <span  style="margin-left: 10px;">您有{{ not_write.length }}条日报需要补填</span>
            </el-tooltip>
          </div>
        </div>
        <searchFromButton  ref="childRef" @setSearchInfo="getSearchInfo" @openEditerDaily="openEditerDaily" :listType="{ name: 'dailyList' }" :not_writeList="not_write"/>
      </div>
      <searchFrom  ref="childRef" @setSearchInfo="getSearchInfo" @openEditerDaily="openEditerDaily" :listType="{ name: 'dailyList' }" :not_writeList="not_write" :projects="projectGroupOptions"/>
    </el-card>
    <el-card class="box-card" style="height:72.5vh;display: flex;" shadow="never">
      <dailyListVue :searchInfo="searchInfo" :reList="reList" :projectReviewers="projectReviewers" :listType="{ name: 'dailyList' }" @openEditerDaily="openEditerDaily"  @openReViewDaily="openReViewDaily"/>
      <editerDailyVue :projectReviewers="projectReviewers" :projectGroupOptions="projectGroupOptions" :user_department="user_department" :allProjectLevel1="allProjectLevel1" :editerDailyProps="editerDailyProps" @closeEditer="closeEditer"  @writeUprefresh="writeUprefresh" v-if="editerDailyProps.dialogVisible" />
      <reViewDaily :reViewDailyProps="reViewDailyProps" v-if="reViewDailyProps.dialogVisible"/>
    </el-card>
  </div>
</template>

<script>
import searchFrom from '@/components/daily/searchFrom.vue';
import searchFromButton from '@/components/daily/searchFromButton.vue';
import dailyListVue from '@/components/daily/dailyShowList.vue';
import editerDailyVue from '@/components/daily/editerDaily.vue';
import reViewDaily from '@/components/daily/reViewDaily.vue';
import { func_report_unwrite, func_reviewers_v2 } from '@/api/dailyReport';

export default {
  components:{ searchFrom , dailyListVue , editerDailyVue , reViewDaily, searchFromButton },
  data(){
    return {
      loading:true,
      editerDailyProps:{
        dialogVisible:false
      },
      reViewDailyProps:{
        dialogVisible:false,
        row:null
      },
      searchInfo:{},
      reList:0,
      not_write:[],
      projectReviewers: [],
      allProjectLevel1: [],
      user_department: {},
      projectGroupOptions:[]
    }
  },
  created(){

  },
  mounted(){
    this.getProjects()
    const account = this.getCookie("account");
    this.getFunc_report_unwrite(account)
    this.getUser_department()
  },
  methods:{
    getUser_department() {
      const params1 = {
        'filter[self-account]': this.getCookie("account")
      }
      this.$api['findAll']('UserDepartment', params1).then(res=>{
        this.user_department = res.data[0]
        this.user_department.self_account = this.user_department['self-account']
      })
    },
    writeUprefresh(){
      const account = this.getCookie("account");
      this.getFunc_report_unwrite(account)
    },
    triggerChildFunction(item) {
      // 获取子组件实例并调用子组件函数
      this.$refs.childRef.openEditerDaily('writeUp')
      this.setCookie('Fill_in_date', item, 7); // 设置名为 'username' 的 Cookie，有效期为 7 天
    },
    getCookie(cookieName) {
      const cookies = document.cookie.split("; ");
      for (const cookie of cookies) {
        const [name, value] = cookie.split("=");
        if (name === cookieName) {
          return decodeURIComponent(value);
        }
      }
      return null;
    },
    setCookie(name, value, days) {
      let expires = '';
      if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = '; expires=' + date.toUTCString();
      }
      document.cookie = name + '=' + encodeURIComponent(value) + expires + '; path=/';
    },
    getFunc_report_unwrite(account){
      func_report_unwrite({'account':account}).then(res=>{
        this.not_write =(res.not_write&&res.not_write.length>0)? res.not_write.reverse():[];
      }).catch(err=>{
      })
    },
    getProjects() {
      const params = {
        // 'filter[level]': 1,
        'filter[status]': '实施',
        'filter[user-account]': this.getCookie("account")
      }
      this.$api['findAll']('user-projects', params).then(res=>{
        this.projectReviewers = res.data
        this.projectGroupOptions =  [{
          label: '售前项目',
          options: res.data.filter(it => it.level === 2)
        },{
          label: '立项项目',
          options: res.data.filter(it => it.level === 1)
        }]
        this.reList++
      })
    },
    getSearchInfo(e){
      this.searchInfo = e;
    },
    openEditerDaily(e,type,row, allProjectLevel1){
      if(e){
        this.editerDailyProps.dialogVisible = true;
        this.editerDailyProps.type = type;
        if(type == 'write'){
          this.editerDailyProps.title = '填写日报';
        }else if(type == 'writeUp'){
          this.editerDailyProps.title = '补填日报';
        }else if(type == 'update'){
          this.editerDailyProps.title = '编辑日报';
        }
        this.editerDailyProps.row = row
        this.allProjectLevel1 = allProjectLevel1
      }
    },
    openReViewDaily(e){
      if(e){
        this.reViewDailyProps.row = e;
        this.reViewDailyProps.dialogVisible = true;
      }
    },
    closeEditer(){
      this.reList++
    }
  }
}
</script>
<style>
 /* 隐藏文字的样式 */
    .hidden-text {
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    /* 鼠标移入时显示文字的样式 */
    .show-text:hover .hidden-text {
      opacity: 1;
    }
</style>
<style lang="scss">
#list {
  padding: 10px;
  width: 100%;
  height: 100%;
  font-size: 14px;
  background-color: #fff;

  .el-card {
    width: 100%;
    border: none;

    .el-card__header {
      padding: 8px 20px;
      border: none;

      .clearfix-card {
        display: flex;
        justify-content: space-between;
        // flex-direction: column;
        align-items: center;

        .left-area {
          display: flex;
          align-items: center;
        }

        .title {
          font-family: Poppins;
          font-style: normal;
          font-weight: 600;
          // font-size: 16px;
          font-size: 28px;
          line-height: 40px;
          color: #2d2f39;
          margin-left: 12px;
        }

        .tips {

        }

        .icon-title {
          width: 28px;
          height: 28px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #ff7900;
          color: aliceblue;
          border-radius: 5px;
          font-size: 16px;
        }
      }
    }

    .el-card__body {
      flex: 1;
      width: 100%;
      display: flex;
      flex-direction: column;
      padding: 8px 20px;

      #dailyList {
        flex: 1;
      }
    }
  }
}</style>
