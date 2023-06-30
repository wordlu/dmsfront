const state = {
  socket:null,
  wsStatus:false,
  framesData:{},
  imagesData:[],
  checkData:{},
  activeFrame:0,
  PreloadFrame:0,
  memoryMatrix:[],
  playing:true, // pause false start true
  loading:true
}

const mutations = {
  ACTIVE_FRAME: (state, data) => {
    state.activeFrame = data
  },
  SOKCET: (state, data) => {
    state.socket = data
  },
  WS_STATUS: (state, data) => {
    state.wsStatus = data
  },
  FRAMES_DATA: (state, data) => {
    state.framesData = data
  },
  CHECK_DATA: (state, data) => {
    state.checkData = data
  },
  PRE_LOAD_FROM: (state, data) => {
    state.PreloadFrame = data
  },
  LOADING: (state, bool) => {
    state.loading = bool
  },
  PLAYING: (state, bool) => {
    state.playing = bool
  },
  IMAGES_DATA: (state, data) => {
    state.imagesData = data
  }
}

const actions = {
  createMemoryMatrix({ commit },data) {
    const { filePath } = data;
    let memoryMatrix = state.memoryMatrix;
    let hasMatrix = memoryMatrix.filter((item)=>{
      return item[0] == filePath
    }).length;

    if(hasMatrix == 0){
      let obj = new Object()
      for(let i = 0;i<state.framesData.frames.length;i++){
        obj[state.framesData.frames[i]] = {
          index:i,
          result:null
        }
      }
      memoryMatrix.push([filePath,obj])
    }
  },
  insertMemoryMatrix({ commit },obj) {
    const { frame_timestamp ,filePath ,result } =  obj
    let memoryMatrix = state.memoryMatrix;
    memoryMatrix.forEach((item)=>{
      if(item[0] == filePath){
        item[1][frame_timestamp].result = result
      }
    })
  },
  createImagesData({ commit },data) {
    commit('IMAGES_DATA',data)
  },
  insertImagesData({ commit },obj) {
    
  },
  setActiveFrame({ commit },data) {
    data++;
    commit('ACTIVE_FRAME',data)
  },
  setSocket({ commit },data) {
    commit('SOKCET',data)
  },
  setWsStatus({ commit },data) {
    commit('WS_STATUS',data)
  },
  setFramesData({ commit },data) {
    let list = data.frames
    data.frames = Array.from(new Set(list))

    commit('FRAMES_DATA',data)
  },
  setCheckData({ commit },data){
    commit('CHECK_DATA',data)
  },
  restoreState(){
    state = {
      socket:null,
      wsStatus:false,
      framesData:{},
      checkData:{},
      activeFrame:0,
      memoryMatrix:[]
    }
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
