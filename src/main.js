import { createApp } from 'vue'
import App from './App.vue'
import router from "@/router/index.js";
import {createPinia} from "pinia";
import i18n from "@/i18n/i18n.js";
import('bootstrap/dist/css/bootstrap.min.css')
import('bootstrap/dist/js/bootstrap.bundle.js')

createApp(App)
    .use(createPinia())
    .use(i18n)
    .use(router)
    .mount('#app')
