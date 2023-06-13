import store from "@/store";
import { DrawPoint } from './initThree'
var data;
let dataType = true
let wsStatus = false;
let parseData = {}
let PRE_LOAD_FROM = 0
let topicType;

export { wsStatus };

export const setSocket = () => {
  // 打开一个 web socket
  let ws = new WebSocket(`ws://ca.dms.10.86.46.254.nip.io/ws`);

  ws.onopen = function() {
    wsStatus = true
    store.dispatch('app/setWsStatus',true)
  };

  // 接收到服务器消息后的回调函数
  ws.onmessage = async function(evt) {
    data = evt.data
    dataType = typeof data == 'string'?true:false
    if(dataType){
      if(JSON.parse(data).cmd == 'check'){
        await store.dispatch('app/setCheckData',JSON.parse(data).data)
      }else if(JSON.parse(data).cmd == 'choose'){
        await store.dispatch('app/setFramesData',JSON.parse(data).data)
        await store.dispatch('app/createMemoryMatrix',{
          filePath:JSON.parse(data).data.file,
          len:JSON.parse(data).data.frames.length
        })
      }else if(JSON.parse(data).cmd == 'parse'){
        parseData = JSON.parse(data).data
      }
    }else{
      reader.readAs('ArrayBuffer',data,function(result){
        dataStorage(parseData.frame_timestamp,parseData.file,result)
      });
      console.log(PRE_LOAD_FROM,store.getters.framesData.frames.length,'PRE_LOAD_FROM')
      if(PRE_LOAD_FROM == store.getters.framesData.frames.length - 1){
        store.commit('app/LOADING',false)
      }

      store.commit('app/PRE_LOAD_FROM',PRE_LOAD_FROM)

      PRE_LOAD_FROM++;
    }
  };

  // 连接关闭后的回调函数
  ws.onclose = function() {
    // 关闭 websocket
    store.dispatch('app/setWsStatus',false)
  };
  return ws;
}

const dataStorage = (frame_timestamp,filePath,result)=>{
  const obj = {
    frame_timestamp:frame_timestamp,
    filePath:filePath,
    result:result
  }
  store.dispatch('app/insertMemoryMatrix',obj)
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