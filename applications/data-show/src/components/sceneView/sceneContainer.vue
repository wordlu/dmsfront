<template>
  <div id="sceneContainer">
    <div class="video-container">
      <div class="video-item">
        <img :src="imgUrl">
      </div>
      <div class="video-item"></div>
      <div class="video-item"></div>
      <div class="video-item"></div>
    </div>
    <threeDView :loading="loading" :loadingText="loadingText" />
    <videoBarVue/>
  </div>
</template>

<script>
import threeDView from '@/components/threeDView'
import { setSocket } from './library/socket'
import videoBarVue from './videoBar.vue'

import { DrawPoint } from './library/initThree'

export default {
  components:{
    threeDView , videoBarVue
  },
  data(){
    return{
      socket:null,
      timer:null,
      loadingText:'创建连接...',
      imgUrl:''
    }
  },
  computed:{
    loading:{
      get(){
        return this.$store.getters.loading
      },
      set(val){
        this.$store.commit('app/LOADING',val)
      }
    },
    imagesData() {
      return this.$store.getters.imagesData
    },
    wsStatus() {
      return this.$store.getters.wsStatus
    },
    checkData() {
      return this.$store.getters.checkData
    },
    framesData() {
      return this.$store.getters.framesData
    },
    playing() {
      return this.$store.getters.playing
    },
    activeFrame:{
      get(){
        return this.$store.getters.activeFrame
      },
      set(val){
        this.$store.commit('app/ACTIVE_FRAME',val)
      }
    },
    memoryMatrix() {
      return this.$store.getters.memoryMatrix
    },
  },
  watch:{
    wsStatus(newVal){
      if(newVal){
        this.socket.send(JSON.stringify({cmd: "check", data: {dataset: "LD2524f13d", dataparser: "LD396c1d6e"}}));
        this.loadingText = '加载文件...'
      }
    },
    checkData:{
      handler:function(newVal, oldVal) {
        let imagetopics = []
        for(let i=0;i<newVal.imagetopics.length;i++){
          imagetopics.push({
            topic:newVal.imagetopics[i],
            datas:[]
          })
        }

        this.$store.dispatch('app/createImagesData',imagetopics)

        this.socket.send(JSON.stringify({
          cmd:"choose",
          data:{
            dataset: 'LD2524f13d',
            pointtopics:newVal.pointtopics[0],
            filepath:newVal.files[0]
          }
        }));

        this.socket.send(JSON.stringify({
          cmd:"choose",
          data:{
            dataset: 'LD2524f13d',
            imagetopics:newVal.imagetopics[0],
            filepath:newVal.files[0]
          }
        }));

      },
      deep: true
    },
    framesData:{
      handler:function(newVal, oldVal) {
        this.socket.send(JSON.stringify({
          cmd: "parse", 
          data: {
            dataset: "LD2524f13d", 
            filepath: this.checkData.files[0],
            frame_timestamp:newVal.frames,
            pointtopics:this.checkData.pointtopics[0]
          },
        }));
        
        this.loadingText = '文件解析中...'
      },
      deep: true
    },
    loading(newVal){
      for(let i=0;i<this.imagesData.length;i++){
        this.socket.send(JSON.stringify({
          cmd: "parse", 
          data: {
            dataset: "LD2524f13d", 
            filepath: this.checkData.files[0],
            frame_timestamp:this.imagesData[i].frames,
            imagetopics:this.imagesData[i].topic
          },
        }));
      }
    },
    activeFrame(newVal){

      for(let i=0;i<this.imagesData.length;i++){
        this.imgUrl = 'data:image/jpg;base64,'+this.imagesData[i].datas[newVal]
      }
      DrawPoint(this.memoryMatrix[0][1][this.framesData.frames[this.activeFrame]].result)
    },
    playing(newVal){
      if(!newVal){
        clearInterval(this.timer)
        this.timer = false
      }
    }
  },
  created(){
    this.socket = setSocket()
  },
  methods:{
    getPoints(){

    }
  }
}
</script>

<style lang="scss">
#sceneContainer{
  width: 100%;
  height: calc(100% - 24px);
  background: #000000;
  border-radius: 15px;
  position: relative;
  overflow: hidden;
  .el-loading-spinner .el-loading-text{
    color: #ff7900 !important;
  }
  .el-loading-spinner i{
    color: #ff7900 !important;
  }
  .video-container{
    position: absolute;
    width: calc(100% - 32px);
    height: 153px;
    top: 16px;
    left: 16px;
    display: flex;
    justify-content: space-between;
    z-index: 9;
    .video-item{
      width: calc((100% - 40px) / 4);
      background: rgba($color: #161616, $alpha: .7);
      display: flex;
      justify-content: center;
      border-radius: 12px;
      overflow: hidden;
      img{
        height: 100%;
        width: auto;
      }
    }
  }
}
</style>