<script setup>

import Login from "@/pages/Login.vue";
import Classes from "@/pages/Classes.vue";
import Students from "@/pages/Students.vue";
import Navbar from "@/components/Navbar.vue";
</script>

<template>
    <component :is="$route.meta.layout" />
</template>

<style scoped>

</style>
