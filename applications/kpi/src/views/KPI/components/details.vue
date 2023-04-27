<template>
  <div id="details" style="width:100%">
    <ul v-for="(item,index) in labelData" :key="index" class="table-ul">
      <li class="table-header table-li">
        {{item.header}}
      </li>
      <li v-for="(items,indexs) in item.list" :key="indexs" :class="item.type == 'button'?'table-li li-button':item.type == 'camera'?'table-li li-camera':'table-li'">
        <span v-if="item.type == 'img'">
          <canvasVue :canvasProps="canvasProps" :indexs="indexs" :obj_frame_id="obj_frame_id" :id="'canvas'+indexs" v-if="isRander"/>
        </span>
        <span v-else-if="item.type == 'video'">
          <videoVue :videoProps="{src:item.list[indexs].name,type:'video'}"/>
          <!-- {{item.list[indexs].name}}下载--------- -->
          <el-button type="text" icon="el-icon-download"  @click.stop="DownLoadVideo(item.list[indexs].name)">视频下载</el-button>
        </span>
        <span v-else-if="item.type == 'camera'">
          <videoVue :videoProps="{src:camera,type:'camera'}"/>
          <el-button type="text" icon="el-icon-download"  @click.stop="DownLoadVideo(camera)">视频下载</el-button>
        </span>
        <span v-else-if="item.type == 'button'">
          <div style="margin-bottom:5px">
            <b>{{$t('KPI_management.legend')}}:</b>
            {{$t('KPI_management.CorrectlyIdentify')}}TP
            <span style="color:#1ab066">（{{$t('KPI_management.GTGreenBox')}}，</span>
            <span style="color:#369aff"> {{$t('KPI_management.DUTBlueBox')}}），</span>
            <span style="color:red">{{$t('KPI_management.MissingFNRedBox')}}，</span>
            <span style="color:#661ab0">{{$t('KPI_management.IncorrectFRPurpleBox')}}</span>
          </div>
          <el-button type="danger" @click="ToggleFrame('Reset')" size="mini" plain>{{$t('KPI_management.play')}}</el-button>
          <el-button type="success" @click="ToggleFrame('suspendOrcontinue')" size="mini" plain>{{$t('KPI_management.Pause')}}/{{$t('KPI_management.continue')}}</el-button>
          <el-button type="primary" @click="ToggleFrame('Previous')" size="mini" plain>{{$t('KPI_management.Pre_frame')}}</el-button>
          <el-button type="warning" @click="ToggleFrame('Next')" size="mini" plain>{{$t('KPI_management.NextFrame')}}</el-button>
          <div style="margin-top:5px">
            {{$t('KPI_management.TheMinimumFrame')}}：{{detailsProps.min}}
            \
            {{$t('KPI_management.TheBiggestFrame')}}：{{detailsProps.max}}
            \
            {{$t('KPI_management.TheCurrentTime')}}：{{detailsProps.obj_frame_id}}
          </div>
        </span>
        <span v-else>
          {{items.name}}
        </span>
      </li>
    </ul>
  </div>
</template>

