import { getStorage, setStorage } from '../utils/storage.js'

const USER_STORAGE_KEY = 'vue-user-management-users'

const initialUsers = [
  {
    id: '1',
    name: '张三',
    email: 'zhangsan@example.com',
    role: 'admin',
    status: true,
    createdAt: '2026-07-14 09:00:00',
  },
  {
    id: '2',
    name: '李四',
    email: 'lisi@example.com',
    role: 'editor',
    status: true,
    createdAt: '2026-07-14 09:10:00',
  },
  {
    id: '3',
    name: '王五',
    email: 'wangwu@example.com',
    role: 'user',
    status: false,
    createdAt: '2026-07-14 09:20:00',
  },
]

const delay = (result) => new Promise((resolve) => {
  window.setTimeout(() => resolve(result), 200)
})

const readUsers = () => {
  const users = getStorage(USER_STORAGE_KEY)

  if (Array.isArray(users)) return users

  setStorage(USER_STORAGE_KEY, initialUsers)
  return [...initialUsers]
}

const createId = () => {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const formatDate = () => new Date().toLocaleString('zh-CN', {
  hour12: false,
}).replaceAll('/', '-')

export const getUsers = async () => delay(readUsers())

export const createUser = async (user) => {
  const users = readUsers()
  const email = user.email.trim().toLowerCase()

  if (users.some((item) => item.email.toLowerCase() === email)) {
    throw new Error('该邮箱已存在')
  }

  const newUser = {
    ...user,
    id: createId(),
    name: user.name.trim(),
    email,
    createdAt: formatDate(),
  }

  const nextUsers = [newUser, ...users]
  setStorage(USER_STORAGE_KEY, nextUsers)
  return delay(newUser)
}

export const updateUser = async (id, user) => {
  const users = readUsers()
  const email = user.email.trim().toLowerCase()
  const index = users.findIndex((item) => item.id === id)

  if (index === -1) throw new Error('用户不存在或已被删除')
  if (users.some((item) => item.id !== id && item.email.toLowerCase() === email)) {
    throw new Error('该邮箱已存在')
  }

  const updatedUser = {
    ...users[index],
    ...user,
    id,
    name: user.name.trim(),
    email,
  }

  const nextUsers = [...users]
  nextUsers[index] = updatedUser
  setStorage(USER_STORAGE_KEY, nextUsers)
  return delay(updatedUser)
}

export const deleteUser = async (id) => {
  const users = readUsers()

  if (!users.some((item) => item.id === id)) {
    throw new Error('用户不存在或已被删除')
  }

  setStorage(USER_STORAGE_KEY, users.filter((item) => item.id !== id))
  return delay(true)
}
