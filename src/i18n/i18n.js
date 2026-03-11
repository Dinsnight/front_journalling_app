import {createI18n} from "vue-i18n";
import uz from "@/i18n/locales/uz.json"
import en from '@/i18n/locales/en.json'
import ru from '@/i18n/locales/ru.json'


export default createI18n({
    allowComposition:true,
    legacy:false,
    locale:localStorage.getItem('lang') || "uz",
    fallbackLocale:"en",
    messages:{uz,en,ru }
})