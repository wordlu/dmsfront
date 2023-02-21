<template>
  <div id="detail">
    <div class="title">
      <span>{{$ls.get('language')=='en'?'Scene detail page':'场景详情页'}}</span>
      <el-row>
        <el-col :span="6">
        </el-col>
      </el-row>
    </div>
    <el-divider></el-divider>
    <!-- <span class="sc">
          场景详情页
        </span> -->



    <!-- <el-table :data="tableData" border style="width: 100%" :header-cell-style="{ background: '#7fa077', color: '#606266' }">
            <el-table-column prop="label" :label="$t('sceanrioBank.scenarioDisplay')" width="140">
            </el-table-column>
            <el-table-column prop="value" :label="$t('sceanrioBank.value')">
            </el-table-column>
          </el-table> -->
    <table class="bordered">
      <thead>
        <tr>
          <th class="orange">{{$ls.get('language')=='en'?'Scene display page':'场景展示页'}}</th>
          <th class="orange">{{$ls.get('language')=='en'?'Numerical value':'数值'}}</th>
        </tr>
      </thead>
      <tbody>
        <!-- <tr v-for="(item, index) in data" :key="index">
            <td>{{ item.city }}</td>
            <td>{{ item.duration_time }} hours</td>
          </tr> -->
        <tr>
          <td>{{$ls.get('language')=='en'?'Scene ID':'场景ID'}}</td>
          <td>{{ tableData.scene_id }}</td>
        </tr>
        <tr>
          <td>{{$ls.get('language')=='en'?'Duration (seconds)':'时长（秒）'}}</td>
          <td>{{ tableData.duration_time }}</td>
        </tr>
        <tr>
          <td>{{$ls.get('language')=='en'?'Mileage (m)':'里程（米）'}}</td>
          <td>{{ tableData.duration_distance }}</td>
        </tr>
        <tr>
          <td>{{$ls.get('language')=='en'?'city':'城市'}}</td>
          <td>{{$ls.get('language')=='en'?tableData.city_en :tableData.city }}</td>
        </tr>
        <tr>
          <td>{{$ls.get('language')=='en'?'Scene type':'场景类型'}}</td>
          <td>
            <div v-for="item in  tableData.scene_info">
              {{$ls.get('language')=='en'?item.name_en:item.name}}:
              <!-- <br>
                      {{item.name_en }} -->
              <span v-for="(subitem, index) in item.data" :style="{ color: subitem.color }">{{ $ls.get('language')=='en'?subitem.code_name:subitem.display_name }}<span
                  v-if="index < item.data.length">、</span></span>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <!-- <video autoplay muted>
        <source src="your_video_url_without_audio.mp4" type="video/mp4">
      </video> -->
    <!-- 视频 -->
    <!-- <div>
        <video ref="videoPlayer" width="640" height="360" autoplay>
          <source :src="videoSrc" type="video/mp4">
        </video>
      </div> -->

    <div  id="videoPlayer">
      <video ref="videoPlayer" class="video-player" @timeupdate="updateProgress" loop controls>
        <!-- <source :src="tableData.video_path" type="video/mp4"> -->
        <source src="http://192.168.1.36:7000/site1/ld_sm_statics/video/test_info.mp4" type="video/mp4">


      </video>

      <!-- <div class="progress-bar">
        <div class="progress" :style="{ width: progress + '%' }"></div>
      </div> -->
    </div>



  </div>
</template>

<script>
import { scene_detail } from '@/api/company.js'
export default {
  name: 'HelloWorld',
  data() {
    return {
      videoUrl: './飞书20230220-162000.mp4',
      progress: 0,

      Props: {
        id: ''
      },
      tableData: {}
    }
  },
  created() {
    this.Props = this.$route.params
    // console.log(this.Props);
    console.log(this.Props, 'shuju ');
    let params = {
      id: this.Props.id,
      record: 2,
      // country:
    }
    scene_detail(params).then(res => {

      res.data.scene_info.forEach(subelement => {//行内有几个环境大类
          subelement.data.forEach(data => {//大类有多少小场景
            data.color = this.generateColor(data.id);//赋予颜色
            // console.log(data.display_name+data.code_name+ `颜色是` +data.color);
            console.log('%c ' + data.display_name + data.color, 'color:' + data.color)
          })
          // data.color = this.generateColor(data.code_name);
        })
      console.log(res.data, 'res');

      this.tableData = res.data
      this.videoSrc = this.tableData.video_path



    }).catch(err => {

    })
  },
  mounted() {
    // this.$refs.videoPlayer.play();
  },
  methods: {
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
    updateProgress() {
      const videoPlayer = this.$refs.videoPlayer;
      const currentTime = videoPlayer.currentTime;
      const duration = videoPlayer.duration;

      this.progress = (currentTime / duration) * 100;
    }
  }

}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.orange {}

.title {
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

.bordered {
  margin: 2% 10% 2% 10%;
  border-collapse: collapse;
}

.bordered th,
.bordered td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: left;
  color: white;

}

.bordered th {
  /* background-color: #f2f2f2; */
  color: orange;
}

.progress-bar {
  width: 100%;
  height: 5px;
  background-color: #ddd;
  margin-top: 10px;
}

.progress {
  height: 100%;
  background-color: #007aff;
  transition: width 0.1s linear;
}

.video-player {
  width: 70%;

  height: auto;
}
#videoPlayer{
  text-align: left;
  margin: 0% 10%;
  padding: 2% 0;

}
</style>
