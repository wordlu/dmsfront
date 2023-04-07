export default{
  install(Vue,options){
    Vue.prototype.colorRendering = function(ArrayTabel){
      if(ArrayTabel !== undefined){
        for(let i=0;i<ArrayTabel.length;i++){
          let R = Math.floor(Math.random() * 255);
          let G = Math.floor(Math.random() * 255);
          let B = Math.floor(Math.random() * 255);
          ArrayTabel[i].backgroundColor = 'rgb(' + R + ',' + G + ',' + B + ')'
        }
        return ArrayTabel
      }
    }
  }
}
