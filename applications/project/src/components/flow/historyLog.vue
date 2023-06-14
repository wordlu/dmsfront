<template>
  <div class="log">
    <p class="title">Log</p>
    <div class="content">
      {{ testLog }}
    </div>
  </div>
</template>

<script>
export default {
  data() {
    this.testLog = "INFO -- 2023-05-28 16:45:04 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/services/oauthServiceModel.js:124 { title: 'Get Access Token', parameters: [ { name: 'token', value: '418df752f9b64b43dca7215bb21f6b3793f64568' } ] } INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200 INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200 INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200 INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/services/oauthServiceModel.js:124 { title: 'Get Access Token', parameters: [ { name: 'token', value: '418df752f9b64b43dca7215bb21f6b3793f64568' } ] } INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200 INFO -- 2023-05-28 16:45:05 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/services/oauthServiceModel.js:124 { title: 'Get Access Token', parameters: [ { name: 'token', value: '418df752f9b64b43dca7215bb21f6b3793f64568' } ] } INFO -- 2023-05-28 16:45:13 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200 INFO -- 2023-05-28 16:45:13 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/delegate/appDelegate.js:73 http://localhost:4200 INFO -- 2023-05-28 16:45:13 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/services/oauthServiceModel.js:124 { title: 'Get Access Token', parameters: [ { name: 'token', value: 'e1cd175304ccafb93f79d179673126daccc188c6' } ] } INFO -- 2023-05-28 16:45:13 AlfredYangMac /Users/alfredyang/Desktop/sinponet/dist/services/oauthServiceModel.js:124 { title: 'Get Access Token', parameters: [ { name: 'token', value: 'e1cd175304ccafb93f79d179673126daccc188c6'"
    return {

    }
  }
}
</script>

<style scoped lang="scss">
.log {
  flex: 1;
  margin-left: 24px;
  .title {
    font-family: 'Poppins';
    font-weight: 600;
    font-size: 20px;
    line-height: 28px;
    color: #2D2F39;
    margin-bottom: 12px;
  }
  .content {
    height: calc(100% - 40px);
    overflow: auto;
    font-size: 16px;
    line-height: 32px;
    color: #000000;
  }
}
</style>