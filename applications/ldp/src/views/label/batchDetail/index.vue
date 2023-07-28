<template>
  <div id="batchDetail">
    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        批次详情页
      </div>
      <table class="customers" >

        <tr>
          <td>选择当前批次</td>
          <td>
            <el-select  filterable  v-model="change_id" style="width:160px" @change="change_id_detail()">
            <el-option v-for="item in databatchesData" :label="'id-'+item.id+(item.name===null?'':', '+ item.name)" :value="item.id" :key="item.id"></el-option>
          </el-select>
          </td>

        </tr>
      </table>
      <el-collapse v-model="activeNames">
        <el-collapse-item title="基本信息" name="1">
          <table class="customers">

            <tr>
              <td>批次ID</td>
              <td class="gray-cell">{{ databatches_detail.id }}</td>
              <td>总包负责人</td>
              <td>{{ databatches_detail.contracted_manager_name }}</td>
              <td>数据时长</td>
              <td class="gray-cell align-left">{{ formattedTime(databatches_detail.total_seconds) }}</td>
            </tr>

            <tr>
              <td>批次名称</td>
              <td>{{ databatches_detail.name }}</td>
              <td>批次状态</td>
              <td :style="'color: ' + status_color[databatches_detail.status]">{{ databatches_detail.status_display }}</td>
              <td>数据帧数</td>
              <td class="gray-cell align-left">{{ databatches_detail.total_frames }}</td>
            </tr>

            <tr>
              <td>客户名称</td>
              <td class="gray-cell">{{ databatches_detail.customer_name }}</td>
              <td>总包接收日期</td>
              <td>{{ databatches_detail.contracted_receive_date }} {{ getWeekNumber(databatches_detail.contracted_receive_date) }}</td>
              <td>总人数</td>
              <td class="gray-cell align-left">{{ databatches_detail.total_work_count }}</td>
            </tr>

            <tr>
              <td>标注标准</td>
              <td>{{ databatches_detail.label_standard }}</td>
              <td>总包交付日期</td>
              <td>{{ databatches_detail.contracted_delivery_date }}
                {{ getWeekNumber(databatches_detail.contracted_delivery_date) }}
              </td>
              <td>总人时</td>
              <td class="gray-cell align-left">{{ (databatches_detail.total_work_seconds/3600).toFixed(1) }}</td>
            </tr>
            <tr>
              <td>标注内容</td>
              <td>{{ databatches_detail.label_content }}</td>
              <td>交付批次名</td>
              <td>{{ databatches_detail.delivery_batch_name }}</td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td>数据提供日期</td>
              <td>
                {{ databatches_detail.data_delivery_date }}
                {{ getWeekNumber(databatches_detail.data_delivery_date) }}
              </td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td>数据提交日期</td>
              <td>{{ databatches_detail.expect_delivery_date }}
                {{ getWeekNumber(databatches_detail.expect_delivery_date) }}</td>

              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </table>
          <table id="path-info" class="customers">
            <tr>
              <td>流程文件地址</td>
              <td class="gray-cell">-</td>
              <td class="gray-cell align-left">{{ databatches_detail.config_file_path }}</td>

            </tr>
            <tr>
              <td>原始数据原始根目录</td>
              <td>{{ databatches_detail.raw_data_init_zone_name }}</td>
              <td class="align-left">{{ databatches_detail.raw_data_init_dir }}</td>

            </tr>
            <tr>
              <td>原始数据下载根目录</td>
              <td>{{ databatches_detail.raw_data_download_zone_name }}</td>
              <td class="align-left">{{ databatches_detail.raw_data_download_dir }}</td>

            </tr>
            <tr>
              <td>交付数据根目录</td>
              <td>{{ databatches_detail.delivery_data_zone_name }}</td>
              <td class="align-left">{{ databatches_detail.delivery_data_dir }}</td>

            </tr>
          </table>

          <table class="customers">
            <tr v-for="item, key in databatches_detail.jira_keys" :key="key">
              <td>{{ item.name }}-Jira.project</td>
              <td>{{ item.value }}</td>
            </tr>
          </table>

          <el-button type="success" size="mini" @click="edit();istop= true">编辑</el-button>
          <el-button type="success" size="mini" @click="statistics()">重新统计</el-button>
        </el-collapse-item>

        <el-collapse-item title="掩码搭配" name="2">
                <!-- table -->
              <table class="customers">
                <tr>
                  <td>Trip短名掩码</td>
                  <td class="align-left" style="color: #ccc" v-html="highlight_string(databatches_detail.trip_mask)"></td>
                </tr>
                <tr>
                  <td>文件短名掩码</td>
                  <td class="align-left" style="color: #ccc" v-html="highlight_string(databatches_detail.file_mask)"></td>
                </tr>
              </table>
              <el-button type="success" size="mini" @click="edit();istop= false">编辑</el-button>
        </el-collapse-item>
      </el-collapse>

    </el-card>

    <el-card class="box-card" style="margin-bottom:5px">
      <div slot="header" style="color:#303313;font-size:14px">
        批次详情下属Trip列表
      </div>

      <table class="customers">
            <tr>
              <td>大步骤</td>
              <td>
                <el-select filterable v-model="change_buzou" style="width:160px" @change="change_status=''; getStatus(change_buzou, step_status_list_for_dialog_for_trip);get_tripList()">
                  <el-option label="全部" value=""></el-option>
                  <!-- <el-option label="全部" value="all"></el-option> -->
                  <el-option  v-for="item in batch_trip_configData" :label="item.display" :value="item.value"></el-option>
                </el-select>
              </td>
              <td>状态筛选</td>
              <td>
                <el-select filterable v-model="change_status" style="width:160px" @change="get_tripList()">
                <el-option label="全部" value=""></el-option>
                <el-option v-for="item in step_status_list_for_dialog_for_trip" :label="item.display" :value="item.value"></el-option>
              </el-select>
              </td>
              <!-- <td>{{ databatches_detail.trip_mask }}</td> -->

            </tr>
            <tr>
              <td>内容显示：</td>
              <td>
                <el-checkbox v-model="checked2status" >状态公司负责人</el-checkbox>
                <el-checkbox v-model="checked2date" >日期工时</el-checkbox>
                <el-checkbox v-model="checked2jira" >Jira+ErrFile</el-checkbox>
              </td>
            </tr>
      </table>

      <el-button type="success" size="mini" @click="add_trip()">创建</el-button>
      <el-button type="success" size="mini" @click="BatchDelivery_trip()">批量下发</el-button>
      <el-button type="success" size="mini" @click="BatchDelivery_update_step_status()">批量编辑状态</el-button>
      <el-button type="primary" size="mini" @click="export_trip_file()">导出跨Trip文件进度表</el-button>
        <!-- <br /> -->
      <el-button type="danger" size="mini" @click="RegisterTrip()">注册</el-button>

      <!-- table -->
      <el-table ref="tripListData" :data="tripListData" tooltip-effect="dark" border style="width: 100%;margin-top:10px"  @selection-change="handleSelectionChange">
        <!-- 是否选中 -->
        <el-table-column type="selection" width="55">
        </el-table-column>
        <el-table-column prop="project_number" label="Trip ID" width="120" align="center">
          <template slot-scope="scope">
            <span @click="goDetail(scope.row)"><el-button type="text">{{ scope.row.id }}</el-button></span>
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="Trip短名" width="120" header-align="center">
          <template slot-scope="scope">

            <span v-for="(item, index) in scope.row.mask_short_name">
              <span v-if="item.type == 'h'" style="color: red;">{{ item.word }}</span>
              <span v-else>{{ item.word }}</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="project_number" label="基本信息" width="120" align="center">
          <template slot-scope="scope">

            {{ formattedTime(scope.row.total_seconds) }}
            <br />
            {{ scope.row.total_frames }}帧


          </template>
        </el-table-column>

        <!-- 接口获取 -->
        <!--  -->
        <el-table-column v-for="item in batch_trip_configData" prop="project_number" :label="item.display+''" width="130" align="center">
          <template slot-scope="scope">
            <div v-if="item.value in scope.row">
              <span v-if="checked2status">
                {{scope.row[item.value].manager_name}}<br />
              </span>
              <span v-if="checked2date">
                下发：{{scope.row[item.value].issued_date}}<br />
                期待：{{scope.row[item.value].expect_delivery_date}}<br />
                完成：{{scope.row[item.value].actual_delivery_date}}<br />
                工时：{{(scope.row[item.value].total_work_seconds/3600).toFixed(1)}}<br />
              </span>
              <span v-if="checked2jira">
                Jira:
                <el-link style="text-decoration: underline; color: blue;"  :href="scope.row[item.value].jira_link">{{scope.row[item.value].jira_name}}</el-link><br />
                Error:
                <span v-for="(Erroritem, index) in (scope.row[item.value].error_list||[])">
                  <el-link  style="text-decoration: underline; color: blue;" @click="goDetail_ErrorDetai(Erroritem)"> {{ Erroritem.error_type ? Erroritem.error_type_display : '无'}}{{scope.row[item.value].error_list.length > 1 && index < scope.row[item.value].error_list.length-1 ?',':''}}</el-link>&nbsp;


                </span><br />
                <!--  -->
                <!-- <span v-if="content_fiftter.err">错误：
                      <span v-for="(item, index) in (scope.row.child_step[item.value] || {}).label_error">
                        <el-link  style="text-decoration: underline; color: blue;" @click="goDetail_ErrorDetai(item)">{{ item.error_type_display ? item.error_type_display : '无' }}</el-link>&nbsp;
                      </span>
                      <br/>
                    </span> -->
                <!--  -->
              </span>
              <span v-if="checked2status">
                <el-tag style="color:#FFF" :color="scope.row[item.value].status_backgroud_color||''">
                  {{ scope.row[item.value].status_display||'null' }}
                </el-tag>
              </span>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <!-- 编辑 -->
    <el-dialog title="编辑" :visible.sync=" createTask.dialogVisible " width="650px">
        <el-form :model=" ruleForm "  ref="ruleForm" label-width="140px" class="demo-ruleForm"
            style="width: 600px">

            <span v-if=" istop ">
              <el-form-item label="总包负责人">
                <el-select
                  v-model=" ruleForm.contracted_manager_id "
                  filterable
                  remote
                  placeholder="请输入邮箱"
                  :remote-method=" searchUser ">
                  <el-option
                    v-for="  item   in   user_options  "
                    :key=" item.id "
                    :label=" item.name "
                    :value=" item.id ">
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="批次名称" prop="name">
                <el-input v-model=" ruleForm.name "></el-input>
              </el-form-item>

              <el-form-item label="批次状态" prop="status">
                <el-select v-model="ruleForm.status" style="width:480px">
                  <el-option v-for="item in databatches_status_list" :key="item.value" :label="item.display" :value="item.value" > </el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="总包接收日期" prop="start_date">
                <el-date-picker
                  v-model=" ruleForm.contracted_receive_date "
                  type="date"
                  placeholder="选择开始时间"
                  value-format="yyyy-MM-dd">
                </el-date-picker>
              </el-form-item>

              <el-form-item label="总包交付日期" prop="start_date">
                <el-date-picker
                  v-model=" ruleForm.contracted_delivery_date "
                  type="date"
                  placeholder="选择开始时间"
                  value-format="yyyy-MM-dd">
                </el-date-picker>
              </el-form-item>

              <el-form-item label="标注标准" >
                <el-input v-model=" ruleForm.label_standard "></el-input>
              </el-form-item>

              <el-form-item label="标注内容">
                <el-input v-model=" ruleForm.label_content "></el-input>
              </el-form-item>

              <el-form-item label="交付批次名">
                <el-input v-model=" ruleForm.delivery_batch_name "></el-input>
              </el-form-item>

              <el-form-item label="数据提供日期" >
                <el-date-picker
                  v-model=" ruleForm.data_delivery_date "
                  type="date"
                  placeholder="选择开始时间"
                  value-format="yyyy-MM-dd">
                </el-date-picker>
              </el-form-item>
              <el-form-item label="数据提交日期" prop="end_date">
                <el-date-picker
                  v-model=" ruleForm.expect_delivery_date "
                  type="date"
                  placeholder="选择结束时间"
                  value-format="yyyy-MM-dd">
                </el-date-picker>
              </el-form-item>

              <el-form-item label="原始数据原始根目录" >
                <el-col :span="8">
                  <el-select v-model="ruleForm.raw_data_init_zone" placeholder="请选择域">
                    <el-option
                      v-for="item in agent_zones"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id">
                    </el-option>
                  </el-select>
                </el-col>
                <el-col :span="16"><el-input v-model="ruleForm.raw_data_init_dir" placeholder="请输入文件路径"></el-input></el-col>
              </el-form-item>

              <el-form-item label="原始数据下载根目录" >
                <el-col :span="8">
                  <el-select v-model="ruleForm.raw_data_download_zone" placeholder="请选择域">
                    <el-option
                      v-for="item in agent_zones"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id">
                    </el-option>
                  </el-select>
                </el-col>
                <el-col :span="16"><el-input v-model="ruleForm.raw_data_download_dir" placeholder="请输入文件路径"></el-input></el-col>
              </el-form-item>

              <el-form-item label="交付数据根目录" >
                <el-col :span="8">
                  <el-select v-model="ruleForm.delivery_data_zone" placeholder="请选择域">
                    <el-option
                      v-for="item in agent_zones"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id">
                    </el-option>
                  </el-select>
                </el-col>
                <el-col :span="16"><el-input v-model="ruleForm.delivery_data_dir" placeholder="请输入文件路径"></el-input></el-col>
              </el-form-item>

              <el-form-item v-for="(item, key) in ruleForm.jira_keys" :key="key" :label="item.name+'-Jira.project'" >
                <el-input v-model="item.value" placeholder="请输入Jira项目关键字.如:DLMC"></el-input>
              </el-form-item>

            </span>
            <span v-if=" !istop ">
              <el-form-item label="Trip短名掩码" >
                <el-input v-model=" ruleForm.trip_mask " placeholder="{d}_{d}_{d}_{h}-{h}"></el-input>
              </el-form-item>

              <el-form-item label="文件短名掩码" >
                <el-input v-model=" ruleForm.file_mask " placeholder="{}/{d}_{d}_{d}_{d}_{}_000{h}-000{h}"></el-input>
              </el-form-item>
            </span>
        </el-form>
        <!-- 表单结束 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click=" cancelsub ">取 消</el-button>
          <el-button type="primary" @click=" submitForm('ruleForm') ">确 定</el-button>
        </span>
    </el-dialog>

    <!-- 批量下发TRIP -->
    <el-dialog title="批量下发TRIP" :visible.sync=" BatchDelivery.dialogVisible " width="650px">
        <el-form v-if="BatchDelivery.dialogVisible" :model="BatchDelivery_ruleForm" ref="BatchDelivery_ruleForm" label-width="120px" class="demo-ruleForm"
            style="width: 600px">
              <el-form-item label="大步骤" prop="key" :rules="[{ required: true, message: '请选择大步骤', trigger: 'change' }]">
                <el-select filterable v-model="BatchDelivery_ruleForm.key" style="width:160px" >
                  <el-option  v-for="item in batch_trip_configData" :label="item.display" :value="item.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="分包公司" prop="issued_company" :rules="[{ required: true, message: '请选择分包公司', trigger: 'change' }]">
                <el-select filterable multiple v-model="BatchDelivery_ruleForm.issued_company" style="width:160px" >
                  <el-option  v-for="item in companyListData" :label="item.short_name" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="组长" prop="manager_id" :rules="[{ required: true, message: '请选择组长', trigger: 'change' }]">
                <el-select
                  v-model=" BatchDelivery_ruleForm.manager_id "
                  filterable
                  remote
                  placeholder="请输入邮箱"
                  :remote-method=" searchUser ">
                  <el-option
                    v-for="  item   in   user_options  "
                    :key=" item.id "
                    :label=" item.name "
                    :value=" item.id ">
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="下发日期" prop="issued_date" :rules="[{ required: true, message: '请选择下发日期', trigger: 'change' }]">
                <el-date-picker
                  v-model=" BatchDelivery_ruleForm.issued_date "
                  type="date"
                  placeholder="选择下发日期"
                  value-format="yyyy-MM-dd">
                </el-date-picker>
                {{ getWeekNumber(BatchDelivery_ruleForm.issued_date) }}
              </el-form-item>

              <el-form-item label="期待日期" prop="expect_delivery_date" :rules="[{ required: true, message: '请选择期待日期', trigger: 'change' }]">
                <el-date-picker
                  v-model=" BatchDelivery_ruleForm.expect_delivery_date "
                  type="date"
                  placeholder="选择期待日期"
                  value-format="yyyy-MM-dd">
                </el-date-picker>
                {{ getWeekNumber(BatchDelivery_ruleForm.expect_delivery_date) }}
              </el-form-item>
              <el-form-item label="下发根目录" required>
                <el-col :span="6">
                  <el-form-item prop="zone" :rules="[{ required: true, message: '请选择区域', trigger: 'change' }]">
                    <el-select v-model="BatchDelivery_ruleForm.zone" placeholder="请选择区域">
                      <el-option
                        v-for="item in agent_zones"
                        :key="item.id"
                        :label="item.name"
                        :value="item.id">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="18">
                  <el-form-item prop="issued_dir" :rules="[{ required: true, message: '请输入下发根目录', trigger: 'blur' }]">
                    <el-input v-model="BatchDelivery_ruleForm.issued_dir" placeholder="请输出文件路径"></el-input>
                  </el-form-item>
                </el-col>
              </el-form-item>
              <el-checkbox v-model="BatchDelivery_ruleForm.overwrite">强制覆盖已有的下发信息</el-checkbox>


        </el-form>
        <!-- 表单结束 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click="BatchDelivery_ruleForm_cancelsub">取 消</el-button>
          <el-button type="primary" @click=" BatchDelivery_submitForm('BatchDelivery_ruleForm') ">确 定</el-button>
        </span>
    </el-dialog>
    <!-- 批量 编辑大步骤 -->
    <el-dialog title="批量编辑大步骤状态"  :visible.sync=" BatchDelivery_edit.dialogVisible " width="650px">
        <el-form :model="update_step_status_ruleForm " v-if="BatchDelivery_edit.dialogVisible" ref="update_step_status_ruleForm" label-width="120px" class="demo-ruleForm"
            style="width: 600px">
              <el-form-item label="大步骤"  prop="key" :rules="[{ required: true, message: '请选择大步骤', trigger: 'change' }]">
                <el-select filterable v-model="update_step_status_ruleForm.key" style="width:160px" @change="update_step_status_ruleForm.status='';getStatus(update_step_status_ruleForm.key, step_status_list_for_dialog)">
                  <el-option  v-for="item in batch_trip_configData"  :label="item.display" :value="item.value"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="状态" prop="status" :rules="[{ required: true, message: '请选择状态', trigger: 'change' }]">
                <el-select filterable v-model="update_step_status_ruleForm.status" style="width:160px" >
                  <el-option  v-for="item in step_status_list_for_dialog"  :label="item.display" :value="item.value"></el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="状态日期" prop="status_update" :rules="[{ required: true, message: '请选择日期', trigger: 'change' }]">
                <el-date-picker
                  v-model=" update_step_status_ruleForm.status_update "
                  type="date"
                  placeholder="选择时间"
                  value-format="yyyy-MM-dd">
                </el-date-picker>
                {{ getWeekNumber(update_step_status_ruleForm.status_update) }}
              </el-form-item>
              <el-checkbox v-model="update_step_status_ruleForm.overwrite">强制覆盖已有的信息</el-checkbox>
              <el-checkbox v-model="update_step_status_ruleForm.ignore_child_step">强制忽略子步骤完成情况检查</el-checkbox>
        </el-form>
        <!-- 表单结束 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click="update_step_status_cancelsub">取 消</el-button>
          <el-button type="primary" @click=" update_step_status_submitForm('update_step_status_ruleForm') ">确 定</el-button>
        </span>
    </el-dialog>

    <!-- 注册trip -->
    <el-dialog title="注册Trip" :visible.sync="RegistTrip_edit.dialogVisible" width="650px">
        <el-form :model="regist_trip_ruleForm" v-if="RegistTrip_edit.dialogVisible"  ref="regist_trip_ruleForm" label-width="120px" class="demo-ruleForm"
            style="width: 600px">
              <el-form-item label="区域"  :rules="[{ required: true, message: '请选择区域', trigger: 'change' }]">
                <el-select filterable v-model="regist_trip_ruleForm.zone_id" placeholder="请选择区域" style="width:160px">
                  <el-option v-for="item in agent_zones"  :label="item.name" :value="item.id" :key="item.id"></el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="批次根目录" prop="batches_root_path"  :rules="[{ required: true, message: '请输入批次根目录', trigger: 'change' }]"
