<template>
  <div class="chart">
		<el-card class="box-card">
			<div slot="header" class="clearfix">
				<span>{{$t('sceanrioBank.Top10')}}</span>
			</div>
			<div>
				<div id="dashbordChart" :style="{width:'100%', height: '300px'}"></div>
			</div>
		</el-card>
  </div>
</template>

<script>
import 'echarts/theme/macarons.js'
import 'echarts/theme/dark.js'
import 'echarts/theme/infographic.js'
import 'echarts/theme/roma.js'
import 'echarts/theme/shine.js'
import 'echarts/theme/vintage.js'
export default {
	props:{
	    chartData:{
	      type:Array
	    }
	},
	data(){
		return{
			mycharts:null
		}
	},
	computed: {
    lang() {
      return this.$store.getters.language
    }
  },
	watch:{
		lang(val){
			let option = this.mycharts.getOption()
			if(val == 'zh'){
				option.title[0].text = '场景类型Top10'
				this.mycharts.setOption(option)
			}else{
				option.title[0].text = 'Top 10 scene types'
				this.mycharts.setOption(option)
			}
		}
	},
	mounted(){
		this.chartInit()
	},
	methods:{
		chartInit(){
			let self = this
			self.$nextTick(() => {
				self.mycharts = self.$echarts.init(document.getElementById('dashbordChart'),'roma')
        let yAxisArr = []
        let XAxisArr = []
        this.chartData.forEach((item,index) => {
          yAxisArr.push(item[0])
          XAxisArr.push(item[1])
        });
				self.mycharts.setOption({
					  title: {
				        text: this.$t('sceanrioBank.Top10')
				    },
				    tooltip: {
				        trigger: 'axis',
				        axisPointer: {
				            type: 'shadow'
				        }
				    },
				    legend: {
				        data: `${this.chartData.cut_in_event_total}`
				    },
				    grid: {
				        left: '3%',
				        right: '4%',
				        bottom: '3%',
				        containLabel: true
				    },
				    xAxis: {
				        type: 'value',
				        // boundaryGap: [0.01]
				    },
				    yAxis: {
				        type: 'category',
				        data: yAxisArr.reverse()
				    },
				    series: [
              {
                  name: this.$t('sceanrioBank.scenario'),
                  type: 'bar',
                  itemStyle: {
                      normal: {
                          color: function(params) {
                              // build a color map as your need.
                              var colorList = [
                                '#FE8463','#9BCA63','#FAD860','#F3A43B','#60C0DD',
                                '#D7504B','#C6E579','#F4E001','#F0805A','#26C0C0'
                              ];
                              return colorList[params.dataIndex]
                          }
                      }
                  },
                  data: XAxisArr.reverse()
              }
				    ]
				})
				window.onresize =function(){
					mycharts.resize()
				}
				console.log(self.mycharts.getOption().title[0].text,'getOption')
			})
		}
	}
}
</script>

<style lang="scss">
.chart{
	.el-card__header{
		padding:12px 20px;
		font-size: 13px;
	}
}
</style>
