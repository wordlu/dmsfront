
import { initGlobalState } from "qiankun";
import store from "../store";

let initialState = {
  msg:'',
  lang:'',
  url:''
};


// 初始化 state
const actions = initGlobalState(initialState);
actions.onGlobalStateChange((state, prev) => {
  store.dispatch('operation/getCommunication',state)
});

export default actions;
