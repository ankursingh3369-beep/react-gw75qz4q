import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://your-project-id.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3bWJ3eGNwaXhucXdwdGR3b254Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2NDU4MDMsImV4cCI6MjA3MDIyMTgwM30.1BHLkdu2sk0rrQr3JZQaGP6BqmOXtZWPtCLjW2i80S8"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
export const STORAGE_BUCKET = 'media'