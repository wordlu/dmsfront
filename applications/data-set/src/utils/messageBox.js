// import { h } from 'vue'
import ElementUI from "element-ui";//这里是引入 element 
import jsonData from '@/assets/pageConfig'
import i18n from "@/lang";

export const contactMessageBox = function (h, callback) {
  const content = h('div', null, [
    h('div', { style: 'color: #5A5E72;fontSize: 14px; margin: 0px 0px 16px 10px;' }, `${i18n.t(`common['邮箱']`)}:  ${jsonData.email}`),
    h('div', { style: 'color: #5A5E72;fontSize: 14px; margin-left: 10px;' }, `${i18n.t(`common['电话']`)}:  ${jsonData.phone}`),
  ])
  ElementUI.MessageBox.confirm(content, {
      title: `${i18n.t(`common['${jsonData.title}']`)}`,
      confirmButtonText: i18n.t(`common['确认']`),
      cancelButtonText: i18n.t(`common['取消']`),
      center: false,
    }).then(() => {
    callback()
  })
  .catch(() => {});
};
