<template>
  <div id="disk">
    <el-card class="box-card">
        <div slot="header" class="clearfix">
            <!-- <span>存储空间</span> -->
            <span>{{$t('new.storage_space')}}</span>
        </div>
        <div class="disk_info">
            <div class="disk_info_item">
                <label class="labelItem">
                  <!-- 存储服务器IP: -->
                  {{$t('new.StorageServer')}}

                </label>
                {{disk_info[0].nas_ip}}
            </div>
            <div class="disk_info_item" v-for="(item,index) in disk_info[0].source_systems" :key="index">
                <label class="labelItem">
                    <!-- {{item.data_source_system == 'RECORDER'?'原始记录数据':
                    item.data_source_system == 'PRE_PROCESS'?'前处理':
                    item.data_source_system == 'EDITER'?'外部数据源':
                    item.data_source_system == 'SCENARIO'?'场景挖掘':
                    item.data_source_system == 'SCENARIO_EXPORT'?'场景导出':item.data_source_system}}: -->
                    {{
                        lang == 'zh'?item.system_name_cn:item.data_source_system
                    }}:
                </label>
                <el-progress :text-inside="true" :stroke-width="26" :percentage="item.percent" :format="format(item)" status="success" :color="customColors"></el-progress>
                <span style="margin-left:10px;width:100px">
                    {{byteToTB(item.total)}}
                </span>
                <el-button plain size="mini" @click="openCleanUpDisk(item)" style="margin-left:10px" v-if="item.permit_delete == 1 && item.jump_link == ''">
                  <!-- 清理磁盘 -->
                  {{$t('new.clean')}}
                </el-button>
                <el-button plain size="mini" @click="topath(item)" style="margin-left:10px" v-if="item.jump_link !== ''">
                  <!-- 清理磁盘 -->
                  {{$t('new.clean')}}
                </el-button>
            </div>
        </div>
    </el-card>
  </div>
</template>

<script>
import { disk_info } from '@/api/disk'
export default {
    data(){
        return{
            num:1,
            promise:{
                limit:0,
                offset:0
            },
            disk_info:{

            },
            customColors:[
                {color: '#67c23a', percentage: 80},
                {color: '#f56c6c', percentage: 100}
            ]
        }
    },
    computed:{
        lang() {
        return this.$store.getters.language
        },
    },
    created(){
        this.getDiskInfo()
    },
    methods:{
        load(tree, treeNode, resolve) {
            setTimeout(() => {
                resolve()
            }, 1000)
        },
        topath(item){
            // console.log(item,'item')
            this.$router.push({name:item.jump_link,params:{id:item.data_source_system}})
            // this.$router.push({path:'clearSpaceList',params:{id:arg.data_source_system}})
        },
        getDiskInfo(){
            disk_info(this.promise).then(res=>{
                console.log(res.results,'res')
                this.disk_info = res.results
            }).catch(err=>{
                console.log(err)
            })
        },
        handleChange(value) {
            console.log(value);
        },
        format(e){
            return ()=>{
                return this.byteToTB(e.used)
            }
        },
        openCleanUpDisk(arg){
            this.$router.push({name:'clearSpaceList',params:{id:arg.data_source_system}})
        },
        byteToTB(e){
            let byte = e
            if(byte > 0){
                let kb = byte / 1024
                if(kb >= 1024){
                    let mb = kb / 1024
                    if(mb >= 1024){
                        let gb = mb / 1024
                        if(gb >= 1024){
                            let tb = gb / 1024
                            return tb.toFixed(2) + 'TB'
                        }else{
                            return gb = gb.toFixed(2)+'GB'
                        }
                    }else{
                        return mb = mb.toFixed(2)+'MB'
                    }
                }else{
                    return kb = kb.toFixed(2)+'KB'
                }
            }else{
                return '0KB'
            }
        }
    }
}
</script>

<style lang="scss">
#disk{
  width: 100%;
  max-height: calc(100vh - 84px);
  font-size: 14px;
  overflow: auto;
  padding: 10px;
  .clear_selectItem{
    display: flex;
    align-items: center;
    margin: 10px 0;
  }
  .el-radio-group{
    margin-bottom: 0px!important;
}
  .el-form-item{
    margin-bottom: 0;

  }
  .disk_info{
    .disk_info_item{
        width: 100%;
        padding: 10px 0;
        display: flex;
        align-items: center;
        .el-progress-bar__outer{
            min-width: 500px;
        }
        .el-progress-bar__innerText{
            font-weight:bold
        }
        .labelItem{
            width: 150px!important;
            display: inline-block;
            text-align: right;
            margin-right: 15px;
        }
    }
  }
}
</style>
