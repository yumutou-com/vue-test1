import { computed, reactive, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '../stores/userStore.js'

export const useUserTable = () => {
  const userStore = useUserStore()
  const { users, loading } = storeToRefs(userStore)

  const searchForm = reactive({ name: '', email: '', role: '' })
  const filters = reactive({ name: '', email: '', role: '' })
  const currentPage = ref(1)
  const pageSize = ref(5)
  const dialogVisible = ref(false)
  const dialogMode = ref('create')
  const editingUser = ref(null)
  const saving = ref(false)

  const filteredUsers = computed(() => {
    const name = filters.name.trim().toLowerCase()
    const email = filters.email.trim().toLowerCase()

    return users.value.filter((user) => (
      (!name || user.name.toLowerCase().includes(name))
      && (!email || user.email.toLowerCase().includes(email))
      && (!filters.role || user.role === filters.role)
    ))
  })

  const pagedUsers = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    return filteredUsers.value.slice(start, start + pageSize.value)
  })

  const handleSearch = () => {
    Object.assign(filters, searchForm)
    currentPage.value = 1
  }

  const handleReset = () => {
    Object.assign(searchForm, { name: '', email: '', role: '' })
    Object.assign(filters, searchForm)
    currentPage.value = 1
  }

  const openCreate = () => {
    dialogMode.value = 'create'
    editingUser.value = null
    dialogVisible.value = true
  }

  const openEdit = (user) => {
    dialogMode.value = 'edit'
    editingUser.value = { ...user }
    dialogVisible.value = true
  }

  const submitUser = async (formData) => {
    saving.value = true
    try {
      if (dialogMode.value === 'create') {
        await userStore.addUser(formData)
        ElMessage.success('用户新增成功')
      } else {
        await userStore.editUser(editingUser.value.id, formData)
        ElMessage.success('用户修改成功')
      }
      dialogVisible.value = false
    } catch (error) {
      ElMessage.error(error.message || '保存失败，请稍后重试')
    } finally {
      saving.value = false
    }
  }

  const removeUser = async (user) => {
    try {
      await ElMessageBox.confirm(
        `确定删除用户“${user.name}”吗？`,
        '删除确认',
        { type: 'warning', confirmButtonText: '删除', cancelButtonText: '取消' },
      )
      await userStore.removeUser(user.id)
      ElMessage.success('用户删除成功')
    } catch (error) {
      if (error !== 'cancel' && error !== 'close') {
        ElMessage.error(error.message || '删除失败，请稍后重试')
      }
    }
  }

  watch(filteredUsers, (list) => {
    const lastPage = Math.max(1, Math.ceil(list.length / pageSize.value))
    if (currentPage.value > lastPage) currentPage.value = lastPage
  })

  return {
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
    fetchUsers: userStore.fetchUsers,
    handleSearch,
    handleReset,
    openCreate,
    openEdit,
    submitUser,
    removeUser,
  }
}
