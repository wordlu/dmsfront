<template>
  <div id="statusInfo">
    <div>
      {{$t('new.Storage_status_icon_description')}}：
    </div>
    <!-- 在线 -->
    <div class="item-icon">
      <svg-icon class-name="size-icon nextIcon" icon-class="on-line" 
        style="width:20px;height:20px;margin-right: 5px;"/>
        {{$t('new.Online')}}
    </div>
    <!-- 半在线 -->
    <div class="item-icon">
      <svg-icon class-name="size-icon nextIcon" icon-class="Semi-online" 
        style="width:20px;height:20px;margin-right: 5px;"/>
        {{$t('new.Semi_online')}}
    </div>
    <!-- 丢失 -->
    <div class="item-icon">
      <svg-icon class-name="size-icon nextIcon" icon-class="Local-storage" 
        style="width:20px;height:20px;margin-right: 5px;"/>
        {{$t('new.Offline')}}
    </div>
    <!-- 离线 -->
    <div class="item-icon">
      <svg-icon class-name="size-icon nextIcon" icon-class="off-line" 
        style="width:20px;height:20px;margin-right: 5px;"/>
        {{$t('new.Lost')}}
    </div>
  </div>
</template>

<script>
export default {

}
</script>

<style lang="scss">
#statusInfo{
  padding: 10px 0;
  font-size: 12px;
  .item-icon{
    display: flex;
    align-items: center;
    padding: 2px 0;
  }
}
</style>