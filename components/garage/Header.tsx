'use client'

import { User, Bell } from 'lucide-react'

interface HeaderProps {
  userName: string
  memberStatus: string
}

export function Header({ userName, memberStatus }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-obsidian-light/80 backdrop-blur-xl border-b border-slate-metal">
      <div className="px-6 md:px-8 lg:px-12 py-6">
        <div className="flex items-center justify-between">
          
          {/* User Info - Left Side */}
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-12 h-12 md:w-14 md:h-14 bg-linear-to-br from-electric-blue to-electric-blue-dark rounded-full flex items-center justify-center glow">
              <User className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            
            {/* Name and Status */}
            <div>
              <h2 className="text-lg md:text-xl font-bold text-slate-100">
                {userName}
              </h2>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-metal/40 border border-electric-blue/30 rounded-full text-xs md:text-sm font-semibold text-electric-blue">
                  <span className="w-2 h-2 bg-electric-blue rounded-full animate-pulse"></span>
                  {memberStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Actions - Right Side */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <button 
              className="relative p-3 md:p-3.5 bg-slate-metal/40 hover:bg-slate-metal/60 border border-transparent hover:border-electric-blue/30 rounded-lg transition-all"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 md:w-6 md:h-6 text-slate-300" />
              {/* Notification Badge */}
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-electric-blue rounded-full flex items-center justify-center text-[10px] font-bold text-white">
                2
              </span>
            </button>

            {/* Mobile: Additional Menu Option */}
            <div className="hidden md:block">
              <button className="px-4 py-2.5 bg-transparent border border-slate-metal hover:border-electric-blue text-slate-100 hover:text-electric-blue font-semibold rounded-lg transition-all text-sm">
                Sign Out
              </button>
            </div>
          </div>

        </div>
      </div>
    </header>
  )
}
