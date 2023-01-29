import store from '@/store'
import { errors } from './error'
import { setQuery } from './lib'

class api{
  /**
   * @param { get , post , delete , patch  } 基础查询
   * @param { getRelated , postRelated , patchRelated , deleteRelated } 关联查询 relationship 
   */
  //查询列表
  async findAll(module,params){
    return new Promise(async (resolve,rejecet)=>{
      module = setQuery(module,params)
      await store.dispatch(`jv/get`,module)
      .then(res=>{
        let result = {
          data:[],
          count:res._jv.json.meta.pagination.count
        }
        res._jv.json.data.forEach(async (item,index)=>{
          await result.data.push(item.attributes)
        })
        resolve(result) 
      }).catch(error=>{
        errors(error)
      })
    })
	}
  //单个新增API
  async addItem(module,params){
    return new Promise(async (resolve,rejecet)=>{
      const url = {
        _jv: {
          type: module,
        },
      }
      for(let key in params){
        url[key] = params[key]
      }
      await store.dispatch(`jv/post`,url)
      .then(res=>{
        resolve(res)
      }).catch(error=>{
        errors(error)
      })
    })
	}
  //单个查询 - 车辆详情
  async findItem(module,id,Related){
    return new Promise(async (resolve,rejecet)=>{
      let option = Related?'jv/getRelated':`jv/get`
      await store.dispatch(option,Related?`${module}/${id}/Related`:`${module}/${id}`)
      .then(res=>{
        resolve(res)
      }).catch(error=>{
        errors(error)
      })
    })
	}
  //删除
  /**
   * delete { 物理删除 }
   * status { 逻辑删除 }
   */
  async removeitems(module,params){
    return new Promise(async (resolve,rejecet)=>{
      await store.dispatch(`jv/delete`,[module,{params:params}])
      .then(res=>{
        resolve('delete')
      }).catch(error=>{
        if(error.includes('deleteRecord: Missing')){
          resolve('delete')
        }else{
          errors(error)
        }
      })
    })
  }
  //更新数据
  async updateItem(module,id,params){
    return new Promise(async (resolve,rejecet)=>{
      const url = {
        _jv: {
          type: module,
          id:id
        },
      }
      for(let key in params){
        url[key] = params[key]
      }
      await store.dispatch(`jv/patch`,[url])
      .then(res=>{
        resolve(res)
      }).catch(error=>{
        errors(error)
      })
    })
  } 
}

const apiModules = new api();
export default apiModules;