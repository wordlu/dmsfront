/** 
 * activeDragNode 
 * Information about the currently dragged node
 * 
 * @param { name } required 节点名称
 * @param { type } required types - @enum { input,output,task } 输入，输出，任务(算法)
 * @param { pattern } required icon path
 * @param { id } required node id
 * 
*/

let activeDragNode = {
  name:String,
  type:String,
  pattern:String,
  id:String
}

const Start = (node,event)=>{
  activeDragNode.type = node
  // console.log(node,event,'Start')
}
const End = (node,event)=>{
  // console.log(activeDragNode,'End')
}

export { Start , End , activeDragNode};