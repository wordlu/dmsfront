
import './public-path';
import { createApp } from 'vue'
import App from './App.vue'
import routers from './router'
import './icons' // icon
import SvgIcon from '@/components/SvgIcon/index.vue'// svg component
import ElementPlus from 'element-plus'
import 'element-plus/theme-chalk/index.css'
import i18n from './lang';
import store from '@/store';
import './permission' // permission control

let instance = null
let router = null
function render(props) {
  const { dmsApi = {}, filter = {} } = props || {}
  router = routers
  instance = createApp(App).use(i18n).use(store).component('svg-icon', SvgIcon).use(router).use(ElementPlus)
  instance.config.globalProperties.$api = dmsApi
  instance.config.globalProperties.$filter = filter
  instance.mount('#scene-library')
}

if (window.__POWERED_BY_QIANKUN__) { // 动态添加publicPath
  // eslint-disable-next-line no-undef
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
if (!window.__POWERED_BY_QIANKUN__) { // 默认独立运行
  render();
}

export async function bootstrap(props) {
  console.log('[vue] vue app bootstraped');
}

// to do
export async function mount(props) {
  props.onGlobalStateChange((state, prev) => {
    i18n.global.locale.value = state.lang
  });
  render(props)
}

export async function unmount(props) {
  instance.unmount()
  instance._container.innerHTML = '';
  instance=null;
  router=null;
}

export async function update(props) {
  render(props);
}
