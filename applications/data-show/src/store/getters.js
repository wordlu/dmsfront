/*
 * @Author: your name
 * @Date: 2021-07-09 14:49:00
 * @LastEditTime: 2021-11-12 16:57:34
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\store\getters.js
 */
const getters = {
  socket: state => state.app.socket,
  framesData: state => state.app.framesData,
  checkData: state => state.app.checkData,
  wsStatus: state => state.app.wsStatus,
  activeFrame: state => state.app.activeFrame,
  memoryMatrix: state => state.app.memoryMatrix,
  PreloadFrame: state => state.app.PreloadFrame,
  loading: state => state.app.loading,
  playing: state => state.app.playing,
  imagesData: state => state.app.imagesData,
}
export default getters

