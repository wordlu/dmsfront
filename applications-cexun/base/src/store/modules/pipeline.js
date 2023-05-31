import Cookies from 'js-cookie'
import { parent_task_param , getPretreatmentTask_parent} from '@/api/Pretreatment'
import { Notification } from 'element-ui';
import { getElement } from 'dropzone';

const state = {
  pipeline_count:0,
  pipeline_list:[],
  pipeline_update_status:[],

  pipeline_count_cexun:0,
  pipeline_list_cexun:[],
  pipeline_update_status_cexun:[]
}

const mutations = {
  SET_PIPELINE_COUNT: (state, count) => {
    sessionStorage.setItem('pipeline_count', count)
    state.pipeline_count = count
  },
  SET_PIPELINE_LIST: (state, list) => {
    sessionStorage.setItem('pipeline_list', JSON.stringify(list))
    state.pipeline_list = list
  },
  SET_PIPELINE_COUNT_CEXUN: (state, count) => {
    sessionStorage.setItem('pipeline_count_cexun', count)
    state.pipeline_count_cexun = count
  },
  SET_PIPELINE_LIST_CEXUN: (state, list) => {
    sessionStorage.setItem('pipeline_list_cexun', JSON.stringify(list))
    state.pipeline_list_cexun = list
  },
}

