<template>
  <div id="ide">
    <sideBarVue :scriptInfo="scriptInfo" :icons="filterTags(scriptInfo.tags)" />
    <div class="content">
      <iframeVue :scriptInfo="scriptInfo" :scriptId="scriptId" v-if="scriptId" />
    </div>
  </div>
</template>

<script>
import sideBarVue from '@/components/sideBar/sideBar.vue';
import iframeVue from '@/components/ide/iframe.vue';

export default {
  components: { sideBarVue , iframeVue },
  data(){
    return{
      scriptInfo:{},
      scriptId:null,
      parameterId:null,
      iconsall:[]
    }
  },
  created(){
    this.getScriptInfo()
    this.getIcons()
  },
  methods:{
    getScriptInfo(){
      this.$api['findItem']('scripts',this.$route.params.id).then(res=>{
        console.log(res,'res')
        this.scriptInfo = res.attributes
        this.scriptId = res.id
        this.parameterId = this.scriptInfo.parameter
      })
    },
    filterTags(tags){
      if (!tags) return;
      let tagsArr = []
      let iconsall = this.iconsall;
      for(let i=0;i<tags.length;i++){
        for(let j=0;j<iconsall.length;j++){
          if(iconsall[j].id == tags[i]){
            tagsArr.push(iconsall[j])
          }
        }
      }
      return tagsArr;
    },
    getIcons(){
      // project:this.$route.query.projectId,
      this.$api['findAll']('tags',{ category: '算法'}).then(res=>{
        this.iconsall = res.data
      })
    },
  }
}
</script>

<style lang="scss">
#ide{
  display: flex;
  font-family: PingFang SC;
  padding: 0 24px;
  height: 100%;
  .content {
    flex: 1;
  }
}
</style>