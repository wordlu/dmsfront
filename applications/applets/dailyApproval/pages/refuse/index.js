const { request } = require('../../utils/request.js');


Page({
  data: {
    params: null,
    comments: ''
  },
  onLoad: function (options) {
    const params = JSON.parse(options.params)
    this.setData({
      params
    })
  },
  onPullDownRefresh() {
    
    tt.stopPullDownRefresh();
  },
  refuse() {
    const params = this.data.params
    params.comments = this.data.comments
    request({
      url: `/func-approve-flow`,
      method: 'POST',
      data: params
    }).then(res => {
      tt.showToast({
        title: '审核完成',
        icon: 'success',
        "duration": 3000,
        success(res) {
          console.log(JSON.stringify(res));
          setTimeout(() => {
            tt.redirectTo({
              url: '../index/index',
              success(res) {
                console.log('页面导航成功:', JSON.stringify(res));
              },
              fail(res) {
                console.log('页面导航失败:', JSON.stringify(res));
              }
            });
          }, 2000);
        },
        fail(res) {
          console.log(`showToast fail: ${JSON.stringify(res)}`);
        }
      });
      
    })
  },
  bindTextAreaBlur(e) {
    const comments = e.detail.value
    this.setData({
      comments
    })
  },
  gotopage(e) {
    const id = this.data.params.step
    tt.redirectTo({
      "url": `../details/index?id=${id}`,
      success(res) {
        console.log(JSON.stringify(res));
      },
      fail(res) {
        console.log(`navigateTo fail: ${JSON.stringify(res)}`);
      }
    })
  }
})
