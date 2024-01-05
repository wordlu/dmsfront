// translate router.meta.title, be used in breadcrumb sidebar tagsview
export function generateTitle(title) {
  const hasKey = window.server.project !== 'label'? this.$te(`router['${title}']`):this.$te(`labelMenu['${title}']`)

  if (hasKey) {
    // $t :this method from vue-i18n, inject in @/lang/index.js
    const translatedTitle = window.server.project !== 'label'? this.$t(`router['${title}']`):this.$t(`labelMenu['${title}']`)

    return translatedTitle
  }
  return title
}