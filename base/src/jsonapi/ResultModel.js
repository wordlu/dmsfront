class ResultModel {
  constructor(){
    this.findAll_result={
      data:new Array(),
      count:Number,
      limit:Number,
      offset:Number
    }
  }
  setFindAllResult(res){
    this.findAll_result.data = []
    for(let i=0;i<res._jv.json.data.length;i++){
      if(res._jv.json.data[i].id){
        res._jv.json.data[i].attributes.id = res._jv.json.data[i].id
      }

      if(res._jv.json.data[i].relationships){
        res._jv.json.data[i].attributes.relationships = res._jv.json.data[i].relationships
      }
      this.findAll_result.data.push(res._jv.json.data[i].attributes)
    }
    this.findAll_result["count"] = res._jv.json.meta.pagination?res._jv.json.meta.pagination.count:res._jv.json.meta.count?res._jv.json.meta.count:0;
    this.findAll_result["limit"] = res._jv.json.meta.pagination?res._jv.json.meta.pagination.limit:res._jv.json.meta.limit?res._jv.json.meta.limit:0;
    this.findAll_result["offset"] = res._jv.json.meta.pagination?res._jv.json.meta.pagination.offset:res._jv.json.meta.offset?res._jv.json.meta.offset:0;
    this.findAll_result["count"]
    return this.findAll_result;
  }
}
export default ResultModel;