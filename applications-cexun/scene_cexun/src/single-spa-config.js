/*
 * @Author: your name
 * @Date: 2021-08-30 10:47:56
 * @LastEditTime: 2021-08-31 09:37:36
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \parent\src\single-spa-config.js
 */
import { registerApplication, start } from "single-spa";

async function loadScript(url) {
  return new Promise((resolve, reject) => {
    let script = document.createElement("script");
    script.src = url;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script)
  });
}

// singleSpa 缺陷 不够灵活 不能动态加载js文件
// 样式不隔离 没有js沙箱的机制

registerApplication(
  "lidar_cali",
  async () => {
    console.log("加载模块");
    await loadScript("http://localhost:8001/about.js");
    await loadScript("http://localhost:8001/app.js")
    return window.singleVue; // bootstrap mount unmount
  },
  // 用户切换到/vue的路径下，我需要加载刚才定义的子应用
  (location) => location.pathname.startsWith("/lidar_cali")
);
start();
