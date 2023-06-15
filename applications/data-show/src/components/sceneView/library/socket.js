import store from "@/store";
var data;
let dataType = true
let wsStatus = false;
let parseData = {}
let PRE_LOAD_FROM = 0
let topic_type;
let topic_name;

export { wsStatus };

export const setSocket = () => {
  // 打开一个 web socket
  // let ws = new WebSocket(`ws://ca.dms.10.86.46.254.nip.io/ws`);

  let ws = new WebSocket(`ws://10.86.24.128:8765`);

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
        if(JSON.parse(data).data.topic_type == 'pointtopics'){
          await store.dispatch('app/setFramesData',JSON.parse(data).data)
          await store.dispatch('app/createMemoryMatrix',{
            filePath:JSON.parse(data).data.filepath,
            len:JSON.parse(data).data.frames.length
          })
        }else{
          for(let i=0;i<store.getters.imagesData.length;i++){
            if(store.getters.imagesData[i].topic == JSON.parse(data).data.imagetopics){
              store.getters.imagesData[i].frames = JSON.parse(data).data.frames
            }
          }
        }
      }else if(JSON.parse(data).cmd == 'parse'){
        parseData = JSON.parse(data).data
        
        // topic_type 判定数据类型是 点云还是图片
        if(parseData.hasOwnProperty('pointtopics')){
          topic_type = 'pointtopics'
        }else{
          topic_type = 'imagetopics'
          topic_name = parseData.imagetopics

          for(let i=0;i<store.getters.imagesData.length;i++){
            if(store.getters.imagesData[i].topic == topic_name){
              store.getters.imagesData[i].datas.push(parseData.image_bs64)
            }
          }
        }

      }
    }else{
      // 点云解析
      if(topic_type == 'pointtopics'){
        reader.readAs('ArrayBuffer',data,function(result){
          // let colors = []
          // let newArr = Array.prototype.slice.call(new Uint8Array(result))
          // for(let i=0;i<(newArr.length / 4);i++){
          //   colors.push(newArr[(i * 4) - 1])
          // }

          // console.log(result,'result')

          dataStorage(parseData.frame_timestamp,parseData.file,result)
        });
        
        if(PRE_LOAD_FROM == store.getters.framesData.frames.length - 1){
          store.commit('app/LOADING',false)
        }
  
        store.commit('app/PRE_LOAD_FROM',PRE_LOAD_FROM)
  
        PRE_LOAD_FROM++;

      }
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