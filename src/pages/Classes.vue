<script setup>
import {onMounted, ref} from "vue";
import client from "@/api/api.js";

const classes = ref([]);

const getClasses = async ()=>{
    const res = await client.get('class_rooms')
    classes.value = res.data['member']
}

onMounted(()=>{
    getClasses()
})
</script>

<template>
    <div class="container mt-4">
        <h1 class="mb-4">{{ $t("classes") }}</h1>
        <ul class="list-group">
            <li v-for="c in classes" :key="c.id" class="list-group-item d-flex flex-column">
                <h5>
                    <i class="bi bi-briefcase me-2 text-secondary"></i>
                    {{ c.name }}
                </h5>
                <ul class="list-group list-group-flush ms-3 mt-2">
                    <li v-for="s in c.students" :key="s.id" class="list-group-item py-1 d-flex align-items-center">
                        <i class="bi bi-person-fill me-2 text-secondary"></i>
                        {{ s.name }}
                    </li>
                </ul>
            </li>
        </ul>
    </div>
</template>

<style scoped>
.list-group-item h5 {
    font-weight: 600;
    color: #34495E;
}

.list-group-item ul.list-group li {
    background: #f8f9fa;
    margin-bottom: 6px;
    border-radius: 6px;
    padding: 8px 12px;
    font-weight: 500;
    color: #2C3E50;
    transition: background 0.2s, transform 0.2s;
}

.list-group-item ul.list-group li:hover {
    background: #ecf0f1;
    transform: translateX(3px);
}

.list-group-item {
    border-radius: 10px;
    padding: 20px;
    background: #ffffff;
    border: 1px solid #e0e0e0;
    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    transition: transform 0.2s, box-shadow 0.2s;
}

.list-group-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.1);
}
</style>