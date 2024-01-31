// 数据结构
// {
//   taskname:string, // 项目名称
//   category:string, // 节点类型
//   params:{
//     position:{ // 位置信息
//       x:Number,
//       y:Number
//     },
//     sourcePosition:string, // 参数 position_right 用于 input
//     targetPosition:string, // 参数 position_left 用于 output
//     data:{
//       left: string, // 参数 source(源头) or target(目标) 用于 task 规定点连接类型：连接方式 source ——> target
//       right: string, // 参数 source or target 用于 task 规定点连接类型：连接方式 source ——> target
//     }
//   },
//   script:string, // 算法 id 用于 task
//   point:[ // 参数点信息
//     {
//       param_field:string, // 1.input and output: taskname 2.task：接口中返回的参数key
//       left or right:string // 指明当前点类型 是可输入还是可输出的 参数：source or target
//     }
//   ]
// }
import { flowData } from './flowData'
let node;

const enums = {
  inputCustom:'input',
  outputCustom:'output',
  task:'task'
}

export function createNode(nodeType,nodeName,id,position,data,api){
  return new Promise(async (resolve,rejecet)=>{
    node = {
      taskname:data.name,
      title: data.title,
      category:enums[nodeType],
      sourcePosition:nodeType == 'input'?'position_right':null,
      targetPosition:nodeType == 'output'?'position_left':null,
      params:{
        position:{
          x:position.x,
          y:position.y
        },
        data:setData(nodeType)
      },
      script:data?data.id:null,
      point:setPoints(nodeType,data)
    }
    api['addItem']('nodes',node).then(res=>{
      // 获取node id
      node.id = res._jv.id;
      // node.title = node.taskname?node.taskname:node.category;
      node.index = id;
      node.script = res.script;
      node.point = res.point;
      node.data = node.params;
      node.name = res.name;
      // 赋值 flow
      flowData[id] = node;
      resolve(node);
    }).then(err=>{
      rejecet(undefined)
    })
  })
}

function setPoints(nodeType,data){
  let points = []
  if(nodeType == 'task'){
    for(let i=0;i<data.inputs.length;i++){
      points.push({
        param_field:data.inputs[i],
        left:'target'
      })
    }
    for(let i=0;i<data.outputs.length;i++){
      points.push({
        param_field:data.outputs[i],
        right:'source'
      })
    }
  }
  return points;
}

function setData(nodeType){
  if(nodeType == 'task'){
    return {
      left:'target',
      right:'source'
    }
  }else if(nodeType == 'input'){
    return {
      position_right:'source'
    }
  }else if(nodeType == 'output'){
    return {
      position_left:'target'
    }
  }
}
