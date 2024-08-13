// const baseUrl = 'http://daily-report.118.194.240.189.nip.io:38394/api'; // 外网线上
const baseUrl = 'http://daily-report-dev.10.86.14.200.nip.io/api' // 测试环境地址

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
          handleError(res, options);
          // reject(res.data);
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
const handleError = (response, options) => {
  if (response.statusCode === 401 || response.statusCode === 403) {
    // 未授权，需要重新登录
    tt.showToast({
      title: '登录已过期，正在重新登录',
      icon: 'none',
      complete: () => {
        tt.clearStorage({ 
          success(res) {
            console.log(JSON.stringify(res));
          },
          fail(res) {
            console.log(`clearStorage fail: ${JSON.stringify(res)}`);
          }
        });
        handleTokenExpired(options)
      }
    });
  } else {
    const { errors } = response.data
    if (errors && errors[0] && errors[0]['detail'].indexOf('Duplicate key') > -1) {
      tt.showToast({
        title: `当前日期已经提交过日报，请勿重复提交`,
        icon: 'error',
        duration: 5000,
      });
      return;
    }
    tt.showToast({
      title: `请求错误: ${response.statusCode}`,
      icon: 'none'
    });
  }
};

const handleTokenExpired = (options) => {
  const app = getApp();
  app.ensureToken().then((res)=>{
    console.log(res)
    tt.redirectTo({
      url: '/pages/index/index',
    });
  }).catch(err => {
    reject(err);
  });
}

module.exports = {
  request,
  baseUrl
};