>
                <el-input v-model="regist_trip_ruleForm.batches_root_path"></el-input>
              </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="regist_trip_cancelsub">取 消</el-button>
          <el-button type="primary" @click="regist_trip_submitForm('regist_trip_ruleForm')">确 定</el-button>
        </span>
    </el-dialog>

  </div>
</template>

<script>
// import labelingTable from './components/labelingTable.vue'
import {
  customers, get_user,
  get_one_databatches_detail,
  edit_one_databatches_detail,
  databatches,
  get_trip_from_databatches,
  batch_trip_config,
  // substepDetail,
  add_trips,
  getCompanys,
  issued_trips,
  update_step_status,
  step_status_list,
  statistics_databatches,
  agent_zone_list,
  register_trip,
  databatches_enums,
  downLoad_trip_file
} from '@/api/labeling_ldp.js';
import { messagebox_error } from '@/utils/request.js';

// import { post_databatches } from '@/api/labeling_ldp'

import moment from 'moment';

export default {
  components: {
    // videoConent,
    // labelingTable,
    // labelingChart,
    // labelingDialog
  },
  data() {
    const currentDate = moment(); // 使用moment获取当前日期
    const nextDay = moment(currentDate).add(1, 'day'); // 使用moment增加一天
    return {
      // 状态颜色
      status_color: {
        Created: 'blue',
        Processing: 'orange',
        Finished: 'green',
        Error: 'red',
        Canceled: 'gray',
        Refuse: 'gray',
      },
       // 编辑模块
      createTask: {
        dialogVisible: false,
      },
       // 批量下发trip
      BatchDelivery: {
        dialogVisible: false,
      },
      //批量编辑
      BatchDelivery_edit: {
        dialogVisible: false,
      },
      //注册trip
      RegistTrip_edit: {
        dialogVisible: false,
      },
      //编辑
      ruleForm: {
        // customer:'',
      },
      // 批量下发
      BatchDelivery_ruleForm: {
        issued_company: [],
        issued_date:currentDate.format('YYYY-MM-DD'), // 格式化日期为 "YYYY-MM-DD
        expect_delivery_date:nextDay.format('YYYY-MM-DD'), // 格式化日期为 "YYYY-MM-DD
        overwrite:false,
        // customer:'',
      },
      BatchDelivery_ruleForm_init: {
        issued_company: [],
        issued_date:currentDate.format('YYYY-MM-DD'), // 格式化日期为 "YYYY-MM-DD
        expect_delivery_date:nextDay.format('YYYY-MM-DD'), // 格式化日期为 "YYYY-MM-DD
        overwrite:false,
        // customer:'',
      },
      //批量编辑大步骤
      update_step_status_ruleForm: {
        // customer:'',
        status:'',
        overwrite:false,
        ignore_child_step:false,
        status_update:currentDate.format('YYYY-MM-DD'), // 格式化日期为 "YYYY-MM-DD
      },
      //批量编辑大步骤
      update_step_status_ruleForm_back: {
        // customer:'',
        status:'',
        overwrite:false,
        ignore_child_step:false,
        status_update:currentDate.format('YYYY-MM-DD'), // 格式化日期为 "YYYY-MM-DD
      },
      //注册trip
      regist_trip_ruleForm: {
        zone_id: '',
        data_batches: '',
        batches_root_path: ''
      },

      istop:true,//上半部分编辑
      customersData:[],
      user_options:[],

      checked2status:true,
      checked2date:false,
      checked2jira:false,
      patches_id: '',
      data: [],
      databatches_detail: {},
      databatchesData:[],
      change_id:'',
      activeNames:['1'],
      tripListData:[],
      batch_trip_configData:[],
      change_buzou:'',
      change_status:'',
      step_status_list_for_dialog_for_trip: [],  // trip列表筛选用
      step_status_list_for_dialog: [],  // 批量编辑大步骤状态用
      companyListData:[],
      multipleSelection: [],
      agent_zones: [],
      databatches_status_list: [],

    }
  },
  computed: {
    lang() {
      return this.$store.getters.language
    },

  },
  watch: {
    lang(val) {
      console.log(val, 'val')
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
  created() {
    this.get_agent_zone_list()
    this.getCompanyList()
    this.get_customers()
    this.searchUser()

    this.init_id()//初始化id

    // 获取批次可选状态
    databatches_enums().then(res => {
      console.log(res, 'databatches_enums');
      this.databatches_status_list = res.status.choices;
    }).catch(err => {
      console.log(err)
    })




  },
  methods: {
    // 跳转到错误详情页
    goDetail_ErrorDetai(row) {
      if (row.id) {
        // this.$router.push({ name: 'substepDetail', params: { id: row.id } })
        this.$router.push({ path: '/labelingPlatform/errorDetail/' + row.id });
      } else {
        this.$message('id不存在无法进入详情页');
      }

    },
    // 当前时间
    getTimeValue(){
      const currentDate = new Date();
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth() + 1; // 月份从 0 开始，所以要加 1
      const day = currentDate.getDate();
      const hours = currentDate.getHours();
      const minutes = currentDate.getMinutes();
      const seconds = currentDate.getSeconds();

      const formattedTime = `${year}-${month}-${day} ${hours}_${minutes}_${seconds}`;
      console.log(formattedTime);
      return formattedTime
    },
    export_trip_file() {
      if (this.multipleSelection.length<1) {
        this.$message('请选择Trip');
        return
      }
      let params={
          // 'project':this.project_detail.id,
          'trip_ids': this.multipleSelection.join(','),
          // 'format':'xlsx'
        }

      downLoad_trip_file(params)
      .then((response) => {
        console.log(response,'blob');
        const filename = '跨trip-'+this.getTimeValue()+'-.xlsx'; // 保存文件的名称
        saveAs(response, filename); // 使用file-saver库保存文件
      })
      .catch((error) => {
        console.error('下载失败', error);
      });
    },
    handleSelectionChange(val) {
        this.multipleSelection = val.map(item => item.id);
        // console.log(this.multipleSelection,'选择');
        // this.selectedIds = val.map(item => item.id);
        // console.log(this.multipleSelection, val.map(item => item.id),'选择');
      },
     // 获取公司信息列表
    getCompanyList(){
      getCompanys().then(res=>{
        // alert(1)
        console.log(res,'获取公司信息列表')
        this.companyListData = res.data
      }).catch(err=>{
        // alert(2)
        console.log(err)
      })
    },
    // 获取所有空间域下拉列表
    get_agent_zone_list() {
      agent_zone_list().then(res => {
        console.log(res, 'agent_zone_list');
        this.agent_zones = res.results;

      }).catch(err => {
        console.log(err)
      })
    },
    // 高亮部分字符
    highlight_string(source_text) {
      if (!source_text) {
        return source_text
      }
      source_text = source_text.replace(/</g, '&lt;'); // 防止xss攻击
      source_text = source_text.replace(/\{h\}/g, `<span style='color:red;'>{h}</span>`);
      source_text = source_text.replace(/\{d\}/g, `<span style='color:#000;'>{d}</span>`);
      // console.log('source_text', source_text)
      return source_text;
    },
    //重新统计
    statistics() {
      statistics_databatches(this.patches_id).then(res => {
        this.$message({
          message: '后台正在重新统计,大约5分钟后刷新查看',
          type: 'success'
        });
      }).catch(err => {
        // console.log(err)
        // this.$message({
        //   message: err.error_message,
        //   type: 'error'
        // });
      })
    },
    // 新建trip
    add_trip() {
      console.log(this.patches_id);
      add_trips({
        data_batches:this.patches_id,
        name:null,
      }).then(res => {
        console.log(res, 'trip');
        // this.project_detail = res.results[0]
        // this.get_databatches()

        this.goDetail(res)

      }).catch(err => {
        console.log(err)
      })
    },
    // get_child_step(){
    //   substepDetail().then(res => {
    //     console.log(res,'user');
    //     // this.user_options = res.data
    //     // todo

    //   }).catch(err => {
    //     console.log(err)
    //   })
    // },
    // 秒转化时间
    formattedTime(seconds) {
      if (seconds === undefined) {
        return seconds
      }
      const days = Math.floor(seconds / (24 * 60 * 60));
      const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
      const minutes = Math.floor((seconds % (60 * 60)) / 60);
      const remainingSeconds = seconds % 60;
      if (days >= 1) {
        return `${days}天 ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
      }else{
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
      }
    },


    searchUser(email){
      get_user({'email':email}).then(res => {
        console.log(res,'user');
        this.user_options = res.data

      }).catch(err => {
        console.log(err)
      })
    },
    get_customers(){
      customers().then(res => {
        console.log(res,'customers--------');
        this.customersData = res.results

      }).catch(err => {
        console.log(err)
      })
    },
    cancelsub(){
      this.createTask.dialogVisible = false
      // this.init_handle(this.ruleForm.id)

    },
    BatchDelivery_ruleForm_cancelsub(){
      this.BatchDelivery.dialogVisible = false



    },
    update_step_status_cancelsub(){
      this.BatchDelivery_edit.dialogVisible = false

    },
    regist_trip_cancelsub() {
      this.RegistTrip_edit.dialogVisible = false
    },

    edit() {
      // 编辑  写入数据
      this.createTask.dialogVisible = true
      this.ruleForm = JSON.parse(JSON.stringify(this.databatches_detail));
    },
    //批量下发 按钮
    BatchDelivery_trip() {
      if (this.multipleSelection.length<1) {
        this.$message('请选择Trip');
        return
      }

      // 批量
      this.BatchDelivery_ruleForm = {}

      this.BatchDelivery_ruleForm = JSON.parse(JSON.stringify(this.BatchDelivery_ruleForm_init));



      this.BatchDelivery_ruleForm.patches_id = this.patches_id||this.ruleForm.id
      this.BatchDelivery_ruleForm.trip_ids = this.multipleSelection

      this.BatchDelivery.dialogVisible = true

    },
    //批量编辑 按钮
    BatchDelivery_update_step_status() {
      if (this.multipleSelection.length<1) {
        this.$message('请选择Trip');
        return
      }

      this.BatchDelivery_edit.dialogVisible = true

      this.update_step_status_ruleForm = JSON.parse(JSON.stringify(this.update_step_status_ruleForm_back));

      this.update_step_status_ruleForm.patches_id = this.patches_id||this.ruleForm.id
      this.update_step_status_ruleForm.trip_ids = this.multipleSelection

    },
    // 注册trip 按钮
    RegisterTrip() {
      this.regist_trip_ruleForm = {
        zone_id: '',
        data_batches: '',
        batches_root_path: ''
      }
      this.RegistTrip_edit.dialogVisible = true
      this.regist_trip_ruleForm.zone_id = this.agent_zones.length>=1?this.agent_zones[0].id:''
    },
    // 批量下发 提交
    BatchDelivery_submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {

          issued_trips(this.BatchDelivery_ruleForm)
            .then(res => {
              this.$message({
                message: '批量下发成功',
                type: 'success'
              });
              // 刷新列表页
              this.BatchDelivery.dialogVisible = false;
              this.$refs[formName].resetFields();
              // this.init_handle(this.ruleForm.id)

              setTimeout(() => {
                  this.get_tripList()
                }, 0); // 延时时间为 1000 毫秒（1秒）
            })
            .catch(err => {
              if (!err.hasError) {
                this.BatchDelivery.dialogVisible = false;
                this.$refs[formName].resetFields();
                setTimeout(() => {
                  this.get_tripList()
                }, 0); // 延时时间为 1000 毫秒（1秒）
              }
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    // 批次详情编辑模块
    edit_databatches_detail() {
      edit_one_databatches_detail(this.ruleForm)
        .then(res => {
          this.$message({
            message: '编辑成功',
            type: 'success'
          });
          // 刷新列表页
          this.createTask.dialogVisible = false;

          this.init_handle(this.ruleForm.id)
        })
        .catch(err => {
          console.log(err.error_message);
          if (err.error_message.length == 1 && err.error_message[0].code == 'unterminated trips') {
            this.$confirm(`${err.error_message[0].text}, 是否强制修改?`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              this.ruleForm.ignore_trips_status = true;
              this.edit_databatches_detail();
            }).catch(() => {

            });

          } else {
            messagebox_error(err.error_message)
          }
        });
    },
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          this.edit_databatches_detail()
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },

    // 批量编辑大步骤
    update_step_status_submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          update_step_status(this.update_step_status_ruleForm)
            .then(res => {
              this.$message({
                message: '批量编辑成功',
                type: 'success'
              });

              this.BatchDelivery_edit.dialogVisible = false;

              // this.update_step_status_ruleForm = {
              //   status: '',
              //   overwrite: false,
              //   ignore_child_step: false,
              //   status_update: currentDate.format('YYYY-MM-DD'), // 格式化日期为 "YYYY-MM-DD
              // }
              // this.init_handle(this.ruleForm.id)
              // 延时执行某个函数
                setTimeout(() => {
                  this.get_tripList()
                }, 0); // 延时时间为 1000 毫秒（1秒）
              // 刷新列表页
            })
            .catch(err => {
              if (!err.hasError) {
                this.BatchDelivery_edit.dialogVisible = false;
                setTimeout(() => {
                  this.get_tripList()
                }, 0);
              }
              // this.$message({
              //   message: err.error_message,
              //   type: 'error'
              // });

              // console.log(err);
              // this.getList()
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    // 注册trip
    regist_trip_submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          this.regist_trip_ruleForm.data_batches = this.patches_id
          console.log('this.regist_trip_ruleForm', this.regist_trip_ruleForm)
          register_trip(this.regist_trip_ruleForm)
            .then(res => {
              this.$message({
                message: '后台正在注册,大约5分钟后刷新查看',
                type: 'success'
              });
              this.RegistTrip_edit.dialogVisible = false;
            })
            .catch(err => {
              // this.$message({
              //   message: err.error_message,
              //   type: 'error'
              // });
              console.log(err);
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    //
    // 星期
    getWeekNumber(dateString) {
      if (dateString) {
        const date = moment(dateString, 'YYYY-MM-DD');
        const weekNumber = date.isoWeek();
        return ` CW${weekNumber}`;
      }

    },

    change_id_detail(){

      this.patches_id = this.change_id //修改当前批次id

      if (this.change_id) {
        let id  =  this.change_id
        this.init_handle(id)
      }
    },
    // 跳转到详情页
    goDetail(row) {
      if (row.id) {
        this.$router.push({ name: 'tripDetail', query: { id: JSON.stringify(row.id) } })
      }else{
        this.$message('id不存在无法进入详情页');
      }
      // alert('详情')
      // return
      // this.$router.push({ path: '/batchDetail/'+row.id })
    },

    init_id() {
      let cookie_id
      const cookies = document.cookie.split(';');
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.startsWith('batchDetailID=')) {
          cookie_id = cookie.substring(14);
          console.log('ID:', cookie_id);
          // alert(cookie_id)
          // 在这里可以将获取的 ID 值赋给组件的属性或进行其他操作
          break;
        }
      }
      // 获取路由中传递的参数
      const id = this.$route.params.id ? this.$route.params.id : cookie_id;
      this.patches_id = id
      console.log(id); // 输出路由传递的 id 值
      // alert(id)
      if (id) {
        document.cookie = `batchDetailID=${id}`;
      }

      this.init_handle(id)
    },
    init_handle(id){
      if (id) {
        let params={
          'id': id ,
          // 'step':this.change_buzou,
          // 'step_status':this.change_status
        }
        get_one_databatches_detail(params).then(res => {
          this.databatches_detail = res
          console.log(res, 'get_one_databatches_detail111');
          this.ruleForm = JSON.parse(JSON.stringify(res));
          // alert(111)
        }).catch(err => {
          // alert(222)
          console.log(err)
        })
      }
      this.get_databatches(id)//批次列表
      this.get_tripList(id) //Trip列表
      this.get_batch_trip_config(id)//获取配置
    },
    get_batch_trip_config(id){
      // let
      batch_trip_config({'id':id}).then(res => {
          this.batch_trip_configData = res.results
          // alert(111)
          // console.log(this.batch_trip_configData,'数据1');
        }).catch(err => {
          // alert(222)
          console.log(err)
        })
    },
    // 获取批次
    get_databatches(id) {
      databatches({'sort':'-id','is_completed':false}).then(res => {
        // console.log(res, '111');
        this.databatchesData = res.results
        console.log(this.databatchesData, 'get_databatches');
        this.change_id = id*1
      }).catch(err => {
        console.log(err)
      })
    },
    //获取列表
    get_tripList(patches_id) {
      let id = patches_id||this.patches_id
      let params={
          'data_batches': id,
          'step':this.change_buzou,
          'step_status':this.change_status
        }

      // alert(111)
      get_trip_from_databatches(params).then(res => {

        this.tripListData = res.results
        console.log(this.tripListData, 'get_tripList');

        this.change_id = id*1


      }).catch(err => {
        console.log(err)
      })
    },

    // 获取大步骤状态 接口
    getStatus(step_key, status_list) {
      if (!step_key) {
        status_list.length = 0;
        return
      }
      let params={
        'patches_id':this.patches_id||this.ruleForm.id,
        'step_key': step_key,
      }
      step_status_list(params).then(res => {
        console.log(res.results, '获取大步骤状态 接口');
        status_list.length = 0;
        status_list.push(...res.results);
      }).catch(err => {
        console.log(err)
      })
    }

  }
}
</script>
<style>
.cell {
  font-size: 13px;
}

.el-table th,
.el-table td {
  padding: 9px 0;
}

.el-card__header {
  padding: 10px 20px;
}

.el-card__body {
  padding: 10px 20px;
}

body .el-table th.gutter {
  display: table-cell !important;
}
</style>
<style lang="scss">
// html body   .el-table__body-wrapper.is-scrolling-none {
//     min-height: 100% !important;
// }
html body .el-table__body-wrapper {
  height: 100% !important; //具体百分比可以根据自身情况调整
}

#moduledtail {
  .el-table {
    width: 360px !important;
  }
}


.margin {
  margin-right: 10px;
}

.cell {
  font-size: 13px;

  .el-table__indent {
    padding-left: 0 !important
  }
}

.el-table th,
.el-table td {
  padding: 9px 0;
}

.el-card__header {
  padding: 10px 20px;
}

body .el-table th.gutter {
  display: table-cell !important;
}

// .el-icon-circle-close::before{
//   color:red!important;
//   background: red!important;
// }
#copy:hover {
  color: blue;
}
</style>
<style scoped>
.st-table {
  padding: 10px;
}

table {
  border-collapse: collapse;
}

table,
th,
td {
  border: 0.5px solid rgba(204, 204, 204, 0.6)
}

td {
  height: 40px;
  min-width: 180px;
}

.bg {
  background: rgba(204, 204, 204, 0.6);
}

td {
  text-align: center;
  box-sizing: border-box;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
  word-break: break-all;
  line-height: 23px;
  padding-left: 10px;
  padding-right: 10px;
  font-size: 13px;
}

td:nth-child(odd) {
  background: rgba(137, 207, 240, 0.6);
  text-align: center;

}

#path-info tr td:nth-child(1) {
	background: rgba(137, 207, 240, 0.6);
	text-align: center;
}
#path-info tr td:nth-child(n+2) {
	background: #FFF;
	text-align: center;
}

.customers {
  margin-bottom: 10px;
}

#moduledtail button {
  margin-right: 20px;
}

/* 分隔样式 */
.custom-divider {
  border-top: 2px solid blue;
}
.gray-cell {
  background-color: #ccc !important; /* 灰色背景颜色 */
}

.align-left {
  text-align: left; /* 左对齐 */
}
html body #batchDetail .align-left {
  text-align: left; /* 左对齐 */
}


</style>
