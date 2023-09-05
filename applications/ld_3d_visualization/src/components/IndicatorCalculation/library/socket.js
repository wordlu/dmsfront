import store from "@/store";
import csvtojson from 'csvtojson'
import { objData } from './obj'
import { DrawPoint } from './initThree'
var data;
let dataType = ''

export const setSocket = (taskId) => {
  // 打开一个 web socket
  let ws = new WebSocket(`ws://ptv.liangdao.ai/ws/ld_kpi/${taskId}/`);

  ws.onopen = function() {
    
  };

  // 接收到服务器消息后的回调函数
  ws.onmessage = function(evt) {
    data = evt.data
    
    dataType = typeof evt.data == 'string'?JSON.parse(evt.data).msg:dataType
    if(dataType == 'csv' && typeof evt.data !== 'string'){
      parseCsvToJson(data)
    }else if(dataType == 'pc' &&  typeof evt.data !== 'string'){
      reader.readAs('ArrayBuffer',data,function(result){
        DrawPoint(result)
      });
    }else if(dataType == 'jpg' &&  typeof evt.data !== 'string'){
      let url = window.URL.createObjectURL(data)
      let imgUrl = store.getters.imgUrl
      imgUrl = url
      store.commit('videoStatus/SET_IMG_URL', imgUrl);
    }
  };

  // 连接关闭后的回调函数
  ws.onclose = function() {
    // 关闭 websocket
    console.log("连接已关闭...");
  };
  return ws;
}

var reader = { 
  readAs: function(type,blob,cb){	var r = new FileReader();	r.onloadend = function(){
      if(typeof(cb) === 'function') {
        cb.call(r,r.result);
      }
    }
    try{
      r['readAs'+type](blob);
    }catch(e){
      console.log('error')
    }
  }
}

function parseCsvToJson(data){
  reader.readAs('Text',data.slice(0,data.size,'text/plain;charset=UTF-8'),function(result){
    let stringVar = result;
    csvtojson().fromString(stringVar).then((csvRow)=>{ 
      let csvRows = store.getters.csvRows
      csvRows = csvRow
      store.commit('videoStatus/SET_CSV_ROWS', csvRows);
    })
  });
}




