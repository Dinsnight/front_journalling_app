<script setup>
defineProps({
    student: Object
})
</script>

<template>
<div class="card">
    <h3>{{student.name}}</h3>
    <p>{{student.classRoom?.name}}</p>
</div>
</template>

<style scoped>

</style>