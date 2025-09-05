import { create } from 'zustand'
import { supabase } from '../lib/supabase'

export const useContentStore = create((set, get) => ({
  contentItems: [],
  scheduledPosts: [],
  loading: false,
  
  fetchContentItems: async () => {
    set({ loading: true })
    try {
      const { data, error } = await supabase
        .from('content_items')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      set({ contentItems: data || [] })
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      set({ loading: false })
    }
  },
  
  addContentItem: async (item) => {
    try {
      const { data, error } = await supabase
        .from('content_items')
        .insert([item])
        .select()
      
      if (error) throw error
      
      const currentItems = get().contentItems
      set({ contentItems: [data[0], ...currentItems] })
      return data[0]
    } catch (error) {
      console.error('Error adding content:', error)
      throw error
    }
  },
  
  updateContentItem: async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('content_items')
        .update(updates)
        .eq('content_item_id', id)
        .select()
      
      if (error) throw error
      
      const currentItems = get().contentItems
      const updatedItems = currentItems.map(item => 
        item.content_item_id === id ? { ...item, ...updates } : item
      )
      set({ contentItems: updatedItems })
      return data[0]
    } catch (error) {
      console.error('Error updating content:', error)
      throw error
    }
  },
  
  deleteContentItem: async (id) => {
    try {
      const { error } = await supabase
        .from('content_items')
        .delete()
        .eq('content_item_id', id)
      
      if (error) throw error
      
      const currentItems = get().contentItems
      set({ contentItems: currentItems.filter(item => item.content_item_id !== id) })
    } catch (error) {
      console.error('Error deleting content:', error)
      throw error
    }
  },
  
  fetchScheduledPosts: async () => {
    try {
      const { data, error } = await supabase
        .from('scheduled_posts')
        .select(`
          *,
          content_items (
            title,
            body,
            type
          )
        `)
        .order('scheduled_time', { ascending: true })
      
      if (error) throw error
      set({ scheduledPosts: data || [] })
    } catch (error) {
      console.error('Error fetching scheduled posts:', error)
    }
  },
  
  schedulePost: async (post) => {
    try {
      const { data, error } = await supabase
        .from('scheduled_posts')
        .insert([post])
        .select()
      
      if (error) throw error
      
      const currentPosts = get().scheduledPosts
      set({ scheduledPosts: [...currentPosts, data[0]] })
      return data[0]
    } catch (error) {
      console.error('Error scheduling post:', error)
      throw error
    }
  }
}))