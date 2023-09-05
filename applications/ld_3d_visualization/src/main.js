import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import { createPinia } from 'pinia'
import '@/icons'  // 导入图标资源
import SvgIcon from '@/components/SvgIcon/index.vue'// svg component


import ElementPlus from 'element-plus'
import 'element-plus/theme-chalk/index.css'

createApp(App).component('svg-icon', SvgIcon).use(store).use(router).use(ElementPlus).use(createPinia()).mount('#app')