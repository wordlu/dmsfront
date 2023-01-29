import Vue from 'vue'
import Vuex from 'vuex'
import getters from './getters'
// import @reststate/vuex
import { resourceModule , mapResourceModules } from '@reststate/vuex';
// import axios
import JsonApiService from '@/utils/JsonApi'
import { jsonapiModule } from 'jsonapi-vuex'

Vue.use(Vuex)

const modulesFiles = require.context('./modules', true, /\.js$/)

let modules = modulesFiles.keys().reduce((modules, modulePath) => {
  const moduleName = modulePath.replace(/^\.\/(.*)\.\w+$/, '$1')
  const value = modulesFiles(modulePath)
  modules[moduleName] = value.default
  return modules
}, {})

//set collect_plan resourceModule in vuex modules
modules.collect_plan = resourceModule({
  name: 'collect_plan?page[limit]=0',
  httpClient:JsonApiService
})

modules.jv = jsonapiModule(JsonApiService)

const store = new Vuex.Store({
  modules,
  getters
})

export default store
