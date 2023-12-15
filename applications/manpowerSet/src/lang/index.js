import Vue from 'vue';
import VueI18n from 'vue-i18n';
import axios from 'axios';
import jscookie from 'js-cookie';
import enLocale from 'element-ui/lib/locale/lang/en'
import zhLocale from 'element-ui/lib/locale/lang/zh-CN'
import jaLocale from 'element-ui/lib/locale/lang/ja'
import ElementUI from 'element-ui';
Vue.use(ElementUI,{
  i18n:  (key, value) => i18n.t(key, value)
}); 
Vue.use(VueI18n);
 
const messages = {
  en: {
    ...enLocale
  },
  zh: {
    ...zhLocale
  },
  jp: {
    ...jaLocale
  }
};

const i18n = new VueI18n({
  locale: jscookie.get('language')?jscookie.get('language'):'zh', 
  messages
});

// mergeLocale('manpowerSet')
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