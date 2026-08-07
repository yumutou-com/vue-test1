<script setup>
import { onMounted } from 'vue'
import UserForm from '../../components/UserForm.vue'
import { useUserTable } from '../../composables/useUserTable.js'

const roleMap = {
  admin: { label: '管理员', type: 'danger' },
  editor: { label: '编辑者', type: 'warning' },
  user: { label: '普通用户', type: 'info' },
}

const {
  users,
  loading,
  searchForm,
  currentPage,
  pageSize,
  dialogVisible,
  dialogMode,
  editingUser,
  saving,
  filteredUsers,
  pagedUsers,
  fetchUsers,
  handleSearch,
  handleReset,
  openCreate,
  openEdit,
  submitUser,
  removeUser,
} = useUserTable()

const getIndex = (index) => (currentPage.value - 1) * pageSize.value + index + 1

onMounted(fetchUsers)
</script>

<template>
  <section class="user-page">
    <div class="page-heading">
      <div>
        <h1>用户管理</h1>
        <p>管理系统用户、角色和启用状态</p>
      </div>
      <el-button type="primary" @click="openCreate">新增用户</el-button>
    </div>

    <el-card class="search-card" shadow="never">
      <el-form :model="searchForm" inline class="search-form" @submit.prevent="handleSearch">
        <el-form-item label="姓名">
          <el-input
            v-model="searchForm.name"
            clearable
            placeholder="请输入姓名"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input
            v-model="searchForm.email"
            clearable
            placeholder="请输入邮箱"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="searchForm.role" clearable placeholder="全部角色" class="role-select">
            <el-option label="管理员" value="admin" />
            <el-option label="编辑者" value="editor" />
            <el-option label="普通用户" value="user" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="table-card" shadow="never">
      <el-table v-loading="loading" :data="pagedUsers" row-key="id" stripe>
        <el-table-column label="序号" width="80" align="center">
          <template #default="{ $index }">
            {{ getIndex($index) }}
          </template>
        </el-table-column>
        <el-table-column prop="name" label="姓名" min-width="120" />
        <el-table-column prop="email" label="邮箱" min-width="220" />
        <el-table-column label="角色" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="roleMap[row.role]?.type">
              {{ roleMap[row.role]?.label ?? row.role }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'info'" effect="plain">
              {{ row.status ? '启用' : '停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" min-width="180" />
        <el-table-column label="操作" width="150" fixed="right" align="center">
          <template #default="{ row }">
            <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" @click="removeUser(row)">删除</el-button>
          </template>
        </el-table-column>

        <template #empty>
          <el-empty description="暂无符合条件的用户" :image-size="80" />
        </template>
      </el-table>

      <div class="pagination-bar">
        <span>共 {{ filteredUsers.length }} 条</span>
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          layout="prev, pager, next"
          :total="filteredUsers.length"
          background
        />
      </div>
    </el-card>

    <UserForm
      v-model="dialogVisible"
      :mode="dialogMode"
      :user="editingUser"
      :users="users"
      :submitting="saving"
      @submit="submitUser"
    />
  </section>
</template>

<style scoped>
.user-page {
  width: 100%;
}

.page-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.page-heading h1 {
  margin: 0 0 6px;
  color: #303133;
  font-size: 24px;
}

.page-heading p {
  margin: 0;
  color: #909399;
  font-size: 14px;
}

.search-card {
  margin-bottom: 16px;
}

.search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
}

.search-form :deep(.el-form-item) {
  margin-bottom: 0;
}

.role-select {
  width: 160px;
}

.table-card :deep(.el-card__body) {
  padding-bottom: 16px;
}

.pagination-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 18px;
  color: #606266;
  font-size: 14px;
}

@media (max-width: 768px) {
  .page-heading {
    align-items: flex-start;
  }

  .search-form :deep(.el-form-item) {
    width: 100%;
    margin-bottom: 12px;
  }

  .search-form :deep(.el-input),
  .role-select {
    width: 100%;
  }
}
</style>
