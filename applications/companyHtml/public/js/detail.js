let detail = {
  template:'#detail',
  data(){
    return{
      // videoUrl: '',
      progress: 0,
      Props: {
        id: ''
      },
      tableData: {}
    }
  },
  created() {
    this.Props = this.$route.params
    console.log(this.Props);
    // let params = {
    //   id: this.Props.id,
    //   record: 2,
    //   // country:
    // }

    // url: `http://192.168.1.36:2020/scene_detail/${this.Props.id}`,
    axios({
      method: 'get',
      // url: `http://192.168.1.36:2020/scene_detail/${this.Props.id}`,
      url: `http://118.194.240.189:38393/ld_net_api/scene_detail/${this.Props.id}`,
      params:{
        // id: this.Props.id,
        record: 2,
        country:  this.language = localStorage.getItem('country')
      }
    }).then((res) => {
      res.data.scene_info.forEach(subelement => {//行内有几个环境大类
        subelement.data.forEach(data => {//大类有多少小场景
          data.color = this.generateColor(data.id);//赋予颜色
          console.log('%c ' + data.display_name + data.color, 'color:' + data.color)
        })
      })

      this.tableData = res.data
      this.videoSrc = this.tableData.video_path
      // this.videoSrc =  'http://192.168.1.36:7000/site1/ld_sm_statics/video/test_info.mp4'
     
      
    })
  },
  mounted() {
    
  },
  methods: {
    // 生成颜色算法
    // generateColor(value) {
    //   // 将数据值转为字符串
    //   const strValue = String(value);
    //   // 计算字符串的哈希值
    //   let hash = 0;
    //   for (let i = 0; i < strValue.length; i++) {
    //     hash = strValue.charCodeAt(i) + ((hash << 5) - hash);
    //   }
    //   // 计算颜色值
    //   const color = Math.floor(Math.abs(Math.sin(hash) * 16777215) % 16777215).toString(16);
    //   return "#" + "0".repeat(6 - color.length) + color;
    // },
    generateColor(value) {
      const strValue = String(value);
      let hash = 0;
      for (let i = 0; i < strValue.length; i++) {
        hash = strValue.charCodeAt(i) + ((hash << 5) - hash);
      }
      const color = Math.floor(Math.abs(Math.sin(hash) * 16777215) % 16777215);
      // 在蓝色和黑色背景上显示的颜色需要更亮，将颜色的红绿蓝值都设置为大于128
      const r = Math.max(128, (color >> 16) & 0xff).toString(16);
      const g = Math.max(96, (color >> 8) & 0xff).toString(16);
      const b = Math.max(32, color & 0xff).toString(16);
      return "#" + r.padStart(2, "0") + g.padStart(2, "0") + b.padStart(2, "0");
    },
    
    updateProgress() {
      const videoPlayer = this.$refs.videoPlayer;
      const currentTime = videoPlayer.currentTime;
      const duration = videoPlayer.duration;
      this.progress = (currentTime / duration) * 100;
    }
  }
}
