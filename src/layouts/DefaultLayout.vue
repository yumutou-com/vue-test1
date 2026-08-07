<script setup>
import { RouterView, useRouter } from 'vue-router'

const router = useRouter()

const handleLogout = async () => {
  localStorage.removeItem('token')
  await router.push('/login')
}
</script>

<template>
  <el-container class="layout">
    <el-header class="header">
      <div class="brand">
        <span class="brand-mark">U</span>
        <span>用户管理系统</span>
      </div>
      <el-button plain @click="handleLogout">退出登录</el-button>
    </el-header>
    <el-main class="main-content">
      <RouterView />
    </el-main>
  </el-container>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  background: #f5f7fa;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 32px;
  color: #303133;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: #fff;
  background: #409eff;
  border-radius: 8px;
}

.main-content {
  width: min(1400px, 100%);
  margin: 0 auto;
  padding: 28px 32px;
  box-sizing: border-box;
}

@media (max-width: 768px) {
  .header,
  .main-content {
    padding-right: 16px;
    padding-left: 16px;
  }
}
</style>
