<script setup>
import { Plus, Refresh, Eleme } from '@element-plus/icons-vue';
import { ref } from 'vue';
const loading = ref(false);
const handleSubmit = () => {
    loading.value = true;
}
const handleCancel = () => {
    loading.value = false
}
</script>
<template>
    <div class="common-layout">
    <el-container>
        <el-header height="">
            <!-- Header content -->
             DEMO
        </el-header>
        <el-main height="">
            <!-- Main content -->
             <el-button type="primary" size="default" @click="" :icon="Plus">增加</el-button>
             <el-button type="primary" loading>Loading</el-button>
            <el-button type="primary" :loading-icon="Eleme" loading>Loading</el-button>
            <el-button type="primary" size="default" @click="handleSubmit" :loading="loading">
                <template #loading>
                    <el-icon class="is-loading"><Refresh /></el-icon>
                </template>
                提交
            </el-button>
            <el-button type="primary" size="default" @click="handleCancel">
                取消
            </el-button>
        </el-main>
        <el-footer height="">
            <!-- Footer content -->
             底部
        </el-footer>
    </el-container>
    </div>
    
    
</template>