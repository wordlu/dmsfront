// translate router.meta.title, be used in breadcrumb sidebar tagsview
export function generateTitle(title) {
  console.log(title,'title')
  const hasKey = window.server.project !== 'label'? this.$t('route.' + title):this.$t(`labelMenu['${title}']`)
  // labelMenu

  if (hasKey) {
    // $t :this method from vue-i18n, inject in @/lang/index.js
    const translatedTitle = window.server.project !== 'label'? this.$t('route.' + title):this.$t(`labelMenu['${title}']`)

    return translatedTitle
  }
  return title
}


export function generateLableTitle(title) {
  const hasKey = this.$te('Menu.' + title)
  if (hasKey) {
    // $t :this method from vue-i18n, inject in @/lang/index.js
    const translatedTitle = this.$t('Menu.' + title)

    return translatedTitle
  }
  return title
}