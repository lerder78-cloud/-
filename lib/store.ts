import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserType = 'recruiter' | 'applicant'

export interface User {
  id: string
  email: string
  user_type: UserType
  name?: string
  company_name?: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoginModalOpen: boolean
  loginModalTab: 'login' | 'register'
  userTypeSelection: UserType | null
  setUser: (user: User | null) => void
  setIsAuthenticated: (val: boolean) => void
  openLoginModal: (tab?: 'login' | 'register') => void
  closeLoginModal: () => void
  setLoginModalTab: (tab: 'login' | 'register') => void
  setUserTypeSelection: (type: UserType | null) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoginModalOpen: false,
      loginModalTab: 'login',
      userTypeSelection: null,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setIsAuthenticated: (val) => set({ isAuthenticated: val }),
      openLoginModal: (tab = 'login') => set({ isLoginModalOpen: true, loginModalTab: tab }),
      closeLoginModal: () => set({ isLoginModalOpen: false, userTypeSelection: null }),
      setLoginModalTab: (tab) => set({ loginModalTab: tab }),
      setUserTypeSelection: (type) => set({ userTypeSelection: type }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'connectin-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
)
