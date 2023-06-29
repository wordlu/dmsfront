<template>
  <div id="scenarioAnalysis">
    <el-card class="box-card">
      <div class="search_item">
        <!-- 场景组 -->
        <label class="label_item">{{$t('sceanrioBank.sceneSet')}}:</label>
        <el-select v-model="searchFrom.grounpId" size="mini">
          <el-option
            v-for="item in grounpList"
            :key="item.value"
            :label="item.scene_group_name"
            :value="item.scene_group_id">
          </el-option>
        </el-select>
      </div>

      <!-- <div class="search_item">
        <label class="label_item">X轴参数名称:</label>
        <el-select v-model="searchFrom.paramsX" size="mini" placeholder="请选择">
          <el-option
            v-for="(item,index) in paramsX"
            :key="index"
            :label="item.display_name_cn"
            :value="item.id">
          </el-option>
        </el-select>
      </div> -->

      <div class="search_item">
        <!-- x轴参数名称 -->
        <label class="label_item">{{$t('sceanrioBank.Xaxisparameters')}}:</label>
        <el-table
          :data="paramsX"
          border
          style="width: 360px">
          <el-table-column
            prop="display_name_cn"
            v-if="lang === 'zh'"
            :label="$t('sceanrioBank.Xaxisparameters')"
            width="180">
          </el-table-column>
          <el-table-column
            prop="display_name"
            v-else
            :label="$t('sceanrioBank.Xaxisparameters')"
            width="180">
          </el-table-column>
          <el-table-column
            :label="$t('sceanrioBank.Step')"
            width="180">
            <template slot-scope="scope">
              <el-input-number v-model="paramsX[parseInt(scope.row.id) - 1].default_step_width" :min="0.01" :precision="2" :step="10" size="mini"></el-input-number>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="search_item">
        <label class="label_item">{{$t('sceanrioBank.Xaxisobjecttype')}}:</label>
        <el-select v-model="searchFrom.ObjType" size="mini" v-if="lang === 'zh'">
          <el-option
            v-for="(item,index) in ObjTypeArr"
            :key="index"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>

        <el-select v-model="searchFrom.ObjType" size="mini" v-else>
          <el-option
            v-for="(item,index) in ObjTypeArr"
            :key="index"
            :label="item.label_en"
            :value="item.value">
          </el-option>
        </el-select>
      </div>

      <div class="search_item">
        <label class="label_item">{{$t('sceanrioBank.Y_axissemantictype')}}:</label>
        <el-select v-model="searchFrom.semanticsY" v-if="lang === 'zh'" @change="changeSemanticsY(searchFrom.semanticsY)" size="mini">
          <el-option
            v-for="(item,index) in semanticsY"
            :key="index"
            :disabled="item.disabled"
            :label="item.label_en"
            :value="item.label">
          </el-option>
        </el-select>

        <el-select v-model="searchFrom.semanticsY" v-else @change="changeSemanticsY(searchFrom.semanticsY)" size="mini">
          <el-option
            v-for="(item,index) in semanticsY"
            :key="index"
            :disabled="item.disabled"
            :label="item.label_en"
            :value="item.label">
          </el-option>
        </el-select>
      </div>

      <!-- <div class="search_item">
        <label class="label_item">Y轴事件点:</label>
        <el-select v-model="searchFrom.eventY" size="mini" placeholder="请选择">
          <el-option
            v-for="(item,index) in eventY"
            :key="index"
            :disabled="item.disabled"
            :label="item.label"
            :value="item.label">
          </el-option>
        </el-select>
      </div> -->

      <div class="search_item">
        <label class="label_item">{{$t('sceanrioBank.Y_axisparameter')}}:</label>
        <el-select v-model="searchFrom.functionY" v-if="lang === 'zh'" size="mini">
          <el-option
            v-for="(item,index) in functionY"
            :key="index"
            :label="item.label"
            :value="item.label">
          </el-option>
        </el-select>

        <el-select v-model="searchFrom.functionY" v-else size="mini">
          <el-option
            v-for="(item,index) in functionY"
            :key="index"
            :label="item.label_en"
            :value="item.label">
          </el-option>
        </el-select>
      </div>

      <div class="search_item">
        <label class="label_item">{{$t('sceanrioBank.Y_axismethod')}}:</label>
        <el-select v-model="searchFrom.calculationY" v-if="lang==='zh'" size="mini">
          <el-option
            v-for="(item,index) in paramsY"
            :key="index"
            :label="item.display_name_cn"
            :value="item.code_name"
            :disabled="item.disabled">
          </el-option>
        </el-select>

        <el-select v-model="searchFrom.calculationY" size="mini">
          <el-option
            v-for="(item,index) in paramsY"
            :key="index"
            :label="item.code_name"
            :value="item.code_name"
            :disabled="item.disabled">
          </el-option>
        </el-select>
      </div>

      <div class="search_btn">
        <el-button type="primary" size="mini" @click="onSearch" :loading="isSearch">{{$t('sceanrioBank.Refresh')}}</el-button>
      </div>
    </el-card>

    <el-card class="box-card" style="margin-top:5px" v-for="(item,index) in paramsX" :key="index">
      <div :id="'barChart'+item.id" style="width:100%;height:250px"></div>
    </el-card>

  </div>
