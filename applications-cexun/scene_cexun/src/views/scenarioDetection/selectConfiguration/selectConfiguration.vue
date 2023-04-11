<template>
  <div id="selectConfiguration">
    <el-card class="box-card" style="margin-top:5px">
      <div slot="header" class="clearfix">
        <span>场景选择</span>
      </div>
      <div class="scenarioSelect">
        <div class="scenarioSelect-box" v-for="(item,index) in scenarioList" :key="index" @click="selectScenrio(item)">
          <el-card class="box-card" shadow="hover">
            <div class="scenario-name">
              {{item.name}}
            </div>
            <div class="select-icon" v-if="item.isSHow"></div>
            <div class="select-icon-false" v-if="item.Prohibition"></div>
            <svg-icon class-name="international-icon" class="select-icon-class" :icon-class="item.iconName"/>
          </el-card>
        </div>
      </div>
    </el-card>
    <el-button class="next_btn" type="primary" size="small" @click="nextSelect">Next<i class="el-icon-arrow-right el-icon--right"></i></el-button>
  </div>
</template>

<script>
  export default {
    name: 'selectConfiguration',
    data() {
      return {
        activeId:[],
        scenarioList:[
          {
            id:1,
            name:this.$t('cutIn.cutIn'),
            isSHow:false,
            Prohibition:false,
            iconName:'select'
          },
          {
            id:2,
            name:this.$t('cutIn.CutOut'),
            isSHow:false,
            Prohibition:true,
            iconName:'errer'
          },
          {
            id:3,
            name:this.$t('cutIn.ChangeLanes'),
            isSHow:false,
            Prohibition:true,
            iconName:'errer'
          },
          {
            id:4,
            name:this.$t('cutIn.CarFollowing'),
            isSHow:false,
            Prohibition:true,
            iconName:'errer'
          }
        ],
        container:[]
      }
    },
    created() {

    },
    methods: {
      selectScenrio(el){
        if(this.scenarioList[el.id-1].isSHow){
          this.scenarioList[el.id-1].isSHow = false
          this.container.splice(this.container.indexOf(el.id),1)
          this.$notify.info({
            title: this.$t('cutIn.news'),
            message: `${el.name} ${this.$t('cutIn.Cancelled')}`
          });
        }else if(this.scenarioList[el.id-1].isSHow == false && this.scenarioList[el.id-1].Prohibition == false){
          this.scenarioList[el.id-1].isSHow = true
          this.container.push(el.id)
          this.$notify({
            title: this.$t('cutIn.success'),
            message: this.$t('cutIn.xuanzhong')+ ` ${el.name}`,
            type: 'success'
          });
        }else if(this.scenarioList[el.id-1].Prohibition == true){
          this.$notify({
            title: this.$t('cutIn.warning'),
            message: `${el.name} ${this.$t('cutIn.Temporarily_not_selected')}`,
            type: 'warning'
          });
        }
      },
      nextSelect(){
        if(this.container.length === 0){
          this.$notify({
            title: this.$t('cutIn.warning'),
            message: this.$t('cutIn.You_have_not_selected'),
            type: 'warning'
          });
        }else{
          this.$router.push({path:'/taskmanagement/scenarioDetection',query:{file:this.$route.query.file,active:this.$Base64.encode('screenConfiguration'),area:this.$route.query.area,Weather:this.$route.query.Weather,special:this.$route.query.special,scenario:this.$Base64.encode(this.container)}})
        }
      }
    }
  }
</script>

<style lang="scss">
#selectConfiguration{
  height:84vh;
  overflow:auto;
  position: relative;
  .next_btn{
    position: absolute;
    right: 10px;
    bottom: 10px;
  }
  .scenarioSelect{
    display: flex;
    width: 100%;
    justify-content: space-around;
    flex-wrap: wrap;
    .scenarioSelect-box{
      width: 23%;
      .box-card{
        width: 100%;
        cursor: pointer;
        .el-card__body{
          width: 100%;
          height: 70px;
          padding: 0;
          position: relative;
          display: flex;
          justify-content: space-between;
          .select-icon{
            width: 0;
            height: 0;
            border-bottom: 70px solid red;
            border-left: 70px solid transparent;
          }
          .select-icon-class{
            width: 20px;
            height: 20px;
            position: absolute;
            right: 10px;
            bottom: 10px;
          }
          .select-icon-false{
            width: 0;
            height: 0;
            border-bottom: 70px solid #f4ea2a;
            border-left: 70px solid transparent;
          }
          .scenario-name{
            display: flex;
            margin-left: 15px;
            align-items: center;
          }
        }
      }
    }
  }
}
</style>
