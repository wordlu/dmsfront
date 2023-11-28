import {createI18n} from 'vue-i18n'
import axios from 'axios'
axios.defaults.withCredentials = true;
  
const messages = {
  en: {},
  zh: {},
  jp: {}
};

const i18n = createI18n({
  locale: 'en',
  messages,
  globalInjection:true
});

mergeLocale('project');
mergeLocale('common');

function mergeLocale(project){
  for(let key in messages){
    axios.get(`/langs/${project}/${key}.json`).then(res=>{
      i18n.global.mergeLocaleMessage(key, res.data);
    }).catch((err)=>{
      console.log(err,'err');
    })
  }
}

export default i18n;