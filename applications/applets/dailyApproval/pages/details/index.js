const { request } = require('../../utils/request.js');


Page({
  data: {
    options: ['项目1', '项目2', '项目3'],
    peopleoptions: ['人员1', '人员2'],
    selectedOption: '项目',
    selectedPeopleOption: '人员',
    showCheckBtnBool: false,
    detailsData: null,
    detailId: ''
  },
  onLoad: function (options) {
    const id = options.id
    this.data.detailId = id
    this.fetchDetailData(this.data.detailId);
  },
  onPullDownRefresh() {
    // 下拉刷新时重新加载数据
    this.fetchDetailData(this.data.detailId);
  },
  fetchDetailData(id) {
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
    request({
      url: `/ld_man_hour/models/review-steps/${id}`,
      method: 'GET',
    }).then(async data => {
      const datavalue = data.data.attributes
      datavalue.id = data.data.id
      // 人名format
      const submitter_arr = datavalue.flow.submitter
      const approver_arr = datavalue.approver
      const accounts = [submitter_arr, approver_arr].filter(it => it).toString()
      await this.getUserNames(accounts)
      await this.getProjects()
      datavalue.submitterValue = this.getUserCNName(datavalue.flow.submitter)
      datavalue.datadateValue = datavalue.flow.datadate ? this.dateFormat('YYYY-mm-dd',datavalue.flow.datadate) : ''
      datavalue.datawrap.forEach(item => {
        item.data.projectkeyValue = this.filterProjecctName(item.data.projectkey)
      });
      this.setData({
        detailsData: datavalue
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
      console.error('获取详情失败:', err);
    });
  },
  filterProjecctName(projectkey){
    let val = this.data.projectsArray.find(item=>{
      return item.shortname == projectkey
    })
    return val ? val.name : projectkey
  },
  dateFormat(fmt, date) {
    if (date){
      const dateTimePart = date.substring(0, 10);
      return dateTimePart
    }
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
  onDropdownChange(e) {
    const index = e.detail.value;
    this.setData({
      selectedOption: this.data.options[index]
    });
  },
  onpeopleDropdownChange(e) {
    const index = e.detail.value;
    this.setData({
      selectedPeopleOption: this.data.options[index]
    });
  },
  refuse() {
    const params = JSON.stringify({
      "flow": this.data.detailsData.flow['_id'], 
      "step": this.data.detailsData.id, 
      "status": "审核不通过"
    })
    tt.navigateTo({
      url: `../refuse/index?params=${params}`,
      success(res) {
        console.log('页面导航成功:', JSON.stringify(res));
      },
      fail(res) {
        console.log('页面导航失败:', JSON.stringify(res));
      }
    });
    // request({
    //   url: `/func-approve-flow`,
    //   method: 'POST',
    //   data: params
    // }).then(res => {
    //   tt.showToast({
    //     title: '审核完成',
    //     icon: 'success',
    //     "duration": 3000,
    //     success(res) {
    //       console.log(JSON.stringify(res));
    //       setTimeout(() => {
    //         tt.redirectTo({
    //           url: '../index/index',
    //           success(res) {
    //             console.log('页面导航成功:', JSON.stringify(res));
    //           },
    //           fail(res) {
    //             console.log('页面导航失败:', JSON.stringify(res));
    //           }
    //         });
    //       }, 2000);
    //     },
    //     fail(res) {
    //       console.log(`showToast fail: ${JSON.stringify(res)}`);
    //     }
    //   });
      
    // })
  },
  pass() {
    const params = {
      "flow": this.data.detailsData.flow['_id'], 
      "step": this.data.detailsData.id, 
      "status": "审核通过"
    }
    request({
      url: `/func-approve-flow`,
      method: 'POST',
      data: params
    }).then(res => {
      tt.showToast({
        title: '审核完成',
        icon: 'none',
        duration: 3000,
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
    tt.redirectTo('pages/details/index')
  }
})
