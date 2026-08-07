import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
const routes = [
    {
        path: '/login',
        name: 'Login',
        component: () => import('../view/Login/index.vue'),
        meta: {
            public: true
        }
    },
    {
        path: '/',
        component: () => import('../layouts/DefaultLayout.vue'),
        children: [
            {
                path: '',
                redirect: '/users',
            },
            {
                path: 'users',
                name: 'users',
                component: () => import('../view/UserList/index.vue')
            },
            {
                path: 'demo',
                name: 'demo',
                component: () => import('../view/TempleDemo/ElementPlusDemo.vue')
            }
        ]
    }
]
const router = createRouter({
    history: createWebHashHistory(),
    routes
})

// 全局前置守卫
router.beforeEach((to) => {
    const token = localStorage.getItem('token')

    // 公开路由（如登录页）直接放行
    if (to.meta.public) return true

    // 需要认证的路由，没有 token 就跳登录
    if (!token) return { name: 'Login' }
})

export default router