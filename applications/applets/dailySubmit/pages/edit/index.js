const { request } = require('../../utils/request.js');

Page({
  data: {
    tasks: [],
    projectList: [],
    typeList: ['类型1', '类型2', '类型3'],
    dayDate: '',
    selected: false,
    workTypes:[
      "项目管理","售前支持","项目启动","需求分析","详细设计","数据标注","解决BUG","编码测试","集成部署","上线运行","竣工验收","质保服务", "请假", "调休"
    ],
    workTypesCopy:[
      "项目管理","售前支持","项目启动","需求分析","详细设计","数据标注","解决BUG","编码测试","集成部署","上线运行","竣工验收","质保服务", "请假", "调休"
    ],
    taskStatus:[
      "待开始","进行中（正常）","进行中（延期）","已完成"
    ],
    userdepartment:'',
    searchDate: [],
    detailId: ''
  },
  onLoad: async function (options) {
    this.addTask()
    this.getUser_department()
    this.getNowTime()
    await this.getProjectList()
    const id = options.id
    if (id) {
      this.setData({
        detailId: id,
      })
      this.fetchDetailData(id);
    }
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
      url: `/ld_man_hour/models/view-flows/${id}`,
      method: 'GET',
    }).then(async data => {
      const datavalue = data.data.attributes
      datavalue.id = data.data.id
      const tasksarr = datavalue.steps.map(it => {
       return it.datawrap.map(item => item.data)
      }).flat()
      tasksarr.forEach(it => {
        const val = this.data.projectList.find(pro => pro.projectkey === it.projectkey)
        it.projectname = val ? val.name : ''
        if (it.worktype1 === "部门售前项目") {
          it.worktypes = ["售前支持"] 
        } else if (it.worktype1 === "部门管理") {
          it.worktypes = ["部门管理",  "休假", "调休"]
        } else {
          it.worktypes = this.data.workTypesCopy 
        }
      })
      this.setData({
        dayDate: this.dateFormat('YYYY-mm-dd',datavalue.datadate),
        tasks: tasksarr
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
  getNowTime() {
    // 当前日期后一天结束
    let current = new Date();
    // let nextDate = new Date();
    // nextDate.setDate(current.getDate() + 1);
    let defaultDate = current.toISOString().split('T')[0];
    // 上月一号开始
    let currentDate = new Date();
    currentDate.setMonth(currentDate.getMonth() - 1);
    currentDate.setDate(1);
    let endDate = current.setTime(currentDate);
    this.setData({
      searchDate:  [this.dateFormat('YYYY-mm-dd',endDate),defaultDate]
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
  getUser_department() {
    const params = {
      'filter[self-account]': tt.getStorageSync('account')
    }
    request({
      url: '/ld_man_hour/models/UserDepartment',
      method: 'GET',
      data: params
    }).then(res=>{
      this.setData({
        userdepartment: res.data[0].attributes.department
      })
    })
  },
  async getProjectList() {
    const params = {
      'filter[status]': '实施,售前',
      'filter[user-account]': tt.getStorageSync('account'),
    }
    await request({
      url: '/ld_man_hour/models/user-projects',
      method: 'GET',
      data: params
    }).then(res=>{
      const arr = res.data.map(it => {
        let val = it.attributes
        val.id = it.id
        return val
      })
      this.setData({
        projectList: arr
      })
    })
  },
  bindDayDateChange: function (e) {
		this.setData({
			dayDate: e.detail.value
		})
	},
  addTask() {
    const { tasks } = this.data;
    tasks.push({
      projectkey: '',
      projectname: '',
      preprojectchecked: '',
      projectnumber: '',
      department: '',
      worktype1: '',
      status: '',
      summary: '',
      normaltime: undefined,
      comments: '',
      workTypes: []
    });
    this.setData({ tasks });
  },

  removeTask(event) {
    if (this.data.tasks.length <= 1) {
      tt.showToast({
        title: '至少填写一条任务',
        icon: 'none',
        duration: 3000,
      });
      return;
    }
    const { index } = event.currentTarget.dataset;
    const { tasks } = this.data;
    tasks.splice(index, 1);
    this.setData({ tasks });
  },

  handleProjectChange(event) {
    const { index } = event.currentTarget.dataset;
    const { projectList, tasks } = this.data;
    tasks[index].projectname = projectList[event.detail.value].name;
    tasks[index].projectkey = projectList[event.detail.value].projectkey;
    tasks[index].preprojectchecked = projectList[event.detail.value].level === 2 ? '是' : '否';
    tasks[index].projectnumber = projectList[event.detail.value].projectnumber;
    tasks[index].department = projectList[event.detail.value].department;
    tasks[index].worktype1 = projectList[event.detail.value].worktype;
    if (tasks[index].worktype1 === "部门售前项目") {
      tasks[index].worktype = "售前支持"
      tasks[index].worktypes = ["售前支持"] 
      // this.setData({ workTypes: ["售前支持"] })
    } else if (tasks[index].worktype1 === "部门管理") {
      tasks[index].worktype = "部门管理"
      tasks[index].worktypes = ["部门管理",  "休假", "调休"]
      // this.setData({ workTypes: ["部门管理",  "休假", "调休"] })
    } else {
      tasks[index].worktype = ""
      tasks[index].worktypes = this.data.workTypesCopy 
      // this.setData({ workTypes: this.data.workTypesCopy })
    }
    this.setData({ tasks });
  },

  handleWorktypeChange(event) {
    const { index } = event.currentTarget.dataset;
    const { workTypes, tasks } = this.data;
    tasks[index].worktype = workTypes[event.detail.value];
    this.setData({ tasks });
  },

  handleStatusChange(event) {
    const { index } = event.currentTarget.dataset;
    const { taskStatus, tasks } = this.data;
    tasks[index].status = taskStatus[event.detail.value];
    this.setData({ tasks });
  },

  handleCommentsChange(event) {
    const { index } = event.currentTarget.dataset;
    const { tasks } = this.data;
    tasks[index].comments = event.detail.value;
    this.setData({ tasks });
  },
  handleSummaryChange(event) {
    const { index } = event.currentTarget.dataset;
    const { tasks } = this.data;
    tasks[index].summary = event.detail.value;
    this.setData({ tasks });
  },
  handleHourChange(event) {
    const { index } = event.currentTarget.dataset;
    const { tasks } = this.data;
    tasks[index].normaltime = event.detail.value;
    this.setData({ tasks });
  },
  gotoListPage() {
    tt.redirectTo({
      "url": `../index/index`,
      success(res) {
        console.log(JSON.stringify(res));
      },
      fail(res) {
        console.log(`navigateTo fail: ${JSON.stringify(res)}`);
      }
    })
  },
  submit() {
    if (!this.data.dayDate) {
      tt.showToast({
        title: `请选择填报日期`,
        icon: 'warning',
        duration: 3000,
      });
      return;
    }
    const taskLists = this.data.tasks
    let normaltime = 0
    let projects = []
    let boolval = true
    taskLists.forEach((task, i) => {
      if (task.normaltime == 0) {
        tt.showToast({
          title: `任务 ${i + 1}  的工时不得为 0`,
          icon: 'warning',
          duration: 3000,
        });
        boolval = false;
        throw new Error('必填');
      }
      if(!task.summary || !task.worktype || !task.status || !task.normaltime || !task.projectkey){
        tt.showToast({
          title: `请完善任务 ${i + 1}  的必填项内容`,
          icon: 'warning',
          duration: 3000,
        });
        boolval = false;
        throw new Error('必填');
      }
      normaltime += parseFloat(task.normaltime)
      projects.push(task.projectkey)
      boolval = true;
    })
    if (!boolval) return;
    const _this = this
    if (normaltime) {
      const normaltimeval = Number(normaltime.toFixed(2))
      const msg = (normaltimeval >= 8) ? `工时为 ${normaltimeval} 小时, 是否提交?`:'工时未满8小时是否提交?'
      tt.showModal({
        "content": msg,
        "confirmText": "确认",
        "cancelText": "取消",
        "showCancel": true,
        success(res) {
          if (!res.confirm) return;
          const flowdatawrap = {
            "typename": "Report",
            "data": {
                "account": tt.getStorageSync('account'),
                "date": _this.data.dayDate,
                "department": _this.data.userdepartment,
                normaltime: normaltimeval,
                overtime: 0,
                projects: Array.from(new Set(projects))
            }
          }
          const stepdatawrap = taskLists.map(item => {
            const taskItem = {
              "typename": "Task",
              "data": item,
            }
            return taskItem
          })

          const data = {
            "flowdatawrap": flowdatawrap,
            "stepdatawrap": stepdatawrap,
            "flow": _this.data.detailId,
            "datadate": _this.data.dayDate
          }
          request({
            url: '/func-approve-flow',
            method: 'POST',
            data: data
          }).then(res=>{
            tt.showToast({
              title: `编辑成功`,
              icon: 'success',
              duration: 3000,
            });
            setTimeout(() => {
              tt.redirectTo({
                "url": `../index/index`,
                success(res) {
                  console.log(JSON.stringify(res));
                },
                fail(res) {
                  console.log(`navigateTo fail: ${JSON.stringify(res)}`);
                }
              })
            }, 2000)
          })
        },
        fail(res) {
          console.log(res)
        }
      });
    } else {
      tt.showToast({
        title: `请填写工时`,
        icon: 'warning',
        duration: 3000,
      });
    }

  }
})
