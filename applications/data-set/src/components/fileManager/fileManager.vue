<template>
  <div>
    <el-dialog
      id="fileManager"
      title="文件管理器"
      :visible.sync="fileManagerProps.dialogVisible"
      width="1000px"
      v-dialogDrag
      :before-close="handleClose"
      append-to-body>
      <span class="fileManager-container">
        <div class="file-top">
          <!-- <div class="file-btn">
            <button>back</button>
          </div> -->

          <div class="file-path">
            <span class="el-icon-share" style="margin-right: 4px;font-size: 12px;margin-right: 8px;"></span>
            <span class="file-path-prefix">
              <span class="file-path-prefix-item">
                s3-存储1
                <svg-icon icon-class="dataSetlistRight" class="dataSetlistRight" style="width:10px;height:10px;margin:0 8px;"/>
              </span>
              <span class="file-path-prefix-item">
                场景挖掘 2023-6-23
                <svg-icon icon-class="dataSetlistRight" class="dataSetlistRight" style="width:10px;height:10px;margin:0 8px;"/>
              </span>
              <span class="file-path-prefix-item">
                天气场景
              </span>
            </span>
          </div>

          <div class="file-search">
            <el-input
              size="small"
              placeholder="在天气场景搜索"
              prefix-icon="el-icon-search"
              v-model="input2">
            </el-input>
          </div>
        </div>
        <div class="file-container">
          <div class="file-list-title">
            <div class="name">
              名称
            </div>
            <div class="size">
              大小
            </div>
            <div class="type">
              类型
            </div>
            <div class="create-time">
              创建时间
            </div>
          </div>
          <div class="file-list">
            
            <div class="file-list-item" v-for="(item,index) in fileList" :key="index">
              <img style="width: 15px;height: 15px;" :src="require('@/assets/dir.png')" alt="" v-if="item.type == 'dir'">
              <img style="width: 15px;height: 15px;" :src="require('@/assets/file.png')" alt="" v-else>
              <div class="name">
                {{ item.name }}
              </div>
              <div class="size">
                {{ byteToTB(item.size) }}
              </div>
              <div class="type">
                {{ item.type_name }}
              </div>
              <div class="create-time">
                {{ item.dateTime }}
              </div>
            </div>
          </div>
        </div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" @click="fileManagerProps.dialogVisible = false">取 消</el-button>
        <el-button size="mini" type="primary" @click="fileManagerProps.dialogVisible = false">确 认 选 择</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>

export default {
  props:{
    fileManagerProps:{
      type:Object
    }
  },
  data() {
    return {
      fileList:[
        {
          type:'dir',
          name:'a-cut-in',
          size:25400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'a-cut-out',
          size:125400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'b-cut-in',
          size:225400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'b-cut-out',
          size:65400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'c-cut-in',
          size:88400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'c-cut-out',
          size:999400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'d-cut-in',
          size:456780,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'d-cut-out',
          size:22345678,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'e-cut-in',
          size:42345678,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'e-cut-out',
          size:5647890,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'f-cut-in',
          size:9638527,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'dir',
          name:'f-cut-out',
          size:666666,
          dateTime:'2023-6-23 16:25:33',
          type_name:'文件夹'
        },
        {
          type:'file',
          name:'cut-in.svg',
          size:25400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'svg文件'
        },
        {
          type:'file',
          name:'cut-out.svg',
          size:25400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'svg文件'
        },
        {
          type:'file',
          name:'cut-in2.svg',
          size:25400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'svg文件'
        },
        {
          type:'file',
          name:'cut-out2.svg',
          size:25400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'svg文件'
        },
        {
          type:'file',
          name:'cut-in3.svg',
          size:25400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'svg文件'
        },
        {
          type:'file',
          name:'cut-out3.svg',
          size:25400,
          dateTime:'2023-6-23 16:25:33',
          type_name:'svg文件'
        }
      ]
    };
  },
  created(){
    
  },
  methods: {
    handleClose(){
      this.fileManagerProps.dialogVisible = false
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
                    return tb.toFixed(1) + 'TB'
                  }else{
                    return gb = gb.toFixed(1)+'GB'
                  }
              }else{
                  return mb = mb.toFixed(1)+'MB'
              }
          }else{
              return kb = kb.toFixed(1)+'KB'
          }
      }else{
          return '0KB'
      }
    },
  }
}
</script>

<style lang="scss">
#fileManager{
  .el-dialog__body{
    .el-button--primary{
      color:#FF7900;
      border-color: #FF7900;
      background: #ffffff;
    }
    .el-button--primary:hover{
      background-color: rgba($color: #FF7900, $alpha: .1);
    }
  }
  .el-dialog__title{
    font-family: 'PingFang SC';
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    color: #313235;
  }

  .el-dialog__footer{
    .el-button--primary{
      background-color:#FF7900;
      border-color: #FF7900;
    }
  }
  .el-dialog{
    border-radius: 12px;
  }
  .fileManager-container{
    width: 100%;
    .file-top{
      display: flex;
      .file-path{
        flex: 1;
        display: flex;
        align-items: center;
        padding: 0 8px;
        border: 1px solid rgba($color: #313235, $alpha: .3);
        //styleName: General/text-md/CN-Regular;
        font-family: PingFang SC;
        font-size: 12px;
        font-weight: 400;
        border-radius: 8px;
        .file-path-prefix{
          display: flex;
          .file-path-prefix-item{
            padding: 8px 0;
            display: flex;
            align-items: center;
            cursor: pointer;
          }

          .file-path-prefix-item:hover{
            background: rgba($color: #4e4e4d, $alpha: .1);
          }
        }
      }
      .file-search{
        margin-left: 15px;
        .el-input__inner {
          border: 1px solid rgba($color: #313235, $alpha: .3);
          border-radius: 8px!important;
        }
        .el-input__inner::placeholder{
          font-size: 12px;
          color: #606266;
        }
        .el-icon-search{
          color: #606266;
        }
      }
    }

    .file-container{
      width: 100%;
      
      padding: 8px;
      .file-list-title{
        display: flex;
        padding: 16px 0;
        font-weight: 800;
        font-size: 14px;
        .name{
          flex: 1;
        }
        .size{
          width: 150px;
        }
        .type{
          width: 150px;
        }
        .create-time{
          width: 250px;
        }
        div:not(.name){
          border-left: 1px solid rgba($color: #313235, $alpha: .3);
          padding-left: 8px;
        }
      }
      .file-list{
        width: 100%;
        height: 400px;
        overflow: auto;
        
        .file-list-item{
          height: 30px;
          padding: 4px;
          display: flex;
          align-items: center;
          cursor: pointer;
          border-radius: 4px;
          img{
            margin-right: 8px;
          }
          .name{
            flex: 1;
          }
          .size{
            width: 150px;
          }
          .type{
            width: 150px;
          }
          .create-time{
            width: 250px;
          }
          div:not(.name){
            padding-left: 14px;
          }
        }
        .file-list-item:hover{
          background: rgba($color: #313235, $alpha: .1);
        }
      }
    }
  }
}
</style>
