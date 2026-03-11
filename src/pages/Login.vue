<script setup>
import {ref} from "vue";
import {useRouter} from "vue-router";
import {useAuthStore} from "@/stores/authStore.js";


const email = ref('');
const password = ref('');
const router= useRouter()
const authStore = useAuthStore();

const login = async () =>{
    try{
        await authStore.login(email.value, password.value)
        alert("Xush  kelibsiz")
        router.push('/')
    } catch (e) {
        alert(e.message)
    }
}
</script>

<template>
    <div class="container mt-5" style="max-width: 400px;">
        <h1 class="mb-4 text-center">{{ $t("login") }}</h1>

        <div class="mb-3 input-group">
      <span class="input-group-text bg-light border-1">
        <i class="bi bi-envelope-fill text-secondary"></i>
      </span>
            <input
                v-model="email"
                type="email"
                class="form-control"
                placeholder="Email"
            />
        </div>

        <div class="mb-3 input-group">
      <span class="input-group-text bg-light border-1">
        <i class="bi bi-lock-fill text-secondary"></i>
      </span>
            <input
                v-model="password"
                type="password"
                class="form-control"
                placeholder="Password"
            />
        </div>

        <button class="btn btn-primary w-100" @click="login">{{ $t("login")}}</button>
    </div>
</template>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 80vh;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h1 {
    color: #2C3E50;
    font-weight: 600;
}

.input-group .form-control {
    border-radius: 0 8px 8px 0;
    border: 1px solid #ced4da;
    padding: 10px 12px;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.input-group .form-control:focus {
    border-color: #4A90E2;
    box-shadow: 0 0 5px rgba(74, 144, 226, 0.5);
    outline: none;
}

.input-group-text {
    border-radius: 8px 0 0 8px;
    border: 1px solid #ced4da;
    border-right: 0;
}

button.btn-primary {
    border-radius: 8px;
    padding: 10px;
    font-weight: 500;
    transition: transform 0.2s, box-shadow 0.2s;
}

button.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

button.btn-primary:active {
    transform: translateY(0);
    box-shadow: 0 3px 8px rgba(0,0,0,0.2);
}
</style>