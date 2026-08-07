<script setup>
import { reactive, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';
import { userLoginStore } from '@/stores/authStore';
import { storeToRefs } from 'pinia';
const authStore = userLoginStore();
const {isLogin, loading} = storeToRefs(authStore);
const router = useRouter();
const form = reactive({
  username: '',
  password: '',
})
const formRef = ref(null);
const rules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码最少为6位', trigger: 'blur' }
  ]
})
const onSubmit = async () => {
  const valid = await formRef.value.validate().catch(() => false);
  if (!valid) return;
  try {
    await authStore.login(form);
    ElMessage.success('登录成功！');
    await router.push('/users')
  } catch (error) {
    ElMessage.error(error.message);
    console.log(error);
  }
}
const onReset = () => {
  formRef.value?.resetFields()
}
</script>

<template>
  <el-card shadow="always" :body-style="{ padding: '20px' }">
    <div slot="header">
      <span>登录</span>
    </div>
    <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false" size="default">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username"></el-input>
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="form.password" type="password" show-password></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit" :loading="loading">登录</el-button>
        <el-button @click="onReset">重置</el-button>
      </el-form-item>
    </el-form>
    
  </el-card>
  
</template>
