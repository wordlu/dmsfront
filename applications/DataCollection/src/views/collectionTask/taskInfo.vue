<template>
  <div id="planInfo">
    <el-card class="box-card">
        <div>
          <!-- 采集任务详情 -->
            <el-descriptions class="margin-top" :title="$t('new.Collection_details')" :column="2" style="width:800px;margin-bottom:10px" size="small" border>
                <el-descriptions-item>
                <template slot="label">
                    <!-- 任务ID -->
                    {{$t('new.task_id')}}
                </template>
                {{ rowInfo.task_id }}
                </el-descriptions-item>
                <el-descriptions-item>
                <template slot="label">
                    <!-- 打标员 -->
                    {{$t('new.TaggingUser')}}
                </template>
                <span v-if="!updateStatus">
                    <!-- {{ rowInfo.recorder_name }} -->
                    {{  $store.getters.language === 'zh'?rowInfo.recorder_name_cn:rowInfo.recorder_name  }}
                </span>
                <span v-else>
                    <el-select v-model="ruleForm.recorder_id"  :clearable="true" @clear="ruleForm.recorder_id=null" size="mini">
                        <el-option
                        v-for="item in Participant"
                        :key="item.participant_id"
                        :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name"
                        :value="item.participant_id">
                        </el-option>
                    </el-select>
                </span>
                </el-descriptions-item>
                <el-descriptions-item>
                <template slot="label">
                    <!-- 任务名称 -->
                    {{$t('new.task_name')}}

                </template>
                <span v-if="!updateStatus">
                    {{ rowInfo.task_desc }}
                </span>
                <span v-else>
                    <el-input v-model.trim="ruleForm.task_desc" size="mini"></el-input>
                </span>
                </el-descriptions-item>
                <el-descriptions-item>
                <template slot="label">
                    <!-- 车辆 -->
                    {{$t('taskmanagementList.vehicle')}}
                </template>

                <span v-if="!updateStatus">
                    {{ rowInfo.vehicle_model }}
                </span>
                <span v-else>
                    <el-select v-model="ruleForm.vehicle_id"  :clearable="true" @clear="ruleForm.vehicle_id=null " size="mini">
                        <el-option
                        v-for="item in Vehicle"
                        :key="item.vehicle_id"
                        :label="item.vehicle_model+' - '+item.vehicle_identity"
                        :value="item.vehicle_id">
                        </el-option>
                    </el-select>
                </span>

                </el-descriptions-item>

                <el-descriptions-item>
                    <template slot="label">
                    <i class="el-icon-mobile-phone"></i>
                    <!-- 传感器组合 -->
                    {{$t('new.device_combination_id')}}
                    </template>
                    <span v-if="!updateStatus">
                    {{rowInfo.name_user_def}}
                    </span>
                    <el-select v-model="ruleForm.device_combination_id"  :clearable="true" @clear="ruleForm.device_combination_id=null" size="mini" v-else>
                        <el-option
                        v-for="item in DeviceCombinationList"
                        :key="item.device_combination_id"
                        :label="item.name_user_def"
                        :value="item.device_combination_id">
                        </el-option>
                    </el-select>
                </el-descriptions-item>

                <el-descriptions-item>
                <template slot="label">
                    <!-- 起始日期 -->
                    {{$t('Labelling.startdatetime')}}


                </template>

                <span v-if="!updateStatus">
                    {{ rowInfo.start_datetime }}  — {{ rowInfo.end_datetime }}
                </span>
                <span v-else>
                    <el-date-picker
                        v-model="ruleForm.date"
                        type="daterange"
                        align="right"
                        size="mini"
                        unlink-panels
                        range-separator="-"
                        :start-placeholder="$t('taskmanagementList.StartDate')"
                        :end-placeholder="$t('taskmanagementList.EndDate')"
                        value-format="yyyy-MM-dd"
                        @change="getStartandEndTime(ruleForm.date)"
                        :picker-options="pickerOptions">
                        </el-date-picker>
                </span>
                </el-descriptions-item>
                <el-descriptions-item>
                <template slot="label">
                    <!-- 司机 -->
                    {{$t('new.driver_id')}}
                </template>

                <span v-if="!updateStatus">
                    <!-- {{ rowInfo.driver_name }} -->
                    {{  $store.getters.language === 'zh'?rowInfo.driver_name_cn:rowInfo.driver_name  }}
                </span>
                <span v-else>
                    <el-select v-model="ruleForm.driver_id"  :clearable="true" @clear="ruleForm.driver_id=null" size="mini">
                        <el-option
                            v-for="item in Participant"
                            :key="item.participant_id"
                            :label="$store.getters.language === 'zh'?(item.participant_name_cn||item.participant_name):item.participant_name"
                            :value="item.participant_id">
                        </el-option>
                    </el-select>
                </span>

                </el-descriptions-item>
                <el-descriptions-item>
                <template slot="label">
                    <!-- 创建日期 -->
                    {{$t('Labelling.createTime')}}
                </template>
                {{ rowInfo.create_time }}
                </el-descriptions-item>
                <el-descriptions-item>
                <template slot="label">
                  <!-- 创建人 -->
                  {{$t('new.caretePerson')}}
                </template>
                {{ rowInfo.creator }}
                </el-descriptions-item>

            </el-descriptions>
            <el-button type="primary" v-if="!updateStatus" size="mini" @click="Toupdate">{{$t('taskmanagementList.revise')}}</el-button>
            <el-button type="success" v-else size="mini" @click="updateTask">{{$t('new.save')}}</el-button>
            <el-button type="danger" v-if="updateStatus" size="mini" @click="cancelUpdate">{{$t('new.CancelSave')}}</el-button>
            <el-button type="danger" @click="deleteTasks" size="mini">{{$t('new.DeleteTask')}}</el-button>
        </div>
    </el-card>
    <el-card class="box-card" style="margin-top:10px">
        <div slot="header" class="clearfix">
            <span>{{$t('route.collectionTrip')}}</span>
            <el-button type="success" size="mini" @click="addNewTrip" plain style="margin-left:50px">{{$t('new.add')}}trip</el-button>
            <el-button type="danger" @click="deleteTrips" size="mini">{{$t('new.delete')}}trip</el-button>
        </div>
        <div>
            <el-table
                ref="multipleTable"
                :data="tableData"
                tooltip-effect="dark"
                style="width: 100%"
                :height="tableHeight"
                :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
                @selection-change="handleSelectionChange">
                <el-table-column
                type="selection"
                fixed="left"
                header-align="center"
                align="center"
                width="55">
                </el-table-column>
                <el-table-column
                label="Trip ID"
                fixed="left"
                header-align="center"
                align="center"
                show-overflow-tooltip
                width="120">
                <template slot-scope="scope">
                    <el-button type="text" @click="$router.push({name:'collectionTrip_info',params:{id:scope.row.trip_id}})" size="mini">{{scope.row.trip_id}}</el-button>
                </template>
                </el-table-column>
                <el-table-column
                prop="trip_name"
                header-align="center"
                align="center"
                show-overflow-tooltip
                 :label="$t('new.tripname')"
                width="150">
                </el-table-column>
                <el-table-column
                prop="plan_desc"
                header-align="center"
                align="center"
                show-overflow-tooltip
                 :label="$t('route.collectionPlan')"
                width="150">
                </el-table-column>
                <el-table-column
                prop="task_desc"
                header-align="center"
                align="center"
                show-overflow-tooltip
                 :label="$t('route.collectionTask')"
                width="150">
                </el-table-column>
                <el-table-column
                prop="area_name"
                header-align="center"
                align="center"
                 :label="$t('new.area')"
                show-overflow-tooltip
                width="150">
                </el-table-column>
                <el-table-column
                prop="driver_name"
                header-align="center"
                align="center"
                 :label="$t('new.driver_id')"
                show-overflow-tooltip
                width="120">
                </el-table-column>
                <el-table-column
                prop="vehicle_model"
                header-align="center"
                align="center"
                 :label="$t('new.vehicle_id')"
                show-overflow-tooltip
                width="120">
                </el-table-column>
                <el-table-column
                prop="name_user_def"
                header-align="center"
                align="center"
                show-overflow-tooltip
                 :label="$t('new.device_combination_id')"
                width="200">
                </el-table-column>
                <el-table-column
                prop="file_count"
                 :label="$t('new.fileNum')"
                align="center"
                header-align="center"
                show-overflow-tooltip
                width="120">
                </el-table-column>
                <el-table-column
                prop="create_time"
                 :label="$t('new.createDate')"
                header-align="center"
                align="center"
                width="200">
                </el-table-column>
                <el-table-column
                prop="creator"
                 :label="$t('new.caretePerson')"
                header-align="center"
                align="center"
                show-overflow-tooltip
                width="120">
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
    <addTripDom :addTripProp="addTripProp" @addsuccessed="addsuccessed" v-if="addTripProp.dialogVisible"/>
  </div>
