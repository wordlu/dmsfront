
<template>
    <div>
    <!-- 主页面显示 -->
    <el-button text @click="importTAGJson();clearInput()">
        导入场景
    </el-button>
        <el-dialog v-model="dialogVisible" v-if="dialogVisible" title="添加场景" width="80%" height="80%" :before-close="open" append-to-body destroy-on-close>
            <!-- <div @click="submitS">上传</div> -->
            
            <template #default>
                <!-- 显示内容 -->
            <div  v-if="dialogVisible">

                <el-autocomplete v-model="state" :fetch-suggestions="querySearch" :trigger-on-focus="false" clearable
                    style="width:320px" class="inline-input w-50" placeholder="搜索数据集名称" @select="handleSelect"
                    @clear="clearInput();upFile = 0;" 
                />
                <!-- 不显示区域 -->
                <span v-show="0">
                    <el-date-picker
                        v-model="startEndDate"
                        type="datetimerange"
                        style="width:373px; height: 37px; margin-left: 10px;"
                        range-separator="-"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        @change="startEndDateChange"
                        />
                        <div class="vertical"></div>
                    <!-- 筛选按钮 -->
                    <filterTagsVue 
                        ref="childRef"
                        :showFilterContent="showFilterContent" 
                        :icons="searchIcons"
                        @seticons="setIcons"
                        @setAllTags="setAllTags"
                        @reFilter="reFilter"
                        @setShowFilterContent="setShowFilterContent" />
                    <tagsVue :icons="searchIcons" @clear-tag="clearTag"/>
                </span>
                <!-- 导入json -->
                <label v-show="upFile>=1&&search.input" for="fileInput" class="custom-file-input">
                <span>选择文件上传</span>
                <input id="fileInput" type="file" @change="handleFileChange">
                </label>

                <!-- <input type="file" @change="handleFileChange" v-show="upFile>=1&&search.input"> -->
                <!-- <div>{{ fileContent }}</div> -->

                <!-- 导入显示列表 -->
                <div class="table_list">
                    <el-table :data="fileData" stripe width="100%">
                        <el-table-column   label="icon">
                            <template #default="scope">
                                <div class="scene-name">
                                    <!-- {{scope.row.iconsall?.category}} -->
                                    <span v-if="!filterTags(scope.row.class_item_name)?.pattern">
                                        <!-- <el-button type="primary" @click="openAddtagsTrip"   size="mini" plain>新增图标</el-button>  -->

                                        <el-link
                                        type="primary"
                                        @click="innerVisible = true;"
                                        >新增标签</el-link>
                                    </span>
                                    <el-tooltip class="item" v-else  :key="index" effect="dark" :content="filterTags(scope.row.class_item_name) ? filterTags(scope.row.class_item_name).name : '--'" placement="top">

                                    <span   v-if="filterTags(scope.row.class_item_name)?.sub ==='custom'">
                                        <div class="tagclass" :style="{background:filterTags(scope.row.class_item_name)?.color }">{{ scope.row.class_item_name }}</div>
                                    </span>
                                    <img v-else
                                        class="tag-icon scene-name-tag-icon"
                                        :src="`/${filterTags(scope.row.class_item_name)?.pattern}`" 
                                        alt="">
                                    </el-tooltip>
                                </div>
                            </template>
                            
                        
                        </el-table-column>

                        <el-table-column   prop="class_item_name" label="场景名称">
                        </el-table-column>
                        <el-table-column   prop="trigger_time" label="UTC触发时间">
                        </el-table-column>
                        <el-table-column   prop="startTime" label="开始时间">
                        </el-table-column>
                        <el-table-column   prop="endTime" label="结束时间">
                        </el-table-column>
                        <el-table-column
                            fixed="right"
                            label="操作"
                            width="120"
                            >
                            <template #default="scope">
                                <span>
                                <el-link
                                type="danger"
                                @click="handleDelete(scope.$index, scope.row)"
                                >删除</el-link>
                                <!-- <el-link
                                    type="primary"
                                    @click="handleEdit(scope.$index, scope.row)"
                                >编辑</el-link> -->
                                </span>
                            </template>
                        </el-table-column>
                        
                    </el-table>
                </div>
                <!-- 不要显示列表 -->
                <div class="table_list" v-show="0">
                    <dataSetTable :reList="reList" :iconsall="iconsall" :search="search" @dataset="getDataSit" @list="listFun" />
                </div>
            </div>
           
                <el-dialog
                    v-model="innerVisible"
                    width="30%"
                    title="添加标签"
                    append-to-body
                    >
                    <!--  -->
                    <el-form :model="ruleForm" :rules="rules" ref="ruleForm" size="mini" label-width="100px" class="demo-ruleForm">
                        <el-form-item label="标签名称" prop="name">
                            <el-input v-model="ruleForm.name"></el-input>
                        </el-form-item>
                        <el-form-item label="标签分类" prop="category">
                            <el-select v-model="ruleForm.category" placeholder="请选择标签分类" @change="getIcons()">
                            <el-option label="trip" value="trip"></el-option>
                            <el-option label="项目" value="项目"></el-option>
                            <el-option label="批次" value="批次"></el-option>
                            <el-option label="自定义场景" value="自定义场景"></el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="tag标签样式" prop="pattern">
                            <tags :icons="tripIcons" style="min-height: 34px;width:100%;padding-bottom:2px;margin-bottom:12px;border-bottom:1px solid #dad5d5"/>
                        </el-form-item>
                        <el-form-item label="备注" prop="notes">
                            <el-input type="textarea" v-model="ruleForm.notes"></el-input>
                        </el-form-item>
                        <el-form-item>
                            <el-button type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
                            <el-button @click="resetForm('ruleForm')">重置</el-button>
                        </el-form-item>
                        </el-form>
                    <!--  -->
                </el-dialog>
            </template>



            
            
                
            

            
            <!--  -->
            <template #footer>
                <span class="dialog-footer">
                    <!-- <el-button @click="dialogVisible = false">取消</el-button> -->
                    <!-- dialogVisible = false; -->
                    <el-button :disabled="!fileData.length" type="primary" @click="addS()">
                        添加场景
                    </el-button>

                    <!-- <el-button type="primary" @click="innerVisible = true;">
                        添加标签
                    </el-button> -->
                </span>
            </template>
        </el-dialog>
    </div>
   

  
