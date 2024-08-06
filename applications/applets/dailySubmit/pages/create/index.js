const { request } = require('../../utils/request.js');

Page({
  data: {
    tasks: [],
    projectList: ['项目A', '项目B', '项目C'],
    typeList: ['类型1', '类型2', '类型3'],
    dayDate: '',
    selected: false,
  },
  onLoad: function () {
    this.addTask();
  },
  bindDayDateChange: function (e) {
		this.setData({
			dayDate: e.detail.value
		})
	},
  addTask() {
    const { tasks } = this.data;
    tasks.push({
      project: '',
      type: '',
      hour: '',
      description: ''
    });
    this.setData({ tasks });
  },

  removeTask(event) {
    const { index } = event.currentTarget.dataset;
    const { tasks } = this.data;
    tasks.splice(index, 1);
    this.setData({ tasks });
  },

  handleProjectChange(event) {
    const { index } = event.currentTarget.dataset;
    const { projectList, tasks } = this.data;
    tasks[index].project = projectList[event.detail.value];
    this.setData({ tasks });
  },

  handleTypeChange(event) {
    const { index } = event.currentTarget.dataset;
    const { typeList, tasks } = this.data;
    tasks[index].type = typeList[event.detail.value];
    this.setData({ tasks });
  },

  handleHourChange(event) {
    const { index } = event.currentTarget.dataset;
    const { tasks } = this.data;
    tasks[index].hour = event.detail.value;
    this.setData({ tasks });
  },

  handleDescriptionChange(event) {
    const { index } = event.currentTarget.dataset;
    const { tasks } = this.data;
    tasks[index].description = event.detail.value;
    this.setData({ tasks });
  }
})
