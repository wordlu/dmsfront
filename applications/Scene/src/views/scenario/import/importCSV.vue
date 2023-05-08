<template>
  <div id="importCSV">
    <!--  :before-close="handleClose" -->
    <el-dialog
      :title="$t('sceanrioBank.ExportingCSV')"
      :visible.sync="ImportCSVPorps.dialogVisible"
      width="560px">
      <div>
        <div class="fileRadioItem">
          <!-- 默认地址： -->
          <el-radio v-model="radio" label="1">{{$t('sceanrioBank.DefaultDir')}}：</el-radio>
          <!-- <el-input size="mini" v-model="input" :placeholder="$store.getters.language === 'zh'?'请输入内容':'Please enter the content'"></el-input> -->
          {{default_path}}
        </div>

        <div class="fileRadioItem">
          <!-- 目标目录地址 -->
          <el-radio v-model="radio" label="2" @change="disable_ganzhi">{{$t('sceanrioBank.TargetDir')}}</el-radio>
          <el-input  size="mini" v-model="export_path" :disabled="radio == '1'?true:false" ></el-input>
        </div>
        <!-- 标记训练集 测试集 测讯隐藏 -->
        <div class="fileRadioItem" v-show="cexunvisible">
          <!-- 请选择集合的用途 -->
          <div>{{$t('sceanrioBank.Purpose_of_the_collection')}}：  </div>
          <el-select v-model="purpose" >
            <el-option
              v-for="item in tagging"
              :key="item.type"
              :label="$store.getters.language == 'zh'?item.name:item.type"
              :value="item.type">
            </el-option>
          </el-select>
        </div>

        <!-- 测讯隐藏 -->
        <!-- 多选 1.场景26秒切分 更改为  不同场景类型的预定义规则切成小包 2.注册感知集合 3、注册标注平台  -->
        <el-checkbox-group v-show="cexunvisible" v-model="ItemCheckList"  @change="handleCheckedItemChange">
          <el-checkbox label="is_splited">
            <div class="fileRadioItem">
              <!-- 一个场景内每26秒切割1段 -->
              {{this.$store.getters.language === 'zh'?'不同场景类型的预定义规则切成小包':'The predefined rules of different scenarios are cut into small packages'}}
            </div>
          </el-checkbox>
          <br/>

          <el-checkbox label="perception_set_name"  :disabled="radio == '2'?true:false">
            <div class="fileRadioItem">
              {{this.$store.getters.language === 'zh'?'同时注册到感知集合':'register perception set'}}
              <!-- 同时注册到感知集合 -->
            <el-input size="mini" v-model="perception_set_name" maxlength="40" show-word-limit ></el-input>
            </div>

          </el-checkbox>
          <el-checkbox label="mark_tags">
            <div class="fileRadioItem">
              <!-- 同时注册到标注平台 -->
              {{this.$store.getters.language === 'zh'?'同时注册到标注平台':'register annotation platform'}}
              <!--  -->
            <el-input size="mini" v-model="(mark_tags_name)"  :disabled="true"></el-input><el-button size="mini"  type="primary" @click="openLabelDialog()">
              <!-- 选择 -->
              {{this.$store.getters.language === 'zh'?'选择':'select'}}
            </el-button>
            </div>
          </el-checkbox>
        </el-checkbox-group>

      </div>
      <span slot="footer" class="dialog-footer">
        <el-button size="mini" type="danger" @click="ImportCSVPorps.dialogVisible = false">{{$t('sceanrioBank.cancel')}}</el-button>
        <el-button size="mini" type="success"  @click="open">{{$t('sceanrioBank.confirm')}}</el-button>
      </span>
    </el-dialog>

    <!-- 选择标注内容 -->
    <el-dialog
      :title="$t('sceanrioBank.tips')"
      :visible.sync="labelDialogVisible"
      width="400px">
        <!-- 多选 -->
        <el-checkbox-group v-model="labelcheckList" @change="handleCheckedLabelChange">
          <div >
            <el-checkbox class="fileRadioItem"  v-for="(item,index) in labelData" :key="index" :label="$store.getters.language === 'zh'?item.name:item.code_name"></el-checkbox>
          </div>

        </el-checkbox-group>
      <span slot="footer" class="dialog-footer">
        <el-button @click="labelDialogVisible = false">
          <!-- 取消 -->
          {{$t('table.cancel')}}
        </el-button>
        <el-button type="primary" @click="checkedLabel()">
          <!-- 确认 -->
          {{$t('table.confirm')}}
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getFIledefPath , exportCSV,label_content } from '@/api/scenario'
import Cookies from 'js-cookie'
export default {
  props:{
    ImportCSVPorps:{
      type:Object
    }
  },
  data(){
    return{
      cexunvisible:false,
      radio: '1',
      export_path:'',
      default_path:'',
      ItemCheckList: [],
      perception_set_name:undefined,//注册感知集合输入内容
      mark_tags:'', //标注平台选择内容 数组包裹对象
      mark_tags_name:'',//标注平台选择内容 数组
      labelDialogVisible:false,//选择标注 显示隐藏
      labelData:[],//选择标注内容列表
      labelcheckList:[],//选中的标签
      // 标记训练集测试件
      tagging:[
        {
          name:'测试集',
          type:'test'
        },
        {
          name:'训练集',
          type:'train'
        }
      ],
      purpose:'train',//purpose 选中的集合性质



    }
  },
  created(){
    // let WEB_CONFIGURE = JSON.parse(Cookies.get('WEB_CONFIGURE'))
    // this.cexunvisible = WEB_CONFIGURE.configurePermissions.functions[3].visible;
    let WEB_CONFIGURE = this.$CommandInfoIsVisible
    WEB_CONFIGURE.forEach(item=>{
        if(item.component==='Scenario_Export_OpenX'&& item.visible == 1){
          this.cexunvisible = true
        }

    })


    if (!this.ImportCSVPorps.scene_ids.length) {
      let trips
      if (this.$store.getters.language === 'zh') {
        trips = '未勾选导出的场景的id,将导出所有场景数据'
      }else{
        trips = 'If you do not select the id of the scenario to be exported, all scenario data will be exported'
      }
        this.$message({

          message: trips,
          // type: 'warning'
        });
        // this.ImportCSVPorps.dialogVisible = false

    }




    getFIledefPath({id:this.ImportCSVPorps.group_id,type:'csv'}).then(res=>{
      console.log(res)
      this.default_path = res.results
      this.export_path = res.results //方便使用复制

    }).catch(err=>{
      console.log(err)
    })


  },
  methods: {
    disable_ganzhi(){
      // 隐藏测讯
      if (this.cexunvisible) {
        let trips
        if (this.$store.getters.language === 'zh') {
          trips = '自定义目录无法注册感知集合'
        }else{
          trips = 'Custom directories cannot register aware collections'
        }
        this.$message(trips);
      }


      if(this.ItemCheckList.includes('perception_set_name')&&this.radio=='2'){
        this.ItemCheckList.map((val,i)=>{
          if (val =='perception_set_name') {
            this.ItemCheckList.splice(i,1)
          }
        })
      }

    },
    open() {
      if (!this.ImportCSVPorps.scene_ids.length) {
        let trips
        if (this.$store.getters.language === 'zh') {
          trips = '未勾选场景id,此操作将导出所有场景'
        }else{
          trips = 'If scenario id is not selected, this operation will export all scenarios. Do you want to continue?'
        }

        this.$confirm(trips, this.$t('sceanrioBank.tips'), {
          confirmButtonText: this.$t('table.confirm'),
          cancelButtonText: this.$t('table.cancel'),
          type: 'success'
        }).then(() => {
          this.ImportCSV()
        }).catch(() => {
          let trips
          if (this.$store.getters.language === 'zh') {
            trips = '已取消导出'
          }else{
            trips = 'The export has been cancelled.'
          }
          this.$message({
            type: 'info',
            message:trips
          });
        });

      }else{
        this.ImportCSV()
      }


      },
    // 导出场景数据 （CSV）
    ImportCSV(){

      // 禁止同时选中自定义和 注册感知集合
      // if(this.ItemCheckList.includes('perception_set_name')&&this.radio=='2') {
      //   this.$message({
      //     message: '用户目录不在系统可控范围内，无法注册到感知集合，请使用系统默认目录',
      //     type: 'warning'
      //   });
      //   return
      // }

      //
      // if (!this.ImportCSVPorps.scene_ids.length) {
      //   this.$message({
      //     message: '已选择全部场景数据导出',
      //     type: 'success'
      //   });

      // }

      if (!this.purpose) {
        let trips
        if (this.$store.getters.language === 'zh') {
          trips = '集合性质为必选！'
        }else{
          trips = 'Set properties are required!'
        }

        this.$message({
          message:trips,
          type: 'warning'
        });
        return
      }

      if (this.radio=='2'&&!this.export_path) {
        let trips
        if (this.$store.getters.language === 'zh') {
          trips = '请输入导出地址'
        }else{
          trips = 'Please enter the export address'
        }
        this.$message({
          message:trips,
          type: 'warning'
        });
        return
      }


       // perception_set_name:this.ItemCheckList.includes('perception_set_name')?this.perception_set_name:undefined,//同时注册到感知集合
        // mark_tags:this.ItemCheckList.includes('mark_tags')?JSON.stringify(this.mark_tags):undefined,//同时注册到标注平台
      // 勾选感知
      if(this.ItemCheckList.includes('perception_set_name')&&!this.perception_set_name) {
        let trips
        if (this.$store.getters.language === 'zh') {
          trips = '请输入感知集合名称'
        }else{
          trips = 'Please enter the awareness set name'
        }
        this.$message({
          message:trips,
          type: 'warning'
        });
        return
      }
      // 标注平台
      if(this.ItemCheckList.includes('mark_tags')&&!this.mark_tags.length) {
        let trips
        if (this.$store.getters.language === 'zh') {
          trips = '请选择标注'
        }else{
          trips = 'Please select annotation'
        }
        this.$message({
          message:trips,
          type: 'warning'
        });
        return
      }




      exportCSV({
        group_id:this.ImportCSVPorps.group_id,
        export_path:this.radio=='1'?this.default_path:this.export_path,
        scene_ids:JSON.stringify(this.ImportCSVPorps.scene_ids)  ,
        is_splited:this.ItemCheckList.includes('is_splited')?true:false,// 一个场景内每40秒切割1段
        perception_set_name:this.ItemCheckList.includes('perception_set_name')?this.perception_set_name:undefined,//同时注册到感知集合
        mark_tags:this.ItemCheckList.includes('mark_tags')?JSON.stringify(this.mark_tags):undefined,//同时注册到标注平台
        // mark_tags:this.ItemCheckList.includes('mark_tags')?this.mark_tags:undefined,//同时注册到标注平台
        purpose:this.purpose,//选择训练集、测试集
      }).then(res=>{
        // console.log(res);
        this.ImportCSVPorps.dialogVisible = false
        this.$message({
          message:this.$store.getters.language === 'zh'?(res.results_cn||res.results):res.results ,
          type: 'success'
        });
        // 2022.10。27浩东增加切包错误 warnings message

        if (res.warnings) {
          this.$message({
            // message: res.warnings,
            message: this.$store.getters.language === 'zh'?(res.warnings_cn||res.warnings):res.warnings,
            type: 'warning',
            offset:60
          });
        }

      }).catch(err=>{
        if(err&&err.error_message){
          this.$message({
          // message: this.$store.getters.language === 'zh'? (err.error_message_cn|| err.error_message):err.error_message,
          message:this.$store.getters.language === 'zh'?(err.error_message_cn||err.error_message):err.error_message ,
          type: 'warning'
        });
        }

      })
    },
    // 获取所有的标注内容,编辑集合的下拉框使用
    getLabelData(){
      label_content().then(res=>{
        this.labelData = res.results
        console.log(res,'获取标注内容');

      }).catch(err=>{

      })
    },
    // 关闭csv dialog
    handleClose(done) {
      let trips
        if (this.$store.getters.language === 'zh') {
          trips = '确认关闭？'
        }else{
          trips = 'Confirm shutdown?'
        }

      this.$confirm(trips)
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    // 打开标注dialog
    openLabelDialog(){
      console.log('打开');
      //获取label
      this.getLabelData()
      this.labelDialogVisible = true
    },
    // 选择标注数据
    checkedLabel(){
      this.labelDialogVisible = false
      // console.log('qued 选择标注数据');
    },
    // 选中标签数据
    handleCheckedLabelChange(value2) {
      console.log(value2,'选中');
      this.mark_tags_name=value2.toString()
      this.mark_tags=[]
      this.labelData.map(x => {
        if (value2.includes(x.name)||value2.includes(x.code_name)) {
          this.mark_tags.push(x)
          // return x
        }
      })

    },
    handleCheckedItemChange(value) {
      console.log(value,'选中Item');
      // this.mark_tags = value2.toString()
    },
  }
}
</script>

<style lang="scss">
#importCSV{
  .fileRadioItem{
    display: flex;
    padding: 5px;
    align-items: center;
    el-input{
      margin-left:10px;
    }
    // margin:10px;
    // height: 30px;
    .el-radio{
      margin: 0;
      width: 130px;
    }
  }
}

// html  #importCSV #inputfile  .el-input {
//     width: 200x;
// }
html #importCSV  .el-input {
    min-width: 280px;
}

</style>
