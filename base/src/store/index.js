import Vue from 'vue'
import Vuex from 'vuex'
import getters from './getters'

// import axios
import commonAPI from '@/utils/commonAPI'
import systemAPI from '@/utils/systemAPI'
import dailyReportApi from '@/utils/dailyReportApi'
import dmsApi from '@/utils/dmsAPI'
import labelCaApi from '@/utils/label_ca_dmsAPI'
import labelApi from '@/utils/label_dmsAPI '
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

// common api
modules.common = jsonapiModule(commonAPI,config);
// system api
modules.system = jsonapiModule(systemAPI,config);
// dailyReport api
modules.dailyReport = jsonapiModule(dailyReportApi,config);
// dms api
modules.dms = jsonapiModule(dmsApi,config);

// label dms
modules.label = jsonapiModule(labelApi,config);

//label_ca_dms
modules.labelCa = jsonapiModule(labelCaApi,config);

const store = new Vuex.Store({
  modules,
  getters
})

export default store;
