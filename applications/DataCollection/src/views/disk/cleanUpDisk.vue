<template>
    <div id="cleanUpDisk">
        <el-card class="box-card" style="margin-top:10px">
            <div slot="header" class="clearfix">
                <!-- 清理磁盘 -->
                <span>{{$t('new.clean')}}</span>
            </div>
            <div>
                <div class="clear_selectItem">
                    <label>{{$t('new.date')}}：</label>
                    <el-radio-group v-model="tabPosition" style="margin-bottom: 30px;">
                        <el-radio-button label="month">{{$t('new.Within_one_month')}}</el-radio-button>
                        <el-radio-button label="quarter">{{$t('new.Within_one_quarter')}}</el-radio-button>
                        <el-radio-button label="halfAyear">{{$t('new.Within_half_a_year')}}</el-radio-button>
                        <el-radio-button label="all">{{$t('new.all')}}</el-radio-button>
                    </el-radio-group>
                </div>
                <div class="clear_selectItem">
                    <label>{{$t('new.Use_frequency_is_less_than')}}</label>
                    <el-input-number v-model="formInline.access_count" @change="handleChange" style="margin:0 10px" :min="0" size="mini"></el-input-number>
                    {{$t('new.times')}}
                </div>
                <div class="clear_selectItem">
                    <el-button size="mini" @click="queryList">{{$t('new.query')}}</el-button>
                    <el-button size="mini" type="danger" @click="deleteRows">{{$t('new.Delete_online_storage_file')}}</el-button>
                    <el-button size="mini" type="danger" @click="deletePreprocessingResults" v-if="$route.params.id == 'PRE_PROCESS'">{{$t('new.Delete_preprocessing_results')}}</el-button>
                </div>
                <el-table
                    :data="tableData"
                    style="width: 100%"
                    row-key="id"
                    :span-method="arraySpanMethod"
                    :row-class-name="tableRowClassName"
                    border
                    lazy
                    :load="load"
                    :height="tableHeight"
                    :cell-style="styleBack"
                    @selection-change="handleSelectionChange"
                    :tree-props="{children: 'children', hasChildren: 'hasChildren'}">
                    <el-table-column
                    type="selection"
                    :selectable="selectable"
                    width="55">
                    </el-table-column>
                    <el-table-column
                    label="Trip ID"
                    width="100">
                    <template slot-scope="scope">
                        <el-button type="text" @click="$router.push({name:'collectionTrip_info',params:{id:scope.row.trip_id}})" size="mini">{{scope.row.trip_id}}</el-button>
                    </template>
                    </el-table-column>
                    <el-table-column
                    prop="file_count"
                    width="600"
                    :label="$t('taskmanagementList.Filepath')">
                    <template slot-scope="scope">
                        <span v-if="!scope.row.file_id">
                            {{scope.row.trip_name}}，{{scope.row.file_count}} {{$t('new.Files')}}，{{byteToTB(scope.row.sum_size)}}
                        </span>
                        <span>
                            {{scope.row.datauri}}
                        </span>
                    </template>
                    </el-table-column>
                    <el-table-column
                    :label="$t('new.Sensor_Type')">
                    <template slot-scope="scope">
                        {{scope.row.sensor_type}}
                    </template>
                    </el-table-column>
                    <el-table-column
                    :label="$t('new.fileSize')">
                    <template slot-scope="scope">
                        {{byteToTB(scope.row.filesize)}}
                    </template>
                    </el-table-column>
                    <el-table-column
                    :label="$t('new.access_count')">
                    <template slot-scope="scope">
                        {{scope.row.access_count}} {{$t('new.times')}}
                    </template>
                    </el-table-column>
                    <el-table-column
                    :label="$t('new.upload_time')">
                    <template slot-scope="scope">
                        {{scope.row.upload_time}}
                    </template>
                    </el-table-column>
                </el-table>
                <el-pagination
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
                :current-page="currentPage"
                :page-sizes="[50]"
                :page-size="formInline.limit"
                layout="total, sizes, prev, pager, next, jumper"
                :total="total">
                </el-pagination>
            </div>
        </el-card>
    </div>
</template>

