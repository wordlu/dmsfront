<template>
    <div class="basic-info" ref="chartRowItem">
      <div class="kpi-info basic-info-item">
        <div class="first-title">{{ sceneInfo.id }}</div>
        <div>
          <span class="title">{{ $t(`common['起始时间']`) }}</span>
          <span class="content">{{ formatter(sceneInfo.startdate, "yyyy-MM-dd hh:mm:ss") }} - {{ formatter(sceneInfo.enddate, "yyyy-MM-dd hh:mm:ss") }}</span>
        </div>
      </div>
      <div class="truth-dataset basic-info-item border-left">
        <div class="title">{{ $t(`kpi['真值数据集']`) }}</div>
        <div class="name">{{ sceneInfo.ref_datasetname }}</div>
        <tagsNew :icons="filterTagsArray(sceneInfo.ref_datasettags)" :hasClear="false" :arrangeNumber="8" />
      </div>
      <div class="test-dataset basic-info-item border-left">
        <div class="title">{{ $t(`kpi['待测数据集']`) }}</div>
        <div class="name">{{ sceneInfo.dut_datasetname }}</div>
        <tagsNew :icons="filterTagsArray(sceneInfo.dut_datasettags)" :hasClear="false" :arrangeNumber="8" />
      </div>
    </div>
</template>

<script>
import tagsNew from '@/components/tags/tagsNew.vue'
export default {
  components:{
    // tags,
    tagsNew
  },
  props:{
    search:Object,
    iconsall:Array,
    reList:Number,
    sceneInfo: Object
  },
  data(){
    return{
      chartRowWidth: 0,
      tableData:[],
      currentPage: 1,
      pageSize: 10,
      total:0,
      findAll_result:{
        data:new Array(),
        count:Number,
        limit:Number,
        offset:Number
      },
      tags: [
        "LD6332fd9a",
        "LD6fdbe508",
        "LDd2accae5",
        "LD7e86b4d9",
        "LDe4c63a3d",
        "LDdda9dd0f",
        "LD5729d48c",
        "LD5933a0eb",
        "LDba416797",
        "LD6701646d",
        "LDc862fe7c",
        "LDea75fc92",
        "LDccba551",
        "LD4aa0a219",
        "LDe0aab586",
        "LD58c510e3",
        "LDe26482c1",
        "LDaac14ea0"
      ], 
      params:{
        offset:0,
        limit:10,
        project:this.$route.params.id,
        sort:'-created',
        "filter[created][min]":'2000-01-01 00:00:00'
      },
    }
  },
  watch:{
  },
  mounted(){
    this.chartRowWidth = this.$refs.chartRowItem.offsetWidth - 24*2
    this.$emit("getChartRowWidth", this.chartRowWidth)
  },
  methods: {
    filterTagsArray(tags){
      let tagsArr = []
      let iconsall = this.iconsall;
      if (!tags) return []
      for(let i=0;i<tags.length;i++){
        for(let j=0;j<iconsall.length;j++){
          if(iconsall[j].id == tags[i]){
            tagsArr.push(iconsall[j])
          }
        }
      }
      return tagsArr;
    },  
    filterTags(tag){
      let iconsall = this.iconsall;
      for(let j=0;j<iconsall.length;j++){
        if(iconsall[j].id == tag){
          return iconsall[j]
        }
      }
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.params.offset = this.params.limit * (val - 1)
      console.log(`当前页: ${val}`);
      this.getList()
    },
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
  },
}
</script>
<style lang="scss">
  .basic-info {
    width: 100%;
    padding: 20px;
    background: #F9F9FB;
    height: 124px;
    display: flex;
    justify-content: space-between;

    .basic-info-item {
      flex: 1;
    }

    .border-left {
      border-left: 1px solid #f0f0f2;
      padding-left: 24px;
    }

    .kpi-info {

      .first-title {
        font-size: 24px;
        font-style: normal;
        font-weight: bold;
        color: #2D2F39;
        margin-bottom: 8px;
      }

      .title {
        color: #5A5E72;
        font-size: 14px;
        margin-bottom: 10px;
      }

      .content {
        font-size: 14px;
        color: #2D2F39;
      }
    }

    .truth-dataset, .test-dataset {
      
      .title {
        font-size: 14px;
        color: #8D91A5;
        margin-bottom: 10px;
      }

      .name {
        min-width: 350px;
        width: 350px;
        color: #2D2F39;
        text-overflow: ellipsis;
        overflow: hidden;
        word-break: break-all;
        margin-bottom: 10px;
        // white-space: nowrap;
      }
    }
  }
</style>
