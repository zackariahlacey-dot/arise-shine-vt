/**
 * SUPABASE CLIENT - Browser-side Configuration
 * 
 * This client is used for browser-side operations in the Digital Garage.
 * It handles real-time subscriptions, queries, and mutations from React components.
 * 
 * Premium Automotive Tech Stack
 */

import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/types/database'

/**
 * Creates a Supabase client for browser-side operations
 * 
 * @returns Configured Supabase client instance
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

/**
 * Singleton instance for convenience
 * Use this for most client-side operations
 */
export const supabase = createClient()
