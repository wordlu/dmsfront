<template>
  <!-- file directory management -->
  <!-- file type: nas & hdfs -->
  <div id="documentRetrieval">
    <el-card class="box-card">
      <div slot="header" class="clearfix" >
        <span>{{$t('DocumentRetrieval.File_directory_management')}}</span>
      </div>
      <el-input
        :placeholder="$t('map.Keywordsearch')"
        size="mini"
        style="width:220px"
        v-model="filterText">
      </el-input>
      <i class="fa fa-files-o" aria-hidden="true"></i>
      <el-tree
        class="filter-tree"
        :data="data"
        :props="defaultProps"
        :load="loadNode"
        lazy
        :filter-node-method="filterNode"
        ref="tree">
      </el-tree>
    </el-card>
  </div>
</template>

<script>
import './ztree/js/jquery.ztree.all.min.js'
import './ztree/js/jquery.ztree.exhide.min.js'
import './ztree/demo/js/fuzzysearch.js'
import './ztree/css/zTreeStyle/zTreeStyle.css'
import Cookies from 'js-cookie'
import { getArea , collection_plan } from '@/api/tagging'
import { plan2task , task2data} from '@/api/scenario'
 import { aqu_statis } from '@/api/dashboard'
export default {
  data(){
    return{
      filterText: '',
      data: [],
      defaultProps: {
        children: 'children',
        label: 'label'
      },
    }
  },
  computed:{
    lang() {
      return this.$store.getters.language
    },
  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val);
    },
    lang(newVal){
      aqu_statis().then(res=>{
        this.data = []
        res.list.forEach((item,index) => {
          if(newVal === 'zh'){
            this.data.push({
              id:item.area_id,
              label:item.area_name_cn
            })
          }else{
            this.data.push({
              id:item.area_id,
              label:item.area_name
            })
          }
        });
      }).catch(err=>{
        console.log(err)
      })
    }
  },
  created(){
    aqu_statis().then(res=>{
      res.list.forEach((item,index) => {
        if(this.lang === 'zh'){
          this.data.push({
            id:item.area_id,
            label:item.area_name_cn
          })
        }else{
          this.data.push({
            id:item.area_id,
            label:item.area_name
          })
        }
      });
    }).catch(err=>{
      console.log(err)
    })
  },
  methods:{
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    loadNode(node, resolve) {
      if(node.level == 1){
        collection_plan().then(res=>{
          if(res.message.length !== 0){
            res.message.forEach((item,index)=>{
              if(item.area == node.data.id){
                node.childNodes.push({
                  id:item.area +'_'+ item.plan_id,
                  plan_id:item.plan_id,
                  label:item.plan_desc,
                  start_date:item.start_date,
                  end_date:item.end_date,
                  vehicle_identity:item.vehicle_identity,
                  distance_km:item.distance_km,
                  duration_h:item.duration_h
                })
              }
            })
            return resolve(node.childNodes)
          }else{
            return resolve([])
          }
        }).catch(err=>{
          console.log(err)
        })
      }
      if(node.level == 2){
        plan2task(node.data.plan_id).then(res=>{
          if(res.message.length == 0){
            return resolve([])
          }else{
            res.message.forEach(item=>{
              node.childNodes.push({
                id:'task'+item.task_id,
                label:item.task_desc,
                task_id:item.task_id,
                start_datetime:item.start_datetime,
                end_datetime:item.end_datetime,
                task_desc:item.task_desc,
                route_name:item.route_name
              })
            })
            return resolve(node.childNodes)
          }
        }).catch(err=>{
          console.log(err)
        })
      }
      if(node.level == 3){
        task2data(node.data.task_id).then(res=>{
          if(res.message.length == 0){
            console.log(res.message.length,'res.message')
            return resolve([])
          }else{
            let trip_list = this.unique(res.message)
            trip_list.forEach(item=>{
              node.childNodes.push({
                id:'trip_id'+item.trip_id,
                label:'trip ID ' + item.trip_id,
                trip_id:item.trip_id,
                task_id:node.data.task_id
              })
            })
            return resolve(node.childNodes)
          }
        }).catch(err=>{
          return resolve([])
        })
      }
      if(node.level == 4){
        task2data(node.data.task_id).then(res=>{
          console.log(node.level,'node.level')
          console.log(res,'res')
          console.log(node.data.label,'node.data.label')
          res.message.forEach((item,index)=>{
            if('trip ID '+ item.trip_id == node.data.label){
              node.childNodes.push({
                id:'trip_id'+item.trip_id+index,
                label:item.datauri,
                datauri:item.datauri,
                data_starttime_utc:item.data_starttime_utc,
                data_endtime_utc:item.data_endtime_utc
              })
            }
          })
          return resolve(node.childNodes)
        }).catch(err=>{
          console.log(err)
        })
      }
      if(node.level == 5){
        return resolve([])
      }
      console.log(node,'node')
    },
    unique(arr) {
      const res = new Map();
      return arr.filter((arr) => !res.has(arr.trip_id) && res.set(arr.trip_id, 1))
    },
  }
}
</script>

<style lang="scss">
#documentRetrieval{
  padding: 10px;
  .el-card__header{
    padding: 15px;
    font-size: 14px;
    .clearfix{
      position: relative;
      .Submit_btn{
        position: absolute;
        right: 10px;
        top:-5px;
      }
    }
  }
  .el-card__body{
    height: 79.5vh;
    overflow: auto;
  }
}
</style>
