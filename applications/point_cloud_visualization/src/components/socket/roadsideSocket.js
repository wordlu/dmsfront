/**
 * 可视化回放
 */
import { Post } from "../../api/api.js";
import jsCookie from "js-cookie";
import { ref , onMounted } from 'vue';
import { dataSetStore } from '../../pinia/dataSet.js';
import { DracoPoint, scene, clearGeometry, updateGeometry, renderODBox  } from '../visualization/lib/roadsideInitThree.js';
import * as THREE from 'three'

function getQueryString(name) {
  var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i');
  var r = window.location.search.substr(1).match(reg);
  if (r != null) {
    return unescape(r[2]);
  }
  return null;
}
// 数据回显
// const podUrl = ref(`ws://${window.parent.location.hostname}/replay/`);
const podUrl = ref(`ws://loggertrash/replay/`);
let dataSet;
let ws;
let pcdWs;
let camWs;
let allWs;
let encodeWs;
let activeCam;
let splitInfo;
let group = new THREE.Group();
scene.add(group);
let odAllGroup = { //当前帧目标物组合
  list:new Array()
}
let currentSelectedSensor = []
let dutAllGroup = { //当前帧目标物组合
  list:new Array()
}

let refAllGroup = { //当前帧目标物组合
  list:new Array()
}

let isData = false;
let viewportData = null;

export const loadCSVData = async()=>{
  updateGeometry()
}
export const loadODSData = ()=>{
  dataSet = dataSetStore();
  // const url = 'ws://dms.10.86.14.200.nip.io/api/od-streaming/frames'
  // await Post(`http://dms${parent.window.server.domain}/api/func_pods_hub/`,{
  const url = `ws://dms${parent.window.server.domain}/api/od-streaming/frames`
  ws = new WebSocket(url);
  ws.onopen = function() {
    console.log("3:连接websocket")
  }
  ws.onmessage = function(evt) {
    try{
      // console.log("5:websocket接收到消息"+evt.data)
      if(typeof evt.data !== 'string'){
        reader.readAs('ArrayBuffer', evt.data, function(result){
          if (odAllGroup.list[0]) {
            odAllGroup.list[0].forEach((item,index)=>{
              group.remove(odAllGroup[`allGroup_${index}`]);
              // 释放资源
              item.mesh?.geometry.dispose();
              item.mesh?.material.dispose();
              item.line?.geometry.dispose();
              item.line?.material.dispose();
              item.text?.material.map.dispose(); // 释放纹理资源
              item.text?.material.dispose();
              item.arrowHelper?.dispose();
              delete odAllGroup[`allGroup_${index}`];
            })
          }
          const str = arrayBufferToString(result)
          const obj = JSON.parse(str)
          const data = obj || []
          if (data && data.length > 0) {
            odAllGroup = renderODBox(data,odAllGroup,0);
            // 检查是否有框生成
            if(odAllGroup.list[0]){
              odAllGroup.list[0].forEach((item,index)=>{
                odAllGroup[`allGroup_${index}`] = new THREE.Group();
                odAllGroup[`allGroup_${index}`].add(item.mesh);
                odAllGroup[`allGroup_${index}`].add(item.line);
                item.textSprite && odAllGroup[`allGroup_${index}`].add(item.textSprite);
                item.arrowHelper && odAllGroup[`allGroup_${index}`].add(item.arrowHelper);
                item.arrowTextMesh && odAllGroup[`allGroup_${index}`].add(item.arrowTextMesh);
                group.add(odAllGroup[`allGroup_${index}`]);
              })
            }
          }
        });
      }
    }catch(err){
      console.error('Init socket error:'+err);
    }
  };
  ws.onerror = (event) => {
    console.error('连接出错: ', event);
  };

  ws.onclose = function() {
    console.log("连接已关闭...");
  };
}
// 数据解析
var reader = { 
  readAs: function(type,blob,cb){	
    var r = new FileReader();	r.onloadend = function(){
      if(typeof(cb) === 'function') {
        cb.call(r,r.result);
      }
    }
    try{
      r['readAs'+type](blob);
    }catch(e){
      console.log('数据解析出错:'+e);
    }
  }
}

function arrayBufferToString(buffer) {
  const decoder = new TextDecoder('utf-8'); // 'utf-8' 是默认编码
  return decoder.decode(buffer);
}

export { ws , pcdWs , camWs , encodeWs , isData };