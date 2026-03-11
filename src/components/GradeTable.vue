<script setup>
defineProps({
    grades: Array
})
</script>

<template>
<table>
    <tr>
        <th>Subject</th>
        <th>Grade</th>
        <th>Date</th>
    </tr>
    <tr v-for="grade in grades" :key="grade.id">
        <td>{{grade.subject.name}}</td>
        <td>{{grade.grade}}</td>
        <td>{{grade.date}}</td>
    </tr>
</table>

</template>

<style scoped>

</style>