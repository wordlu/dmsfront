import { Post } from "@/api/api";
import jsCookie from "js-cookie";
import { ref , onMounted } from 'vue';
import { dataSetStore } from '@/pinia/dataSet.js';
import { DracoPoint, scene, clearGeometry, updateGeometry, renderODBox, renderObjBox, renderDUTBox } from '../visualization/lib/initThree';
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
let allWs;
let activeCam;
let splitInfo;
let group = new THREE.Group();
scene.add(group);

let odAllGroup = { //当前帧目标物组合
  list: new Array()
}

let dutAllGroup = { //当前帧目标物组合
  list: new Array()
}

let refAllGroup = { //当前帧目标物组合
  list: new Array()
}


// 初始化组合数据
export const initAllSocket = () => {
  dataSet = dataSetStore();
  dataSet.loading = true;
  const dataset = getQueryString('dataset')
  const kpi = getQueryString('kpi')
  // const ip = location.origin.split('dms.')[1]
  // const url = `ws://dms.${ip}/api/func-replay/frames?dataset=${dataset}`
  let url = `ws://10.86.24.100:5000/api/frames?dataset=${dataset}`
  if (kpi) {
    url += `&kpi=${kpi}`
  }
  url = "ws://10.86.24.100:5000/frames?dataset=datasets/liangdao/20250104161837_1ff43abb04c690baebf593916d082948&kpi=flow_jy_kpi_20250113_101359_360425"
  // const url = `ws://${location.hostname}/api/func-replay/frames?dataset=${dataset}`
  allWs = new WebSocket(url);

  allWs.onopen = function () {
    console.log("开启点云数据通道all")
  };

  allWs.onmessage = async function (evt) {
    if (!dataSet.info?.frame_count) {
      // 初始化数据
      dataSet.info = JSON.parse(evt.data);
      dataSet.activeCamInfo = Object.fromEntries(dataSet.info.devices.cam.map(it => [it, null]));
      dataSet.activeCam.cam = dataSet.info.devices.cam[0];
      dataSet.lidarDevices = dataSet.info.devices?.pcd
      dataSet.cameraDevices = dataSet.info.devices?.cam
      dataSet.currentCamera = dataSet.info.devices.cam[0]
      allWsSend(0, 0, 1);
      dataSet.loading = false;
      return;
    }
    handleAllWsMessage(evt, play)
  }

  allWs.onclose = function () {
    console.log("连接已关闭...");
  };
}


let request_count = 20
let play = false
// 获取视觉数据并渲染
export const allWsSend = (frame, playvalue, request_count_val) => {
  play = playvalue;
  try {
    let options = {
      "devices": Object.values(dataSet.info.devices).flat(),
      "request_index": frame,
      "request_count": request_count_val || request_count,
      "skip": 1
    }

    if(getQueryString('endtime')){
      options.end_ts = parseTimestamp(getQueryString('endtime'));
    }

    if(getQueryString('starttime')){
      options.start_ts = parseTimestamp(getQueryString('starttime'));
    }

    allWs.send(JSON.stringify(options));
    if (!play) {
      bufferedFrames = [];
      totalFrames = frame;
    } else {
      totalFrames+= request_count;
    }

  } catch (err) {
    console.error('Init camWsSend error:' + err);
  }
}

// websocket接收消息
const handleAllWsMessage = (evt, play) => {

  let savearr = true;      
  // 根据后端返回数据格式区分 数据类型
  if(typeof evt.data == 'string'){
    splitInfo = JSON.parse(evt.data);
    // 暂停中并且收到的帧数大于当前帧数，则过滤
    if ((!play && splitInfo.frame_index !== dataSet.activefame) || splitInfo.frame_index > dataSet.info.frame_count) {
      savearr = false;
      return;
    }
    bufferedFrames.push({
      splitInfo: splitInfo,
      ArrayBufferData: null
    })
  }else{
    if (!savearr || splitInfo.frame_index > dataSet.info.frame_count || !bufferedFrames[bufferedFrames.length - 1]) {
      return;
    }
    // 将接收到的ArrayBuffer数据存储到缓冲区中
    bufferedFrames[bufferedFrames.length - 1].ArrayBufferData = evt.data;
  }
  // 不是播放中直接渲染当前帧数据
  if (!play) {
    renderFrame(bufferedFrames[0]);
  }
}

