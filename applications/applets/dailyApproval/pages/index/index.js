const { request } = require('../../utils/request.js');

Page({
  data: {
    options: [{ name: '全部项目' }],
    peopleoptions: [{ name: '全部人员' }],
    selectedOption: { name: '全部项目' },
    selectedPeopleOption: { name: '全部人员' },
    showCheckBtnBool: false,
    userInfo: null,
    isLogged: false,
    reportList: [],
    usernamesArray: [],
    projectsArray: [],
    searchDate: [],
    limit:10,
    offset:-1,
    hasMore: true
  },
  onLoad: function () {
    const app = getApp();
    // 读取存储的 token
    const token = tt.getStorageSync('authToken');

    if (token) {
      // 如果 token 存在，直接使用
      this.fetchData();
    } else {
      if(!app.globalData.tokenReady) return;
      // 如果token不存在，等待tokenPromise完成
      app.ensureToken()
        .then(token => {
          this.fetchData();
        })
        .catch(err => {
          console.error('获取 token 失败:', err);
        });
    }
    
  },
  onPullDownRefresh() {
    this.resetData()
    // 下拉刷新时重新加载数据
    this.fetchData();
  },
  onReachBottom: function () {
    if (this.data.hasMore) {
      this.fetchData();
    }
  },
  getNowTime() {
    // 当前日期后一天结束
    let current = new Date();
    let nextDate = new Date();
    nextDate.setDate(current.getDate() + 1);
    let defaultDate = nextDate.toISOString().split('T')[0];
    // 上月一号开始
    let currentDate = new Date();
    currentDate.setMonth(currentDate.getMonth() - 1);
    currentDate.setDate(1);
    let endDate = current.setTime(currentDate);
    this.setData({
      searchDate:  [this.dateFormat('YYYY-mm-dd',endDate),defaultDate]
    });
  },
  fetchData() {
    tt.showLoading({
      "title": "加载数据中...",
      "mask": true,
      success(res) {
        console.log(JSON.stringify(res));
      },
      fail(res) {
        console.log(`showLoading fail: ${JSON.stringify(res)}`);
      }
    });
    this.getNowTime() //时间范围
    this.getProjects()
    this.setData({
      offset: (this.data.offset + 1) * this.data.limit
    })
    const params = {
      'filter[cat]': '日报审核',
      'page[limit]':this.data.limit,
      'page[offset]':this.data.offset,
      'sort': '-datadate',
      "filter[name]":"step-report-review",
      "filter[approver]": tt.getStorageSync('account'),
      "filter[datadate][min]": this.data.searchDate[0],
      "filter[datadate][max]": this.data.searchDate[1],
      "filter[status]": "未审核"
    }
    if (this.data.selectedOption.name !== "全部项目") {
      params['filter[datawrap.data.projectkey]'] = this.data.selectedOption['projectkey']
    }
    if (this.data.selectedPeopleOption.name !== "全部人员") {
      params['filter[flow.submitter]'] = this.data.selectedPeopleOption['account']
    }
    request({
      url: '/ld_man_hour/models/review-steps',
      method: 'GET',
      data: params
    }).then(async data => {
      const list = data.data.map(it => {
        const attr = it.attributes
        attr.id = it.id
        return attr
      })
      // 人名format
      const submitter_arr = list.map(it => it.flow.submitter)
      const approver_arr = list.map(it => it.approver)
      const accounts = Array.from(new Set([submitter_arr,approver_arr].flat())).filter(it => it).toString()
      await this.getUserNames(accounts)
      this.getProjectList()
      list.forEach(item => {
        item.submitterValue = this.getUserCNName(item.flow.submitter)
        item.datadateValue = item.flow.datadate ? this.dateFormat('YYYY-mm-dd',item.flow.datadate) : ''
        const datawrapValue = item.datawrap.map(it => it.data)
        const datawrapValueObj = this.groupBy(datawrapValue, 'projectkey')
        item.datawrapValue = Object.keys(datawrapValueObj).map(key => ({
          projectkey: key,
          arr: datawrapValueObj[key]
        }));
        item.datawrapValue.forEach(it => {
          it.projectkeyValue = this.filterProjecctName(it.projectkey)
        })
      })
      if (list.length < this.data.limit) {
        this.setData({
          hasMore: false
        });
      }
      this.setData({
        reportList: this.data.reportList.concat(list)
      });
      
      tt.hideLoading({ 
        success(res) {
          console.log(JSON.stringify(res));
        },
        fail(res) {
          console.log(`hideLoading fail: ${JSON.stringify(res)}`);
        }
      });
    }).catch(err => {
      tt.hideLoading({ 
        success(res) {
          console.log(JSON.stringify(res));
        },
        fail(res) {
          console.log(`hideLoading fail: ${JSON.stringify(res)}`);
        }
      });
      console.error('获取列表数据失败:', err);
    });
  },
  getProjectList() {
    const params = {
      'filter[status]': '实施,售前',
      'filter[user-account]': tt.getStorageSync('account'),
    }
    request({
      url: '/ld_man_hour/models/user-projects',
      method: 'GET',
      data: params
    }).then(res=>{
      const arr = res.data.map(it => {
        let val = it.attributes
        val.id = it.id
        return val
      })
      arr.unshift( { name: '全部项目' })
      this.setData({
        options: arr
      })
    })
  },
  resetData() {
    this.setData({
      limit:10,
      offset: -1,
      reportList: []
    })
  },
  groupBy(array, key) {
    return array.reduce((result, currentItem) => {
      // 获取当前元素的key属性值
      const groupKey = currentItem[key];
      
      // 如果结果中还没有这个分组，初始化为空数组
      if (!result[groupKey]) {
        result[groupKey] = [];
      }
      
      // 将当前元素放入相应分组中
      result[groupKey].push(currentItem);
      
      return result;
    }, {});
  },
  filterProjecctName(projectkey){
    let val = this.data.projectsArray.find(item=>{
      return item.shortname == projectkey
    })
    return val ? val.name : projectkey
  },
  async getProjects(){
    const params = {
      'filter[level]': 1
    }
    const val = await request({
      url: '/ld_man_hour/models/projects',
      method: 'GET',
      data: params
    })
    const projects = val.data.map(it => {
      const val = it.attributes
      val.id = it.id
      return val
    })
    this.setData({
      projectsArray: projects
    });
  },
  getUserCNName(val) {
    const data = this.data.usernamesArray.find(it => it.account === val)
    return data ? data.name : val
  },
  async getUserNames(str) {
    if (!str) return;
    const params = {
      'filter[account]': str
    }
    const val = await request({
      url: '/ld_man_hour/models/users',
      method: 'GET',
      data: params
    })
    const users = val.data.map(it => {
      const val = it.attributes
      val.id = it.id
      return val
    })
    this.setData({
      usernamesArray: users
    });
  },
  dateFormat(fmt, date) {
    let ret="";
    date = new Date(date);
    const opt = {
      'Y+': date.getFullYear().toString(),
      'm+': (date.getMonth() + 1).toString(),
      'd+': date.getDate().toString(),
      'H+': date.getHours().toString(),
      'M+': date.getMinutes().toString(),
      'S+': date.getSeconds().toString()
    }
    for (let k in opt) {
      ret = new RegExp('(' + k + ')').exec(fmt)
      if (ret) {
        fmt = fmt.replace(
          ret[1],
          ret[1].length == 1 ? opt[k] : opt[k].padStart(ret[1].length, '0')
        )
      }
    }
    return fmt
  },
  // pass(param) {
  //   request({
  //     url: `/func-approve-flow`,
  //     method: 'POST',
  //     data: param
  //   }).then(res => {
  //     console.log("res", res)
  //   })
  // },
  async bulkReview(){
    tt.showLoading({
      "title": "加载数据中...",
      "mask": true,
      success(res) {
        console.log(JSON.stringify(res));
      },
      fail(res) {
        console.log(`showLoading fail: ${JSON.stringify(res)}`);
      }
    });
    let msg = ''
    let multipleSelection = []
    if (this.data.reportList.length === 0) {
      tt.hideLoading({ 
        success(res) {
          console.log(JSON.stringify(res));
        },
        fail(res) {
          console.log(`hideLoading fail: ${JSON.stringify(res)}`);
        }
      });
      tt.showToast({
        title: '没有需要审批的数据',
        icon: 'none',
        duration: 3000,
        success(res) {
          console.log(JSON.stringify(res));
        },
        fail(res) {
          console.log(`showToast fail: ${JSON.stringify(res)}`);
        }
      });
      return;
      
    }

    if (this.data.reportList.length <= 10) {
      multipleSelection = this.data.reportList
    } else {
      multipleSelection = this.data.reportList.slice(0, 10)
    }
    const params = multipleSelection.map((obj) => {
      return {
        "flow": obj.flow['_id'], 
        "step": obj.id, 
        "status": "审核通过"
      }
    });

    const requests = params.map(param => {
      return request({
        url: `/func-approve-flow`,
        method: 'POST',
        data: param
      }).then(res => {
        console.log("res", res);
        return { status: 'fulfilled', value: res };
      }).catch(err => {
        return { status: 'rejected', reason: err };
      });
    });

    try {
      const responses = await Promise.all(requests);
      const successfulResponses = [];
      const errorArr = [];

      responses.forEach(result => {
        if (result.status === 'fulfilled') {
          successfulResponses.push(result.value);
        } else {
          errorArr.push(result.reason);
        }
      });

      // 处理成功的请求
      successfulResponses.forEach(response => {
        console.log('成功响应:', response);
        // 在此处理每个成功的响应
      });

      // 处理失败的请求
      errorArr.forEach(error => {
        console.error('请求失败:', error);
        // 在此处理每个失败的请求，例如记录日志或重试
      });

      console.log("========", errorArr, successfulResponses)

      if(errorArr.length > 0) {
        msg=`批量审核通过${successfulResponses.length}条,${errorArr.length}条审批失败`
      } else {
        msg = `批量审核通过${successfulResponses.length}条`
      }
      tt.hideLoading();
      const _this = this
      tt.showToast({
        title: msg,
        icon: 'none',
        duration: 3000,
        success(res) {
          console.log(JSON.stringify(res));
          setTimeout(() => {
            _this.resetData()
            _this.fetchData()
          }, 1000);
        },
        fail(res) {
          console.log(`showToast fail: ${JSON.stringify(res)}`);
        }
      });
      
    } catch (err) {
      console.error('处理请求时出错:', err);
    }

  },
  onDropdownChange(e) {
    const index = e.detail.value;
    this.setData({
      selectedOption: this.data.options[index],
      selectedPeopleOption: { name: '全部人员' },
      
    });
    this.getPeoples(this.data.options[index])
    this.resetData()
    this.fetchData()
  },
  getPeoples(val) {
    const params = {
      'filter[user-isdeleted]': false,
      'filter[projectkey]': val.projectkey,
    }
    request({
      url: '/ld_man_hour/models/user-projects',
      method: 'GET',
      data: params
    }).then(res=>{
      const arr = res.data.map(it => {
        const item = {
          account: it.attributes['user-account'],
          name: it.attributes['user-name'],
          id: it.id
        }
        return item
      })
      arr.unshift( { name: '全部人员' })
      this.setData({
        peopleoptions: arr
      })
    })
  },
  onpeopleDropdownChange(e) {
    const index = e.detail.value;
    this.setData({
      selectedPeopleOption: this.data.peopleoptions[index]
    });
    this.resetData()
    this.fetchData()
  },
  showCheckBtn(e) {
    if(!this.data.showCheckBtnBool) {
      console.log("111")
    } else {
      this.setData({
        showCheckBtnBool: false
      });
    }
  },
  cancelCheckBtn(e) {
    this.setData({
      showCheckBtnBool: true
    });
  },
  gotopage(e) {
    const id = e.currentTarget.dataset.id
    tt.redirectTo({
      "url": `../details/index?id=${id}`,
      success(res) {
        console.log(JSON.stringify(res));
      },
      fail(res) {
        console.log(`navigateTo fail: ${JSON.stringify(res)}`);
      }
    })
  },
  
  // handleLogin() {
  //   tt.login({
  //     success: (res) => {
  //       console.log('登录成功', res);
  //       // 获取到登录信息后，重新获取用户信息
  //       this.fetchUserInfo();
  //     },
  //     fail: (err) => {
  //       console.error('登录失败', err);
  //       tt.showToast({
  //         title: '登录失败，请重试',
  //         icon: 'none'
  //       });
  //     }
  //   });
  // },

  // fetchUserInfo() {
  //   tt.getUserInfo({
  //     success: (res) => {
  //       console.log('获取用户信息成功', res);
  //       this.setData({
  //         userInfo: res.userInfo,
  //         isLogged: true,
  //       });
  //       getApp().globalData.userInfo = res.userInfo;
  //       getApp().globalData.isLogged = true;
  //     },
  //     fail: (err) => {
  //       console.error('获取用户信息失败', err);
  //       tt.showToast({
  //         title: '获取用户信息失败',
  //         icon: 'none'
  //       });
  //     }
  //   });
  // },
})
