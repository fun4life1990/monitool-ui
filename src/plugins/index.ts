import type { App } from 'vue'
import { createPinia } from 'pinia'

import router from '@/router'
import vueQuery from './vue-query'
import vuetify from './vuetify'

export function registerPlugins(app: App) {
  app.use(vuetify)
  app.use(createPinia())
  app.use(vueQuery)
  app.use(router)
}