</template>

<script>
import { collection_task , collection_task_update , collection_task_delete } from '@/api/collection.js'
import { getParticipant , getVehicle , getArea , inPlanSelectRoute } from '@/api/tagging'
import addTripDom from '../collectionTrip/addTrip.vue'
import { getDeviceCombinationList } from '@/api/resources'
import { trip_delete , data_source_type , trip_list } from '@/api/trip'
import { NullableTypeAnnotation } from '@babel/generator/lib/node/parentheses'
export default {
    components:{ addTripDom },
    data(){
        return{
            addTripProp:{
                dialogVisible:false,
                web_task_id:this.$route.params.id
            },
            rowInfo:{},
            ruleForm:{
                plan_desc:null
            },
            formInline:{
                web_task_id:this.$route.params.id,
                limit: 50,
                offset: 0
            },
            updateStatus:false,
            total:0,
            tableData: [],
            multipleSelection: [],
            currentPage: 0,
            tableHeight:44.1 * 16,
            addPlanProps:{
                dialogVisible:false
            },
            addTaskParams:{

            },
            addTaskProps:{
                dialogVisible: false
            },
            pickerOptions: {
                shortcuts: [{
                text: this.$t('Resourcemanagement.lastWeek'),
                onClick(picker) {
                    const end = new Date();
                    const start = new Date();
                    start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                    picker.$emit('pick', [start, end]);
                }
                }, {
                text: this.$t('Resourcemanagement.lastMonth'),
                onClick(picker) {
                    const end = new Date();
                    const start = new Date();
                    start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
                    picker.$emit('pick', [start, end]);
                }
                }, {
                text: this.$t('Resourcemanagement.lastThreeMonth'),
                onClick(picker) {
                    const end = new Date();
                    const start = new Date();
                    start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
                    picker.$emit('pick', [start, end]);
                }
                }]
            }
        }
    },
    created(){
        this.getTaskInfo()
        this.getTripList()
         getParticipant().then(res=>{
            this.Participant = res.message
        })
        getVehicle().then(res=>{
            this.Vehicle = res.message
        })
        getArea().then(res=>{
            this.Area = res.message
        })
        getDeviceCombinationList().then(res=>{
            this.DeviceCombinationList = res.message
        })
        data_source_type().then(res=>{
            this.data_source_type_list = res
        })
    },
    methods:{
        getTaskInfo(){
            collection_task({task_id:this.$route.params.id}).then(res=>{
                this.rowInfo = res.results[0]
                this.ruleForm = this.rowInfo
                // this.ruleForm.date = [this.rowInfo.start_datetime,this.rowInfo.end_datetime]
                this.$set(this.ruleForm,'date',[this.rowInfo.start_datetime,this.rowInfo.end_datetime])
            })
        },
        getTripList(){
            trip_list(this.formInline).then(res=>{
                this.tableData = res.results
                this.total = res.total
            })
        },
        getStartandEndTime(date){
            if(date == null){
                this.ruleForm.start_datetime = null
                this.ruleForm.end_datetime = null
            }else{
                this.ruleForm.start_datetime = date[0]
                this.ruleForm.end_datetime = date[1]
            }
        },
        Toupdate(){
            this.updateStatus = true
        },
        updateTask(){
            if(this.ruleForm.task_desc==null || this.ruleForm.task_desc == ''  || this.ruleForm.task_desc.length == 0){
                this.$message({
                    message: this.$t('new.Name_cannot_be_empty'),
                    type: 'warning'
                });
            }else{
                collection_task_update(this.$route.params.id,this.ruleForm).then(res=>{
                    this.$message({
                        message: this.$t('new.savesuccessful'),
                        type: 'success'
                    });
                    this.updateStatus = false
                    this.getTaskInfo()
                }).catch((err)=>{
                    this.$message({
                        message: err.error_message.indexOf('already exists') !== -1?this.$t('new.Duplicatename'):err.error_message,
                        type: 'warning'
                    });
                })
            }

        },
        cancelUpdate(){
            this.updateStatus = false
            this.getTaskInfo()
        },
        handleSelectionChange(val) {
            let trip_ids = []
            val.forEach(item => {
                trip_ids.push(item.trip_id)
            });
            this.multipleSelection = trip_ids;
        },
        handleSizeChange(val) {
            this.formInline.limit = val
            this.tableHeight = 45 * (val+1)
            this.getTripList()
        },
        handleCurrentChange(val) {
            this.formInline.offset = (val - 1) * this.formInline.limit
            this.getTripList()
        },
        deleteTasks(){
            this.$confirm(this.$t('new.deleteTaskMessage'), this.$t('new.Tips'), {
            confirmButtonText: this.$t('new.confirm'),
            cancelButtonText: this.$t('new.Cancel'),
            type: 'warning'
            }).then(() => {
            collection_task_delete({ids:[this.rowInfo.task_id]}).then(res=>{
                this.$notify({
                title: this.$t('sceanrioBank.success'),
                message: this.$t('new.Deletionsucceeded'),
                type: 'success'
                });
                this.closeSelectedTag()
                this.$router.push('/dataCollectionManage/collectionTask')
            })
            }).catch(() => {
            this.$message({
                type: 'info',
                message: this.$t('new.undelete')
            });
            });
        },
        closeSelectedTag(view) {
            this.$store.dispatch('tagsView/delView', this.$route).then(({ visitedViews }) => {})
        },
        deleteTrips(){
            if(this.multipleSelection.length > 0){
                this.$confirm(this.$t('new.deleteTirpMessage'), this.$t('new.Tips'), {
                confirmButtonText: this.$t('new.confirm'),
                cancelButtonText: this.$t('new.Cancel'),
                type: 'warning'
                }).then(() => {
                trip_delete({ids:this.multipleSelection}).then(res=>{
                    this.$notify({
                    title: this.$t('sceanrioBank.success'),
                    message: this.$t('new.Deletionsucceeded'),
                    type: 'success'
                    });
                    this.getTripList()
                })
                }).catch(() => {
                this.$message({
                    type: 'info',
                    message: this.$t('new.undelete')
                });
                });
            }else{
                this.$notify({
                title: this.$t('cutIn.warning'),
                message: this.$t('new.No_trip_is_selected_to_delete'),
                type: 'warning'
                });
            }
        },
        addNewTrip(){
            this.addTripProp.dialogVisible = true
        },
        addsuccessed(){
            this.getTripList()
        }

    }
}
</script>

<style lang="">

</style>
