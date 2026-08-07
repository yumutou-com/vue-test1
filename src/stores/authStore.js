import { computed, ref } from "vue";
import { defineStore } from "pinia";
export const userLoginStore = defineStore('auth', () => {
    const TOKEN_FIELD = 'token';
    const user = ref(null);
    const loading = ref(false);
    const tokenValue = ref(localStorage.getItem('token') || '');
    const isLogin = computed(() => !!tokenValue.value);
    const login = async ({ username, password }) => {
        try {
            loading.value = true;
            if (username !== 'admin' || password !== '123456') {
                tokenValue.value = '';
                user.value = null;
                loading.value = false;
                localStorage.removeItem(TOKEN_FIELD);
                throw new Error('用户名或密码错误！')
            }
            const loginResult = {
                token: 'mock-token',
                user: {
                    username,
                    name: '管理员'
                }
            }
            tokenValue.value = loginResult.token;
            user.value = loginResult.user;
            localStorage.setItem(TOKEN_FIELD, loginResult.token);
            return loginResult;
        } finally {
            loading.value = false
        }
    }
    const outLogin = () => {
        tokenValue.value = '';
        user.value = null;
        localStorage.removeItem(TOKEN_FIELD);
    }
    return {
        user, loading, TOKEN_FIELD, tokenValue, isLogin, login, outLogin
    }
})