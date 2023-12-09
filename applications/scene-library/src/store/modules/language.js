import i18n from '@/lang'
import axios from 'axios'
import jsCookie from 'js-cookie'

const state = {
  hasLang:false
}

const mutations = {
  
}

const actions = {
  async getLangs({ commit }){
    return new Promise(async (resolve, reject) => {
      const messages = {
        en: {},
        zh: {},
        jp: {}
      };

      await mergeLocale('sceneLib')
      await mergeLocale('common')

      resolve(true)

      async function mergeLocale(project){
        for(let key in messages){
          if(jsCookie.get('language') == key){
            await axios.get(`/langs/${project}/${key}.json`).then(res=>{
              i18n.global.mergeLocaleMessage(key, res.data)
            }).catch((err)=>{
              reject(err)
            })
          }else{
            axios.get(`/langs/${project}/${key}.json`).then(res=>{
              i18n.global.mergeLocaleMessage(key, res.data)
            }).catch((err)=>{
              reject(err)
            })
          }
        }
      }
    })
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
