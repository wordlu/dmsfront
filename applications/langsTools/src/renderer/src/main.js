import { createApp } from 'vue'
import App from './App.vue'
import JsonViewer from 'vue-json-viewer'
import 'vue-json-viewer/style.css'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

createApp(App).use(JsonViewer).use(ElementPlus).mount('#app')
