// utils/request.js

const baseUrl = 'http://daily-report.118.194.240.189.nip.io:38394/api';

const request = (options) => {
  // 从本地存储获取 token
  const token = tt.getStorageSync('authToken') || '';
  
  return new Promise((resolve, reject) => {
    tt.request({
      url: `${baseUrl}${options.url}`,
      method: options.method || 'GET',
      "dataType": "json",
      data: options.data || {},
      header: {
        'Content-Type': 'application/vnd.api+json',
        'Accept': 'application/json, text/plain, */*',
        'Authorization': `Bearer ${token}`
      },
      success: (res) => {
        if (res.statusCode === 200 || res.statusCode === 204) {
          resolve(res.data);
        } else {
          handleError(res);
          reject(res.data);
        }
      },
      fail: (err) => {
        console.error('请求失败:', err);
        tt.showToast({
          title: '请求失败，请稍后重试',
          icon: 'none'
        });
        reject(err);
      },
      complete: () => {
        // 请求完成后停止刷新动画
        tt.stopPullDownRefresh();
      }
    });
  });
};

// 错误处理
const handleError = (response) => {
  if (response.statusCode === 401 || response.statusCode === 403) {
    // 未授权，需要重新登录
    tt.showToast({
      title: '登录已过期，请重新登录',
      icon: 'none',
      complete: () => {
        handleTokenExpired()
      }
    });
  } else {
    tt.showToast({
      title: `请求错误: ${response.statusCode}`,
      icon: 'none'
    });
  }
};

const handleTokenExpired = () => {
  const app = getApp();
  app.globalData.tokenPromise = app.requestAccess()
    .then(app.getToken)
    .then(tokendata => {
      // 存储 token 到本地
      tt.setStorageSync('authToken', tokendata.access_token);
      tt.setStorageSync('account', tokendata.auth_info.preferred_username);
      app.globalData.token = tokendata.access_token;
    })
    .catch(err => {
      console.error('获取 token 失败:', err);
    });
}

module.exports = {
  request
};
