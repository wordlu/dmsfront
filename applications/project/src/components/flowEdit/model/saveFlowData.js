export function saveFlowData(data){
  return saveNodes(data);
}

const enums = {
  inputCustom:'input',
  outputCustom:'output',
  task:'task'
}

function saveNodes(data){
  let nodes = []
  console.log(data,'data[i]')
  for(let i=0;i<data.length;i++){
    if(data[i].type !== ''){
      let nodeType = setType(data[i].type)
      nodes.push({
        id:data[i].id,
        taskname:data[i].name?data[i].name:nodeType,
        script:data[i].script?data[i].script:null,
        category:nodeType,
        sourcePosition:nodeType == 'input'?'position_right':null,
        targetPosition:nodeType == 'output'?'position_left':null,
        params:{
          position:data[i].position,
          data:setData(nodeType)
        },
        point:data[i].point,
        pointline:setPointLines(data,data[i].id)
      })
    }
  }
  console.log(nodes,'nodes')
  return nodes;
}

function setType(type){
  return enums[type]
}

function setPointLines(data,id){
  let lines = []
  for(let i=0;i<data.length;i++){
    if(data[i].type == '' && data[i].source == id){
      lines.push({
        source:data[i].source +'.'+ data[i].sourceHandle.split('.')[0],
        target:data[i].target +'.'+ data[i].targetHandle.split('.')[0],
      })
    }
  }

  return lines;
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