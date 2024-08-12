import config from './config';

App({
  onLaunch: async function () {
    tt.showLoading({
      "title": "加载授权数据中...",
      "mask": true
    });
    this.ensureToken()
  },
  async ensureToken() {
    const token = tt.getStorageSync('authToken');
    console.log("====token", token)
    if (token) {
      return Promise.resolve(token);
    }

    if (!this.globalData.tokenPromise) {
      await this.refreshToken()
    }

    return this.globalData.tokenPromise;
  },
  async refreshToken() {
    this.globalData.tokenPromise = this.requestAccess()
      .then(this.getToken)
      .then(tokendata => {
        this.globalData.tokenReady = true;
        // 存储 token 到本地
        tt.setStorageSync('authToken', tokendata.access_token);
        tt.setStorageSync('account', tokendata.auth_info.preferred_username);
        this.globalData.token = tokendata.access_token;
        tt.hideLoading();
      })
      .catch(err => {
        this.globalData.tokenReady = false;
        tt.hideLoading();
        console.error('获取 token 失败:', err);

      });
  },
  requestAccess() {
    return new Promise((resolve, reject) => {
      tt.requestAccess({
        scopeList: [],
        success(res) {
          tt.hideLoading();
          if (res.code) {
            resolve(res.code);
          } else {
            reject(new Error('获取 access code 失败'));
          }
        },
        fail(err) {
          tt.hideLoading();
          reject(new Error(`获取 access code 接口调用失败: ${JSON.stringify(err)}`));
        }
      });
    });
  },
  getToken(code) {
    const app_id = config.appid;
    return new Promise((resolve, reject) => {
      const url =  'http://daily-report.118.194.240.189.nip.io:38394/api/func-exchange-token';
      tt.request({
        url: url,
        method: 'POST',
        data: { code, app_id, "oidc": "feishu" },
        success: (res) => {
          if (res.data) {
            // 判断权限
            if (res.data.auth_info && res.data.auth_info.resource_access['dailyReport']) {
              console.log(res,"=========res.token")
              resolve(res.data);
            } else {
              tt.showModal({
                "title": "该账号暂无日报系统权限",
                "content": "请先申请日报系统权限",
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
  globalData: {
    token: null,
    tokenPromise: null,
    tokenReady: true, //标志token请求流程是否成功请求
  }
})
