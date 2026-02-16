/**
 * SUPABASE QUERIES - Reusable Database Operations
 * 
 * Centralized queries for the Digital Garage.
 * Provides type-safe, reusable functions for common operations.
 * 
 * Premium Automotive Tech Stack
 */

import { createClient } from './server'
import type { Vehicle, Profile, ServiceRecord } from '@/types/database'

// ============================================
// PROFILE QUERIES
// ============================================

/**
 * Get the current user's profile
 */
export async function getCurrentProfile() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (error) throw error
  return data
}

/**
 * Update user's reward points
 */
export async function updateRewardPoints(userId: string, pointsToAdd: number) {
  const supabase = await createClient()
  
  // Get current points
  const { data: profile } = await supabase
    .from('profiles')
    .select('reward_points')
    .eq('id', userId)
    .single()

  if (!profile) throw new Error('Profile not found')

  // Update with new total
  const { data, error } = await supabase
    .from('profiles')
    .update({ 
      reward_points: profile.reward_points + pointsToAdd 
    })
    .eq('id', userId)
    .select()
    .single()

  if (error) throw error
  return data
}

// ============================================
// VEHICLE QUERIES
// ============================================

/**
 * Get all vehicles for the current user
 */
export async function getUserVehicles() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('user_id', user.id)
    .order('last_service_date', { ascending: false })

  if (error) throw error
  return data || []
}

/**
 * Get a single vehicle by ID
 */
export async function getVehicleById(vehicleId: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('id', vehicleId)
    .single()

  if (error) throw error
  return data
}

/**
 * Add a new vehicle
 */
export async function addVehicle(vehicle: Omit<Vehicle, 'id' | 'created_at' | 'updated_at'>) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('vehicles')
    .insert(vehicle)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Update vehicle shine status
 */
export async function updateVehicleShineStatus(vehicleId: string, shineStatus: number) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('vehicles')
    .update({ shine_status: shineStatus })
    .eq('id', vehicleId)
    .select()
    .single()

  if (error) throw error
  return data
}

// ============================================
// SERVICE RECORD QUERIES
// ============================================

/**
 * Get service history for a vehicle
 */
export async function getVehicleServiceHistory(vehicleId: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('service_records')
    .select('*')
    .eq('vehicle_id', vehicleId)
    .order('service_date', { ascending: false })

  if (error) throw error
  return data || []
}

/**
 * Get recent services for current user
 */
export async function getRecentServices(limit: number = 5) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data, error } = await supabase
    .from('service_records')
    .select('*')
    .eq('user_id', user.id)
    .order('service_date', { ascending: false })
    .limit(limit)

  if (error) throw error
  return data || []
}

/**
 * Create a new service record
 */
export async function createServiceRecord(
  record: Omit<ServiceRecord, 'id' | 'created_at'>
) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('service_records')
    .insert(record)
    .select()
    .single()

  if (error) throw error

  // Update vehicle's last service date and shine status
  await supabase
    .from('vehicles')
    .update({ 
      last_service_date: record.service_date,
      shine_status: 100,
      total_services: 'total_services + 1' as any,
      total_points_earned: `total_points_earned + ${record.points_earned}` as any
    })
    .eq('id', record.vehicle_id)

  // Update user's reward points
  await updateRewardPoints(record.user_id, record.points_earned)

  return data
}

// ============================================
// STATISTICS QUERIES
// ============================================

/**
 * Get dashboard statistics for current user
 */
export async function getDashboardStats() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // Get total vehicles
  const { count: vehicleCount } = await supabase
    .from('vehicles')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  // Get total services
  const { count: serviceCount } = await supabase
    .from('service_records')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  // Get profile with points
  const { data: profile } = await supabase
    .from('profiles')
    .select('reward_points, member_status')
    .eq('id', user.id)
    .single()

  return {
    totalVehicles: vehicleCount || 0,
    totalServices: serviceCount || 0,
    rewardPoints: profile?.reward_points || 0,
    memberStatus: profile?.member_status || 'Silver Member'
  }
}
