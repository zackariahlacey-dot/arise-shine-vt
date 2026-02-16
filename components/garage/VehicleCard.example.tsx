/**
 * VEHICLE CARD COMPONENT - USAGE EXAMPLES
 * 
 * This file demonstrates how to use the VehicleCard component
 * with the shine calculator utilities for real-time shine status.
 */

import { VehicleCard } from './VehicleCard'
import { calculateShineStatus, getShineMessage, daysUntilRefreshNeeded } from '@/lib/utils/shineCalculator'

// ============================================
// EXAMPLE 1: Using VehicleCard with static data
// ============================================
export function StaticVehicleExample() {
  return (
    <VehicleCard
      make="Tesla"
      model="Model 3"
      year={2023}
      lastServiceDate="Jan 28, 2026"
      totalPointsEarned={450}
      shineStatus={85} // Manually set
    />
  )
}

// ============================================
// EXAMPLE 2: Using VehicleCard with calculated shine
// ============================================
export function DynamicVehicleExample() {
  // Simulate a vehicle that was serviced 15 days ago
  const lastServiceDate = new Date()
  lastServiceDate.setDate(lastServiceDate.getDate() - 15)
  
  // Calculate shine status automatically
  const shineStatus = calculateShineStatus(lastServiceDate)
  
  // Get friendly message
  const message = getShineMessage(shineStatus)
  
  // Days until refresh needed (below 50%)
  const daysUntilRefresh = daysUntilRefreshNeeded(lastServiceDate)

  return (
    <div>
      <p className="text-sm text-slate-400 mb-4">
        {message} • {daysUntilRefresh > 0 ? `${daysUntilRefresh} days until refresh recommended` : 'Refresh recommended now!'}
      </p>
      
      <VehicleCard
        make="Toyota"
        model="4Runner"
        year={2021}
        lastServiceDate={lastServiceDate.toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        })}
        totalPointsEarned={300}
        shineStatus={shineStatus}
      />
    </div>
  )
}

// ============================================
// EXAMPLE 3: Multiple vehicles with real-time calculation
// ============================================
export function VehicleGarageExample() {
  const vehicles = [
    {
      id: 1,
      make: "Tesla",
      model: "Model 3",
      year: 2023,
      lastServiceISO: "2026-01-28", // 19 days ago (as of Feb 16, 2026)
      totalPointsEarned: 450
    },
    {
      id: 2,
      make: "Toyota",
      model: "4Runner",
      year: 2021,
      lastServiceISO: "2025-12-10", // 68 days ago
      totalPointsEarned: 300
    },
    {
      id: 3,
      make: "Ford",
      model: "F-150",
      year: 2022,
      lastServiceISO: "2026-02-14", // 2 days ago
      totalPointsEarned: 625
    }
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {vehicles.map((vehicle) => {
        const shineStatus = calculateShineStatus(vehicle.lastServiceISO)
        
        return (
          <VehicleCard
            key={vehicle.id}
            make={vehicle.make}
            model={vehicle.model}
            year={vehicle.year}
            lastServiceDate={new Date(vehicle.lastServiceISO).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
            totalPointsEarned={vehicle.totalPointsEarned}
            shineStatus={shineStatus}
          />
        )
      })}
    </div>
  )
}

// ============================================
// EXAMPLE 4: Vehicle with API data (async)
// ============================================
export async function VehicleFromAPI({ vehicleId }: { vehicleId: string }) {
  // Simulate fetching from an API
  const vehicleData = await fetch(`/api/vehicles/${vehicleId}`).then(res => res.json())
  
  // Calculate current shine status from last service date
  const shineStatus = calculateShineStatus(vehicleData.lastServiceDate)
  
  return (
    <VehicleCard
      make={vehicleData.make}
      model={vehicleData.model}
      year={vehicleData.year}
      lastServiceDate={vehicleData.lastServiceDate}
      totalPointsEarned={vehicleData.totalPoints}
      shineStatus={shineStatus}
    />
  )
}

// ============================================
// SHINE STATUS DEGRADATION TIMELINE
// ============================================
/*
  Day 0-7:    100% ✨ (Stays perfect for a week)
  Day 8-30:   95-75% 💫 (Slow decline)
  Day 31-60:  75-50% ⭐ (Moderate decline)
  Day 61-90:  50-25% 🌟 (Faster decline)
  Day 90+:    25-10% 💧 (Bottoms out)

  CALL TO ACTION TRIGGERS:
  - Below 50%: Show "Your vehicle is due for a refresh" message
  - Below 30%: Consider sending email/push notification
  - Below 10%: Priority reminder
*/
