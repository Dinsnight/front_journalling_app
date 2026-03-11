import {defineStore} from "pinia";
import client from "@/api/api.js";

export const useAuthStore = defineStore('auth', ()=>{
    const login = async (email, password) =>{
        try{
            const res = await client.post('users/auth',{
                email:email,
                password:password
            })
            localStorage.setItem("token", res.data.accessToken)
            return true
        } catch (e) {
            throw new Error("Login failed")
        }
    }

    return{login}
})