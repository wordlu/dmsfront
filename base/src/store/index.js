import Vue from 'vue'
import Vuex from 'vuex'
import getters from './getters'

// import axios
import JsonApiService from '@/utils/JsonApi'
import curdReq from '@/utils/curdReq'
import { jsonapiModule } from 'jsonapi-vuex'

Vue.use(Vuex);

const modulesFiles = require.context('./modules', true, /\.js$/);

let modules = modulesFiles.keys().reduce((modules, modulePath) => {
  const moduleName = modulePath.replace(/^\.\/(.*)\.\w+$/, '$1');
  const value = modulesFiles(modulePath);
  modules[moduleName] = value.default;
  return modules;
}, {});

//set api config in JsonApiService modules
const config = { 
  preserveJson: true // Keep top-level structure
}

modules.jv = jsonapiModule(JsonApiService,config);
modules.curd = jsonapiModule(curdReq,config);
const store = new Vuex.Store({
  modules,
  getters
})

export default store;