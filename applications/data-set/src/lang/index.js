import Vue from 'vue';
import VueI18n from 'vue-i18n';
import axios from 'axios';
import jscookie from 'js-cookie'
 
Vue.use(VueI18n);
 
const messages = {
  en: {},
  zh: {},
  jp: {}
};

const i18n = new VueI18n({
  locale: jscookie.get('language'), 
  messages
});

// mergeLocale('dataSet')
// mergeLocale('common')

// async function mergeLocale(project){
//   for(let key in messages){
//     await axios.get(`/langs/${project}/${key}.json`).then(res=>{
//       i18n.mergeLocaleMessage(key, res.data)
//     }).catch((err)=>{
//       console.log(err,'err')
//     })
//   }
// }

export default i18n;