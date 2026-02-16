/**
 * DATABASE TYPES - Arise & Shine VT Digital Garage
 * 
 * TypeScript interfaces for Supabase database tables.
 * Organized for the Premium Automotive experience.
 */

// ============================================
// MEMBER PROFILE
// ============================================

export interface Profile {
  id: string                    // UUID - matches auth.users.id
  full_name: string | null      // Customer's full name
  email: string                 // Customer's email address
  phone: string | null          // Contact phone number
  reward_points: number         // Total accumulated reward points
  member_status: MemberStatus   // Membership tier (Silver, Gold, Platinum)
  created_at: string            // ISO timestamp of account creation
  updated_at: string            // ISO timestamp of last update
}

export type MemberStatus = 'Silver Member' | 'Gold Member' | 'Platinum Member'

// ============================================
// VEHICLE
// ============================================

export interface Vehicle {
  id: string                    // UUID - unique vehicle identifier
  user_id: string               // UUID - references profiles.id
  make: string                  // Vehicle manufacturer (e.g., "Tesla")
  model: string                 // Vehicle model (e.g., "Model 3")
  year: number                  // Vehicle year
  color: string | null          // Vehicle color
  vin: string | null            // Vehicle Identification Number (optional)
  license_plate: string | null  // License plate number (optional)
  last_service_date: string     // ISO date of last service
  shine_status: number          // Current shine percentage (0-100)
  total_services: number        // Count of total services performed
  total_points_earned: number   // Reward points earned by this vehicle
  image_url: string | null      // Optional vehicle photo URL
  created_at: string            // ISO timestamp of vehicle added
  updated_at: string            // ISO timestamp of last update
}

// ============================================
// SERVICE RECORD
// ============================================

export interface ServiceRecord {
  id: string                    // UUID - unique service identifier
  vehicle_id: string            // UUID - references vehicles.id
  user_id: string               // UUID - references profiles.id
  service_type: ServiceType     // Type of service performed
  service_date: string          // ISO date of service
  cost: number                  // Service cost in dollars
  points_earned: number         // Reward points earned from service
  notes: string | null          // Optional service notes
  technician: string | null     // Technician name (optional)
  created_at: string            // ISO timestamp of record creation
}

export type ServiceType = 
  | 'Full Detail Package'
  | 'Exterior Wash & Wax'
  | 'Interior Detail'
  | 'Ceramic Coating'
  | 'Paint Correction'
  | 'Headlight Restoration'
  | 'Engine Bay Cleaning'
  | 'Custom Service'

// ============================================
// REWARD
// ============================================

export interface Reward {
  id: string                    // UUID - unique reward identifier
  user_id: string               // UUID - references profiles.id
  reward_name: string           // Name of the reward
  points_required: number       // Points needed to unlock
  description: string           // Reward description
  is_redeemed: boolean          // Whether reward has been claimed
  redeemed_at: string | null    // ISO timestamp of redemption
  created_at: string            // ISO timestamp of reward creation
}

// ============================================
// APPOINTMENT
// ============================================

export interface Appointment {
  id: string                    // UUID - unique appointment identifier
  user_id: string               // UUID - references profiles.id
  vehicle_id: string            // UUID - references vehicles.id
  service_type: ServiceType     // Requested service type
  appointment_date: string      // ISO date of appointment
  appointment_time: string      // Time slot (e.g., "10:00 AM")
  location: string              // Service location/address
  status: AppointmentStatus     // Current appointment status
  notes: string | null          // Customer notes/requests
  created_at: string            // ISO timestamp of booking
  updated_at: string            // ISO timestamp of last update
}

export type AppointmentStatus = 
  | 'Pending'
  | 'Confirmed'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled'

// ============================================
// DATABASE SCHEMA TYPE
// ============================================

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Omit<Profile, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Profile, 'id' | 'created_at'>>
      }
      vehicles: {
        Row: Vehicle
        Insert: Omit<Vehicle, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Vehicle, 'id' | 'created_at'>>
      }
      service_records: {
        Row: ServiceRecord
        Insert: Omit<ServiceRecord, 'id' | 'created_at'>
        Update: Partial<Omit<ServiceRecord, 'id' | 'created_at'>>
      }
      rewards: {
        Row: Reward
        Insert: Omit<Reward, 'id' | 'created_at'>
        Update: Partial<Omit<Reward, 'id' | 'created_at'>>
      }
      appointments: {
        Row: Appointment
        Insert: Omit<Appointment, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Appointment, 'id' | 'created_at'>>
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      member_status: MemberStatus
      service_type: ServiceType
      appointment_status: AppointmentStatus
    }
  }
}
