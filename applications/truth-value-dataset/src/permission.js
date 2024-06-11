import router from "./router";
import store from "./store";
import jscookie from 'js-cookie';

router.beforeEach(async(to, from, next) => {
  const { id } = to.params;
  if (id) {
    router.app.$i18n.locale = jscookie.get('language')?jscookie.get('language'):'zh';
  }
  if(store.state.hasLang){
    next()
  }else{
    await store.dispatch('getLangs').then(res=>{
      store.state.hasLang = true
      next()
    }).catch((err)=>{
      console.error('翻译获取失败');
      console.error(`error:`+err);
    })
  }
})