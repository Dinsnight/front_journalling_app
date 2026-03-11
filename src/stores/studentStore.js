import {defineStore} from "pinia";
import {reactive} from "vue";
import client from "@/api/api.js";

export  const useStudentStore = defineStore('students', ()=>{
    const state = reactive({
        students:[]
    })

    const getStudents = async ()=>{
        const res = await client.get('/students')
        state.students = res.data['member'];
    }

    return{
        state,
        getStudents
    }
})