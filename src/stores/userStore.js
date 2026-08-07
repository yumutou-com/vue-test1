import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from '../api/user.js'

export const useUserStore = defineStore('user', () => {
  const users = ref([])
  const loading = ref(false)

  const fetchUsers = async () => {
    loading.value = true
    try {
      users.value = await getUsers()
    } finally {
      loading.value = false
    }
  }

  const addUser = async (user) => {
    const createdUser = await createUser(user)
    users.value.unshift(createdUser)
    return createdUser
  }

  const editUser = async (id, user) => {
    const updatedUser = await updateUser(id, user)
    const index = users.value.findIndex((item) => item.id === id)
    if (index !== -1) users.value[index] = updatedUser
    return updatedUser
  }

  const removeUser = async (id) => {
    await deleteUser(id)
    users.value = users.value.filter((item) => item.id !== id)
  }

  return {
    users,
    loading,
    fetchUsers,
    addUser,
    editUser,
    removeUser,
  }
})
