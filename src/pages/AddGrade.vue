<script setup>
import { ref, onMounted } from "vue"
import { useSubjectStore } from "../stores/subjectStore"
import client from "../api/api";
import {useStudentStore} from "@/stores/studentStore.js";
import {useRouter} from "vue-router";

const student = ref("")
const subject = ref("")
const grade = ref("")
const date = ref("")

const subjectStore = useSubjectStore()
const studentStore = useStudentStore()

const router = useRouter()

onMounted(() => {
    subjectStore.fetchSubjects()
    studentStore.getStudents()
})

const addGrade = async () => {
    try {
        await client.post("/grades", {
            student: client.defaults.baseURL + "students/" + student.value,
            subject: client.defaults.baseURL + "subjects/" + subject.value,
            grade: Number(grade.value),
            date: new Date(date.value).toISOString()
        })
        alert("Grade added")
        router.push('/students')
    } catch (e) {
        console.log(e.response?.data || e)
        alert('Error adding grade')
    }
}
</script>

<template>
    <div class="container mt-5">
        <div class="card shadow-lg p-4">

            <h2 class="mb-4 text-center">➕ {{ $t("add_grade") }}</h2>

            <div class="mb-3 input-group">
        <span class="input-group-text bg-light border-1">
          <i class="bi bi-person-fill text-secondary"></i>
        </span>
                <select v-model="student" class="form-select">
                    <option disabled value="">{{ $t("select_student") }}</option>
                    <option
                        v-for="st in studentStore.state.students"
                        :key="st.id"
                        :value="st.id"
                    >
                        {{ st.name }}
                    </option>
                </select>
            </div>

            <div class="mb-3 input-group">
        <span class="input-group-text bg-light border-1">
          <i class="bi bi-journal-bookmark-fill text-secondary"></i>
        </span>
                <select v-model="subject" class="form-select">
                    <option disabled value="">{{ $t("select_subject") }}</option>
                    <option
                        v-for="s in subjectStore.subjects"
                        :key="s.id"
                        :value="s.id"
                    >
                        {{ s.name }}
                    </option>
                </select>
            </div>

            <div class="mb-3 input-group">
        <span class="input-group-text bg-light border-1">
          <i class="bi bi-star-fill text-secondary"></i>
        </span>
                <input
                    v-model="grade"
                    type="number"
                    min="1"
                    max="5"
                    class="form-control"
                    placeholder="Enter grade from 1 to 5"
                />
            </div>

            <div class="mb-4 input-group">
        <span class="input-group-text bg-light border-1">
          <i class="bi bi-calendar-fill text-secondary"></i>
        </span>
                <input
                    v-model="date"
                    type="date"
                    class="form-control"
                />
            </div>

            <button class="btn btn-success w-100" @click="addGrade">
                ➕ {{ $t("add_grade") }}
            </button>

        </div>
    </div>
</template>

<style scoped>
.card {
    border-radius: 12px;
    background: #ffffff;
    padding: 25px;
    border: 1px solid #e0e0e0;
    box-shadow: 0 6px 20px rgba(0,0,0,0.08);
    transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.12);
}

.input-group .form-control {
    border-radius: 0 8px 8px 0;
    border: 1px solid #ced4da;
    padding: 10px 12px;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.input-group .form-control:focus {
    border-color: #28a745;
    box-shadow: 0 0 5px rgba(40, 167, 69, 0.5);
    outline: none;
}

.input-group-text {
    border-radius: 8px 0 0 8px;
    border: 1px solid #ced4da;
    border-right: 0;
}

button.btn-success {
    border-radius: 8px;
    padding: 10px;
    font-weight: 500;
    transition: transform 0.2s, box-shadow 0.2s;
}

button.btn-success:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

button.btn-success:active {
    transform: translateY(0);
    box-shadow: 0 3px 8px rgba(0,0,0,0.2);
}
</style>