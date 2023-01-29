<!--
 * @Author: your name
 * @Date: 2021-07-09 14:49:00
 * @LastEditTime: 2021-10-20 10:35:40
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\views\annotation\index.vue
-->
<template>
  <div id="annotation-container">
    <component :is="currentRole" />
  </div>
</template>

<script>
// import { mapGetters } from 'vuex'
import administration from './administration'
import annotator from './annotator'
import auditor from './auditor'

export default {
  name: 'annotation',
  components: { administration ,annotator ,auditor },
  data() {
    return {
      currentRole: 'administration'
    }
  },
  computed: {
    // ...mapGetters([
    //   'roles'
    // ])
  },
  created() {
    // if (!this.roles.includes('admin')) {
    //   // this.currentRole = 'editorDashboard'
    //   this.currentRole = 'adminDashboard'
    // }
  }
}
</script>
<style lang="scss" scoped>
#annotation-container{
  width: 100%;
  background-color: rgb(240, 242, 245);
  padding: 10px;
}
</style>