<script>
import { disk_file_info , disk_space_info , delete_rows , delete_preprocessing_results } from '@/api/disk'
export default {
    data(){
        return{
            tabPosition: 'month',
            num:1,
            formInline:{
                limit:50,
                offset:0,
                data_source_system:this.$route.params.id,
                access_count:10
            },
            currentPage:1,
            total:0,
            tableData:[],
            multipleSelection: [],
            tableHeight:99.7 * 12,
        }
    },
    created(){
        this.getDay()
    },
    watch:{
        tabPosition(newVal,oldVal){
            this.$notify({
            title: this.$t('sceanrioBank.success'),
            message: `${this.$t('new.filter')} ${
							newVal == 'month'?'1月内':
							newVal == 'quarter'?'1季内':
							newVal == 'halfAyear'?'半年内':
							newVal == 'all'?'全部':''
            } ${this.$t('sceanrioBank.success')}`,
            type: 'success'
            });
            this.formInline.limit = 10
            this.formInline.offset = 0
            this.getDay()
        }
    },
    methods:{
        deletePreprocessingResults(){
					if(this.multipleSelection.length !== 0){
						this.$confirm(this.$t('new.Are_you_sure_to_delete'), this.$t('new.Warning'), {
							confirmButtonText: this.$t('new.confirm'),
							cancelButtonText: this.$t('new.Cancel'),
							type: 'warning'
						}).then(() => {
							let tripIds = []
							this.multipleSelection.forEach((item,index)=>{
								tripIds.push(item.trip_id)
							})
							delete_preprocessing_results(tripIds).then(res=>{
								this.$message({
									type: 'success',
									message: this.$t('new.Deletionsucceeded')
								});
							}).catch(err=>{
								this.$message({
									type: 'warning',
									message:  err.error_message == 'no delete permission'?this.$t('new.no_delete_permission_2'):err.error_message
								});
							})
						}).catch(() => {
							this.$message({
								type: 'info',
								message: this.$t('new.undelete')
							});          
						});
					}else{
						this.$confirm(this.$t('new.You_have_not_selected_the_trip_to_delete'), this.$t('new.Tips'), {
							confirmButtonText: this.$t('table.confirm'),
							type: 'warning',
							showCancelButton:false
						})
					}
        },
        queryList(){
					this.formInline.limit = 10
					this.formInline.offset = 0
					this.getDay()
        },
        handleChange(){
					this.formInline.limit = 10
					this.formInline.offset = 0
					this.getDay()
        },
        styleBack({ row, column, rowIndex, columnIndex }) {
					if (!row.file_id) {
						return { backgroundColor: "#f0f9eb" };
					}else{
						return { backgroundColor: "#f4f4f5" };
					}
        },
        tableRowClassName({row, rowIndex}){
            if (row.file_id) {
                return 'file-row';
            }
            return '';
        },
        getList(){
            delete this.formInline.trip_id;
            this.tableData = []
            disk_space_info(this.formInline).then(res=>{
                let id = 1
                res.results.forEach(item => {
                    item.hasChildren = true
                    item.children = []
                    item.id = id++
                    item.node = 1
                });
                this.tableData = res.results
                this.total = res.total
                this.$forceUpdate()
            }).catch(err=>{
                console.log(err,'err')
            })
        },
        deleteRows(){
            if(this.multipleSelection.length !==0){
                this.$confirm(this.$t('new.deleteTirpMessage'), this.$t('new.Tips'), {
                confirmButtonText: this.$t('table.confirm'),
                cancelButtonText: this.$t('table.cancel'),
                type: 'warning'
                }).then(() => {
                    let params = this.formInline
                    let tripIds = []
                    let data_ids = []
                    this.multipleSelection.forEach((item,index)=>{
                        if(!item.file_id){
                            tripIds.push(item.trip_id)
                        }else{
                            data_ids.push(item.file_id)
                        }
                    })
                    params.trip_ids = tripIds
                    params.data_ids = data_ids
                    delete_rows(params).then(res=>{
                        this.multipleSelection = []
                        this.$notify({
                        title: this.$t('sceanrioBank.success'),
                        message: this.$t('new.Deletionsucceeded'),
                        type: 'success'
                        });
                        this.getDay()
                    }).catch(err=>{
                        this.$notify({
                        title: this.$t('cutIn.warning'),
                        message: this.$t('new.Delete_failed'),
                        type: 'warning'
                        });
                    })
                }).catch(() => {
                    this.$message({
                        type: 'info',
                        message: this.$t('new.undelete')
                    });
                });

            }else{
                this.$confirm(this.$t('new.You_have_not_selected_the_trip_to_delete'), this.$t('new.Tips'), {
                confirmButtonText: this.$t('table.confirm'),
                type: 'warning',
                showCancelButton:false
                })
            }
        },
        load(tree, treeNode, resolve) {
            this.formInline.trip_id = tree.trip_id
            let options = JSON.parse(JSON.stringify(this.formInline))
            options.limit = 0
            disk_file_info(options).then(res=>{
                let id = tree.id
                let arg = []
                res.results.forEach((item)=>{
                    item.id = id + "-"+ (id++) + tree.trip_name + item.file_id
                    arg.push(item)
                })
                resolve(arg)
            }).catch(err=>{
                console.log(err,'err')
            })
        },
        arraySpanMethod({ row, column, rowIndex, columnIndex }) {
            if (columnIndex === 2) {
                if(row.hasChildren){
                return [1, 5];
                }
            }
        },
        getDay(){
            let date1 = new Date();
            let date2 = new Date(date1);
            if(this.tabPosition == 'month'){
                date2.setDate(date1.getDate() - 30);
            }else if(this.tabPosition == 'quarter'){
                date2.setDate(date1.getDate() - 90);
            }else if(this.tabPosition == 'halfAyear'){
                date2.setDate(date1.getDate() - 180);
            }
            let agoDay = `${date2.getFullYear()}-${date2.getMonth() + 1<10?`0${date2.getMonth() + 1}`:date2.getMonth() + 1}-${date2.getDate()}`;
            let nowDay = `${date1.getFullYear()}-${date1.getMonth() + 1<10?`0${date1.getMonth() + 1}`:date1.getMonth() + 1}-${date1.getDate()}`;
            if(this.tabPosition == 'all'){
                delete this.formInline.start_date
                delete this.formInline.end_date
            }else{
                this.formInline.start_date = agoDay
                this.formInline.end_date = nowDay
            }
            this.getList()
        },
        handleSelectionChange(val) {
            this.multipleSelection = val;
        },
        selectable(row,index){
            if(row.file_id){
                return false
            }else{
                return true
            }
            // return true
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
        },
        handleSizeChange(val) {
            this.formInline.limit = val
            this.getDay()
        },
        handleCurrentChange(val) {
            this.formInline.offset = (val-1)*this.formInline.limit
            this.getDay()
        }
    }
}
</script>

<style lang="scss">
#cleanUpDisk{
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
    .file-row{
        .el-checkbox{
            display: none;
        }
    }
}
</style>
