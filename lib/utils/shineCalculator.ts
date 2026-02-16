/**
 * Calculates the "Shine Status" of a vehicle based on days since last service
 * 
 * Logic:
 * - Starts at 100% right after a detail
 * - Gradually decreases over time
 * - Drops faster after 30 days
 * 
 * @param lastServiceDate - ISO date string or Date object of last service
 * @returns Shine percentage (0-100)
 */
export function calculateShineStatus(lastServiceDate: string | Date): number {
  const serviceDate = typeof lastServiceDate === 'string' 
    ? new Date(lastServiceDate) 
    : lastServiceDate
  
  const now = new Date()
  const daysSinceService = Math.floor(
    (now.getTime() - serviceDate.getTime()) / (1000 * 60 * 60 * 24)
  )

  // If service was today or in the future, return 100%
  if (daysSinceService <= 0) {
    return 100
  }

  // Shine degradation curve
  // Days 0-7: 100% (stays perfect for a week)
  // Days 8-30: Slow decline (95% to 75%)
  // Days 31-60: Moderate decline (75% to 50%)
  // Days 61-90: Faster decline (50% to 25%)
  // Days 90+: Very low (25% to 10%)

  if (daysSinceService <= 7) {
    return 100
  } else if (daysSinceService <= 30) {
    // Slow decline: -1% per day
    return Math.max(95 - (daysSinceService - 7) * 1, 75)
  } else if (daysSinceService <= 60) {
    // Moderate decline: -0.83% per day
    return Math.max(75 - (daysSinceService - 30) * 0.83, 50)
  } else if (daysSinceService <= 90) {
    // Faster decline: -0.83% per day
    return Math.max(50 - (daysSinceService - 60) * 0.83, 25)
  } else {
    // Very low, bottoms out at 10%
    return Math.max(25 - (daysSinceService - 90) * 0.5, 10)
  }
}

/**
 * Gets a friendly message about the vehicle's shine status
 * 
 * @param shineStatus - Current shine percentage (0-100)
 * @returns Friendly status message
 */
export function getShineMessage(shineStatus: number): string {
  if (shineStatus >= 90) {
    return "Looking pristine! Your vehicle is showroom-ready."
  } else if (shineStatus >= 75) {
    return "Still looking great! Keep up the good care."
  } else if (shineStatus >= 60) {
    return "Starting to show some wear. Consider a wash soon."
  } else if (shineStatus >= 50) {
    return "Your vehicle could use some attention."
  } else if (shineStatus >= 30) {
    return "Time for a refresh to restore that shine!"
  } else {
    return "Let's bring back that showroom shine!"
  }
}

/**
 * Determines how many days until the shine status drops below a threshold
 * 
 * @param lastServiceDate - ISO date string or Date object of last service
 * @param threshold - Shine percentage threshold (default: 50)
 * @returns Days remaining, or 0 if already below threshold
 */
export function daysUntilRefreshNeeded(
  lastServiceDate: string | Date, 
  threshold: number = 50
): number {
  const currentShine = calculateShineStatus(lastServiceDate)
  
  if (currentShine < threshold) {
    return 0 // Already needs refresh
  }

  const serviceDate = typeof lastServiceDate === 'string' 
    ? new Date(lastServiceDate) 
    : lastServiceDate
  
  const daysSinceService = Math.floor(
    (new Date().getTime() - serviceDate.getTime()) / (1000 * 60 * 60 * 24)
  )

  // Based on our degradation curve, estimate when it will hit threshold
  if (threshold >= 75) {
    return Math.max(30 - daysSinceService, 0)
  } else if (threshold >= 50) {
    return Math.max(60 - daysSinceService, 0)
  } else {
    return Math.max(90 - daysSinceService, 0)
  }
}
