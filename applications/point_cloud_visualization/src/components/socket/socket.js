import { Post } from "../../api/api";
import jsCookie from "js-cookie";
import { ref } from 'vue';
import { dataSetStore } from '../../pinia/dataSet.js';
import { DracoPoint , renderODBox , scene , renderObjBox , renderDUTBox } from '../visualization/lib/initThree';
import * as THREE from 'three'

function getQueryString(name) {
  var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i');
  var r = window.location.search.substr(1).match(reg);
  if (r != null) {
    return unescape(r[2]);
  }
  return null;
}

const podUrl = ref(null);
let dataSet;
let ws;
let pcdWs;
let camWs;
let allWs;
let encodeWs;
let activeCam;
let splitInfo;
let group = new THREE.Group();
let loadingWs = true;
scene.add(group);
let odAllGroup = { //当前帧目标物组合
  list:new Array()
}

let dutAllGroup = { //当前帧目标物组合
  list:new Array()
}

let refAllGroup = { //当前帧目标物组合
  list:new Array()
}

let isData = false

// 创建hub
const createHub = async ()=>{
  // await Post('/func_pods_hub/',{}).then(res=>{
    // const time = new Date(new Date().getTime() + 30 * 60 * 1000);
    // jsCookie.set('pods_hub',res.data.data, { expires: time });
    // podUrl.value = res.data.data;
  // })
}

// 判断是否创建过hub 是：无需重新创建 否：创建hub
if(!jsCookie.get('pods_hub')){
  // await createHub()
  // podUrl.value = 'ws://ca.dms.ld.10.86.14.200.sslip.io/func-visualization/';
  // podUrl.value = "ws://172.23.199.134:8888/func-visualization/";
  podUrl.value = 'ws://dms.10.86.14.200.nip.io/func-visualization/';
}else{
  podUrl.value = jsCookie.get('pods_hub');
}

// 执行点云压缩命令
export const pcdencode = ()=>{
  encodeWs = new WebSocket(`${podUrl.value}pcdencode`);
}

// 初始化socket
export const initSocket = ()=>{
  ws = new WebSocket(`${podUrl.value}check`);
  dataSet = dataSetStore();

  ws.onopen = function() {
    // 发送数据集id
    // ws.send(JSON.stringify({dataset: 'LD28df9ba7',"app_name": "dataset"}));
    let options = {
      app_name: getQueryString('app_name'),
      client_name: getQueryString('client_name'),
      dataset: getQueryString('dataset')
    }

    if(getQueryString('endtime')){
      options.end_ts = parseTimestamp(getQueryString('endtime')) 
    }

    if(getQueryString('starttime')){
      options.start_ts = parseTimestamp(getQueryString('starttime'))
    }
    console.log(options,'options')
    ws.send(JSON.stringify(options))
  };

  ws.onmessage = function(evt) {
    try{
      // 初始化数据
      dataSet.info = JSON.parse(evt.data);
      dataSet.activePcdInfo.meta_key = Object.keys(dataSet.info.meta_json.pcd)[0];
      dataSet.activePcdInfo.meta_val = Object.values(dataSet.info.meta_json.pcd)[0];
      // 启动pcd压缩通道
      pcdencode()
      // // 启动点云通道
      // initPcdSocket()
      // // 启动视觉通道
      // initCamSocket()
      initAllSocket()
      dataSet.loading = false
    }catch(err){
      console.error('Init socket error:'+err);
    }
  };

  ws.onclose = function() {
    console.log("连接已关闭...");
  };
}

// 初始化点云文件通道
export const initPcdSocket = ()=>{
  pcdWs = new WebSocket(`${podUrl.value}pcd`);

  pcdWs.onclose = function() {
    console.log("连接已关闭...");
  };
}

// 获取pcd压缩数据并渲染
export const pcdWsSend = (frame)=>{
  try{
    pcdWs.send(JSON.stringify({
      frame_index:frame,
      meta_key:dataSet.activePcdInfo.meta_key,
      meta_val:dataSet.activePcdInfo.meta_val,
      data_files_prefix:dataSet.info.data_files_prefix
    }))

    pcdWs.onmessage = async function(evt) {
      reader.readAs('ArrayBuffer',evt.data,function(result){
        DracoPoint(result)
      });
    };
  }catch(err){
    console.error('Init pcdWsSend error:'+err);
  }
}

// 初始化视觉数据
export const initCamSocket = ()=>{
  camWs = new WebSocket(`${podUrl.value}cam`);

  camWs.onclose = function() {
    console.log("连接已关闭...");
  };

  const cams = dataSet.info.meta_json.cam;

  for(let cam in cams){
    dataSet.activeCamInfo[cam] = null
  }

  dataSet.activeCam.cam = Object.keys(dataSet.activeCamInfo)[0]
}

//获取视觉数据并渲染
export const camWsSend = (frame)=>{
  try{
    const cams = dataSet.info.meta_json.cam;

    for(let cam in cams){
      camWs.send(JSON.stringify({
        frame_index:frame,
        meta_key:cam,
        meta_val:cams[cam],
        data_files_prefix:dataSet.info.data_files_prefix
      }))
    }
    
    camWs.onmessage = async function(evt) {
      if(typeof evt.data == 'string'){
        activeCam = evt.data
      }else{
        reader.readAs('ArrayBuffer',evt.data,function(result){
          let url = arrayBufferToBase64(result)
          dataSet.activeCamInfo[activeCam] = url
          if(dataSet.activeCam.cam == activeCam){
            dataSet.activeCam.value = url
          }
        });
      }
    };
  }catch(err){
    console.error('Init camWsSend error:'+err);
  }
}

