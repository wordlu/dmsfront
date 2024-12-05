import { createRouter, createWebHistory } from 'vue-router'
import layout from '../layout/index.vue';
import visualization from '../view/visualization/index.vue'
import thumbnailsvisualization from '../view/thumbnailsvisualization/index.vue'
import roadsidevisualization from '../view/roadsidevisualization/index.vue'
import realvisualization from '../view/loggerrealvisualization/index.vue'
import replayvisualization from '../view/loggerreplayvisualization/index.vue'

const routes = [
  {  path: '/' , redirect: '/visualization' },
  {
    path: '/visualization',
    name: 'visualization',
    component:visualization,
  },
  {
    path: '/thumbnailsvisualization',
    name: 'thumbnailsvisualization',
    component:thumbnailsvisualization,
  },
  {
    path: '/roadsidevisualization',
    name: 'roadsidevisualization',
    component:roadsidevisualization,
  },
  {
    path: '/realvisualization',
    name: 'realvisualization',
    component:realvisualization,
  },
  {
    path: '/replayvisualization',
    name: 'replayvisualization',
    component:replayvisualization,
  }
]
const router = createRouter({
  history: createWebHistory('/pointcloud'),
  routes
})

export default router;