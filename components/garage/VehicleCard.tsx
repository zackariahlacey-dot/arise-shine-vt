'use client'

import { Calendar, Award, Sparkles, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface VehicleCardProps {
  make: string
  model: string
  year: number
  lastServiceDate: string
  totalPointsEarned: number
  shineStatus: number // 0-100
  imageUrl?: string
}

export function VehicleCard({
  make,
  model,
  year,
  lastServiceDate,
  totalPointsEarned,
  shineStatus,
  imageUrl
}: VehicleCardProps) {
  // Calculate shine color based on status
  const getShineColor = () => {
    if (shineStatus >= 75) return 'from-electric-blue to-electric-blue-dark'
    if (shineStatus >= 50) return 'from-amber-400 to-amber-500'
    return 'from-amber-500 to-amber-600'
  }

  // Get shine status text
  const getShineStatusText = () => {
    if (shineStatus >= 75) return 'Excellent Shine'
    if (shineStatus >= 50) return 'Good Condition'
    return 'Needs Refresh'
  }

  // Get shine icon color
  const getShineIconColor = () => {
    if (shineStatus >= 75) return 'bg-electric-blue/20 glow'
    if (shineStatus >= 50) return 'bg-amber-400/20'
    return 'bg-amber-500/20'
  }

  const getShineIconTextColor = () => {
    if (shineStatus >= 75) return 'text-electric-blue'
    if (shineStatus >= 50) return 'text-amber-400'
    return 'text-amber-500'
  }

  const getShineTextColor = () => {
    if (shineStatus >= 75) return 'text-electric-blue'
    if (shineStatus >= 50) return 'text-amber-400'
    return 'text-amber-500'
  }

  // Check if CTA should be shown
  const needsRefresh = shineStatus < 50

  return (
    <div className="relative overflow-hidden rounded-2xl">
      {/* Glassmorphic Container */}
      <div className="glass-card backdrop-blur-2xl border border-slate-metal/40 p-6 md:p-8 space-y-6 hover:border-electric-blue/50 transition-all duration-300 group">
        
        {/* Vehicle Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-black italic uppercase text-slate-100 mb-2">
              {year} {make}
            </h3>
            <p className="text-xl md:text-2xl lg:text-3xl text-slate-400 font-bold">
              {model}
            </p>
          </div>
          
          {/* Shine Status Icon */}
          <div className={`
            w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center shrink-0
            ${getShineIconColor()}
          `}>
            <Sparkles 
              className={`
                w-10 h-10 md:w-12 md:h-12
                ${getShineIconTextColor()}
              `}
            />
          </div>
        </div>

        {/* Shine Meter Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`
                w-4 h-4 rounded-full animate-pulse
                ${shineStatus >= 75 ? 'bg-electric-blue' : shineStatus >= 50 ? 'bg-amber-400' : 'bg-amber-500'}
              `}></div>
              <span className="text-base md:text-lg font-bold text-slate-300 uppercase tracking-wider">
                Vehicle Shine Status
              </span>
            </div>
            <span className={`
              text-3xl md:text-4xl font-black italic
              ${getShineTextColor()}
            `}>
              {shineStatus}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="relative w-full h-4 md:h-5 bg-obsidian rounded-full overflow-hidden border border-slate-metal/50">
            <div 
              className={`
                absolute inset-y-0 left-0 
                bg-linear-to-r ${getShineColor()}
                transition-all duration-700 ease-out
                ${shineStatus >= 75 ? 'shadow-[0_0_15px_rgba(14,165,233,0.5)]' : ''}
              `}
              style={{ width: `${shineStatus}%` }}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
            </div>
          </div>

          {/* Status Text */}
          <p className="text-base md:text-lg text-slate-400 font-semibold">
            {getShineStatusText()}
          </p>
        </div>

        {/* Vehicle Stats Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-metal/30">
          
          {/* Last Service Date */}
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-slate-metal/30 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-electric-blue/20 transition-colors">
              <Calendar className="w-7 h-7 text-slate-300 group-hover:text-electric-blue transition-colors" />
            </div>
            <div>
              <p className="text-sm md:text-base text-slate-500 uppercase tracking-wider mb-1 font-bold">Last Cared For</p>
              <p className="text-lg md:text-xl font-bold text-slate-200">{lastServiceDate}</p>
            </div>
          </div>

          {/* Total Points Earned */}
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-slate-metal/30 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-electric-blue/20 transition-colors">
              <Award className="w-7 h-7 text-slate-300 group-hover:text-electric-blue transition-colors" />
            </div>
            <div>
              <p className="text-sm md:text-base text-slate-500 uppercase tracking-wider mb-1 font-bold">Points Earned</p>
              <p className="text-lg md:text-xl font-bold text-slate-200">{totalPointsEarned.toLocaleString()}</p>
            </div>
          </div>

        </div>

        {/* Call to Action - Always show Schedule a Refresh */}
        <div className="pt-4 space-y-4">
          {/* Warning message when shine is below 50% */}
          {needsRefresh && (
            <div className="p-5 bg-amber-500/10 border-2 border-amber-500/30 rounded-lg">
              <p className="text-lg md:text-xl text-amber-300 font-bold text-center">
                Your vehicle is due for a refresh.
              </p>
            </div>
          )}
          
          {/* Schedule a Refresh Button - Always visible */}
          <Link
            href="https://cal.com/arise-shine-vt"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-electric-blue hover:bg-electric-blue-dark text-white font-black text-xl md:text-2xl uppercase tracking-wider px-8 py-6 rounded-lg transition-all duration-300 glow-hover group/btn"
          >
            Schedule a Refresh
            <ArrowRight className="w-7 h-7 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Premium Infotainment Screen Effect */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-electric-blue/5 rounded-full blur-3xl -z-10 group-hover:bg-electric-blue/10 transition-colors"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-electric-blue/5 rounded-full blur-2xl -z-10"></div>

      </div>
    </div>
  )
}
