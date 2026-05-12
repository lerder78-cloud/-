import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder_key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          user_type: 'recruiter' | 'applicant'
          created_at: string
          updated_at: string
        }
      }
      recruiter_profiles: {
        Row: {
          id: string
          user_id: string
          company_name: string
          contact_name: string
          phone: string
          email: string
          business_field: string
          region: string
          sales_method: string
          incentive_condition: string
          introduction: string
          created_at: string
        }
      }
      applicant_profiles: {
        Row: {
          id: string
          user_id: string
          name: string
          phone: string
          email: string
          gender: string
          age: number
          experience: string
          available_region: string
          available_field: string
          desired_income: string
          self_introduction: string
          created_at: string
        }
      }
      job_posts: {
        Row: {
          id: string
          user_id: string
          title: string
          company_name: string
          industry: string
          region: string
          sales_method: string
          payment_method: string
          content: string
          contact: string
          status: 'pending' | 'approved' | 'rejected'
          view_count: number
          created_at: string
          updated_at: string
        }
      }
      applicant_posts: {
        Row: {
          id: string
          user_id: string
          title: string
          name: string
          experience: string
          specialty: string
          available_region: string
          desired_payment: string
          introduction: string
          contact_method: string
          status: 'pending' | 'approved' | 'rejected'
          view_count: number
          created_at: string
          updated_at: string
        }
      }
    }
  }
}
