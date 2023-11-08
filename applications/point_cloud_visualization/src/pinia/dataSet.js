import { defineStore } from 'pinia'

export const dataSetStore = defineStore('dataSet', {
  state: () => {
    return {
      info:{},
      activefame:0,
      activePcdInfo:{
        meta_key:null,
        meta_val:null
      },
      activeCamInfo:{},
      activeCam:{
        cam:null,
        value:null
      },
      odInfo:[],
      kpiInfo:[],
      loading:true
    }
  },
  getters: { 
    SET_INFO(e){
      return this.info = e;
    },
    GET_INFO(){
      return this.info;
    },
    SET_CAM_INFO(e){
      return this.info = e;
    }
  },
  actions: {
    
  }
})
