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
      <!-- <el-radio-group v-model="country" class="countrychange" size="mini">
              <el-radio-button class="countryitem" label="Germany">德国</el-radio-button>
              <el-radio-button class="countryitem" label="China">中国</el-radio-button>
            </el-radio-group> -->
      <!--  -->

      <div class="countrychange">

        <span class="country_btn2" :style="{backgroundColor: country== 'Germany'? '#EE771C' : 'transparent'}" @click="countryset('Germany')">
          <el-link class="links" href="/Germany">{{$ls.get('language')=='en'?'Germany':'德国'}}</el-link>
          <!-- <span v-bind:class="{ 'hover-class': isHovering }" v-on:mouseover="isHovering = true" v-on:mouseout="isHovering = false">主页</span> -->
        </span>
        <span class="country_btn"  :style="{backgroundColor: country== 'China' ? '#EE771C' : 'transparent'}" @click="countryset('China')">
          <el-link class="links" href="/China" >{{$ls.get('language')=='en'?'China':'中国'}}</el-link>
        </span>
      </div>


      <!-- <el-row>
            <el-col :span="12" class="gohome_btn">

              <el-link class="links" href="/en">德国</el-link>
            </el-col>
            <el-col :span="12" class="gohome_btn">
              <el-link class="links" href="/cn">中国</el-link>
            </el-col>
          </el-row> -->



      <!--  -->
      <br>
      <br>
      <!-- 申请数据 -->
      <!-- <button></button> -->
      <!-- HTML代码 -->
      <div class="shenqing">
        <a :href="mailLink">{{$ls.get('language')=='en'?'Application data':'申请数据'}}</a>
      </div>

      <!-- <a href="mailto:recipient@example.com?subject=场景数据申请&body=亲爱的亮道：姓名_______公司:_______职位：______.我希望获得以下场景：【客户勾选的场景列表】">发送邮件</a> -->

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
          <!-- <el-table-column prop="trip_id" width="70" label="场景ID">
                      <template slot-scope="scope">
                        <el-link @click="seeInfo(scope.row)" type="primary">{{ scope.row.trip_id }}</el-link>
                      </template>
                    </el-table-column> -->
          <el-table-column width="100" :label="$ls.get('language')=='en'?'Scene ID':'场景ID'" show-overflow-tooltip >
            <template slot-scope="scope">
              <el-link @click="openDetail(scope.row)" type="primary">{{ scope.row.scene_id }}</el-link>
            </template>
          </el-table-column>
          <el-table-column width="100" :label="$ls.get('language')=='en'?'information':'信息'" >
            <template slot-scope="scope">

              <!-- <el-link @click="openvideo(scope.row)" type="primary">{{ scope.row.scene_id }}</el-link> -->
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
              <!-- {{ scope.row.city_en }} -->

            </template>
          </el-table-column>
          <el-table-column prop="start_time"  :label="$ls.get('language')=='en'?'Scene type':'场景类型'">
            <template slot-scope="scope">
              <!-- {{ scope.row.city }}
                      <br>
                      {{ scope.row.city_en }} -->
              <div v-for="item in  scope.row.scene_info">
                {{$ls.get('language')=='en'?item.name_en:item.name}}:


                <!-- <br>
                        {{item.name_en }} -->
                <span v-for="(subitem, index) in item.data" :style="{ color: subitem.color }">{{ $ls.get('language')=='en'?subitem.code_name:subitem.display_name
                }}<span v-if="index < item.data.length">、</span></span>
              </div>
            </template>
          </el-table-column>

          <!-- 预览图片  :preview-src-list="scope.row.trigger_img"-->
          <el-table-column :label="$ls.get('language')=='en'?'picture':'图片'" width="300">
            <template slot-scope="scope">
              <!-- http://192.168.1.36:7000/site1/ld_sm_statics/img/60/TriggerTime/Trigger_EgoObj_727.jpg -->
              <el-image :lazy='true' style="width: 100%; height: auto"
                src="http://192.168.1.36:7000/site1/ld_sm_statics/img/60/TriggerTime/Trigger_EgoObj_727.jpg">
                <!-- <el-image :lazy='true' style="width: 100%; height: auto" :src="scope.row.trigger_img"> -->
                <div class="error_img" slot="error">
                  此场景不包含Trigger time信息
                </div>
              </el-image>
              <!-- <img src="https://upload-images.jianshu.io/upload_images/5809200-a99419bb94924e6d.jpg?imageMogr2/auto-orient/strip%7CimageView2/2/w/1240" alt=""> -->
            </template>
          </el-table-column>
          <!-- 查看详情 跳转场景详情页 -->
          <!-- <el-table-column :label="$t('sceanrioBank.video')" width="200" show-overflow-tooltip>
                      <template slot-scope="scope">
                        <el-link @click="openvideo(scope.row)" type="primary">{{$t('sceanrioBank.preview')}}</el-link>
                      </template>
                    </el-table-column> -->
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
      // radio4: '德国',
      country: 'Germany',
      recipient: 'lddm@liangdao.ai', //发送的地址
      // subject: '场景数据申请-【当前日期格式：yyyy-MM-dd】。',
      body: '亲爱的亮道：\n姓名:\n公司:\n职位：\n我希望获得以下场景：\n场景ID， 场景类型\n',
    }
  },
  created() {
    this.getData()





  },
  mounted() {
    // var hostname = window.location.hostname;
    var path = window.location.pathname;
    console.log(path,'path');
    var regex = /\//g;
    this.country = path.replace(regex, "");
    console.log(this.country);

    // duoyuyan
    // 获取之前的语言选择
    this.language = this.$ls.get('language')||'zh'
    // if (language === 'zh') {
    //   // 设置Vue应用程序的语言为中文
    // } else {
    //   // 设置Vue应用程序的语言为其他语言
    // }


  },
  computed: {
    countryset(c){
      this.country = c
    },
    mailLink() {
      // if (!this.selectData.length) {
      //   this.$message('请选择场景进行申请');

      // }
      let params = {
        record: 3,
        country: this.country
      }

      apply_data(params).then(res => {
        console.log(res.data.email_addr,'地址');
        this.recipient = res.data.email_addr||this.recipient
      })

      // 获取当前日期
      const today = new Date();
      const dateString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;


      // this.selectData.scene_info.forEach()
      let newbody = this.body
      this.selectData.forEach(element => {//有几个行
        console.log(element);
        newbody += element.scene_id + ',' + element.mailData

        // this.body+=element
        // element.forEach(subelement => {//行内有几个环境大类
        //   subelement.data.forEach(data => {//大类有多少小场景
        //   })
        // })

      });



      // 将属性拼接成mailto链接
      const href = `mailto:${this.recipient}?subject=${encodeURIComponent(`场景数据申请-【${dateString}】`)}&body=${encodeURIComponent(newbody)}`;
      return href;

      // // 将属性拼接成mailto链接
      // const href = `mailto:${this.recipient}?subject=${encodeURIComponent(this.subject)}&body=${encodeURIComponent(this.body)}`;
      // return href;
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
          // id: self.$Base64.encode(JSON.stringify(params))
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
        console.log(res.data, '成功数据');



        // this.$message({
        //   message: '恭喜你，这是一条成功消息',
        //   type: 'success'
        // });

        this.tableData = res.data
        this.addcolor() //真实数据着色

      }).catch(err => {
        this.$message.error(err);
        // return
        // 模拟数据
        this.tableData = [
          {
            "city": "北京",
            "city_en": "Beijing",
            "duration_distance": 130,
            "duration_time": 12,
            "scene_id": 5,
            "scene_info": [
              {
                "name": "测试环境",
                "name_en": "environments",
                "data": [{
                  "code name": "qingt",
                  "display_name": "晴天",
                  "id": 122
                },
                {
                  "code_name": "gaiosu",
                  "display_name": "高速公路",
                  "id": 1
                },
                {
                  "code_name": "gaiosu",
                  "display_name": "并排3车道",
                  "id": 2
                },
                {
                  "code_name": "gaiosu",
                  "display_name": "动态物体密度10-20",
                  "id": 21
                },
                {
                  "code_name": "gaiosu",
                  "display_name": "卡车密度1-5",
                  "id": 3
                },

                ],

              },
              {
                "name": "物体",
                "name_en": "environments1",
                "data": [{
                  "code name": "PeriphObjDensity",
                  "display_name": "轿车",
                  "id": 12
                },
                {
                  "code_name": "DymObjDensity",
                  "display_name": "卡车",
                  "id": 13
                },
                {
                  "code_name": "gaiosu",
                  "display_name": "面包车",
                  "id": 11
                },
                ],

              }


            ]
          }
        ];
        this.addcolor()//模拟数据着色


      })
      // console.log('getdata');
    },

    getRowKeys(row) {
      return row.scene_id
    },
    handleSelectionChange(val) {
      console.log(val);
      // let self = this
      this.selectData = val
      // val.forEach(element=>{
      //   element.mailData = this.getCellValue(element.index,3)
      //   console.log(element.mailData);
      // })

    },
    // getCellValue(row, column) {
    //   return this.$refs.multipleTable.getCell(row, column).$el.textContent;
    // },
    //增加颜色
    addcolor() {
      this.tableData.forEach((element, index) => {//有几个行
        element.index = index
        element.mailData = ''

        element.scene_info.forEach(subelement => {//行内有几个环境大类
          element.mailData += (subelement.name + ':')
          // element.mailData+=subelement.name_en
          subelement.data.forEach(data => {//大类有多少小场景
            element.mailData += (data.display_name + '、')
            data.color = this.generateColor(data.id);//赋予颜色
            // console.log(data.display_name+data.code_name+ `颜色是` +data.color);
            console.log('%c ' + data.display_name + data.color, 'color:' + data.color)
          })
          // data.color = this.generateColor(data.code_name);

        })
        element.mailData += `\n`


      });
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style  scoped>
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
  /* background: red; */
  /* left: 20px;
  top: 93px;
  width: 112px;
  height: 23px; */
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
  /* width: 100%; */
  /* height: 100px; */
  /* background: red; */
  margin-left: 5%;
}




html #tableStyle .el-button--primary.is-active,
.el-button--primary:active {
  background-color: red;
  border-color: red;
  /* color: #fff; */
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



/* html #tableStyle .el-table__body-wrapper {
  background-color: transparent;
}


 html #tableStyle .el-table__header-wrapper {
  background-color: transparent;
}


 html #tableStyle .el-table__body tbody tr {
  background-color: transparent;
} */


/* html #tableStyle .el-table__body tbody tr:hover {
  background-color: rgba(0, 0, 0, 0.05);
} */




.countrychange {
  width: 418px;
  height: 32px;
  border-radius: 4px;
  color: rgba(255, 255, 255, 1);
  /* border: 1px solid rgba(219, 219, 219, 1); */

  /* transform:scaleY (0.5);
  transform:scaleX (0.5); */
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
  /* background: #EE771C 100%; */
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




 /* /deep/ .el-table tbody tr:hover>td { background-color: 你要改变的颜色 } */

/* #my-element {
  pointer-events: none;
} */
</style>
<style >
.el-table--enable-row-hover .el-table__body tr:hover>td.el-table__cell{
  background-color: black !important;
  cursor: default;

}
</style>



