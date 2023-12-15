import Vue from 'vue'
import VueI18n from 'vue-i18n'
import axios from 'axios'
axios.defaults.withCredentials = true;
import jscookie from 'js-cookie'
 
Vue.use(VueI18n);
 
const messages = {
  en: {},
  zh: {},
  jp: {}
};

const i18n = new VueI18n({
  locale: jscookie.get('language')?jscookie.get('language'):'zh', 
  messages
});

// mergeLocale('projectConfig')
// mergeLocale('common')

// function mergeLocale(project){
//   for(let key in messages){
//     axios.get(`/langs/${project}/${key}.json`).then(res=>{
//       i18n.mergeLocaleMessage(key, res.data)
//     }).catch((err)=>{
//       console.log(err,'err')
//     })
//   }
// }

export default i18n;