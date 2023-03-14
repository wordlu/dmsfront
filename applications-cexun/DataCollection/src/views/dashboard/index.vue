<!--
 * @Author: your name
 * @Date: 2021-07-09 14:49:00
 * @LastEditTime: 2021-08-30 17:45:57
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \data-management-system\src\views\dashboard\index.vue
-->
<template>
  <div class="dashboard-container">
    <component :is="currentRole" />
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import adminDashboard from './admin'
import editorDashboard from './editor'

export default {
  name: 'Dashboard',
  components: { adminDashboard, editorDashboard },
  data() {
    return {
      currentRole: 'adminDashboard'
    }
  },
  computed: {
    ...mapGetters([
      'roles'
    ])
  },
  created() {
    if (!this.roles.includes('admin')) {
      // this.currentRole = 'editorDashboard'
      this.currentRole = 'adminDashboard'
    }
  }
}
</script>
