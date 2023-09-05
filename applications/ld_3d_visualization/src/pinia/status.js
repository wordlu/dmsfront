// stores/counter.js
import { defineStore } from 'pinia'

export const useStatusStore = defineStore('status', {
  state: () => {
    return { 
      allGroup: {
        list:[]
      }
    }
  },
  actions: {
    setAllGroup(arg) {
      this.allGroup = arg
    },
  },
})