</template>
  
<script  setup>
    import tagsNew from '@/components/tags/tagsNew.vue'
    import { ref,getCurrentInstance } from 'vue'
    import { ElMessage, ElMessageBox } from 'element-plus'

    import tagsVue from '@/components/tags/tags.vue'
    import filterTagsVue from '@/components/tags/filterTags.vue'
    import dataSetTable from '@/components/scenelib/table2.vue'
    import jsCookie from 'js-cookie'

    // const innerVisible = ref(false) //内部
   
    // const open = () => {
    //     ElMessageBox.confirm(
    //         '关闭将不保存当前内容?',
    //         '是否关闭',
    //         {
    //         confirmButtonText: '确认',
    //         cancelButtonText: '取消',
    //         type: 'warning',
    //         }
    //     )
    //         .then(() => {
    //             // ElMessage({
    //             //     type: 'success',
    //             //     message: '已关闭',
    //             // })
    //             this.dialogVisible = false
    //             alert(1)
    //         })
    //         .catch(() => {
    //             // ElMessage({
    //             //     type: 'info',
    //             //     message: '关闭已取消',
    //             // })
    //         })
    // }


    const { proxy } = getCurrentInstance()
    const search = ref({
    input:null,
    icons:[],
    startEndDate: null
    })

    const state = ref('')
    const startEndDate = ref([])
    const searchIcons = ref([])
    // const iconsall = ref([])
    const showFilterContent = ref(false)
    const reList = ref(0)

    const restaurants = ref([])

    const startEndDateChange = (value) => {
    startEndDate.value = value
    if (startEndDate.value) {
        search.value.startEndDate = [Number(value[0].getTime() + '000000'), Number(value[1].getTime() + '000000')]
    } else {
        search.value.startEndDate = null
    }
    }

    const querySearch = (queryString, cb) => {
    let params = {
        offset:0,
        limit:200,
        fuzzyMatch:[
        'name',queryString
        ],
        project: jsCookie.get('projectId'),
        "filter[created][min]": "2000-01-01 00:00:00",
    };

    proxy.$api['findAll']('datasets',params).then(res=>{
        
        console.log(params,'11');
        let data = []
        for(let i=0;i<res.data.length;i++){
        data.push({
            value:res.data[i].name,
            label:res.data[i].name,
            id:res.data[i].id
        })
        }
        restaurants.value = data
        const results = restaurants.value
        cb(results)
    })
    }

    const handleSelect = (item) => {
    console.log(item,'选择')
    search.value.input = item.id
    }

    const clearInput = ()=>{
    console.log('被清理了')
    search.value.input = null
    state.value= null
       
    }

    function setIcons(tag) {
    const icons = searchIcons.value
    const _index = icons.findIndex(i => i.name === tag.name)
    if (_index > -1) {
        icons.splice(_index, 1)
    } else {
        icons.push(tag)
    }
    searchIcons.value = icons
    search.value.icons = icons
    }



    function setShowFilterContent(bool) {
    showFilterContent.value = bool
    }

    function clearTag(name) {
    const icons = searchIcons.value
    const _index = icons.findIndex(i => i.name === name)
    icons.splice(_index, 1)
    searchIcons.value = icons
    search.value.icons = icons
    }

    function reFilter() {
    searchIcons.value = []
    search.value.icons = []
    // this.reList++
    }


    // const dialogVisible = ref(false)
    //   const visible = ref(false);
    const show = () => {
        dialogVisible.value = true;
    };
    const close = () => {
        visible.value = false;
    };
