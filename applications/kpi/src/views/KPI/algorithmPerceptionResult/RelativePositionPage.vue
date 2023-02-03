<!-- 感知集合KPI 数据集-kpi报告 -->
<template>
  <div id="RelativePositionPage">
    <!-- 结果对比-相对位置 -->
    <RelativePosition :relativeDataProps="relativeDataProps" ></RelativePosition>

  </div>
</template>

<script>
// 结果对比相对位置2022.12.29
import RelativePosition from '../components/Relative_position.vue'


export default {
  components: { RelativePosition},
  data() {
    return{
      relativeDataProps:{}
    }
  },
  created() {
    this.relativeDataProps = JSON.parse(this.$Base64.decode(this.$route.params.id))
    console.log(this.relativeDataProps,'shuju ');
  },
  mounted(){
    // this.layouttable()// 解决表格错位
  },
  watch: {

  },
  methods:{

  }
}
</script>

<style lang="scss" scoped>

</style>
