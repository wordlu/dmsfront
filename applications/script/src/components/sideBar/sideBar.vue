<template>
  <!-- 侧边栏基础信息 -->
  <div class="side">
    <div class="title">{{ scriptInfo.title }}</div>
    <div class="time">{{ formatter(scriptInfo.updated,"yyyy-MM-dd hh:mm:ss") }}</div>
    <div class="tags-wrap">
      <tags :icons="icons" :hasClear="false"/>
    </div>
  </div>
</template>

<script>
import tags from '@/components/tags/tags.vue'

export default {
  components: { tags },
  props:{
    scriptInfo:{
      type:Object
    },
    icons:{
      type:Array
    }
  },
  methods:{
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
.side {
  width: 280px;
  font-size: 14px;
  line-height: 22px;
  color: #5A5E72;
  .title {   
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    color: #2D2F39;
  }
  .time {
    margin-top: 4px;
    margin-bottom: 8px;
  }
  .tags-wrap {
    margin-top: 24px;
    padding-left: -4px;
    .tags {
      width: 100%;
      justify-content: space-between;
      .icon-item {
        color: red;
        &:first-child {
          margin-left: 0;
        }
      }
    }
  }
}
</style>