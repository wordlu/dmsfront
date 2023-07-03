//设置查询参数
function setQuery(module,params){
  if(params){
    let matrix = Object.entries(params)
    //清除空属性
    matrix = filterArrayNull(matrix)
    //设置url
    matrix.forEach((item,index)=>{
      if(index == 0){
        module+=`?${filterQuery(item[0],item[1])}=${Array.isArray(item[1])?item[1][1]:item[1]}`
      }else{
        module+=`&${filterQuery(item[0],item[1])}=${Array.isArray(item[1])?item[1][1]:item[1]}`
      }
    })
  }
  return module;
}

//筛选查询类型 分页 or 搜索
function filterQuery(arg,value){
  if(arg.includes('limit') || arg.includes('page[limit]')){
    return 'page[limit]';
  }else if(arg.includes('offset') || arg.includes('page[offset]')){
    return 'page[offset]';
  }else if(arg.includes('sort') || arg.includes('include')){
    // 倒序 sort:'-created' 正序 sort:'created'
    return arg;
  }else if(arg.includes('date_max')){
    return `filter[date][max]`;
  }else if(arg.includes('date_min')){
    return `filter[date][min]`;
  }else if(arg.includes('fuzzyMatch')){
    return `filter[${value[0]}][fuzzy-match]`
  }else if(arg.includes('str_slice')){
    return 
  }else{
    if(arg.includes('filter')){
      return arg;
    }else{
      return `filter[${arg}]`;
    }
  }
}

//清除数组空属性
function filterArrayNull(arg){
  arg.forEach((item,index)=>{
    if(item[1] === '' || item[1] === null){
      delete arg[index]
    }
  })
  return arg;
}

export { setQuery }