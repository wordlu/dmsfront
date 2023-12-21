import Vue from 'vue';
import VueI18n from 'vue-i18n';
import jscookie from 'js-cookie';
import enLocale from 'element-ui/lib/locale/lang/en';
import zhLocale from 'element-ui/lib/locale/lang/zh-CN';
import jaLocale from 'element-ui/lib/locale/lang/ja';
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

export default i18n;