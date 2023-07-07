/*
 * @Author: your name
 * @Date: 2021-07-09 14:48:54
 * @LastEditTime: 2022-01-24 11:32:21
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\main.js
 */
import './public-path';
import Vue from 'vue'
import Cookies from 'js-cookie'
import axios from 'axios';

import 'normalize.css/normalize.css' // a modern alternative to CSS resets

import Element from 'element-ui'

import './styles/element-variables.scss'

import $ from 'jquery'

import '@/styles/index.scss' // global css

import colorRendering from '@/views/scenarioFileSearch/module/color'

import moment from 'moment'

import Base64 from '@/Base64/Base64'

import App from './App'
import store from './store'
import routers from './router'

import i18n from './lang' // internationalization
import './icons' // icon
import './permission' // permission control
import './utils/error-log' // error log
import './utils/elDialog'

import * as filters from './filters' // global filters

import * as echarts from 'echarts'

import vueTree from 'vue-tree-jf'

import fuzzysearch from './fuzzysearch/fuzzysearch.js'
import actions from './actions/actions'
// 引入剪切板
import VueClipboard from 'vue-clipboard2'
Vue.use(VueClipboard)

// import VueClipboards from 'vue-clipboard2'
// Vue.use(VueClipboards);


// import singleSpaVue from "single-spa-vue";

// 视频播放组件
import VideoPlayer from 'vue-video-player'
require('video.js/dist/video-js.css')
require('vue-video-player/src/custom-theme.css')
Vue.use(VideoPlayer)

axios.defaults.withCredentials = true;
Vue.prototype.$axios = axios;

Vue.prototype.$Base64 = Base64;
Vue.prototype.$moment = moment;
Vue.prototype.$echarts = echarts

Vue.use(colorRendering)
Vue.use(vueTree)
Vue.use(Element, {
  size: Cookies.get('size') || 'medium', // set element-ui default size
  i18n: (key, value) => i18n.t(key, value)
})
Vue.use(fuzzysearch);
// register global utility filters
Object.keys(filters).forEach(key => {
  Vue.filter(key, filters[key])
})

Vue.config.productionTip = false

let instance = null
let router = null

function render(props) {
  router = routers

  instance = new Vue({
    router,
    store,
    i18n,
    render: h => h(App)
  }).$mount('#Labeling_Platform'); // 这里是挂载到自己的html中  基座会拿到这个挂载后的html 将其插入进去
}

if (window.__POWERED_BY_QIANKUN__) { // 动态添加publicPath
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
if (!window.__POWERED_BY_QIANKUN__) { // 默认独立运行
  render();
}

export async function bootstrap(props) {
  console.log('[vue] vue app bootstraped');
};

export async function mount(props) {
  const { setting } = props
  Vue.prototype.$CommandInfoIsVisible = setting //显示隐藏方法共享
  actions.setActions(props);
  render(props)
}

export async function unmount(props) {
  instance.$destroy();
  instance.$el.innerHTML = '';
  instance=null;
  router=null
  console.log('LDP平台 unmount',router)
}

export async function update(props) {
  render(props);
}
