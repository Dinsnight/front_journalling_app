<script setup>
import { useRouter } from "vue-router"
import LanguageSellect from "@/components/LanguageSellect.vue";

const router = useRouter()

const logout = () => {
    localStorage.removeItem("token")
    router.push("/login")
}
</script>

<template>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow">
        <div class="container">

            <router-link class="navbar-brand fw-bold" to="/">
                🎓  {{ $t("grade_system") }}
            </router-link>

            <button
                class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
            >
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav me-auto">

                    <li class="nav-item">
                        <router-link class="nav-link" to="/students">
                            <i class="bi bi-people-fill me-1"></i>
                            {{ $t("students") }}
                        </router-link>
                    </li>

                    <li class="nav-item">
                        <router-link class="nav-link" to="/">
                            <i class="bi bi-journal-bookmark-fill me-1"></i>
                            {{ $t("classes") }}
                        </router-link>
                    </li>

                    <li class="nav-item">
                        <router-link class="nav-link" to="/add-grade">
                            <i class="bi bi-pencil-square me-1"></i>
                            {{ $t("add_grade") }}
                        </router-link>
                    </li>

                </ul>

                <button class="btn btn-danger mt-2" @click="logout">
                    <i class="bi bi-box-arrow-right me-1"></i>
                    {{ $t("logout") }}
                </button>
                <div class="my-4">
                    <LanguageSellect/>
                </div>

            </div>
        </div>
    </nav>
</template>

<style scoped>
.navbar {
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.navbar-brand {
    font-size: 1.5rem;
    color: #ffffff;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
}

.navbar-nav .nav-link {
    color: #ffffff;
    transition: color 0.2s, background 0.2s;
    margin-right: 10px;
}

.navbar-nav .nav-link:hover {
    color: #ffd700;
    background: rgba(255,255,255,0.05);
    border-radius: 5px;
}

.btn-danger {
    transition: transform 0.2s, box-shadow 0.2s;
}

.btn-danger:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}
</style>