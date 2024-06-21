import Vue from 'vue'
import Vuex from 'vuex'
import i18n from '@/lang'
import axios from 'axios'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    hasLang:false
  },
  getters: {
  },
  mutations: {
  },
  actions: {
    async getLangs({ commit }){
      return new Promise(async (resolve, reject) => {
        // const messages = {
        //   en: {},
        //   zh: {},
        //   jp: {}
        // };

        await mergeLocale()

        resolve(true)

        async function mergeLocale(){
          try {
            function fetchLangsData() {
              const langsList = ['dataSet', 'common']
              const locale = ['zh', 'en', 'jp']
              const apis = langsList.map(it => {
                const urls = locale.map(item => {
                  return `/langs/${it}/${item}.json`
                })
                return urls
              }).flat()
              return apis
            }
            const apiEndpoints = fetchLangsData()
            const requests = apiEndpoints.map(endpoint => axios.get(endpoint));
            await Promise.allSettled(requests);
          } catch (error) {
            console.error('多语言文件加载错误：', error);
          }
        }
      })
    },
  },
  modules: {
  }
})
