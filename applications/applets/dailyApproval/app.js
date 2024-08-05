import config from './config';

App({
  onLaunch: async function () {
    tt.showLoading({
      "title": "加载授权数据中...",
      "mask": true,
      success(res) {
        console.log(JSON.stringify(res));
      },
      fail(res) {
        console.log(`showLoading fail: ${JSON.stringify(res)}`);
      }
    });
    this.globalData.tokenPromise = this.requestAccess()
      .then(this.getToken)
      .then(tokendata => {
        // 存储 token 到本地
        // tt.setStorageSync('token', token);
        tt.setStorageSync('authToken', tokendata.access_token);
        tt.setStorageSync('account', tokendata.auth_info.preferred_username);
        this.globalData.token = tokendata.access_token;
        tt.hideLoading({ 
          success(res) {
            console.log(JSON.stringify(res));
          },
          fail(res) {
            console.log(`hideLoading fail: ${JSON.stringify(res)}`);
          }
        });
      })
      .catch(err => {
        tt.hideLoading({ 
          success(res) {
            console.log(JSON.stringify(res));
          },
          fail(res) {
            console.log(`hideLoading fail: ${JSON.stringify(res)}`);
          }
        });
        console.error('获取 token 失败:', err);
      });
  },
  requestAccess() {
    return new Promise((resolve, reject) => {
      tt.requestAccess({
        scopeList: [],
        success(res) {
          tt.hideLoading({ 
            success(res) {
              console.log(JSON.stringify(res));
            },
            fail(res) {
              console.log(`hideLoading fail: ${JSON.stringify(res)}`);
            }
          });
          if (res.code) {
            resolve(res.code);
          } else {
            reject(new Error('获取 access code 失败'));
          }
        },
        fail(err) {
          tt.hideLoading({ 
            success(res) {
              console.log(JSON.stringify(res));
            },
            fail(res) {
              console.log(`hideLoading fail: ${JSON.stringify(res)}`);
            }
          });
          reject(new Error(`获取 access code 接口调用失败: ${JSON.stringify(err)}`));
        }
      });
    });
  },
  getToken(code) {
    const app_id = config.appid;
    return new Promise((resolve, reject) => {
      const url = 'http://daily-report.118.194.240.189.nip.io:38394/api/func-exchange-token';
      tt.request({
        url: url,
        method: 'POST',
        data: { code, app_id, "oidc": "feishu" },
        success: (res) => {
          if (res.data) {
            // 判断权限
            if (res.data.auth_info.resource_access['dailyReport']) {
              resolve(res.data);
            } else {
              tt.showModal({
                "title": "该账号暂无该系统的权限",
                "content": "请先申请账号权限",
                "confirmText": "确认",
                "cancelText": "取消",
                "showCancel": true,
                success(res) {
                  tt.exitMiniProgram({  
                    success(res) {
                      console.log("权限",JSON.stringify(res));
                    },
                    fail(res) {
                      console.log(`exitMiniProgram fail: ${JSON.stringify(res)}`);
                    }
                  });
                },
                fail(res) {
                  tt.exitMiniProgram({  
                    success(res) {
                      console.log("权限",JSON.stringify(res));
                    },
                    fail(res) {
                      console.log(`exitMiniProgram fail: ${JSON.stringify(res)}`);
                    }
                  });
                }
            });
            }
          } else {
            reject(new Error('获取 token 失败'));
          }
        },
        fail: (err) => {
          reject(new Error(`获取 token 接口调用失败: ${err.message}`));
        }
      });
    });
  },
  // async autoLogin() {
  //   // 请求用户授权
  //   await tt.requestAccess({
  //     scopes: [],
  //     success: async (res) => {
  //       // _this.setData({
  //       //   userAccessToken: res.accessToken,
  //       // });
  //       this.globalData.userAccessToken = res.code;

  //       console.log("res.code===============", res.code)
  //       await this.getAccessToken(res.code);
  //     },
  //     fail: (err) => {
  //       console.error('用户授权失败', err);
  //       tt.showToast({
  //         title: '授权失败，请重试',
  //         icon: 'none'
  //       });
  //     }
  //   });
  // },
  // getAccessToken(userAccessToken) {
  //   tt.request({
  //     url: 'http://daily-report.118.194.240.189.nip.io:38394/api/func-exchange-token',
  //     method: 'POST',
  //     data: {
  //       code: userAccessToken, 
  //     },
  //     success: (res) => {
  //       if (res.data && res.data.access_token) {
  //         // 存储 token
  //         tt.setStorageSync('authToken', res.data.access_token);
  //         tt.setStorageSync('account', res.data.preferred_username);
  //         console.log('获取 token 成功:', res.data.access_token);
  //       } else {
  //         console.error('获取 token 失败:', res.data);
  //       }
  //     },
  //     fail: (err) => {
  //       console.error('======================================================获取服务器 cookie 失败', err);
  //     }
  //   });
  // },
  // checkLoginStatus() {
  //   tt.getUserInfo({
  //     success: (res) => {
  //       console.log('用户已登录', res);
  //       this.globalData.userInfo = res.userInfo;
  //       this.globalData.isLogged = true;
  //     },
  //     fail: (err) => {
  //       console.error('获取用户信息失败', err);
  //       this.globalData.isLogged = false;
  //     }
  //   });
  // },

  globalData: {
    // userInfo: null,
    // isLogged: false,
    // userAccessToken: null,
    token: null,
    tokenPromise: null
  }
})
