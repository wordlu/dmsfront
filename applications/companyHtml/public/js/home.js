let home = {
  template:'#home',
  data(){
    return{
      laguage:'',
      tableData: [],
      selectData: [],
      country: 'China',  //    China/Germany
      recipient: 'lddm@liangdao.ai', //发送的地址lddm@liangdao.ai
      recipient_Germany: 'lddm@liangdao.ai', //发送的地址lddm@liangdao.ai
      body: '亲爱的亮道：\n姓名:\n公司:\n职位：\n我希望获得以下场景：\n场景ID， 场景类型\n',
      body_en:`Dear LiangDao:\nName:\nCompany:\nPosition：\nI'm intrested in the following Scenario and hope to get data:\nID， Scene Type\n`,
    }
  },
  created() {
    this.getData()
    localStorage.setItem('country', this.country)
    
  },
  mounted() {
    let path = window.location.pathname;
    let regex = /\//g;
    // this.country = path.replace(regex, "");
    // 获取之前的语言选择
    this.language = localStorage.getItem('language')||'zh'


  },
  computed: {
    
    mailLink() {
      
      // 获取当前日期
      const today = new Date();
      const dateString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
      let newbody = localStorage.getItem('language')=='en'?this.body_en:this.body
      this.selectData.forEach(element => {//有几个行
        console.log(element);
        newbody += element.scene_id + ',' + element.mailData
      });
      // 将属性拼接成mailto链接
      let href
      if (localStorage.getItem('language')=='en') {
        href = `mailto:${this.recipient_Germany}?subject=${encodeURIComponent(`Scenario Application-【${dateString}】`)}&body=${encodeURIComponent(newbody)}`;
      }else{
        href = `mailto:${this.recipient}?subject=${encodeURIComponent(`场景数据申请-【${dateString}】`)}&body=${encodeURIComponent(newbody)}`;
      } 
      
      return href;
    },
  },
  methods: {
    countryset(c,url){
      this.country = c
      window.location.href=url
    },
    updatato(){
      let params = {
        record: 3,
        country: this.country
      }
      axios({
        method: 'get',
        // url: 'http://192.168.1.36:2020/apply_data',
        url: 'http://118.194.240.189:38393/ld_net_api/apply_data',
        params
      }).then((res) => {
        // this.recipient = res.data.email_addr||this.recipient
      })
    },
    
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
          id: row.scene_id,
          // country:this.country
        }
      })
      console.log(routeUrl, 'routeUrl');
      // window.open(routeUrl.href, '_blank');
      window.open(routeUrl.href, '_self');
    },
    // 生成颜色算法
    generateColor(value) {
      const strValue = String(value);
      let hash = 0;
      for (let i = 0; i < strValue.length; i++) {
        hash = strValue.charCodeAt(i) + ((hash << 5) - hash);
      }
      const color = Math.floor(Math.abs(Math.sin(hash) * 16777215) % 16777215);
      // 在蓝色和黑色背景上显示的颜色需要更亮，将颜色的红绿蓝值都设置为大于128
      const r = Math.max(128, (color >> 16) & 0xff).toString(16);
      const g = Math.max(128, (color >> 8) & 0xff).toString(16);
      const b = Math.max(128, color & 0xff).toString(16);
      return "#" + r.padStart(2, "0") + g.padStart(2, "0") + b.padStart(2, "0");
    },
    getData() {
      axios({
        method: 'get',
        // url: 'http://192.168.1.36:2020/get_info_list',
        url: 'http://118.194.240.189:38393/ld_net_api/get_info_list',
        params: {
          record:1,
          country:this.country
        }
      }).then((res) => {
        this.tableData = res.data
        this.addcolor()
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
          
          if (localStorage.getItem('language')=='en') {
            element.mailData += (subelement.name_en + ':')
          }else{
            element.mailData += (subelement.name + ':')
          }
          subelement.data.forEach((data,index) => {
            if (localStorage.getItem('language')=='en') {
              element.mailData += (data.code_name + (index === subelement.data.length - 1 ? '' : '、'));
            } else {
              element.mailData += (data.display_name + (index === subelement.data.length - 1 ? '' : '、'));
            }
            
            data.color = this.generateColor(data.id);
            console.log('%c ' + data.display_name + data.color, 'color:' + data.color)
          })
          
        })
        element.mailData += `\n`
      });
    }
  }
}
