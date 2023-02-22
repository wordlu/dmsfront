<template>
  <div id="home">
    <div class="title">
      <span>{{$ls.get('language')=='en'?'List of high-value scenarios':'高价值场景列表'}}</span>
      <el-row>
        <el-col :span="6">
        </el-col>
      </el-row>
    </div>
    <el-divider></el-divider>
    <div id="content">
      <!-- 国别切换 -->
      <div class="countrychange">
        <span class="country_btn2" :style="{backgroundColor: country== 'Germany'? '#EE771C' : 'transparent'}" @click="countryset('Germany')">
          <el-link class="links" href="/Germany">{{$ls.get('language')=='en'?'Germany':'德国'}}</el-link>
          <!-- <span v-bind:class="{ 'hover-class': isHovering }" v-on:mouseover="isHovering = true" v-on:mouseout="isHovering = false">主页</span> -->
        </span>
        <span class="country_btn"  :style="{backgroundColor: country== 'China' ? '#EE771C' : 'transparent'}" @click="countryset('China')">
          <el-link class="links" href="/China" >{{$ls.get('language')=='en'?'China':'中国'}}</el-link>
        </span>
      </div>
      <br>
      <br>
      <!-- 申请数据 -->
      <!-- HTML代码 -->
      <div class="shenqing">
        <a :href="mailLink">{{$ls.get('language')=='en'?'Application data':'申请数据'}}</a>
      </div>
      <br>
      <br>
      <div id="tableStyle">
        <!-- 场景集列表 -->
        <el-table id="my-element" ref="multipleTable" :data="tableData" tooltip-effect="dark" style="width: 90%;background-color: transparent" :row-key="getRowKeys"
          :header-cell-style="{ background: '#0d192d', color: 'white' }" :row-style="{ background: '#0d192d', color: 'white'  }" :row-hover-class="{ background: '#0d192d', color: 'black'  }"
          :row-class-name="''"
          border
          @selection-change="handleSelectionChange">
          <el-table-column type="selection" :reserve-selection="true" width="55">
          </el-table-column>
          <el-table-column width="100" :label="$ls.get('language')=='en'?'Scene ID':'场景ID'" show-overflow-tooltip >
            <template slot-scope="scope">
              <el-link @click="openDetail(scope.row)" type="primary">{{ scope.row.scene_id }}</el-link>
            </template>
          </el-table-column>
          <el-table-column width="100" :label="$ls.get('language')=='en'?'information':'信息'" >
            <template slot-scope="scope">
              {{ scope.row.duration_distance }}m
              <br>
              {{ scope.row.duration_time }}s
            </template>
          </el-table-column>
          <el-table-column prop="ego_drive_distance_m" width="100" :label="$ls.get('language')=='en'?'city':'城市'" show-overflow-tooltip>
            <template slot-scope="scope">
              {{$ls.get('language')=='en'?scope.row.city_en: scope.row.city}}
              {{ }}
              <br>
            </template>
          </el-table-column>
          <el-table-column prop="start_time"  :label="$ls.get('language')=='en'?'Scene type':'场景类型'">
            <template slot-scope="scope">
              <div v-for="(item,index) in  scope.row.scene_info" :key="index">
                {{$ls.get('language')=='en'?item.name_en:item.name}}:
                <span v-for="(subitem, index) in item.data" :style="{ color: subitem.color }" :key="index">{{ $ls.get('language')=='en'?subitem.code_name:subitem.display_name
                }}<span v-if="index < item.data.length">、</span></span>
              </div>
            </template>
          </el-table-column>

          <!-- 预览图片  :preview-src-list="scope.row.trigger_img"-->
          <el-table-column :label="$ls.get('language')=='en'?'picture':'图片'" width="300">
            <template>
              <!-- http://192.168.1.36:7000/site1/ld_sm_statics/img/60/TriggerTime/Trigger_EgoObj_727.jpg -->
              <el-image :lazy='true' style="width: 100%; height: auto"
                src="http://192.168.1.36:7000/site1/ld_sm_statics/img/60/TriggerTime/Trigger_EgoObj_727.jpg">
                <div class="error_img" slot="error">
                  此场景不包含Trigger time信息
                </div>
              </el-image>
            </template>
          </el-table-column>
          <!-- 查看详情 跳转场景详情页 -->
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
import { get_info_list, apply_data } from '@/api/company.js'
export default {
  name: 'home',
  data() {
    return {
      language:'',
      tableData: [],
      selectData: [],
      country: 'Germany',
      recipient: 'lddm@liangdao.ai', //发送的地址
      body: '亲爱的亮道：\n姓名:\n公司:\n职位：\n我希望获得以下场景：\n场景ID， 场景类型\n',
    }
  },
  created() {
    this.getData()
  },
  mounted() {
    let path = window.location.pathname;
    console.log(path,'path');
    let regex = /\//g;
    this.country = path.replace(regex, "");
    console.log(this.country);

    // 获取之前的语言选择
    this.language = this.$ls.get('language')||'zh'
  },
  computed: {
    countryset(c){
      this.country = c
    },
    mailLink() {
      let params = {
        record: 3,
        country: this.country
      }
      apply_data(params).then(res => {
        this.recipient = res.data.email_addr||this.recipient
      })
      // 获取当前日期
      const today = new Date();
      const dateString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
      let newbody = this.body
      this.selectData.forEach(element => {//有几个行
        console.log(element);
        newbody += element.scene_id + ',' + element.mailData
      });
      // 将属性拼接成mailto链接
      const href = `mailto:${this.recipient}?subject=${encodeURIComponent(`场景数据申请-【${dateString}】`)}&body=${encodeURIComponent(newbody)}`;
      return href;
    },
  },
  methods: {
    tableRowClassName({row, rowIndex}) {
        return 'touming';
      },
    openDetail(row) {
      console.log('dakai', row);
      // console.log(row);
      let self = this
      let routeUrl = self.$router.resolve({
        name: 'detail',//场景详情页
        params: {
          id: row.scene_id
        }
      })
      console.log(routeUrl, 'routeUrl');
      // window.open(routeUrl.href, '_blank');
      window.open(routeUrl.href, '_self');


    },
    // 生成颜色算法
    generateColor(value) {
      // 将数据值转为字符串
      const strValue = String(value);
      // 计算字符串的哈希值
      let hash = 0;
      for (let i = 0; i < strValue.length; i++) {
        hash = strValue.charCodeAt(i) + ((hash << 5) - hash);
      }
      // 计算颜色值
      const color = Math.floor(Math.abs(Math.sin(hash) * 16777215) % 16777215).toString(16);
      return "#" + "0".repeat(6 - color.length) + color;
    },
    getData() {
      get_info_list().then(res => {
        this.tableData = res.data
        this.addcolor() //真实数据着色
      }).catch(err => {
        this.$message.error(err);
      })
    },

    getRowKeys(row) {
      return row.scene_id
    },
    handleSelectionChange(val) {
      console.log(val);
      this.selectData = val

    },
    //增加颜色
    addcolor() {
      this.tableData.forEach((element, index) => {//有几个行
        element.index = index
        element.mailData = ''
        element.scene_info.forEach(subelement => {//行内有几个环境大类
          element.mailData += (subelement.name + ':')
          subelement.data.forEach(data => {//大类有多少小场景
            element.mailData += (data.display_name + '、')
            data.color = this.generateColor(data.id);//赋予颜色
            console.log('%c ' + data.display_name + data.color, 'color:' + data.color)
          })
        })
        element.mailData += `\n`
      });
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.shenqing {
  width: 120px;
  height: 30px;
  line-height: 30px;
  border-radius: 4px;
  background-color: rgba(238, 119, 28, 1);
  color: rgba(255, 255, 255, 1);
  font-size: 14px;
  text-align: center;
  font-family: PingFang SC;
  border: 1px solid rgba(187, 187, 187, 1);
}

.shenqing a {

  color: rgba(255, 255, 255, 1);

  text-align: center;
  font-family: PingFang SC;
  text-decoration: none;
}

#home {
  text-align: left;
}

#home .title {
  color: rgba(238, 119, 28, 1);
  font-size: 16px;
  text-align: left;
  font-family: SourceHanSansSC-regular;
  margin-left: 20px;
  margin-top: 14px;
  margin-bottom: -13px;
}

#content {
  text-align: left;
  margin-left: 5%;
}

