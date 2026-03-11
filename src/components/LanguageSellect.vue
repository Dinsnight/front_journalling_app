<script setup>
import {onMounted, reactive, ref} from "vue";
import {useI18n} from "vue-i18n";

const currentLang = ref(localStorage.getItem("lang") || "uz")

const langs = reactive([
    {id: 1, locale:"uz", name: "Uz", flag: "🇺🇿"},
    {id: 2, locale: "ru", name: "Ru", flag: "🇷🇺"},
    {id: 3, locale: "en", name: "Eng",flag: "🇬🇧" }
])

const lang = ref(localStorage.getItem("lang") || "uz")
const {locale} = useI18n()

const selectLang = () =>{
    lang.value = currentLang.value
    localStorage.setItem('lang', currentLang.value)
    locale.value = currentLang.value
}

onMounted(()=>{
    currentLang.value = langs.find((lang)=> lang.locale === locale.value)?.locale
})
</script>

<template>
    <div class="d-flex lang-switcher">
        <select
            v-model="currentLang"
            @change="selectLang"
            class="form-select rounded-pill w-auto"
        >
            <option
                v-for="lang in langs"
                :key="lang.id"
                :value="lang.locale"
            >
                {{ lang.flag }} {{ lang.name }}
            </option>
        </select>
    </div>
</template>

<style scoped>
.lang-switcher {
    font-size: 0.9rem;
}

.form-select {
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    font-weight: 500;
}

.form-select:hover {
    border-color: #0d6efd;
    box-shadow: 0 0 6px rgba(13,110,253,0.4);
}

.form-select option {

}
</style>