<script>
import canvasVue from './canvas.vue'
import videoVue from './video.vue'
import $ from 'jquery'
import { obj_frames_details , getVideo , get_kpi_pdf_path } from '@/api/kpi'
export default {
  components: { canvasVue , videoVue },
  data(){
    return{
      canvasProps:{

      },
      videoProps:{

      },
      isRander:false,
      obj_frame_id:0,
      labelData:[
        {
          header:this.$t('TableListName.Task_id'),
          type:'id',
          list:[]
        },{
          header:this.$t('KPI_management.Algorithm'),
          type:'Algorithm',
          list:[]
        },{
          header:this.$t('KPI_management.FrameId'),
          type:'frame',
          list:[]
        },{
          header:this.$t('KPI_management.time'),
          type:'time',
          list:[]
        },{
          header:this.$t('KPI_management.image'),
          type:'img',
          list:[]
        },{
          header:'',
          type:'button',
        },{
          header:this.$t('KPI_management.RIDARVideo'),
          type:'video',
          list:[]
        },{
          header:this.$t('KPI_management.CameraVideo'),
          type:'camera'
        }
      ],
      Interval:null,
      status:false,
      SubmitList:{

      },
      camera:null,
      detailsProps:null
    }
  },
  beforeCreate () {
    // alert('beforeCreate')
  },
  created(){
    // alert(2)
    this.detailsProps = JSON.parse(this.$route.params.id)
  },
  mounted() {
    this.$nextTick(()=>{
      this.getInfo()
    })
  },
  methods:{
    ToggleFrame(type){
      let self = this
      if(type == 'Previous'){
        this.status = false
        clearInterval(self.Interval)
        self.Interval = null
        if(this.detailsProps.obj_frame_id == this.detailsProps.min){
          this.$message(this.$t('KPI_management.It_is_already_the_first_frame'));
        }else{
          this.detailsProps.obj_frame_id = this.detailsProps.obj_frame_id - 1
          this.getInfo('ToggleFrame')
        }
      }else if(type == 'Next'){
        this.status = false
        clearInterval(self.Interval)
        self.Interval = null
        if(this.detailsProps.obj_frame_id == this.detailsProps.max){
          this.$message(this.$t('KPI_management.It_is_the_last_frame'));
        }else{
          this.detailsProps.obj_frame_id = this.detailsProps.obj_frame_id + 1
          this.getInfo('ToggleFrame')
        }
      }else if(type == 'Reset'){
        this.status = true
        clearInterval(self.Interval)
        self.Interval = null

        self.detailsProps.obj_frame_id = self.detailsProps.min
        console.log(self.detailsProps.max, self.detailsProps.min,self.detailsProps.obj_frame_id)
        let index = this.detailsProps.min - 1
        self.Interval = setInterval(()=>{
          index++
          if(index == self.detailsProps.max){
            self.detailsProps.obj_frame_id = self.detailsProps.max
            self.getInfo('ToggleFrame')
            clearInterval(self.Interval)
            self.status = false
            self.$message({
              showClose: true,
              message: this.$t('KPI_management.Playcomplete')
            });
          }else{
            self.detailsProps.obj_frame_id = index
            self.getInfo('ToggleFrame')
          }
        },500)
      }else if(type == 'suspendOrcontinue'){
        if(self.status){
          clearInterval(self.Interval)
          self.Interval = null
          self.status = false

          this.$message({
            showClose: true,
            message: this.$t('KPI_management.Pauseplayback')
          });
        }else{
          clearInterval(self.Interval)
          self.Interval = null
          self.status = true

          let index = self.detailsProps.obj_frame_id
          self.Interval = setInterval(()=>{
            index++
            if(index == self.detailsProps.max){
              self.detailsProps.obj_frame_id = self.detailsProps.obj_frame_id + 1
              self.getInfo('ToggleFrame')
              clearInterval(self.Interval)
              self.status = false
              self.$message({
                showClose: true,
                message: this.$t('KPI_management.Playcomplete')
              });
            }else{
              self.detailsProps.obj_frame_id = self.detailsProps.obj_frame_id + 1
              self.getInfo('ToggleFrame')
            }
          },500)
        }
      }
    },
    getInfo(arg){
      let task_ids = []
      if(this.detailsProps.taskIDs){
        for(let i=0;i<this.detailsProps.taskIDs.length;i++){
          task_ids.push(this.detailsProps.taskIDs[i].perception_set_task_id)
        }
      }

      obj_frames_details({
        kpi_task_id:this.detailsProps.kpi_task_id,
        obj_frame_id:this.detailsProps.obj_frame_id,
        task_id:task_ids
      }).then(async res=>{
        for(let i=0;i<res.data.length;i++){
          let video_params = []
          let camera,lidar;
          video_params.push({
            had_marked_file_id:res.data[i].had_marked_file_id,
            not_marked_file_id:res.data[i].not_marked_file_id
          })
          if(res.data[i].had_marked_file_id !== null){
            await getVideo({bag_file_ids:video_params}).then(res=>{
              camera = res.results[0].camera
              this.camera = camera
            }).catch(err=>{
                console.log(err);

                this.$message({
                  showClose: true,
                  message: this.$store.getters.language === 'zh'?err.error_message_cn:err.error_message,
                  type: 'error'
                });

              })
            await get_kpi_pdf_path(res.data[i].kpi_task_id).then(res=>{
              if(process.env.VUE_APP_BASE_API == '/site1' || process.env.VUE_APP_BASE_API == '/site2'){
                lidar = process.env.VUE_APP_BASE_API+'/'+res.dut_point_cloud_video_path
              }else{
                lidar = '/'+res.dut_point_cloud_video_path
              }
            })
          }
          this.labelData.forEach(async (items,indexs) => {
            if(items.header == ''){
              if(!arg){
                if(items.type == 'button'){
                  items.list=['button']
                }else{
                  items.list.push({
                    name:`被测 ${i + 1}`
                  })
                }
              }else{
                if(items.type == 'button'){
                  items.list=['button']
                } else{
                  items.list[i]={
                    name:`被测 ${i + 1}`
                  }
                }
              }
            }else if(items.type == 'id'){
              if(!arg){
                items.list.push({
                    name:res.data[i].task_id
                  })
              }else{
                items.list[i]={
                  name:res.data[i].task_id
                }
              }
            }else if(items.type == 'Algorithm'){
              if(!arg){
                items.list.push({
                  name:res.data[i].algo_version
                })
              }else{
                items.list[i]={
                  name:res.data[i].algo_version
                }
              }
            }else if(items.type == 'frame'){
              if(!arg){
                items.list.push({
                  name:res.data[i].obj_frame_id
                })
              }else{
                let list = []
                for(let i=0;i<items.list.length;i++){
                  list.push({
                      name:res.data[i].obj_frame_id
                    })
                }
                this.$set(items,'list',list)
              }
            }else if(items.type == 'time'){
              if(!arg){
                items.list.push({
                  name:res.data[i].obj_timestamp
                })
              }else{
                items.list[i]={
                  name:res.data[i].obj_timestamp
                }
              }
            }else if(items.type == 'img'){
              if(!arg){
                items.list.push({
                  name:res.data[i].data
                })
              }else{
                items.list[i]={
                  name:res.data[i].data
                }
              }
              this.canvasProps.data = items.list
              this.canvasProps.index = i
            }else if(items.type == 'video'){
              if(!arg){
                items.list.push({
                  name:lidar
                })
              }
            }else if(items.type == 'camera'){
              items.list=['camera']
            }
          });
        }

        // res.data.forEach(async (item,index) => {
        //   let video_params = []
        //   let camera,lidar;
        //   video_params.push({
        //     had_marked_file_id:item.had_marked_file_id,
        //     not_marked_file_id:item.not_marked_file_id
        //   })
        //   if(item.had_marked_file_id !== null){
        //     await getVideo({bag_file_ids:video_params}).then(res=>{
        //       camera = res.results[0].camera
        //       this.camera = camera
        //     })
        //     await get_kpi_pdf_path(item.kpi_task_id).then(res=>{
        //       lidar = res.dut_point_cloud_video_path
        //     })
        //   }
        //   this.labelData.forEach(async (items,indexs) => {
        //     if(items.header == ''){
        //       if(!arg){
        //         if(items.type == 'button'){
        //           items.list=['button']
        //         }else{
        //           items.list.push({
        //             name:`被测 ${index + 1}`
        //           })
        //         }
        //       }else{
        //         if(items.type == 'button'){
        //           items.list=['button']
        //         } else{
        //           items.list[index]={
        //             name:`被测 ${index + 1}`
        //           }
        //         }
        //       }
        //     }else if(items.type == 'id'){
        //       if(!arg){
        //         items.list.push({
        //             name:item.kpi_task_id
        //           })
        //       }else{
        //         items.list[index]={
        //           name:item.kpi_task_id
        //         }
        //       }
        //     }else if(items.type == 'Algorithm'){
        //       if(!arg){
        //         items.list.push({
        //           name:item.algo_version
        //         })
        //       }else{
        //         items.list[index]={
        //           name:item.algo_version
        //         }
        //       }
        //     }else if(items.type == 'frame'){
        //       if(!arg){
        //         items.list.push({
        //           name:item.obj_frame_id
        //         })
        //       }else{
        //         let list = []
        //         for(let i=0;i<items.list.length;i++){
        //           list.push({
        //               name:item.obj_frame_id
        //             })
        //         }
        //         this.$set(items,'list',list)
        //       }
        //     }else if(items.type == 'time'){
        //       if(!arg){
        //         items.list.push({
        //           name:item.obj_timestamp
        //         })
        //       }else{
        //         items.list[index]={
        //           name:item.obj_timestamp
        //         }
        //       }
        //     }else if(items.type == 'img'){
        //       if(!arg){
        //         items.list.push({
        //           name:item.data
        //         })
        //       }else{
        //         items.list[index]={
        //           name:item.data
        //         }
        //       }
        //       this.canvasProps.data = items.list
        //       this.canvasProps.index = index
        //     }else if(items.type == 'video'){
        //       if(!arg){
        //         items.list.push({
        //           name:lidar
        //         })
        //       }
        //     }else if(items.type == 'camera'){
        //       items.list=['camera']
        //       // if(!arg){
        //       //   items.list.push({
        //       //     name:camera
        //       //   })
        //       // }
        //     }
        //   });
        // });
        this.obj_frame_id = this.detailsProps.obj_frame_id
        setTimeout(()=>{
          this.isRander = true
        },1000)
      }).catch(err=>{
        this.$message({
          showClose: true,
          message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          type: 'error'
        });
      })
    },
    DownLoadVideo(report_add){

        // let name = row.kpi_task_id+'.pdf'
        // let name = report_add + '.mp4'
        let name = report_add
        //let report_add = process.env.VUE_APP_BASE_API + '' + path  //拼接地址
        const a = document.createElement('a')
        // 这里是将url转成blob地址，
        fetch(report_add).then(res => res.blob()).then(blob => { // 将链接地址字符内容转变成blob地址
          a.href = URL.createObjectURL(blob)
          a.download = name || '' // 下载文件的名字
          document.body.appendChild(a)
          a.click()
        })


    },
  },
  beforeDestroy() {
    clearInterval(this.Interval)
    this.Interval = null
  }
}
</script>

<style lang="scss">
#details{
  li{
    list-style: none;
    text-align: center;
  }
  .table-ul{
    display: flex;
    border:1px solid #cccccc;
    border-bottom: none;
    box-sizing: border-box;
  }
  .table-ul:nth-last-child(1){
    border-bottom: 1px solid #cccccc;
  }
  .table-li{
    padding: 10px 10px;
    width: calc(80% / 2);
    border-left: 1px solid #cccccc;
    font-size: 12px;
  }
  .table-header{
    width:150px;
    border-left: none;
    background: rgba($color: #cccccc, $alpha: .6);
  }
  .video{
    width: 100%;
    height: 150px;
    background: #000000;
    line-height: 150px;
    text-align: center;
    color: aliceblue;
  }
  .li-button{
    padding: 10px 10px;
    display: flex;
    width: 80%;
    justify-content: center;
  }
  .li-camera{
    padding: 10px 10px;
    // display: flex;
    width: 80%;
    // height: 300px;
    // justify-content: center;
  }
}
</style>
