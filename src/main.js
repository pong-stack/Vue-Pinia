import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './assets/main.css'
import router from './router'

const app = createApp(App)

// Install Pinia
app.use(createPinia())

// Install Router
app.use(router)

// Mount App
app.mount('#app')
