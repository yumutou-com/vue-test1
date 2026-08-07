<script setup>
import { computed, ref } from 'vue';
import UserForm from '@/components/UserForm.vue';
import { usePagination } from '@/composables/usePagination';

const createId = () => {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}
const initData = [
<<<<<<< HEAD
    {id: createId(), name: '张三', email: '123@qq.com', role: 'admin', status: 1, date: '2026-08-01'},
    {id: createId(), name: '李四', email: '543@qq.com', role: 'sei', status: 0, date: '2026-08-02'},
    {id: createId(), name: '王五', email: '775@qq.com', role: 'normal', status: 1, date: '2026-08-03'},
=======
    {id: createId(), name: '张三', email: '123@qq.com', role: 'admin', status: 1, department: '综管部', date: '2026-08-01'},
    {id: createId(), name: '李四', email: '543@qq.com', role: 'sei', status: 0, department: '事业部', date: '2026-08-02'},
    {id: createId(), name: '王五', email: '775@qq.com', role: 'normal', status: 1, department: '网络部', date: '2026-08-03'},
>>>>>>> dev
]
const columns = [
    {id: 'name', label: '姓名', width: 100},
    {id: 'email', label: '邮箱', width: 100},
    {id: 'role', label: '角色', width: 100},
<<<<<<< HEAD
=======
    {id: 'department', label: '部门', width: 100},
>>>>>>> dev
    {id: 'date', label: '注册时间', width: 185},
]
const initValue = ref({});
const dataSource = ref(initData);
const { pageSize, currentPage, pageData,} = usePagination(dataSource);
const visible = ref(false);
const handleEdit = (row) => {
    initValue.value = row;
    visible.value = true;
}
const handleDel = (row) => {
    const newData = dataSource.value.filter(item => item.id !== row.id);
    dataSource.value = newData;
}
const handleAdd = () => {
    visible.value = true
}
const handleNew = (data) => {
    console.log('data', data);
    dataSource.value.unshift({
        ...data,
        id: createId()
    })
}
const sizeChange = (num) => {
    console.log('num', num);
}
const currentChange = (page) => {
    console.log('page', page);
}
</script>
<template>
    <el-button type="primary" size="default" @click="handleAdd">新增</el-button>
    <el-table :data="pageData" border stripe>
        <el-table-column v-for="col in columns"
            :prop="col.id"
            :key="col.id"
            :label="col.label"
            :width="col.width">
        </el-table-column>
        <el-table-column prop="action" label="操作" width="120">
            <template #default="{row}">
                <el-button link type="primary" size="default" @click="handleEdit(row)">编辑</el-button>
                <el-button link type="danger" size="default" @click="handleDel(row)">删除</el-button>
            </template>
        </el-table-column>
    </el-table>
    <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[2, 5, 10, 100]"
        :total="dataSource.length" 
        :pager-count="7"
        layout="total, sizes, prev, pager, next, jumper"
        background>
    </el-pagination>
    
    <UserForm v-model="visible" @submit="handleNew" :init-value="initValue"/>
</template>
