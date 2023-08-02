<template>
  <div class="logsContainer">
    <div class="btn">
      <el-button class="download" type="primary">下载报告</el-button>
    </div>
    <div class="header">
      <span class="Time-Line">系统参数</span>
    </div>
    <el-collapse class="collapse-area" v-model="activeNames" @change="handleChange">
      <el-collapse-item title="时空同步前DUT" name="1">
        <div>
          Consistent with real life: in line with the process and logic of real
          life, and comply with languages and habits that the users are used to;
        </div>
        <div>
          Consistent within interface: all elements should be consistent, such
          as: design style, icons and texts, position of elements, etc.
        </div>
      </el-collapse-item>
      <el-collapse-item title="时空同步前GT" name="2">
        <div>
          Operation feedback: enable the users to clearly perceive their
          operations by style updates and interactive effects;
        </div>
        <div>
          Visual feedback: reflect current state by updating or rearranging
          elements of the page.
        </div>
      </el-collapse-item>
      <el-collapse-item title="时空同步match后的DUT和GT" name="3">
        <div>
          Simplify the process: keep operating process simple and intuitive;
        </div>
        <div>
          Definite and clear: enunciate your intentions clearly so that the
          users can quickly understand and make decisions;
        </div>
        <div>
          Easy to identify: the interface should be straightforward, which helps
          the users to identify and frees them from memorizing and recalling.
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
export default {
  data(){
    return{
      activeNames: ['1', '2', '3', '4']
    }
  },
  created(){
    // this.getActions()
  },
  methods:{
    getActions(){
      this.$api['findAll']('actions',{project:this.$route.params.id,sort:'-created'}).then(res=>{
        this.logsList = res.data
      })
    },
    formatter(thistime, fmt) {
      if (!thistime) return '--'
      const isUTC = thistime.indexOf('Z') > -1 ? 'UTC' : ''
      let $this = new Date(thistime)
      let o = {
        'M+': $this[`get${isUTC}Month`]() + 1,
        'd+': $this[`get${isUTC}Date`](),
        'h+': $this[`get${isUTC}Hours`](),
        'm+': $this[`get${isUTC}Minutes`](),
        's+': $this[`get${isUTC}Seconds`](),
        'q+': Math.floor(($this[`get${isUTC}Month`]() + 3) / 3),
        'S': $this[`get${isUTC}Milliseconds`]()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this[`get${isUTC}FullYear`]() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
    },
  }
}
</script>

<style lang="scss">
.logsContainer{
  width: 20%;
  min-width: 330px;
  height: 100%;
  overflow: auto;
  padding: 16px 0px;
  background: #FCFCFD;
  border-radius: 16px;

  .btn {
    display: flex;
    justify-content: end;
  }

  .download.el-button--primary {
    width: 120px!important;
    height: 40px!important;
    background: #ff7900;
    border-color: #ff7900;
  }

  .el-collapse {
    border: none;
  }

  .el-collapse-item {
    margin-bottom: 24px;
    background: #F9F9FB;

    .el-collapse-item__header, .el-collapse-item__wrap {
      background: #F9F9FB;
    }

    .el-collapse-item__header {
      color: #2D2F39;
      font-family: PingFang SC;
      font-size: 18px;
      font-style: normal;
      font-weight: 600;
      padding-left: 24px;
    }

    .el-collapse-item__wrap {
      color: #5A5E72;
      font-family: PingFang SC;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      padding: 0 24px;
      border: none;
    }
  }

  .collapse-area {
    overflow: auto;
    height: calc(100vh - 430px);
  }

  .header{
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
    margin-bottom: 12px;

    .Time-Line{
      font-family: 'Noto Sans SC';
      font-style: normal;
      font-weight: 600;
      font-size: 20px;
      line-height: 28px;
      color: #2D2F39;
    }
    .Time-Line-Set{
      width: 24px;
      height: 24px;
      border: 1px solid #E1E3EB;
      cursor:pointer;
      border-radius: 4px;
      line-height: 10px;
      text-align: center;
    }
    .Time-Line-Set:hover{
      background: #D9D9D9;
    }
  }
  .logs-list{
    width: 100%;
    height: calc(100% - 24px);
    padding: 28px 24px;
    overflow: auto;
    .logs-item{
      .operator{
        display: flex;
        justify-content: space-between;
        .log-label{
          display: flex;
          align-items: center;
          .log-label-name{
            font-family: 'Noto Sans SC';
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 24px;
            color: #2D2F39;
            margin-left: 4px;
          }
        }
        .log-time{

          font-family: 'Poppins';
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 22px;
          text-align: right;
          color: #8D91A5;
        }
      }
      .log-content{
        width: 246px;
        margin-top: 8px;
        margin-left: 8px;
        border-right: 1px solid #F3F4F7;
        padding: 0 19px;

        font-family: 'Noto Sans SC';
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 22px;
        /* or 157% */
        /* 01 Netural/N300 */
        color: #8D91A5;
        /* Inside auto layout */
        flex: none;
        order: 0;
        flex-grow: 0;
      }
      .log-comment{
        display: flex;
        width: 151px;
        margin-left: 27px;
        margin-top: 4px;
        background: #F3F4F7;
        border-radius: 4px;
        margin-bottom: 48px;
        .color-box{
          /* 01 Netural/N080 */

          background: #E1E3EB;
          border-radius: 4px;

          width: 20px;
          height: 20px;

          margin: 2px;
        }

        span{
          margin-left: 6px;
          /* General/text-md/I-EL-Regular */

          font-family: 'Poppins';
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 22px;
          /* identical to box height, or 157% */


          /* 01 Netural/N300 */

          color: #8D91A5;
        }
      }
    }
  }
}
</style>