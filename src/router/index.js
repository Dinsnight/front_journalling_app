import {createRouter, createWebHistory} from "vue-router";
import {defineAsyncComponent} from "vue";

const isAuthorization = (to, from, next) =>{
    if (localStorage.getItem('token') !== null){
        next()
    }else {
        next('/login')
    }
}

const isNotAuthorization = (to, from, next) =>{
    if (localStorage.getItem('token') === null){
        next()
    }else{
        next('/')
    }
}

const routes = [
    {
        path:'/login',
        component: () =>import('@/pages/Login.vue'),
        meta:{
            layout: defineAsyncComponent(()=>import('@/layouts/BlankLayout.vue'))
        },
        beforeEnter: isNotAuthorization
    },
    {
        path: '/',
        component: () => import('@/pages/Classes.vue'),
        meta:{
            layout: defineAsyncComponent(()=>import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: isAuthorization
    },
    {
        path:'/students',
        component: () => import('@/pages/Students.vue'),
        meta: {
            layout: defineAsyncComponent(()=>import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: isAuthorization
    },
    {
        path: "/students/:id",
        component:()=> import('@/pages/StudentDateil.vue'),
        meta: {
            layout: defineAsyncComponent(()=>import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: isAuthorization
    },
    {
        path: "/add-grade",
        component: () =>import('@/pages/AddGrade.vue'),
        meta: {
            layout: defineAsyncComponent(()=>import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: isAuthorization
    }
]

export default createRouter({
    history:createWebHistory(),
    routes
})