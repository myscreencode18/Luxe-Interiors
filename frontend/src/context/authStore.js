import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { authApi } from '../utils/api'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (email, password) => {
        const res = await authApi.login({ email, password })
        const { token, user } = res.data
        localStorage.setItem('luxe_token', token)
        set({ user, token, isAuthenticated: true })
        return user
      },

      logout: () => {
        localStorage.removeItem('luxe_token')
        set({ user: null, token: null, isAuthenticated: false })
      },

      checkAuth: async () => {
        try {
          const token = localStorage.getItem('luxe_token')
          if (!token) return set({ isAuthenticated: false })
          const res = await authApi.me()
          set({ user: res.data.data, isAuthenticated: true })
        } catch {
          localStorage.removeItem('luxe_token')
          set({ user: null, token: null, isAuthenticated: false })
        }
      }
    }),
    { name: 'luxe-auth', partialize: (state) => ({ token: state.token, user: state.user }) }
  )
)