html #tableStyle .el-button--primary.is-active,
.el-button--primary:active {
  background-color: red;
  border-color: red;
}

#tableStyle {
  background: rgb(13, 25, 45);
  padding: 0% 0 10% 0;
}

.el-table__header {
  background-color: rgb(13, 25, 45);
  /* 表头的背景颜色 */
}

.el-table__row--striped {
  background-color: rgb(13, 25, 45);
  /* 奇数行的背景颜色 */
}

.countrychange {
  width: 418px;
  height: 32px;
  border-radius: 4px;
  color: rgba(255, 255, 255, 1);
}

.countrychange span {
  width: 49%;
  display: inline-block;
  overflow: hidden;
  border: 1px solid rgba(219, 219, 219, 1);
  box-sizing: border-box;
}

.countrychange .links {
  height: 32px;
  color: rgba(255, 255, 255, 1);
}



.country_btn {
  text-align: center;
  position: relative;
  left: -7px;;
  border-radius: 0 4px 4px 0px ;
}

.country_btn2 {
  text-align: center;
  border-radius:  4px 0 0 4px ;
}

.el-table .touming{
  background: #f0f9eb;
}

</style>
<style >
.el-table--enable-row-hover .el-table__body tr:hover>td.el-table__cell{
  background-color: black !important;
  cursor: default;
}
</style>



