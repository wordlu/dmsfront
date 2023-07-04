// import { h } from 'vue'
import ElementUI from "element-ui";//这里是引入 element 
import jsonData from '@/assets/pageConfig'

/**
 * Alert 包含确认和取消按钮的,callback回去确定按钮事件
 * @param content 弹框中提示的内容
 * @param callback 点击确认后返回的函数
 * @param customClass 自定义的整个弹框的类，具体根据项目需要修改css 不做赘述
 * @param btnText 确认按钮，很多情况下确认按钮都需要有单独的文案。同理还可以增加取消按钮的文案。
 * @returns {Promise<MessageBoxData>} 
 */
export const contactMessageBox = function (content, callback) {
  ElementUI.MessageBox.confirm(content, {
      title: `${jsonData.title}`,
    // 下面为 MessageBox 的配置项 可以根据项目需要修改。
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      center: false,
    }).then(() => {
    callback()
  })
  .catch(() => {});
};
