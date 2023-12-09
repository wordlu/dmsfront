import {createI18n} from 'vue-i18n'
import jscookie from 'js-cookie';
const messages = {
  en: {},
  zh: {},
  jp: {}
};

const i18n = createI18n({
  locale: jscookie.get('language')?jscookie.get('language'):'zh',
  legacy: false, // 如果要支持compositionAPI，此项必须设置为false;
  globalInjection: true, // 全局注册$t方法
  messages,
});

// mergeLocale('sceneLib');
// mergeLocale('common');

// function mergeLocale(project){
//   for(let key in messages){
//     axios.get(`/langs/${project}/${key}.json`).then(res=>{
//       i18n.global.mergeLocaleMessage(key, res.data);
//     }).catch((err)=>{
//       console.log(err,'err');
//     })
//   }
// }

export default i18n;