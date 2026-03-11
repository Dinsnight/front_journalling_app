<script setup>
import { useRoute } from "vue-router";
import { onMounted, ref } from "vue";
import client from "@/api/api.js";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const route = useRoute();
const student = ref(null);


const getStudent = async () => {
    const res = await client.get('students/' + route.params.id);
    student.value = res.data;
}


const processGrades = (grades) => {
    const map = new Map();

    grades.forEach(g => {
        const subjectId = g.subject["@id"];
        if(!map.has(subjectId)){
            map.set(subjectId, {
                subjectName: g.subject.name,
                allGrades: [g.grade]
            });
        } else {
            map.get(subjectId).allGrades.push(g.grade);
        }
    });

    const result = [];
    map.forEach((value) => {
        const sum = value.allGrades.reduce((acc, num) => acc + num, 0);
        const avg = (sum / value.allGrades.length).toFixed(2);
        result.push({
            subjectName: value.subjectName,
            allGrades: value.allGrades,
            average: avg
        });
    });

    return result;
}

// Экспорт в Excel с отдельными колонками для каждой оценки
const exportToExcel = () => {
    if (!student.value) return;

    const gradesData = processGrades(student.value.grades);

    const data = [];
    gradesData.forEach(sub => {
        const row = { Subject: sub.subjectName };
        sub.allGrades.forEach((g, i) => {
            row[`Grade ${i + 1}`] = g;
        });
        row["Average"] = sub.average;
        data.push(row);
    });

    const worksheet = XLSX.utils.json_to_sheet(data);

    // Автоматическая ширина колонок
    const maxCols = Math.max(...data.map(r => Object.keys(r).length));
    worksheet['!cols'] = Array(maxCols).fill({ wpx: 80 });

    // Окраска среднего
    Object.keys(worksheet).forEach(cell => {
        if(cell[0] === '!') return;
        const value = worksheet[cell].v;
        if(cell.startsWith('C')) { // предположим, что колонка Average всегда C или последняя
            const avg = parseFloat(value);
            if(!isNaN(avg)) {
                if(avg >= 4.5) worksheet[cell].s = { fill: { fgColor: { rgb: "C6EFCE" } } }; // зелёный
                else if(avg >= 3.5) worksheet[cell].s = { fill: { fgColor: { rgb: "FFEB9C" } } }; // жёлтый
                else worksheet[cell].s = { fill: { fgColor: { rgb: "FFC7CE" } } }; // красный
            }
        }
    });

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Grades");

    const wbout = XLSX.write(workbook, { bookType: "xlsx", type: "array", cellStyles: true });
    const blob = new Blob([wbout], { type: "application/octet-stream" });
    saveAs(blob, `${student.value.name}_grades.xlsx`);
}

onMounted(() => {
    getStudent();
});
</script>

<template>
    <div class="container mt-4" v-if="student">
        <h1>{{student.name}}</h1>
        <div class="card mt-3 p-3">
            <p><strong>Class:</strong> {{student.classRoom?.name}}</p>
            <div v-if="student.grades.length">
                <div
                    v-for="(subject , index) in processGrades(student.grades)"
                    :key="index"
                    class="mb-3"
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
                    <div class="mt-1 d-flex flex-wrap">
            <span
                v-for="(g, key) in subject.allGrades"
                :key="key"
                class="badge bg-light text-dark me-1 mb-1"
            >
              {{g}}
            </span>
                    </div>
                </div>
            </div>
            <div v-else>No grades</div>

            <div class="mt-3 d-flex gap-2">
                <router-link to="/students" class="btn btn-secondary">Back</router-link>
                <button class="btn btn-primary" @click="exportToExcel">Download Excel</button>
            </div>
        </div>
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

.badge.bg-light {
    font-size: 0.85rem;
    padding: 4px 8px;
    border-radius: 6px;
}

.badge.bg-light:hover {
    background: #e9ecef;
    cursor: default;
}

.btn-secondary, .btn-primary {
    border-radius: 6px;
    padding: 6px 14px;
    font-size: 0.9rem;
    transition: background 0.2s, transform 0.2s;
}

.btn-secondary:hover {
    background: #6c757d;
    transform: translateY(-1px);
}

.btn-primary:hover {
    transform: translateY(-1px);
}

.badge.bg-success,
.badge.bg-warning,
.badge.bg-danger {
    font-weight: 500;
    font-size: 0.9rem;
}
</style>