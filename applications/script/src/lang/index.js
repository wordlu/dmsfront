import Vue from 'vue';
import VueI18n from 'vue-i18n';
import axios from 'axios';
import jscookie from 'js-cookie';
axios.defaults.withCredentials = true;
 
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

// mergeLocale('script')
// mergeLocale('common')

// async function mergeLocale(project){
//   for(let key in messages){
//     axios.get(`/langs/${project}/${key}.json`).then(res=>{
//       messages[key] = Object.assign(messages[key],res.data)
//       // i18n.mergeLocaleMessage(key, res.data)
//     }).catch((err)=>{
//       console.log(err,'err')
//     })
//   }
// }

export default i18n;