</template>

<script>
import { scene_group_list  , scepara , scene_analysis , param_list_drop_down } from '@/api/scenario'
export default {
  data(){
    return{
      isSearch:false,
      tableData: [{
        label: '',
        value:'步进'
      }],
      grounpList:[],
      ObjTypeArr:[
        {
          label:'自车',
          label_en:'ego',
          value:'ego'
        },{
          label:'目标物',
          label_en:'obj',
          value:'obj'
        }
      ],
      semanticsY:[
        {
          label:'状态',
          label_en:'status',
        }
      ],
      paramsX:[

      ],
      paramsY:[

      ],
      eventY:[
        {
          label:'触发时点',
          disabled: true
        },{
          label:'核心开始时点',
          disabled: true
        },{
          label:'核心结束时点',
          disabled: true
        }
      ],
      functionY:[
        {
          label:'数量',
          label_en:'Quantity'
        }
      ],
      calculationY:[
        {
          label:'值',
        },{
          label:'平均值',
          disabled:true
        },{
          label:'最大值',
          disabled:true
        },{
          label:'最小值',
          disabled:true
        }
      ],
      grounpId:1,
      input:1,
      searchFrom:{
        grounpId:'',//原来默认值0 测试反应没有数据有异常显示0，现在改为kong
        step:10,
        paramsX:1,
        semanticsY:'状态',
        eventY:'',
        functionY:'数量',
        calculationY:'avg_value',
        ObjType:'ego'
      },
      valX:[],
      sumY:[],
      pagination:{
        limit:1000,
        offset:0
      },
    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
  watch:{
    lang(newVal){

    }
  },
  created(){
    scene_group_list(this.pagination).then(res=>{
      this.grounpList = res.results
      this.searchFrom.grounpId = this.grounpList[0].scene_group_id
    }).catch((err)=>{
      console.log(err)
    })
    param_list_drop_down().then(res=>{
      this.paramsY = res.message
      let addParam = [
        {
          code_name:'sigma',
          display_name_cn:'求和'
        },{
          display_name_cn:'方差',
          code_name:'s^2'
        },{
          code_name:'StandardDeviation',
          display_name_cn:'标准差'
        },{
          code_name:'median',
          display_name_cn:'中位数'
        },{
          code_name:'integrals',
          display_name_cn:'积分'
        },{
          code_name:'range',
          display_name_cn:'极差'
        }
      ]
      for(let i=0;i<addParam.length;i++){
        this.paramsY.push(addParam[i])
      }
      scepara(this.searchFrom.grounpId).then(res=>{
        for(let i=0;i<3;i++){
          this.paramsX.push(res.message[i])
        }
        this.paramsX.forEach(item => {
          this.$set(item,'step',10)
          item.valX = []
          item.sumY = []
          let params = {
            step:item.default_step_width,
            scene_group_id:this.searchFrom.grounpId,
            direct_para_id:item.id,
            y_computing_method:this.searchFrom.calculationY,
            type:this.searchFrom.ObjType
          }
          scene_analysis(params).then(res=>{

            for(let i=0;i<res.message.length;i++){
              item.valX.push(res.message[i].val)
              item.sumY.push(res.message[i].sum)
            }
            this.initChart()
          }).catch(err=>{
            console.log(err)
          })
        });

      }).catch(err=>{
        console.log(err)
      })
    }).catch((err)=>{
      console.log(err)
    })
  },
  mounted(){

  },
  methods:{
    onSearch(){
      if(!this.isSearch){
        this.isSearch = true
        this.paramsX.forEach(item => {
          item.valX = []
          item.sumY = []
          let params = {
            step:item.default_step_width,
            scene_group_id:this.searchFrom.grounpId,
            direct_para_id:item.id,
            y_computing_method:this.searchFrom.calculationY,
            type:this.searchFrom.ObjType
          }
          scene_analysis(params).then(res=>{
            for(let i=0;i<res.message.length;i++){
              item.valX.push(res.message[i].val)
              item.sumY.push(res.message[i].sum)
            }
            this.initChart()
          }).catch(err=>{
            console.log(err)
          })
        });

        setTimeout(()=>{
          this.isSearch = false
        },500)
      }
    },
    changeSemanticsY(Y){
      if(Y == '事件'){
        this.searchFrom.eventY = '触发时点'
        for(let i=0;i<this.eventY.length;i++){
          this.eventY[i].disabled = false
        }
      }else if(Y == '状态'){
        this.searchFrom.eventY = ''
        for(let i=0;i<this.eventY.length;i++){
          this.eventY[i].disabled = true
        }
      }
    },
    initChart(){
      let self = this
      self.paramsX.forEach(item=>{
        item.barChart = self.$echarts.init(document.getElementById('barChart'+item.id))
      })
      self.$nextTick(()=>{

        self.paramsX.forEach(item=>{
          let title = ''
          if(this.lang == 'zh'){
            // title = item.display_name_cn+' '+ this.$t('sceanrioBank.Danalysis') +'：F('+ item.display_name +')='+ item.sumY.length
            title = item.display_name_cn
          }else{
            // title = item.display_name+' '+ this.$t('sceanrioBank.Danalysis') +'：F('+ item.display_name +')='+ item.sumY.length
            title = item.display_name
          }
          item.barChart.setOption({
            title: {
              text: title
            },
            tooltip: {
              trigger: 'axis',
              axisPointer: {            // 坐标轴指示器，坐标轴触发有效
                  type: 'shadow'        // 默认为直线，可选为：'line' | 'shadow'
              }
            },
            grid: {
              left: '3%',
              right: '4%',
              bottom: '3%',
              containLabel: true
            },
            xAxis: [
              {
                type: 'category',
                data: item.valX,
                axisTick: {
                    alignWithLabel: true
                }
              }
            ],
            yAxis: [
              {
                type: 'value'
              }
            ],
            series: [
              {
                name: 'Number',
                type: 'bar',
                barWidth: '60%',
                itemStyle:{
                  normal:{
                    color:function (params){
                      return "#"+Math.floor(Math.random()*0xffffff).toString(16);
                    }
                  }
                },
                data: item.sumY
              }
            ]
          })
        })
        window.onresize =function(){
          for(let i = 0; i < self.paramsX.length; i++) {
            self.paramsX[i].barChart.resize()
          }
        }
      })
    }
  }
}
</script>

<style lang="scss">
#scenarioAnalysis{
  width: 100%;
	overflow: hidden;
	padding: 10px;
	background-color: rgb(240, 242, 245);
  .search_btn{
    padding: 3px 0;
  }
  .search_item{
    display: flex;
    font-size: 12px;
    padding: 3px 0;
    .label_item{
      padding: 0 5px;
      text-align: right;
      line-height: 28px;
      width: 140px!important;
    }
  }
  .el-table{
    flex: none;
  }
  .el-table__header-wrapper,.el-table__body-wrapper{
    width: 360px!important;
  }
  .el-table--medium th, .el-table--medium td{
    padding: 3px 0;
  }
}
</style>
