'use client'

import { TrendingUp } from 'lucide-react'

interface RewardsBarProps {
  progress: number // 0-100
  amountUntilReward: number
  nextReward: string
}

export function RewardsBar({ progress, amountUntilReward, nextReward }: RewardsBarProps) {
  const isNearCompletion = progress >= 80

  return (
    <div className={`
      px-6 md:px-8 lg:px-12 py-6 
      bg-linear-to-r from-obsidian-light via-slate-metal/10 to-obsidian-light
      border-b border-slate-metal
      ${isNearCompletion ? 'glow' : ''}
    `}>
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-electric-blue/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-electric-blue" />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-bold text-slate-100 uppercase tracking-wide">
                Next Reward Progress
              </h3>
              <p className="text-sm text-slate-400">
                You are ${amountUntilReward} away from a free {nextReward}
              </p>
            </div>
          </div>
          
          {/* Progress Percentage */}
          <div className="hidden md:block">
            <span className={`
              text-2xl font-black italic
              ${isNearCompletion ? 'text-electric-blue animate-pulse' : 'text-slate-300'}
            `}>
              {progress}%
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative w-full h-4 bg-obsidian rounded-full overflow-hidden border border-slate-metal/50">
          {/* Background Track */}
          <div className="absolute inset-0 bg-linear-to-r from-slate-metal/20 to-slate-metal/40"></div>
          
          {/* Progress Fill */}
          <div 
            className={`
              absolute inset-y-0 left-0 
              bg-linear-to-r from-electric-blue to-electric-blue-dark
              transition-all duration-700 ease-out
              ${isNearCompletion ? 'shadow-[0_0_20px_rgba(14,165,233,0.6)]' : ''}
            `}
            style={{ width: `${progress}%` }}
          >
            {/* Animated Shimmer Effect */}
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
          </div>

          {/* Progress Marker */}
          {progress > 0 && (
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white/80 transition-all duration-700"
              style={{ left: `${progress}%` }}
            ></div>
          )}
        </div>

        {/* Mobile Progress Percentage */}
        <div className="md:hidden mt-3 text-right">
          <span className={`
            text-xl font-black italic
            ${isNearCompletion ? 'text-electric-blue animate-pulse' : 'text-slate-300'}
          `}>
            {progress}%
          </span>
        </div>

        {/* Motivational Message for Near Completion */}
        {isNearCompletion && (
          <div className="mt-4 p-3 bg-electric-blue/10 border border-electric-blue/30 rounded-lg">
            <p className="text-sm text-electric-blue font-semibold text-center">
              🎉 Almost there! Just a little more to unlock your reward!
            </p>
          </div>
        )}

      </div>
    </div>
  )
}