// 数据解析
var reader = {
  readAs: function (type, blob, cb) {
    var r = new FileReader();
    r.onloadend = function () {
      if (typeof (cb) === 'function') {
        cb.call(r, r.result);
      }
    }
    try {
      r['readAs' + type](blob);
    } catch (e) {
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

function arrayBufferToString(buffer) {
  const decoder = new TextDecoder('utf-8'); // 'utf-8' 是默认编码
  return decoder.decode(buffer);
}

function parseTimestamp(timetamp) {
  let timetampStr = timetamp.toString()
  return parseFloat(timetampStr.substring(0, 10) + '.' + timetampStr.substring(10, 13))
}

export function downloadFrame(frame_index) {
  const dataset = getQueryString('dataset')
  const devices = Object.values(dataSet.info.devices)?.flat()?.toString()
  const url = `/api/func-replay/download_frames?dataset=${dataset}&devices=${devices}&frame_index=${frame_index}`
  window.open(url, '_blank')
}

/**
 * replay socket
 */


let bufferedFrames = []; // 存储帧数据的缓冲区
let totalFrames = 0; // 已请求最大帧数
let isRequesting = false; // 是否正在请求数据
let playInterval;


export const changeCamera = (camera) => {
  const frameData = bufferedFrames.find(it => it.splitInfo.frame_index === dataSet.activefame);
  if (!frameData) return;
  const ArrayBufferData = frameData.ArrayBufferData;
  const splitInfo = frameData.splitInfo;
  reader.readAs('ArrayBuffer', ArrayBufferData, function (result) {
    // 渲染摄像头数据
    dataSet.cameraDevices.forEach((key, index) => {
      const res = result.slice(splitInfo[key][0], splitInfo[key][1])
      if (camera == key && res) {
        dataSet.activeCamInfo[key] = res
      }
    })
  })
}

export const startPlaying = () => {
  if (totalFrames >= dataSet.info.frame_count) totalFrames = 0;
  playInterval = setInterval(() => {
    if (bufferedFrames.length > 0) {
      let frameData = bufferedFrames.length > 1 ? bufferedFrames.shift() : bufferedFrames[0];
      renderFrame(frameData); // 渲染当前帧
      // 如果缓冲帧数少于5帧，并且上一次请求数据已经返回完毕，则请求下一批数据
      if (bufferedFrames.length <= 5 && (bufferedFrames[bufferedFrames.length - 1]?.splitInfo?.frame_index >= (totalFrames - 2) || !frameData)) {
        allWsSend(totalFrames, 1)
      }
    } else {
      console.log('等待新数据...');
      if (dataSet.activefame + 1 == dataSet.info.frame_count) {
        dataSet.activefame = dataSet.info.frame_count
      }
    }
  }, 100); //每秒 10 帧
}

// 结束播放
export const stopPlaying = () => {
  bufferedFrames = [bufferedFrames[bufferedFrames.length - 1]];
  totalFrames = bufferedFrames[0]?.splitInfo?.frame_index || dataSet.info.frame_count;
  if (playInterval) {
    clearInterval(playInterval);
  }
}

// 渲染当前帧
function renderFrame(frameData) {
  if (!frameData) return;
  const splitInfo = frameData.splitInfo;
  dataSet.activefame = splitInfo.frame_index
  const ArrayBufferData = frameData.ArrayBufferData;
  if (!ArrayBufferData) return;
  reader.readAs('ArrayBuffer', ArrayBufferData, function (result) {
    // 渲染点云数据
    dataSet.lidarDevices.forEach((key, index) => {
      if (key === "frame_index") return;
      const res = result.slice(splitInfo[key][0], splitInfo[key][1])
      DracoPoint(res, key)
    })

    // 渲染摄像头数据
    dataSet.cameraDevices.forEach((key, index) => {
      const res = result.slice(splitInfo[key][0], splitInfo[key][1])
      if (dataSet.currentCamera == key) {
        dataSet.activeCamInfo[key] = res
      }
    })

    // 渲染OD数据
    const odkey = Object.keys(splitInfo).find(it => it.indexOf('od') > -1)
    if (!splitInfo['perception'] && !odkey) return;
    const name = odkey || 'perception'
    const perception = result.slice(splitInfo[name][0],splitInfo[name][1])
    const str = arrayBufferToString(perception)
    const obj = str && JSON.parse(str)
    const data = obj || []
    group.clear();
    if (data && data.length > 0) {
      // 生成车辆的框
      odAllGroup = renderODBox(data, odAllGroup, dataSet.activefame);
      // 检查是否有框生成
      if (odAllGroup.list.length > 0) {
        odAllGroup = removeOdData(odAllGroup, dataSet.activefame);
        if (odAllGroup.list[dataSet.activefame]) {
          odAllGroup.list[dataSet.activefame].forEach((item, index) => {
            odAllGroup[`allGroup_${dataSet.activefame}_${index}`] = new THREE.Group();
            odAllGroup[`allGroup_${dataSet.activefame}_${index}`].add(item.mesh);
            odAllGroup[`allGroup_${dataSet.activefame}_${index}`].add(item.line);
            item.textSprite && odAllGroup[`allGroup_${dataSet.activefame}_${index}`].add(item.textSprite);
            item.arrowHelper && odAllGroup[`allGroup_${dataSet.activefame}_${index}`].add(item.arrowHelper);
            item.arrowTextMesh && odAllGroup[`allGroup_${dataSet.activefame}_${index}`].add(item.arrowTextMesh);
            group.add(odAllGroup[`allGroup_${dataSet.activefame}_${index}`]);
          })
        }
      }
    }


    // 渲染DUT数据
    const odkeydut = Object.keys(splitInfo).find(it => it.indexOf('dut') > -1)
    if (!splitInfo['perception'] && !odkeydut) return;
    const namedut = odkeydut || 'perception'
    const perceptiondut = result.slice(splitInfo[namedut][0],splitInfo[namedut][1])
    const strdut = arrayBufferToString(perceptiondut)
    const objdut = strdut && JSON.parse(strdut)
    const datadut = objdut || []
    group.clear();
    if (objdut && objdut.length > 0) {
      odAllGroup = renderDUTBox(objdut, odAllGroup, dataSet.activefame);
      // 检查是否有框生成
      if (odAllGroup.list.length > 0) {
        odAllGroup = removeOdData(odAllGroup, dataSet.activefame);
        if (odAllGroup.list[dataSet.activefame]) {
          odAllGroup.list[dataSet.activefame].forEach((item, index) => {
            odAllGroup[`allGroup_${dataSet.activefame}_${index}`] = new THREE.Group();
            odAllGroup[`allGroup_${dataSet.activefame}_${index}`].add(item.mesh);
            odAllGroup[`allGroup_${dataSet.activefame}_${index}`].add(item.line);
            item.textSprite && odAllGroup[`allGroup_${dataSet.activefame}_${index}`].add(item.textSprite);
            item.arrowHelper && odAllGroup[`allGroup_${dataSet.activefame}_${index}`].add(item.arrowHelper);
            item.arrowTextMesh && odAllGroup[`allGroup_${dataSet.activefame}_${index}`].add(item.arrowTextMesh);
            group.add(odAllGroup[`allGroup_${dataSet.activefame}_${index}`]);
          })
        }
      }
    }
  });

  
}

//去除已经渲染过的od数据
function removeOdData(data, num) {
  const filteredData = {};
  // 遍历原始对象的键
  Object.keys(data).forEach((key) => {
    // 使用正则表达式匹配命名规则 'allGroup_中间数字_尾数字'
    const match = key.match(/^allGroup_(\d+)_\d+$/);

    // 如果匹配成功且中间数字 >= 4，保留该项
    if (match) {
      const middleNumber = parseInt(match[1], 10);
      if (middleNumber > num) {
        filteredData[key] = data[key];
      }
    } else {
      // 非 'allGroup_' 开头的项也保留
      filteredData[key] = data[key];
    }
  });
  return filteredData;
}

export {
  ws
};