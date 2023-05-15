<template>
  <div id="label">
    批次管理ceshi
  </div>
</template>

<script>
// import labelingTable from './components/labelingTable.vue'
// import { mark_trip_list , trip_file_list , scene_group_list,tree_scene_info , mark_scene_list , mark_scene_add } from '@/api/scenario'

export default {
  components:{
    // videoConent,
    // labelingTable,
    // labelingChart,
    // labelingDialog
  },
  data(){
    return{
      repeat:{
        dialogVisible:false
      },
      dialogInfo:{
        dialogVisible: false,
        restaurants:[]
      },
      FromTripList:[

      ],
      ToGroupList:[

      ],
      mark_list:[],
      fileList:[],
      ObjId:'',
      ObjIdList:[],
      isFromTrip:'',
      isToGroup:'',
      fileId:'',
      scene_name:{
        name:"切入",
        scene_node_id:5,
        code_name: "CutIn"
      },
      //场景标签
      filterText: '',
      data: [],
      treeNodeId:'',
      treeNode:[],
      searchInput:'',
      hiddenNodes:[],
      chengeArr:[],
      scenarioFileMatchingData:{
        dialogVisible: false,
        data:[]
      },
      setting:{
        check: {
          enable: true,
          chkStyle: "radio",
          radioType: "all"
        },
        data: {
          simpleData: {
            enable: true,
            removeTitle: "删除节点",
            renameTitle: "编辑节点名称",
          },
          key:{
            name:'name'
          }
        },
        view:{
          addDiyDom:this.addDiyDom,
          addHoverDom:this.addHoverDom,
          removeHoverDom:this.removeHoverDom,
          selectedMulti:false
        },
        callback: {
          beforeClick:this.beforeClick,
          onCheck:this.zTreeOnCheck,
          onRightClick:this.onRightClick,
          beforeRemove:this.deleteNodeBefore,
          beforeEditName:this.zTreeBeforeEditName,
          beforeExpand: this.zTreeBeforeExpand
        },
      },
      datas:{},
      zNodes:[],
      isSetect:false, //当前选中显示开关
      isSrc:false,
      isStop:false,
      videoTime:'',
      timeupdate:0,
      controlVideoStatus:'',
      pagination:{
        limit:999999999,
        offset:0
      },
    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    }
  },
  watch: {
    lang(val){
      console.log(val,'val')
      // if(val !== 'zh'){
      //   this.setting.data.key.name = 'code_name'
      //   let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      //   treeObj.expandAll(true);
      // }else{
      //   this.setting.data.key.name = 'name'
      //   let treeObj =$.fn.zTree.init($("#treeDemo"),this.setting,this.zNodes)
      //   treeObj.expandAll(true);
      // }
    }
  },
  created(){
    return

    tree_scene_info().then(res=>{
    }).catch(err=>{
      console.log(err)
    })

  },
  methods:{
  }
}
</script>
<style>
body{
  padding-right: 0 !important
}
</style>

<style lang="scss">
body{
  padding-right: 0 !important
}

</style>