const actions = {
  PollingPipeline({ commit,state }) {
    return new Promise((resolve, reject) => {
      if(!sessionStorage.getItem('USER_ID')) return;
      parent_task_param({},0,50).then(res=>{
        let errorList = []
        let successList = []
        let CanceledList = []
        let ProcessingList = []
        let CreatedList = []
        let storage_tasks = JSON.parse(sessionStorage.getItem('pipeline_list'))?JSON.parse(sessionStorage.getItem('pipeline_list')):state.pipeline_list
        state.pipeline_list = storage_tasks
        for(let i=0;i<res.results.length;i++){
          if(hasTask(res.results[i],state.pipeline_list)){
            for(let j=0;j<state.pipeline_list.length;j++){
              if(state.pipeline_list[j].computing_task_id == res.results[i].computing_task_id){
                if(res.results[i].task_status == 'Finished'){
                  Notification({
                    title: '流水线状态处理成功',
                    dangerouslyUseHTMLString: true,
                    type: 'success',
                    duration:'15000',
                    onClick(){
                      window.location.href='/site1/sm/pipelineManage/scenarioTaskPipeline'
                    },
                    message: `
                      任务id <b style="color:#67C23A">${res.results[i].computing_task_id}</b> 条流水线任务运行成功 <br>
                      <div>
                        <div style="margin-top:15px;color:#409EFF">点击进入场景流水线</div>
                      </div>
                    `
                  })
                  successList.push(res.results[i])
                  state.pipeline_list.splice(j,1)
                  
                }else if(res.results[i].task_status == 'Exception'){
                  Notification({
                    title: '流水线状态处理异常',
                    dangerouslyUseHTMLString: true,
                    type: 'danger',
                    duration:'15000',
                    onClick(){
                      window.location.href='/site1/sm/pipelineManage/scenarioTaskPipeline'
                    },
                    message: `
                      任务id <b style="color:#F56C6C">${res.results[i].computing_task_id} 条流水线任务运行异常</b>  <br>
                      <div>
                        <div style="margin-top:15px;color:#409EFF">点击进入场景流水线</div>
                      </div>
                    `
                  })
                  errorList.push(res.results[i])
                  state.pipeline_list.splice(j,1)
                  
                }else if(res.results[i].task_status == 'Canceled'){
                  CanceledList.push(res.results[i])
                  state.pipeline_list.splice(j,1)
                }else if(res.results[i].task_status == 'Processing'){
                  ProcessingList.push(res.results[i])
                }else if(res.results[i].task_status == 'Created'){
                  CreatedList.push(res.results[i])
                }
              }
            }
          }else{
            if(res.results[i].task_status !== "Finished" && res.results[i].task_status !== "Exception" && res.results[i].task_status !== "Canceled"){
              state.pipeline_list.push(res.results[i])
            }
          }
        }
        if(state.pipeline_list.length > 0 || errorList.length>0 || successList.length>0 ||CanceledList.length ||ProcessingList.length>0 ||CreatedList.length>0){
          if(!sessionStorage.getItem('pipeline_count')){
            commit('SET_PIPELINE_COUNT',state.pipeline_list.length)
            commit('SET_PIPELINE_LIST',state.pipeline_list)
            Notification({
              title: '流水线状态推送',
              dangerouslyUseHTMLString: true,
              type: 'info',
              duration:'15000',
              onClick(){
                window.location.href='/site1/sm/pipelineManage/scenarioTaskPipeline'
              },
              message: `
                离线期间共有 <b style="color:#67C23A">${state.pipeline_list.length}</b> 条流水线任务正在运行中 <br>
                <div>
                  <div style="margin-top:15px;color:#409EFF">点击进入场景流水线</div>
                </div>
              `
            });
          }else{
            if(errorList.length >0 || successList.length>0 ||CanceledList.length>0||ProcessingList.length>0||CreatedList.length>0){
              commit('SET_PIPELINE_COUNT',state.pipeline_list.length)
              let statusStyle = "padding:3px 25px;border-radius: 10px;margin-bottom:5px;font-size:12px"
              Notification({
                title: '流水线状态跟踪',
                dangerouslyUseHTMLString: true,
                type: 'info',
                duration:'15000',
                onClick(){
                  window.location.href='/site1/sm/pipelineManage/scenarioTaskPipeline'
                },
                message: `
                  共有 <b style="color:#67C23A">${state.pipeline_list.length}</b> 条流水线任务正在运行中 <br>

                  <b>流水线状态</b>

                  <div style="background:#DCDFE6;${statusStyle}"><b>待处理: </b>${CreatedList.length} 条</div>
                  <div style="background:#409EFF;${statusStyle}"><b>处理中: </b> ${ProcessingList.length} 条</div>
                  <div style="background:#E6A23C;${statusStyle}"><b>取消: </b> ${CanceledList.length} 条</div>
                  <div style="background:#67C23A;${statusStyle}"><b>成功: </b> ${successList.length} 条</div>
                  <div style="background:#F56C6C;${statusStyle}"><b>异常: </b> ${errorList.length} 条</div>

                  <div>
                    <div style="margin-top:15px;color:#409EFF">点击进入场景流水线</div>
                  </div>
                `
              });
            }
          }
        }else{
          commit('SET_PIPELINE_COUNT',state.pipeline_list.length)
          commit('SET_PIPELINE_LIST',state.pipeline_list)
        }

        commit('SET_PIPELINE_LIST',state.pipeline_list)
      })

      getPretreatmentTask_parent({limit: 50,offset: 0}).then(res=>{
        let errorList = []
        let successList = []
        let CanceledList =[]
        let ProcessingList = []
        let CreatedList = []
        let storage_tasks = JSON.parse(sessionStorage.getItem('pipeline_list_cexun'))?JSON.parse(sessionStorage.getItem('pipeline_list_cexun')):state.pipeline_list_cexun

        state.pipeline_list_cexun = storage_tasks
        for(let i=0;i<res.results.length;i++){
          if(hasTask(res.results[i],state.pipeline_list_cexun)){
            for(let j=0;j<state.pipeline_list_cexun.length;j++){
              if(state.pipeline_list_cexun[j].computing_task_id == res.results[i].computing_task_id){
                if(res.results[i].task_status == 'Finished'){
                  successList.push(res.results[i])
                  state.pipeline_list_cexun.splice(j,1)
                }else if(res.results[i].task_status == 'Exception'){
                  errorList.push(res.results[i])
                  state.pipeline_list_cexun.splice(j,1)
                }else if(res.results[i].task_status == 'Canceled'){
                  CanceledList.push(res.results[i])
                  state.pipeline_list_cexun.splice(j,1)
                }else if(res.results[i].task_status == 'Processing'){
                  ProcessingList.push(res.results[i])
                }else if(res.results[i].task_status == 'Created'){
                  CreatedList.push(res.results[i])
                }
              }
            }
          }else{
            if(res.results[i].task_status !== "Finished" && res.results[i].task_status !== "Exception" && res.results[i].task_status !== "Canceled"){
              state.pipeline_list_cexun.push(res.results[i])
            }
          }
        }
        if(state.pipeline_list_cexun.length > 0 || errorList.length>0 || successList.length>0 ||CanceledList.length ||ProcessingList.length>0 ||CreatedList.length>0){
          if(!sessionStorage.getItem('pipeline_count_cexun')){
            commit('SET_PIPELINE_COUNT_CEXUN',state.pipeline_list_cexun.length)
            commit('SET_PIPELINE_LIST_CEXUN',state.pipeline_list_cexun)
            Notification({
              title: '真值处理状态推送',
              dangerouslyUseHTMLString: true,
              type: 'info',
              duration:'15000',
              onClick(){
                window.location.href='/site1/sm/pipelineManage/cexunPipelineList'
              },
              message: `
                离线期间共有 <b style="color:#67C23A">${state.pipeline_list_cexun.length}</b> 真值处理任务正在运行中 <br>
                <div>
                  <div style="margin-top:15px;color:#409EFF">点击进入自动化真值处理</div>
                </div>
              `
            });
          }else{
            if(errorList.length >0 || successList.length>0 ||CanceledList.length>0||ProcessingList.length>0||CreatedList.length>0){
              commit('SET_PIPELINE_COUNT_CEXUN',state.pipeline_list_cexun.length)
              let statusStyle = "padding:3px 25px;border-radius: 10px;margin-bottom:5px;font-size:12px"
              Notification({
                title: '真值处理状态跟踪',
                dangerouslyUseHTMLString: true,
                type: 'info',
                duration:'15000',
                onClick(){
                  window.location.href='/site1/sm/pipelineManage/cexunPipelineList'
                },
                message: `
                  共有 <b style="color:#67C23A">${state.pipeline_list_cexun.length}</b> 真值处理任务正在运行中 <br>

                  <b>真值处理状态</b>

                  <div style="background:#DCDFE6;${statusStyle}"><b>待处理: </b>${CreatedList.length} 条</div>
                  <div style="background:#409EFF;${statusStyle}"><b>处理中: </b> ${ProcessingList.length} 条</div>
                  <div style="background:#E6A23C;${statusStyle}"><b>取消: </b> ${CanceledList.length} 条</div>
                  <div style="background:#67C23A;${statusStyle}"><b>成功: </b> ${successList.length} 条</div>
                  <div style="background:#F56C6C;${statusStyle}"><b>异常: </b> ${errorList.length} 条</div>

                  <div>
                    <div style="margin-top:15px;color:#409EFF">点击进入自动化真值处理</div>
                  </div>
                `
              });
            }
          }
        }else{
          commit('SET_PIPELINE_COUNT_CEXUN',state.pipeline_list_cexun.length)
          commit('SET_PIPELINE_LIST_CEXUN',state.pipeline_list_cexun)
        }

        commit('SET_PIPELINE_LIST_CEXUN',state.pipeline_list_cexun)
      })

      function hasTask(task,pipeline_list){
        let tasks = pipeline_list.filter((item)=>{
          return item.computing_task_id == task.computing_task_id
        })

        if(tasks.length>0){
          return true
        }else{
          return false
        }
      }
    })
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
