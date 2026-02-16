'use client'

import { useState } from 'react'
import { Home, Calendar, Gift, Settings, Menu, X } from 'lucide-react'
import Link from 'next/link'

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { 
      label: 'My Garage', 
      icon: Home, 
      href: '/garage',
      description: 'Dashboard overview'
    },
    { 
      label: 'Book an Appointment', 
      icon: Calendar, 
      href: '/garage/book',
      description: 'Schedule service'
    },
    { 
      label: 'Member Rewards', 
      icon: Gift, 
      href: '/garage/rewards',
      description: 'View your rewards'
    },
    { 
      label: 'Account Settings', 
      icon: Settings, 
      href: '/garage/settings',
      description: 'Manage your account'
    }
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-6 left-6 z-50 p-3 bg-obsidian-light border border-slate-metal rounded-lg text-slate-100 hover:border-electric-blue transition-colors glow-hover"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-80 bg-obsidian-light border-r border-slate-metal
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col
        `}
      >
        {/* Logo/Brand */}
        <div className="p-8 border-b border-slate-metal">
          <Link href="/" className="block">
            <h1 className="text-2xl font-black italic uppercase tracking-wider bg-linear-to-r from-slate-100 via-electric-blue to-slate-100 bg-clip-text text-transparent">
              Arise & Shine VT
            </h1>
            <p className="text-sm text-slate-400 mt-1">Digital Garage</p>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-3">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 p-4 rounded-lg bg-transparent hover:bg-slate-metal/30 border border-transparent hover:border-electric-blue/30 transition-all duration-200 group"
              >
                <div className="shrink-0 w-12 h-12 flex items-center justify-center bg-slate-metal/40 rounded-lg group-hover:bg-electric-blue/20 transition-colors">
                  <Icon className="w-6 h-6 text-slate-300 group-hover:text-electric-blue transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-base font-semibold text-slate-100 group-hover:text-electric-blue transition-colors">
                    {item.label}
                  </p>
                  <p className="text-sm text-slate-500 truncate">
                    {item.description}
                  </p>
                </div>
              </Link>
            )
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-6 border-t border-slate-metal">
          <div className="glass-card p-4 rounded-lg text-center">
            <p className="text-sm text-slate-400 mb-2">Need Help?</p>
            <button className="w-full bg-electric-blue hover:bg-electric-blue-dark text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm">
              Contact Support
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
