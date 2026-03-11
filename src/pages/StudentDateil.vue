<script setup>
import { useRoute } from "vue-router";
import { onMounted, ref } from "vue";
import client from "@/api/api.js";

const route = useRoute();
const student = ref(null);


const getStudent = async () => {
    const res = await client.get('students/' + route.params.id)
    student.value = res.data
}

onMounted(() => {
    getStudent()
})

const processGrades = (grades) =>{
    const map = new Map()

    grades.forEach(g =>{
        const subjectId = g.subject["@id"]

        if(!map.has(subjectId)){
            map.set(subjectId, {
                subjectName: g.subject.name,
                allGrades: [g.grade]
            });
        }else {
            map.get(subjectId).allGrades.push(g.grade)
        }
    });

    const result = [];
    map.forEach((value)=>{
        const sum = value.allGrades.reduce((acc, num) => acc + num, 0)
        const avg = (sum / value.allGrades.length).toFixed(2)
        result.push({
            subjectName: value.subjectName,
            allGrades: value.allGrades,
            average: avg
        })
    })

    return result
}
</script>

<template>
    <div class="container mt-4" v-if="student">
        <h1>{{student.name}}</h1>
        <div class="card mt-3 p-3">
            <p><strong>Class:</strong> {{student.classRoom?.name}}</p>
            <p><strong>Grades:</strong></p>
            <div v-if="student.grades.length">
                <div
                    v-for="(subject , index) in processGrades(student.grades)"
                    :key="index"
                    class="mb-2"
                >
                    <strong>{{subject.subjectName}}</strong>
                    <span
                        class="badge ms-2"
                        :class="{
              'bg-success': subject.average >= 4.5,
              'bg-warning text-dark': subject.average >= 3.5 && subject.average < 4.5,
              'bg-danger': subject.average < 3.5
            }"
                    >
            avg: {{subject.average}}
          </span>
                    <div class="mt-1">
            <span
                v-for="(g, key) in subject.allGrades"
                :key="key"
                class="badge bg-light text-dark me-1"
            >
              {{g}}
            </span>
                    </div>
                </div>
            </div>
            <div v-else>No grades</div>
        </div>
        <router-link to="/students" class="btn btn-secondary mt-3">Back</router-link>
    </div>
</template>

<style scoped>
.container h1 {
    color: #2C3E50;
    font-weight: 600;
    margin-bottom: 20px;
}


.card {
    border-radius: 12px;
    background: #ffffff;
    padding: 20px;
    border: 1px solid #e0e0e0;
    box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}


.card strong {
    color: #34495E;
}


.badge.bg-primary {
    font-weight: 500;
    font-size: 0.9rem;
}


.badge.bg-light {
    font-size: 0.85rem;
    padding: 4px 8px;
    border-radius: 6px;
}


.badge.bg-light:hover {
    background: #e9ecef;
    cursor: default;
}


.btn-secondary {
    border-radius: 6px;
    padding: 6px 14px;
    font-size: 0.9rem;
    transition: background 0.2s, transform 0.2s;
}

.btn-secondary:hover {
    background: #6c757d;
    transform: translateY(-1px);
}
.badge.bg-success {
     font-weight: 500;
     font-size: 0.9rem;
}

.badge.bg-warning {
    font-weight: 500;
    font-size: 0.9rem;
}

.badge.bg-danger {
    font-weight: 500;
    font-size: 0.9rem;
}

</style>