</script>


<script>
import tagsNew from '@/components/tags/tagsNew.vue'
// import addTripTags from '@/components/importTaggingTool/addTripTags.vue' ;
import tags from '@/components/importTaggingTool/tags.vue' ;


export default {
    components: {
        // tags,
        tagsNew,
        // addTripTags,
        tags
    },
    data() {
        return {
            dialogVisible:false,
            dataset:'',
            upFile:'',//是否可以上传
            allTagg:[],//全部有tag
            innerVisible:false,
            // add
            ruleForm: {
                name: '',
                category: '',
                notes: '',
                sub: 'custom',
                project:this.$route.params.id
            },
            rules: {
                name: [
                { required: true, message: '请输入标签名称', trigger: 'blur' },
                { min: 1, max: 12, message: "名称长度在1到12个字符", trigger: "change" }
                ],
                category: [
                { required: true, message: '请选择标签分类', trigger: 'change' }
                ],
                // pattern: [
                //   { required: true, message: '请选择标签样式' }
                // ],
                notes: [
                { required: true, message: '请填写备注', trigger: 'blur' }
                ]
            },
            tripIcons: [],
            // add over
            fileContent: '',
            // taggingshow: false,
            fileData: [],
            iconsall:[],
            // addTagsInnerVisibleTrip:false

        }
    },
    props: {
        // editerDailyProps:Object
        taggingshow: Boolean
    },

    methods: {
            callChildFunction() {
          // 获取子组件引用
          const childRef = this.$refs.childRef;
              // 调用子组件内部的函数
          if (childRef) {
            childRef.getIcons();
          }
        },
        open() {
        this.$confirm('是否关闭?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
        //   this.$message({
        //     type: 'success',
        //     message: '删除成功!'
        //   });
        this.dialogVisible = false
        }).catch(() => {
        //   this.$message({
        //     type: 'info',
        //     message: '已取消删除'
        //   });          
        });
      },
        importTAGJson(){
            this.fileData = []
            this.dialogVisible = true
            // console.log(search,'search');
            // search.value.input = ''
            // alert(1)

        },
        addS(){
            let isReadly = true

           let d =this.fileData.map((item,index,arr)=>{
                        item.iconsall = this.filterTags(item.class_item_name)
                        item.dataset =  this.dataset




                        if (!item.iconsall?.id) {
                            isReadly = false
                            console.log('存在没有标签的',item.iconsall?.id);
                            return
                        }else{
                            console.log('标签的',item.iconsall?.id);
                        }
                        

            })

            if (!isReadly) {
                this.$message({
                    message: `存在没有标签的场景，请创建标签或者移除场景`,
                    type: 'info'
                });
                
                return
            }
            this.fileData.map((item,index,arr)=>{
                        item.iconsall = this.filterTags(item.class_item_name)
                        // item.dataset =  this.dataset
                        let data={
                            "dataset": this.dataset,        
                            "project": item.iconsall?.project,
                            "starttime":item.nanoseconds-5000000000,  
                            "endtime":item.nanoseconds+5000000000,
                            "triggertime":item.nanoseconds,
                            "durations":'10000000000',
                            "tag": item.iconsall.id
                        }
                        console.log(item,index,arr,data,'kan');
                        // return
                        this.$api['addItem']('scenes',data).then(res=>{
                            // this.$message({
                            // message: `${item.class_item_name}场景创建成功`,
                            // type: 'success'
                            // });
                        })
                        //代码
                        // return item ;

            })
            this.$message({
                message: `场景导入中`,
                type: 'success'
            });
            this.dialogVisible = false
            this.fileData = []



            
            
        },
        
        getDataSit(search){
            console.log(search,'search');

            this.dataset = search.input
        },
        listFun(count){
            console.log('listFun',count);
            this.upFile = count
        },
        // noRepeat(arr){
        
        // var newArr = [...new Set(arr)]; //利用了Set结构不能接收重复数据的特点

        // return newArr

        // },

        handleDelete(index,data){
            console.log(index,data,'删除');
            this.fileData.splice(index,1)
            this.allTagg = []
        },
        // add
        submitForm(formName) {
        this.$refs[formName].validate((valid) => {
            if (valid) {
            console.log(this.ruleForm)
            this.$api['addItem']('tags',this.ruleForm).then(res=>{
                this.$emit('setAddTagsInnerVisible')
                this.$message({
                message: `标签 ${this.ruleForm.name} 创建成功`,
                type: 'success'
                });
                this.resetForm('ruleForm')
                this.innerVisible = false

                this.callChildFunction()//刷新tag
            })
            } else {
            console.log('error submit!!');
            return false;
            }
        });
        },
        resetForm(formName) {
        this.$refs[formName].resetFields();
        },
        // handleClose(done) {
        // this.$confirm('确认关闭？')
        //     .then(_ => {
        //     this.$emit('setAddTagsInnerVisible')
        //     })
        //     .catch(_ => {});
        // },
        getIcons(){
        // console.log("~~~~~~"+this.iconName)
        this.$api['findAll']('tags',{project:this.$route.params.id, category: this.ruleForm.category, name: this.ruleForm.category}).then(res=>{
            if (!res.data[0]?.pattern) {
                this.$message({
                message: `未配置${this.ruleForm.category}`,
                // type: 'success'
                });
                return
            }
            this.ruleForm.pattern = res.data[0]?.pattern
            this.ruleForm.color = res.data[0]?.color
            this.tripIcons = res.data
        })
        },
        // add over
        submitS(){
            let data={
                "dataset": "LDbc81f43c",        
                "project": "LD4a93a9e8",
                "starttime":'1675843503220000000',  
                "endtime":'1675843508220000000',
                "triggertime":'1675843513220000000',
                "durations":'10000000000',
                "tag": "LDee833211",
            }
            this.$api['addItem']('scenes',data).then(res=>{
                this.$message({
                message: `场景创建成功`,
                type: 'success'
                });
            })
        },
        // openAddtagsTrip(){
        //     console.log('openAddtagsTrip');
        // // const h = this.$createElement;
        // this.addTagsInnerVisibleTrip = true
        // },
        setAllTags(tags) {

            const arrayFilterHandler = {
                get(target, property) {
                    if (property === 'filter') {
                    return (callback) => {
                        return target.filter(callback);
                    };
                    }
                    return target[property];
                },
            };
            const filteredArrayProxy = new Proxy(tags, arrayFilterHandler);
            const filteredArray = filteredArrayProxy.filter(item => item.category === 'action'||'自定义场景');

            // alert('setAllTags222')
            console.log(tags,'1111111');
            // this.iconsall = tags.filter(item => ((item.category === 'action')||(item.category === '自定义场景')))
            console.log(filteredArray,'222222');
        
            this.iconsall = filteredArray
        },
        filterTagsArray(tags){

            let tagsArr = []
                let iconsall = this.iconsall;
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
            if (!tag) {
                return
            }

            
            
            // console.log(tag,'当前tag');
            let iconsall = this.iconsall;
            
            for(let j=0;j<iconsall.length;j++){
                if(iconsall[j].name == tag&&(iconsall[j].category=='action'||iconsall[j].category=='自定义场景')){
                    console.log(tag,'当前tag命中',iconsall[j]); 
                    this.allTagg.push(tag)
                    return iconsall[j]
                }
            }

        },
        // handleClose(done) {
        //     this.$confirm('确认关闭？')
        //         .then(_ => {
        //             done();
        //         })
        //         .catch(_ => { });
        // },
        // 时间格式化
        addLeadingZeros(dateString) {
            // const parts = dateString.split(/[-T:.Z]/);

            // // 补全月份和日期的前导零
            // const year = parts[0];
            // const month = parts[1].length === 1 ? `0${parts[1]}` : parts[1];
            // const day = parts[2].length === 1 ? `0${parts[2]}` : parts[2];
            // const timePart = parts[3];

            // // 组合成新的字符串
            // const formattedDateString = `${year}-${month}-${day}T${timePart}Z`;
            // return formattedDateString;
            const parts = dateString.split(/[-T:.Z]/);
            const year = parts[0];
            const month = String(parts[1]).padStart(2, '0');
            const day = String(parts[2]).padStart(2, '0');
            const hours = String(parts[3]).padStart(2, '0');
            const minutes = String(parts[4]).padStart(2, '0');
            const seconds = String(parts[5]).padStart(2, '0');
            const milliseconds = parts[6].padEnd(3, '0');

            return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${milliseconds}Z`;
        },
        // 时间转换
        parseTaggingToolFile(fileContent) {
            console.log('Load taggingTool file start!');
            const sceneList = [];
            const jsonData = JSON.parse(fileContent);

            jsonData.scenes.forEach((scene) => {
                const params = scene.params || {};
                const updateAttr = params.update_attr || {};

                if (params.type === 'environmentTags') {
                    console.log('environmentTags拆分');
                    const updateAttrs = updateAttr.environment || [];
                    sceneList.push(...updateAttrs);
                } else {
                    if (params.Tag_type === 'double' && params.active_Status === 'end') {

    console.log(`Ignore 'Tag_type==double && active_Status=end' params.index:${params.index}`);
    console.log('不加入');
    return;
                    }
                    console.log('非environment加入');
                    sceneList.push(updateAttr);

                }
            });

            console.log(`Load taggingTool file end! Total items:${sceneList.length}\n`);
            // 
            const simplifiedData = sceneList.map(item => {


                // const formattedDateString = 
                // console.log(formattedDateString);



                item.trigger_time_utc = this.addLeadingZeros(item.trigger_time_utc);

                // const iso8601String = "2023-02-08T08:05:08.220Z";
                const timestamp = new Date(item.trigger_time_utc).getTime(); // 获取时间戳，单位毫秒

                const nanoseconds = timestamp * 1000000; // 转换为纳秒
                item.nanoseconds = nanoseconds

                

                // var timestamp = 1629876543;

                item.startTime = this.timeFormatYMD(timestamp-5000)
                item.endTime = this.timeFormatYMD(timestamp+5000)

                


                // dateObject+='' // 此时 dateObject 包含了解析后的日期
                // dateObject*= 1e6

                // 将日期对象转换为纳秒
                // const timeInNanoseconds = dateObject.getTime() * 1e6; // 1 秒 = 1e9 纳秒，getTime() 返回毫秒
                // item.trigger_time_utc = timeInNanoseconds


                // 现在 timeInNanoseconds 包含了时间戳的纳秒表示
                const { className, class_item_ID, class_item_en_name, ...rest } = item; // 使用解构来删除 属性

                let dateObject

                // if ( item.trigger_time_utc) {
                //     dateObject = new Date();
                //     // new Date().getTime()
                // }else{
                //     alert('没有时间')
                // }
                // console.log(item.trigger_time_utc,dateObject);

                // trigger_time

                return rest;
            });
            // 
            return simplifiedData;
        },
        // json处理
        handleFileChange(event) {
            this.fileData = []
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();

                reader.onload = (event) => {
                    console.log(JSON.parse(event.target.result));
                    // this.fileContent = event.target.result;
                    console.log(this.parseTaggingToolFile(event.target.result));
                    // let res =  this.parseTaggingToolFile(event.target.result)
                    // this.fileData = JSON.parse(JSON.stringify(res)) 
                    let data = this.parseTaggingToolFile(event.target.result)

                    this.fileData =  data.map((item,index,arr)=>{
                        item.iconsall = this.filterTags(item.class_item_name)
                        item.dataset =  this.dataset
                        console.log(item,'item111');
                        //代码
                        return item ;
                    })
                    console.log(this.fileData,'this.fileData');


                    // this.fileData = this.parseTaggingToolFile(event.target.result)



                };

                reader.readAsText(file);
            }
        },
        timeFormatYMD(timestamp){
             // 创建一个新的Date对象，传入时间戳
             var date = new Date(timestamp);

            // 获取年、月、日、时、分、秒
            var year = date.getFullYear();
            var month = ("0" + (date.getMonth() + 1)).slice(-2);
            var day = ("0" + date.getDate()).slice(-2);
            var hour = ("0" + date.getHours()).slice(-2);
            var minute = ("0" + date.getMinutes()).slice(-2);
            var second = ("0" + date.getSeconds()).slice(-2);

            // 拼接成所需格式
            var formattedDate = year + "-" + month + "-" + day + " " + hour + ":" + minute + ":" + second;
            return formattedDate
        }
    }
};
</script>

<style scoped>

</style>
<style scoped>
.dialog-footer button:first-child {
    margin-right: 10px;
}
.tagclass{
    height: 40px;
    min-height: 40px;
    line-height: 40px;
    border-radius: 5px;
    min-width: 32px;
    height: 100%;
    display: flex;
    padding-left: 4px;
    padding-right: 4px;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 500;
    color: #ffffff;
}
</style>

<style lang="scss">
.tags{
  display: flex;
  // justify-content: center;
  // align-items: center;
  flex-wrap: wrap;
  .icon-item{
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-left: 4px;
    cursor:pointer;
    height: 32px;
    margin-bottom: 1.5px;
    .icon-item-Clearday{
      // padding: 0px 6px;
      height: 32px;
      display: flex;
      align-items: center;
    }
    .clearTag{
      width: 24px;
      position: relative;
      .dataSetListClear{
        position: absolute;
        right: 6px;
        top: 50%;
        margin-top: -8px;
      }
    }
  }
  .icon-item-show{
    border-radius: 8px 24px 24px 8px;
  }
}

  .scene-name {
    display: flex; 
    align-items: center;

    .scene-name-tag-icon {
      width: 24px; 
      height: 24px; 
      margin-right: 10px;
    }

  .dropdown{
    height: 100%;
    display: flex;
    align-items: center;
  }
  .el-table__header-wrapper{
    display: none;
  }
  .paging{
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .tag {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    background-color: green;
  }
  .tag-icon {
    width: 40px;
    height: 40px;
    display: block;
  }
}

.el-message-box{
  width: 480px;
  height: 200px;
  font-size: 14px;
  box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.08);
  border-radius: 12px!important;
  .el-message-box__title{
    font-family: 'Noto Sans SC';
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    line-height: 28px;
    color: #313235;
  }
  .el-message-box__btns{
    padding-top: 16px;
    .el-button--primary{
      background-color: #FF7900!important;
      border-color: #FF7900!important;
      color: #ffffff!important;
    }
    .el-button{
      background: #F3F4F7;
      color: #2D2F39;
    }
    .el-button:hover{
      color: #2D2F39;
      border-color: #DCDFE6;
    }
    .el-button--primary:hover{
      color: #ffffff;
    }
  }
}
</style>

<style>
.dataSet_table .el-table .cell{
  font-family: 'Noto Sans SC';
  font-size: 14px;
  line-height: 44px;
  color: #2D2F39;
}
</style>

<style lang="scss">
#addTags{
  .el-form-item__content{
    .el-button--primary{
      background-color:#FF7900;
      border-color: #FF7900;
    }
  }
  .el-dialog{
    border-radius: 12px;
  }
}
.custom-file-input {
  display: inline-block;
  border: 1px solid #ccc;
  padding: 6px 12px;
  cursor: pointer;
  background-color: #f9f9f9;
  border-radius: 4px;
}

/* 隐藏原始 input */
.custom-file-input input[type="file"] {
  display: none;
}
</style>
  