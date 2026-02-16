'use client'

import { Car, Sparkles } from 'lucide-react'
import { AddVehicleModal } from './AddVehicleModal'

export function EmptyGarageState() {
  return (
    <div className="glass-card p-12 md:p-16 rounded-2xl text-center space-y-8 max-w-3xl mx-auto">
      {/* Icon */}
      <div className="relative inline-block">
        <div className="w-32 h-32 bg-electric-blue/10 rounded-full flex items-center justify-center">
          <Car className="w-16 h-16 text-electric-blue" />
        </div>
        <div className="absolute -top-2 -right-2 w-12 h-12 bg-electric-blue/20 rounded-full flex items-center justify-center animate-pulse">
          <Sparkles className="w-6 h-6 text-electric-blue" />
        </div>
      </div>

      {/* Message */}
      <div className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-black italic uppercase text-slate-100">
          Your Garage is Empty
        </h2>
        <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-xl mx-auto">
          Add your first vehicle to start tracking its care and earning points with every service.
        </p>
      </div>

      {/* Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
        <div className="space-y-2">
          <div className="w-12 h-12 bg-electric-blue/20 rounded-lg flex items-center justify-center mx-auto">
            <span className="text-2xl">📊</span>
          </div>
          <p className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
            Track Shine Status
          </p>
          <p className="text-xs text-slate-500">
            Monitor your vehicle's condition
          </p>
        </div>

        <div className="space-y-2">
          <div className="w-12 h-12 bg-electric-blue/20 rounded-lg flex items-center justify-center mx-auto">
            <span className="text-2xl">⭐</span>
          </div>
          <p className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
            Earn Rewards
          </p>
          <p className="text-xs text-slate-500">
            Get points with every service
          </p>
        </div>

        <div className="space-y-2">
          <div className="w-12 h-12 bg-electric-blue/20 rounded-lg flex items-center justify-center mx-auto">
            <span className="text-2xl">📅</span>
          </div>
          <p className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
            Service History
          </p>
          <p className="text-xs text-slate-500">
            Keep records of all care
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="pt-6">
        <AddVehicleModal />
      </div>
    </div>
  )
}
