import Vue from 'vue'
import Vuex from 'vuex'
import i18n from '@/lang'
import axios from 'axios'
import jsCookie from 'js-cookie'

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
        const messages = {
          en: {},
          zh: {},
          jp: {}
        };

        await mergeLocale('connector')
        await mergeLocale('common')

        resolve(true)

        async function mergeLocale(project){
          for(let key in messages){
            if(jsCookie.get('language') == key){
              await axios.get(`/langs/${project}/${key}.json`).then(res=>{
                i18n.mergeLocaleMessage(key, res.data)
              }).catch((err)=>{
                reject(err)
              })
            }else{
              axios.get(`/langs/${project}/${key}.json`).then(res=>{
                i18n.mergeLocaleMessage(key, res.data)
              }).catch((err)=>{
                reject(err)
              })
            }
          }
        }
      })
    },
  },
  modules: {
  }
})
