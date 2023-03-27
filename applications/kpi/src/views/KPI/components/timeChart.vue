<template>
  <div id="timeChart">
    <el-dialog
      width="50%"
      v-dialogDrag
      :title="$t('KPI_management.list_of_objects_times')"
      :visible.sync="timeChartProps.innerVisible"
      append-to-body>
      <div>
        <div class="objIdLabel">
          <!-- 根据上一页传递ID -->
          <label style="margin-right:5px">{{lang == 'zh'?'真值物体':'Obj'}} ID:</label>
          <el-input v-model="timeChartProps.row.obj_id" size="mini" disabled style="width:150px" :placeholder="$store.getters.language === 'zh'?'请输入内容':'Please enter the content'"></el-input>
        </div>
        <div class="timeCharts">
          <div v-for="(item,index) in algorithmList" :key="index" :id="'timeLine'+item.kpi_task_id" style="width:100%;height:200px"></div>
        </div>
        <div style="margin-bottom:5px">
          <b>{{$t('KPI_management.legend')}}:</b>
          {{$t('KPI_management.CorrectlyIdentify')}}TP
          <span style="color:#1ab066">{{$t('KPI_management.GTGreenBox')}}，</span>
          <span style="color:red">{{$t('KPI_management.MissingFNRedBox')}}，</span>
          <span style="color:#661ab0">{{$t('KPI_management.IncorrectFRPurpleBox')}}</span>
        </div>

      </div>
      <detailsVue :detailsProps="detailsProps" v-if="detailsProps.innerVisible"/>
    </el-dialog>
  </div>
</template>

<script>
import detailsVue from './details.vue'
import { obj_frames } from '@/api/kpi'

export default {
  components: { detailsVue },
  props:{
    timeChartProps:{
      type:Object
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  watch:{
    lang(newVal){
      this.initChart()
    }
  },
  data(){
    return{
      detailsProps:{
        innerVisible:false
      },
      algorithmList:[

      ]
    }
  },
  created(){
    this.$nextTick(()=>{
      obj_frames({
        kpi_task_id:this.timeChartProps.kpi_task_id,
        obj_id:this.timeChartProps.row.obj_id,
        obj_src:this.timeChartProps.row.obj_src
      }).then(res=>{
        this.algorithmList = res.data
        this.$nextTick(()=>{
          this.initChart()
        })
      }).catch(err=>{
        console.log(err)
      })
    })
  },
  methods:{
    initChart(){
      let self = this;
      self.algorithmList.forEach(async (item,index) => {
        console.log(item,'item')
        item.chart = self.$echarts.init(document.getElementById('timeLine'+item.kpi_task_id))
        let data = [];
        let categories = [item.id == 1?`${this.lang == 'zh'?'':''}`:`${this.lang == 'zh'?'':''}`];
        let types = [
          { name: this.lang == 'zh'?'正常':'right', color: 'green' },
          { name: this.lang == 'zh'?'丢失':'lose', color: 'red' },
          { name: this.lang == 'zh'?'误识别':'False Positive', color: '#7D61EB' }
        ];
        // Generate mock data
        categories.forEach(function (category, index) {
          for (let i = 0; i < item.frames.length; i++) {
            let typeItem = item.frames[i].match_type == 'tp'?types[0]:item.frames[i].match_type == 'fn'?types[1]:item.frames[i].match_type == 'fp'?types[2]:types[2];
            data.push({
              name: typeItem.name,
              value: [
                index,
                item.frames[i].obj_frame_id-1,
                item.frames[i].obj_frame_id,
                item.frames[i].obj_frame_id,
                item.frames[i].obj_timestamp,
                item.frames[i].match_type
              ],
              itemStyle: {
                normal: {
                  color: typeItem.color
                }
              }
            });
          }
        });
        await item.chart.setOption({
          tooltip: {
            formatter: function (params) {
              let str = '<div style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;left:5px;background-color:'+params.data.itemStyle.color+'"></div>'+
              ` ${self.lang == 'zh'?'帧':'Frame'} ID : `+ params.data.value[2] +' <br />'+
              ` ${self.lang == 'zh'?'相对时间':'Relative time'} : `+ params.data.value[4] +' <br />'+
              ` ${self.lang == 'zh'?'状态':'Status'} : `+ params.data.value[5] +' <br />'
              return str
            }
          },
          title: {
            text: `${self.lang == 'zh'?'被测版本':'DUT version'} ${item.algo_version}`,
            left: 'center'
          },
          dataZoom: [
            {
              type: 'slider',
              filterMode: 'weakFilter',
              showDataShadow: false,
              top: 200,
              labelFormatter: ''
            },
            {
              type: 'inside',
              filterMode: 'weakFilter'
            }
          ],
          grid: {
            height: 100
          },
          xAxis: {
            min: data[0].value[1],
            max: data[data.length-1].value[1]+1,
            scale: true,
            minInterval:2,
            axisLabel: {
              formatter: function (val) {
                return parseInt(val) + ` ${self.lang == 'zh'?'帧':'Frame'}`;
              }
            }
          },
          yAxis: {
            data: categories
          },
          series: [
            {
              type: 'custom',
              renderItem: this.renderItem,
              itemStyle: {
                opacity: 0.8
              },
              encode: {
                x: [1, 2],
                y: 0
              },
              data: data
            }
          ]
        })
        item.chart.on('click',function(params){
          self.detailsProps.obj_frame_id = params.value[2]
          self.detailsProps.min = data[0].value[1]+1
          self.detailsProps.max = data[data.length-1].value[1]+1
          self.detailsProps.kpi_task_id = self.timeChartProps.kpi_task_id
          self.detailsProps.taskIDs = self.timeChartProps.taskIDs

          // self.$router.push({
          //   name:'ObjListDetails',
          //   params:{id:JSON.stringify(self.detailsProps)},
          //   target: '_blank'
          // })
          const url = self.$router.resolve({
            name: 'ObjListDetails',
            params: { id: JSON.stringify(self.detailsProps) }
          }).href;
          window.open(url, '_blank');
        })
      });

      window.onresize =function(){
        for(let i=0;i<self.algorithmList.length;i++){
          self.algorithmList[i].chart.resize()
        }
      }
    },
    renderItem(params, api) {
      var categoryIndex = api.value(0);
      var start = api.coord([api.value(1), categoryIndex]);
      var end = api.coord([api.value(2), categoryIndex]);
      var height = api.size([0, 1])[1] * 0.6;
      var rectShape = this.$echarts.graphic.clipRectByRect(
        {
          x: start[0],
          y: start[1] - height / 2,
          width: end[0] - start[0],
          height: height
        },
        {
          x: params.coordSys.x,
          y: params.coordSys.y,
          width: params.coordSys.width,
          height: params.coordSys.height
        }
      );
      return (
        rectShape && {
          type: 'rect',
          transition: ['shape'],
          shape: rectShape,
          style: api.style()
        }
      );
    }
  }
}
</script>

<style lang="scss">
#timeChart{
  .objIdLabel{
    display: flex;
  }
}
</style>
