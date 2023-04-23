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
      this.findAll_result.data.push(res._jv.json.data[i].attributes)
    }
    this.findAll_result["count"] = res._jv.json.meta.pagination.count?res._jv.json.meta.pagination.count:0;
    this.findAll_result["limit"] = res._jv.json.meta.pagination.limit?res._jv.json.meta.pagination.limit:0;
    this.findAll_result["offset"] = res._jv.json.meta.pagination.offset?res._jv.json.meta.pagination.offset:0;
    return this.findAll_result;
  }
}
export default ResultModel;