import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,
  subscriptionTier: 'free',
  
  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),
  setSubscriptionTier: (tier) => set({ subscriptionTier: tier }),
  
  logout: async () => {
    const { supabase } = await import('../lib/supabase')
    await supabase.auth.signOut()
    set({ user: null, subscriptionTier: 'free' })
  }
}))