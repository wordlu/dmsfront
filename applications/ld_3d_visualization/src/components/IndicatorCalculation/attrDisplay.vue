<template>
  <div id="attrDisplay">
    <div class="top-function-bar">
      <input class="search-obj-info" type="text" placeholder="Search obj id">
      <div class="setting-hover">
        <span></span>
        <span>
          <span><svg-icon name="help" color="#ffffff" size='12' style="margin-left:7px"/></span>
          <span><svg-icon name="set" color="#ffffff" size='12' style="margin-left:7px"/></span>
          <span><svg-icon name="draggable" color="#ffffff" size='12' style="margin-left:7px;cursor: move;"/></span>
        </span>
      </div>
    </div>
    <div class="attr-content">
      <ul class="attr-ul">
        <li v-for="(item,index) in attrList" :key="index" @click="setAttrActive(item)" :class="item.active?'attr-ul-li attr-ul-li-active':'attr-ul-li'">
          {{item.attrName}}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  computed:{
    obj_attr_active() {
      return this.$store.getters.obj_attr_active
    }
  },
  data(){
    return{
      attrList:[
        {
          attrName:'Basic information',
          type:'info',
          attrOptions:{
            task_id:123,
            dut:'innoviz',
            ref:'innoviz',
            duration:'4:25:36',
          },
          active:true
        },{
          attrName:'Attribute information',
          type:'attr',
          attrOptions:{
            
          },
          active:false
        },{
          attrName:'KPI information',
          type:'info',
          attrOptions:{
            car:{
              FP:2,
              FN:1,
              TP:3
            },
            truck:{
              FP:2,
              FN:1,
              TP:3
            },
            bicycle:{
              FP:2,
              FN:1,
              TP:3
            },
            motorcycle:{
              FP:2,
              FN:1,
              TP:3
            },
            pedestrian:{
              FP:2,
              FN:1,
              TP:3
            }
          },
          active:false
        },{
          attrName:'Settings',
          type:'setting',
          attrOptions:{
            
          },
          active:false
        }
      ]
    }
  },
  created(){
    this.$store.dispatch('globalStatus/setObjAttrActive', this.attrList[0])
  },
  methods:{
    setAttrActive(arg){
      this.attrList.forEach((item,index) => {
        if(item.attrName == arg.attrName){
          item.active = true
        }else{
          item.active = false
        }
      });
      arg.active = true
      this.$store.dispatch('globalStatus/setObjAttrActive', arg)
    }
  }
}
</script>

<style lang="scss">
#attrDisplay{
  width: 100%;
  .top-function-bar{
    width: 100%;
    height: 25px;
    background: rgba($color: #2a2a2b, $alpha: .4);
    display: flex;
    align-items: center;
    padding: 0 3px;
    cursor:pointer;
    position: relative;
    .search-obj-info{
      width: 50%;
      border: none;
      outline: none;
      background:rgba($color: #000000, $alpha: 0);
      // background: rgba($color: #2a2a2b, $alpha: .4); 
      caret-color: rgba(236, 231, 231, .2);
      font-size: 12px;
      color: aliceblue;
      -moz-user-select:none; /* Firefox私有属性 */

      -webkit-user-select:none; /* WebKit内核私有属性 */

      -ms-user-select:none; /* IE私有属性(IE10及以后) */

      -khtml-user-select:none; /* KHTML内核私有属性 */

      -o-user-select:none; /* Opera私有属性 */

      user-select:none; /* CSS3属性 */
    }
    .setting-hover{
      width: 50%;
      height: 100%;
      margin-right: 15px;
      color: red;
      font-size: 12px;
      position: absolute;
      top: 0;
      right: 0;
      display: flex;
      align-items: center;
      text-align: right;
      justify-content: space-between;
    }
  }
  .attr-content{
    width: 100%;
    height: 100%;
    overflow: auto;
    // padding: 3px;
    font-size: 12px;
    color: aliceblue;
    .attr-ul{
      .attr-ul-li{
        padding: 5px;
      }
      .attr-ul-li:hover{
        background: rgba($color: #e4e3e3, $alpha: .3);
        cursor:pointer;
      }
      .attr-ul-li-active{
        background: rgba($color: #535352, $alpha: .5);
      }
    }
  }
}
</style>