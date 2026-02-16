# Supabase Integration - Arise & Shine VT Digital Garage

Premium database and authentication setup for the Digital Garage experience.

## 🏗️ Architecture

```
lib/supabase/
├── client.ts    # Browser-side client (React components, client hooks)
└── server.ts    # Server-side client (Server Components, Route Handlers, Actions)

types/
└── database.ts  # TypeScript interfaces for all tables

middleware.ts    # Authentication middleware
```

## 📦 Installed Packages

- `@supabase/supabase-js` - Core Supabase client library
- `@supabase/ssr` - Server-Side Rendering helpers for Next.js

## 🔐 Environment Variables

Located in `.env.local` (never commit this file):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

## 🗄️ Database Schema

### **Profiles Table**
User account information and membership status.

```typescript
{
  id: string                    // UUID
  full_name: string | null      // Customer name
  email: string                 // Email address
  phone: string | null          // Phone number
  reward_points: number         // Total points
  member_status: MemberStatus   // Silver/Gold/Platinum
  created_at: string
  updated_at: string
}
```

### **Vehicles Table**
Customer vehicles with shine tracking.

```typescript
{
  id: string                    // UUID
  user_id: string               // References profiles.id
  make: string                  // e.g., "Tesla"
  model: string                 // e.g., "Model 3"
  year: number
  last_service_date: string     // ISO date
  shine_status: number          // 0-100
  total_points_earned: number
  // ... more fields
}
```

### **Service Records Table**
History of all services performed.

```typescript
{
  id: string
  vehicle_id: string
  user_id: string
  service_type: ServiceType
  service_date: string
  cost: number
  points_earned: number
  notes: string | null
}
```

### **Rewards Table**
Available and redeemed rewards.

### **Appointments Table**
Booking system for upcoming services.

## 🚀 Usage Examples

### Client-Side (React Components)

```tsx
'use client'

import { supabase } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

export function MyVehicles() {
  const [vehicles, setVehicles] = useState([])

  useEffect(() => {
    async function fetchVehicles() {
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (data) setVehicles(data)
    }
    
    fetchVehicles()
  }, [])

  return (
    <div>
      {vehicles.map(vehicle => (
        <div key={vehicle.id}>
          {vehicle.make} {vehicle.model}
        </div>
      ))}
    </div>
  )
}
```

### Server-Side (Server Components)

```tsx
import { createClient } from '@/lib/supabase/server'

export default async function GaragePage() {
  const supabase = await createClient()
  
  const { data: vehicles } = await supabase
    .from('vehicles')
    .select('*')
    .order('last_service_date', { ascending: false })

  return (
    <div>
      {vehicles?.map(vehicle => (
        <VehicleCard key={vehicle.id} {...vehicle} />
      ))}
    </div>
  )
}
```

### Server Actions

```tsx
'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateShineStatus(vehicleId: string, newStatus: number) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('vehicles')
    .update({ shine_status: newStatus })
    .eq('id', vehicleId)
  
  if (!error) {
    revalidatePath('/garage')
  }
  
  return { error }
}
```

## 🔒 Authentication

Middleware automatically protects `/garage` routes. Users must be authenticated to access the Digital Garage.

### Login Example

```tsx
'use client'

import { supabase } from '@/lib/supabase/client'

async function handleLogin(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  
  if (data.user) {
    // Redirect to /garage
  }
}
```

### Sign Out Example

```tsx
async function handleSignOut() {
  await supabase.auth.signOut()
  // Redirect to home page
}
```

## 📊 Real-Time Subscriptions

Listen for database changes in real-time:

```tsx
'use client'

import { supabase } from '@/lib/supabase/client'
import { useEffect } from 'react'

export function RealtimeVehicles() {
  useEffect(() => {
    const channel = supabase
      .channel('vehicles-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'vehicles'
        },
        (payload) => {
          console.log('Vehicle updated:', payload)
          // Refresh data
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return <div>...</div>
}
```

## 🎯 Best Practices

1. **Use server client for Server Components** - Better performance, no client bundle size
2. **Use client for browser interactions** - Real-time, client-side mutations
3. **Type safety** - Import `Database` type for full TypeScript support
4. **Revalidate paths** - Use `revalidatePath()` after mutations in Server Actions
5. **Error handling** - Always check for errors in Supabase responses

## 🛠️ Next Steps

1. Create database tables in Supabase dashboard
2. Set up Row Level Security (RLS) policies
3. Create auth flows (login, signup, password reset)
4. Implement service booking system
5. Add reward points logic

---

Built with ❤️ for Premium Automotive Excellence
