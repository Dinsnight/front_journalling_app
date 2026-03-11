<script setup>
import {computed, onMounted, ref} from "vue";
import {useStudentStore} from "@/stores/studentStore.js";

const search = ref('')
const inputRef = ref(null);

const studentStore = useStudentStore()

onMounted(()=>{
    studentStore.getStudents()
    inputRef.value.focus()
})

const filteredStudent = computed(()=>{
    const  q = search.value.toLowerCase().split(" ")
    return  studentStore.state.students.filter(student=>{
        const text = `${student.name} ${student.classRoom?.name}`.toLowerCase()

        return q.every(word =>text.includes(word))
    })
})
</script>

<template>
    <div class="container mt-4">
        <h1 class="mb-4 text-center">{{ $t("students") }}</h1>
        <input
            v-model="search"
            ref="inputRef"
            class="form-control mb-3 rounded"
            placeholder="Search by name or class..."
        />
        <ul class="list-group">
            <li v-for="student in filteredStudent" :key="student.id" class="list-group-item d-flex justify-content-between align-items-start flex-column flex-md-row">
                <div class="student-info">
                    <p class="mb-1"><i class="bi bi-person-fill me-2 text-secondary"></i><strong>{{student.name}}</strong></p>
                    <p class="mb-0"><i class="bi bi-briefcase me-2 text-secondary"></i>{{ $t("class") }}: {{student.classRoom?.name}}</p>
                </div>
                <router-link :to="`/students/${student.id}`" class="btn btn-sm btn-outline-primary mt-2 mt-md-0">{{ $t("view") }}</router-link>
            </li>
        </ul>
    </div>
</template>

<style scoped>
h1 {
    color: #2C3E50;
    font-weight: 600;
}


.list-group-item {
    border-radius: 10px;
    padding: 15px 20px;
    background: #ffffff;
    border: 1px solid #e0e0e0;
    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    transition: transform 0.2s, box-shadow 0.2s;
    margin-bottom: 12px;
}

.list-group-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.1);
}

.student-info p {
    margin: 0;
    color: #34495E;
}

.student-info i {
    font-size: 0.9rem;
}

.btn-outline-primary {
    font-size: 0.85rem;
    padding: 4px 12px;
}
</style>