<script setup>
import { reactive, ref, watch } from 'vue';
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  initValue: {
    type: Object
  }
})
const emit = defineEmits(['update:modelValue', 'submit']);
const rules = reactive({});
const formRef = ref(null);
const form = reactive({
  name: '',
  email: '',
  role: ''
})
watch(() => props.initValue, (newValue) => {
  console.log('newValue--->', newValue);
  if (newValue) {
    Object.assign(form, newValue)
  } else {
     Object.assign(form, {name: '', email: '', role: ''}) 
  }
}, {deep : true})

const handleClose = () => {
  emit('update:modelValue', false);
  Object.assign(form, {name: '', email: '', role: ''})
}

const onSubmit = async () => {
  if (!formRef.value) return;
  try {
    await formRef.value.validate();
    emit('submit', form);
  } catch (error) {
    console.log('验证失败', error)
  }
  formRef.value.validate
  handleClose()
}
</script>
<template>
  <el-dialog
    title="新增用户"
    :model-value="modelValue"
    width="500px"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <el-form :model="form" ref="formRef" :rules="rules" label-width="80px">
      <el-form-item label="姓名">
        <el-input v-model="form.name"></el-input>
      </el-form-item>
      <el-form-item label="邮箱">
        <el-input v-model="form.email"></el-input>
      </el-form-item>
      <el-form-item label="角色">
        <el-input v-model="form.role"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">立即创建</el-button>
        <el-button @click="handleClose">取消</el-button>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>
