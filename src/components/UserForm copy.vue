<script setup>
import { nextTick, reactive, ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  mode: {
    type: String,
    default: 'create',
  },
  user: {
    type: Object,
    default: null,
  },
  users: {
    type: Array,
    default: () => [],
  },
  submitting: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue', 'submit'])

const formRef = ref(null)
const form = reactive({
  name: '',
  email: '',
  role: '',
  status: true,
})

const validateEmailUnique = (_rule, value, callback) => {
  const email = value.trim().toLowerCase()
  const duplicated = props.users.some((item) => (
    item.id !== props.user?.id && item.email.toLowerCase() === email
  ))

  if (duplicated) callback(new Error('该邮箱已存在'))
  else callback()
}

const rules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
    { min: 2, max: 20, message: '姓名长度应为 2 到 20 个字符', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: ['blur', 'change'] },
    { validator: validateEmailUnique, trigger: 'blur' },
  ],
  role: [
    { required: true, message: '请选择角色', trigger: 'change' },
  ],
}

const resetForm = () => {
  Object.assign(form, {
    name: props.user?.name ?? '',
    email: props.user?.email ?? '',
    role: props.user?.role ?? '',
    status: props.user?.status ?? true,
  })
  nextTick(() => formRef.value?.clearValidate())
}

watch(() => props.modelValue, (visible) => {
  if (visible) resetForm()
})

const closeDialog = () => {
  if (!props.submitting) emit('update:modelValue', false)
}

const handleBeforeClose = (done) => {
  if (!props.submitting) done()
}

const handleSubmit = async () => {
  if (!formRef.value) return
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  emit('submit', {
    name: form.name.trim(),
    email: form.email.trim(),
    role: form.role,
    status: form.status,
  })
}
</script>

<template>
  <el-dialog
    :model-value="modelValue"
    :title="mode === 'create' ? '新增用户' : '编辑用户'"
    width="520px"
    destroy-on-close
    :close-on-click-modal="false"
    :before-close="handleBeforeClose"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="80px"
      status-icon
    >
      <el-form-item label="姓名" prop="name">
        <el-input v-model="form.name" placeholder="请输入姓名" maxlength="20" />
      </el-form-item>

      <el-form-item label="邮箱" prop="email">
        <el-input v-model="form.email" placeholder="例如：user@example.com" />
      </el-form-item>

      <el-form-item label="角色" prop="role">
        <el-select v-model="form.role" placeholder="请选择角色" class="field-control">
          <el-option label="管理员" value="admin" />
          <el-option label="编辑者" value="editor" />
          <el-option label="普通用户" value="user" />
        </el-select>
      </el-form-item>

      <el-form-item label="状态">
        <el-switch
          v-model="form.status"
          inline-prompt
          active-text="启用"
          inactive-text="停用"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button :disabled="submitting" @click="closeDialog">取消</el-button>
      <el-button type="primary" :loading="submitting" @click="handleSubmit">
        {{ mode === 'create' ? '新增' : '保存' }}
      </el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
.field-control {
  width: 100%;
}
</style>
