<template>
  <div id="scenarioDashbord">
		<!-- charts 图表 -->
		<chartTop :chartData="chartData_en" v-if="$store.getters.language =='en'&&isTrue" />
    <chartTop :chartData="chartData_cn" v-if="$store.getters.language =='zh'&&isTrue" />
		<!-- core indicators 统计 -->
		<CoreIndicators  :statisticalInformation="statisticalInformation" style="margin-top:10px" />
  </div>
</template>

<script>
import echarts from "echarts";
import chartTop from './dashbord/chart'
import CoreIndicators from './dashbord/List'
import { data_statistics  } from '@/api/scenario'
export default {
	components:{ chartTop , CoreIndicators },
  data(){
    return{
      statisticalInformation:{
        distance:[],
        num:[]
      },//统计信息容器
      // chartData:[],
      chartData_en:[],
      chartData_cn:[],
      isTrue:false
    }
  },
  computed:{
        lang() {
        return this.$store.getters.language
        },
    },
    watch: {
    lang() {
      this.statisticalInformation.distance =[] // 切换语言重新加载 清除
      this.statisticalInformation.num=[]// 切换语言重新加载 清除
      this.chartData =[] //切换语言重新加载 清除场景
      this.isTrue=false
      this.getlabeldata()
    },
  },
  created(){
    this.getlabeldata()
  },
  methods:{
    getlabeldata(){
      data_statistics().then(res=>{
        console.log(this.$store.getters,'语言');


        if (this.$store.getters.language =='en') {
          // this.chartData = res.message.scene_top_10.code_name
          this.chartData_en = res.message.scene_top_10.code_name
        }else {
          // this.chartData = res.message.scene_top_10.display_name
          this.chartData_cn = res.message.scene_top_10.display_name
        }
        // this.chartData = res.message.scene_top_10
        Object.keys(res.message.distance).map(key=>{
          if(key == 'sum_distance'){
            this.statisticalInformation.distance.push({name:this.$t('sceanrioBank.totalKm'),label_thead:key,num:this.isNaN(parseFloat(res.message.distance[key]).toFixed(2)),ProportionToSuperior:'-',ProportionInTotal:'-'})
          }else if(key == 'valid_distance'){
            this.statisticalInformation.distance.push({name:this.$t('sceanrioBank.validKm'),label_thead:key,num:this.isNaN(parseFloat(res.message.distance[key]).toFixed(2)),ProportionToSuperior:this.isNaN(this.decimalPoint((parseFloat(res.message.distance[key])) / (parseFloat(res.message.distance['sum_distance']))*100))+ '%',ProportionInTotal:this.isNaN(this.decimalPoint((parseFloat(res.message.distance[key])) /( parseFloat(res.message.distance['sum_distance']))*100)) +'%'})
          }else if(key == 'mined_distance'){
            this.statisticalInformation.distance.push({name:this.$t('sceanrioBank.minedKm'),label_thead:key,num:this.isNaN(parseFloat(res.message.distance[key]).toFixed(2)),ProportionToSuperior:this.isNaN(this.decimalPoint(parseFloat((res.message.distance[key])*10000) / (parseFloat(res.message.distance['valid_distance']) * 100)))+'%',ProportionInTotal:this.isNaN(this.decimalPoint((parseFloat(res.message.distance[key])) / (parseFloat(res.message.distance['sum_distance'])) *100)) +'%'})
          }else if(key == 'status_distance'){
            this.statisticalInformation.distance.push({name:this.$t('sceanrioBank.statusKm'),label_thead:key,num:this.isNaN(parseFloat(res.message.distance[key]).toFixed(2)),ProportionToSuperior:this.isNaN(this.decimalPoint((parseFloat(res.message.distance[key])) / (parseFloat(res.message.distance['mined_distance']))*100)) +'%',ProportionInTotal:this.isNaN(this.decimalPoint((parseFloat(res.message.distance[key])) / (parseFloat(res.message.distance['sum_distance']))*100)) +'%'})
          }
        })
        Object.keys(res.message.distance).map(key=>{
          if(key == 'scene_distance'){
            this.statisticalInformation.distance.push({name:this.$t('sceanrioBank.sceneLibraryKm'),label_thead:key,num:this.isNaN(parseFloat(res.message.distance[key]).toFixed(2)),ProportionToSuperior:this.isNaN(this.decimalPoint((parseFloat(res.message.distance[key])) / (parseFloat(res.message.distance['status_distance']))*100)) +'%',ProportionInTotal:this.isNaN(this.decimalPoint((parseFloat(res.message.distance[key])) / (parseFloat(res.message.distance['sum_distance']))*100)) +'%'})
          }
        })
        Object.keys(res.message.num).map(key=>{
          if(key == 'event_total'){
            this.statisticalInformation.num.push({name:this.$t('sceanrioBank.totalEvents'),label_thead:key,num:this.isNaN(parseInt(res.message.num[key]))})
          }else if(key == 'status_total'){
            this.statisticalInformation.num.push({name:this.$t('sceanrioBank.totalStates'),label_thead:key,num:this.isNaN(parseInt(res.message.num[key]))})
          }else if(key == 'cut_in_event_total'){
            this.statisticalInformation.num.push({name:this.$t('sceanrioBank.objCutIn'),label_thead:key,num:this.isNaN(parseInt(res.message.num[key]))})
          }else if(key == 'cut_out_event_total'){
            this.statisticalInformation.num.push({name:this.$t('sceanrioBank.objCutOut'),label_thead:key,num:this.isNaN(parseInt(res.message.num[key]))})
          }else if(key == 'car_follow_total'){
            this.statisticalInformation.num.push({name:this.$t('sceanrioBank.carFollowing'),label_thead:key,num:this.isNaN(parseInt(res.message.num[key]))})
          }
        })
        for(let i=0;i<this.statisticalInformation.distance.length;i++){
          for(let j=0;j<this.statisticalInformation.num.length;j++){
            if(this.statisticalInformation.distance[i].name == this.$t('sceanrioBank.minedKm') && this.statisticalInformation.num[j].name == this.$t('sceanrioBank.totalEvents')){
              this.statisticalInformation.num[j].Athousandmiles = this.isNaN(parseInt((parseFloat(this.statisticalInformation.num[j].num) / parseFloat(this.statisticalInformation.distance[i].num)) * 1000))
              this.statisticalInformation.num[j].UnitHour = this.isNaN(parseInt((parseFloat(this.statisticalInformation.num[j].num) / res.message.sum_time) * 1000))
            }else if(this.statisticalInformation.distance[i].name == this.$t('sceanrioBank.minedKm') && this.statisticalInformation.num[j].name == this.$t('sceanrioBank.totalStates')){
              this.statisticalInformation.num[j].Athousandmiles = this.isNaN(parseInt((parseFloat(this.statisticalInformation.num[j].num) / parseFloat(this.statisticalInformation.distance[i].num)) * 1000))
              this.statisticalInformation.num[j].UnitHour = this.isNaN(parseInt((parseFloat(this.statisticalInformation.num[j].num) / res.message.sum_time) * 1000))
            }else if(this.statisticalInformation.distance[i].name == this.$t('sceanrioBank.minedKm') && this.statisticalInformation.num[j].name == this.$t('sceanrioBank.objCutIn')){
              this.statisticalInformation.num[j].Athousandmiles = this.isNaN(parseInt((parseFloat(this.statisticalInformation.num[j].num) / parseFloat(this.statisticalInformation.distance[i].num)) * 1000))
              this.statisticalInformation.num[j].UnitHour = this.isNaN(parseInt((parseFloat(this.statisticalInformation.num[j].num) / res.message.sum_time) * 1000))
            }else if(this.statisticalInformation.distance[i].name == this.$t('sceanrioBank.minedKm') && this.statisticalInformation.num[j].name == this.$t('sceanrioBank.objCutOut')){
              this.statisticalInformation.num[j].Athousandmiles = this.isNaN(parseInt((parseFloat(this.statisticalInformation.num[j].num) / parseFloat(this.statisticalInformation.distance[i].num)) * 1000))
              this.statisticalInformation.num[j].UnitHour = this.isNaN(parseInt((parseFloat(this.statisticalInformation.num[j].num) / res.message.sum_time) * 1000))
            }else if(this.statisticalInformation.distance[i].name == this.$t('sceanrioBank.minedKm') && this.statisticalInformation.num[j].name == this.$t('sceanrioBank.carFollowing')){
              this.statisticalInformation.num[j].Athousandmiles = this.isNaN(parseInt((parseFloat(this.statisticalInformation.num[j].num) / parseFloat(this.statisticalInformation.distance[i].num)) * 1000))
              this.statisticalInformation.num[j].UnitHour = this.isNaN(parseInt((parseFloat(this.statisticalInformation.num[j].num) / res.message.sum_time) * 1000))
            }
          }
        }
        this.isTrue = true
      }).catch(err=>{
        console.log(err)
      })
    },
    decimalPoint(unm){
      //先将 数字转换为字符串 并截取小数点后两位数
      let number = String(unm).substring(0,String(unm).indexOf('.')+3)
      //判断小数点后第三位数是否大于5  进行四舍五入
      if(Number(String(unm).substring(String(unm).indexOf('.')+3,String(unm).indexOf('.')+4)) >= 5 ){
        // + 0.01
        number = (Number(number)+0.01);
        //防止 再次出现 超长小数 进行第二次截取
        number = String(number).substring(0,String(unm).indexOf('.')+3)
      }else{
        number = Number(number);
      }
      return number
    },
    isNaN(value){
      return isNaN(value)?0:value;
    }
  }
}
</script>

<style lang="scss">
#scenarioDashbord{
  width: 100%;
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);
	.el-card__header{
		padding:12px 20px;
	}
	.el-card{
		.el-card__body{
			padding: 10px!important;
		}
	}
}
</style>