// 初始化组合数据
export const initAllSocket = ()=>{
  allWs = new WebSocket(`${podUrl.value}all`);

  allWs.onopen = function() {
    // 发送数据集id
    allWsSend(0)
  };

  allWs.onclose = function() {
    console.log("连接已关闭...");
  };

  const cams = dataSet.info.meta_json.cam;

  for(let cam in cams){
    dataSet.activeCamInfo[cam] = null;
  }

  dataSet.activeCam.cam = Object.keys(dataSet.activeCamInfo)[0];
}

//获取视觉数据并渲染
export const allWsSend = (frame,play)=>{
  try{
    let options = {
      frame_index:frame,
      pcd: dataSet.info.meta_json.pcd,
      cam: dataSet.info.meta_json.cam,
      data_files_prefix: dataSet.info.data_files_prefix,
      od: dataSet.info.meta_json.od,
      kpi: getQueryString('kpi'),
      client_name: getQueryString('client_name')
    }

    if(getQueryString('endtime')){
      options.end_ts = parseTimestamp(getQueryString('endtime')) 
    }

    if(getQueryString('starttime')){
      options.start_ts = parseTimestamp(getQueryString('starttime'))
    }

    allWs.send(JSON.stringify(options))

    allWs.onmessage = async function(evt) {
      if(typeof evt.data == 'string'){
        splitInfo = JSON.parse(evt.data);
        dataSet.odInfo = splitInfo.od?splitInfo.od:[];
        dataSet.kpiInfo = splitInfo.kpi?splitInfo.kpi:[];
      }else{
        reader.readAs('ArrayBuffer',evt.data,function(result){
          for(let key in splitInfo){
            if(dataSet.activeCamInfo.hasOwnProperty(key)){
              let url = arrayBufferToBase64(result.slice(splitInfo[key][0],splitInfo[key][1]))
              dataSet.activeCamInfo[key] = url
              if(dataSet.activeCam.cam == key){
                dataSet.activeCam.value = url
              }
            }
            if(dataSet.activePcdInfo.meta_key == key){
              DracoPoint(result)
            }
          }
        });

        odAllGroup = renderODBox(dataSet.odInfo,odAllGroup,dataSet.activefame-1);
        if(odAllGroup.list.length > 0){
          for(let i=0;i<odAllGroup.list.length;i++){
            if(i == dataSet.activefame-1){
              odAllGroup.list[i].forEach((item,index)=>{
                odAllGroup[`allGroup_${i}_${index}`] = new THREE.Group();
                odAllGroup[`allGroup_${i}_${index}`].add(item.mesh)
                odAllGroup[`allGroup_${i}_${index}`].add(item.line)
                group.add(odAllGroup[`allGroup_${i}_${index}`])
              })
            }else{
              odAllGroup.list[i].forEach((item,index)=>{
                group.remove(odAllGroup[`allGroup_${i}_${index}`])
                delete odAllGroup[`allGroup_${i}_${index}`]
              })
            }
          }
        }

        refAllGroup = renderObjBox(dataSet.kpiInfo,refAllGroup);
        if(refAllGroup.list.length > 0){
          for(let i=0;i<refAllGroup.list.length;i++){
            if(i == dataSet.activefame-1){
              refAllGroup.list[i].forEach((item,index)=>{
                refAllGroup[`allGroup_${i}_${index}`] = new THREE.Group();
                refAllGroup[`allGroup_${i}_${index}`].add(item.mesh);
                refAllGroup[`allGroup_${i}_${index}`].add(item.line);
                group.add(refAllGroup[`allGroup_${i}_${index}`]);
              })
            }else{
              refAllGroup.list[i].forEach((item,index)=>{
                group.remove(refAllGroup[`allGroup_${i}_${index}`]);
                delete refAllGroup[`allGroup_${i}_${index}`];
              })
            }
          }
        }
        
        dutAllGroup = renderDUTBox(dataSet.kpiInfo,dutAllGroup);
        if(dutAllGroup.list.length > 0){
          for(let i=0;i<dutAllGroup.list.length;i++){
            if(i == dataSet.activefame-1){
              dutAllGroup.list[i].forEach((item,index)=>{
                dutAllGroup[`allGroup_${i}_${index}`] = new THREE.Group();
                dutAllGroup[`allGroup_${i}_${index}`].add(item.mesh);
                dutAllGroup[`allGroup_${i}_${index}`].add(item.line);
                group.add(dutAllGroup[`allGroup_${i}_${index}`]);
              })
            }else{
              dutAllGroup.list[i].forEach((item,index)=>{
                group.remove(dutAllGroup[`allGroup_${i}_${index}`]);
                delete dutAllGroup[`allGroup_${i}_${index}`];
              })
            }
          }
        }

        if(play){
          dataSet.activefame++
        }
      }
    };
  }catch(err){
    console.error('Init camWsSend error:'+err);
  }
}


// 数据解析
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

function arrayBufferToBase64 (buffer) {
  var binary = ''
  var bytes = new Uint8Array(buffer)
  var len = bytes.byteLength
  for (var i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return 'data:image/jpeg;base64,' +  window.btoa(binary)
}

function parseTimestamp(timetamp){
  let timetampStr = timetamp.toString()
  return parseFloat(timetampStr.substring(0,10)+'.'+timetampStr.substring(10,13))
}

export { ws , pcdWs , camWs , encodeWs , isData };