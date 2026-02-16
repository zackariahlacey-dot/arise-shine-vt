'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Plus } from 'lucide-react'

interface AddVehicleModalProps {
  onVehicleAdded?: () => void
}

export function AddVehicleModal({ onVehicleAdded }: AddVehicleModalProps) {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    year: new Date().getFullYear(),
    make: '',
    model: '',
    color: '',
    licensePlate: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // TODO: Add vehicle to Supabase
      // For now, just close the modal
      console.log('Adding vehicle:', formData)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setOpen(false)
      setFormData({
        year: new Date().getFullYear(),
        make: '',
        model: '',
        color: '',
        licensePlate: '',
      })
      
      if (onVehicleAdded) {
        onVehicleAdded()
      }
    } catch (error) {
      console.error('Failed to add vehicle:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 px-6 py-3 bg-electric-blue hover:bg-electric-blue-dark text-white font-bold rounded-lg transition-all glow-hover text-base uppercase tracking-wider">
          <Plus className="w-5 h-5" />
          Add Vehicle
        </button>
      </DialogTrigger>
      
      <DialogContent className="bg-obsidian-light border-2 border-slate-metal max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl md:text-3xl font-black italic uppercase text-electric-blue">
            Add Your Vehicle
          </DialogTitle>
          <DialogDescription className="text-slate-400 text-base md:text-lg">
            Tell us about your vehicle so we can track its care and shine status.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Year */}
            <div>
              <label htmlFor="year" className="block text-sm font-bold text-slate-300 uppercase tracking-wider mb-2">
                Year *
              </label>
              <select
                id="year"
                required
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                className="w-full px-4 py-3 bg-obsidian border-2 border-slate-metal text-slate-100 rounded-lg focus:border-electric-blue focus:outline-none text-base"
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            {/* Make */}
            <div>
              <label htmlFor="make" className="block text-sm font-bold text-slate-300 uppercase tracking-wider mb-2">
                Make *
              </label>
              <input
                id="make"
                type="text"
                required
                placeholder="e.g., Tesla"
                value={formData.make}
                onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                className="w-full px-4 py-3 bg-obsidian border-2 border-slate-metal text-slate-100 rounded-lg focus:border-electric-blue focus:outline-none placeholder:text-slate-600 text-base"
              />
            </div>

            {/* Model */}
            <div>
              <label htmlFor="model" className="block text-sm font-bold text-slate-300 uppercase tracking-wider mb-2">
                Model *
              </label>
              <input
                id="model"
                type="text"
                required
                placeholder="e.g., Model 3"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                className="w-full px-4 py-3 bg-obsidian border-2 border-slate-metal text-slate-100 rounded-lg focus:border-electric-blue focus:outline-none placeholder:text-slate-600 text-base"
              />
            </div>

            {/* Color */}
            <div>
              <label htmlFor="color" className="block text-sm font-bold text-slate-300 uppercase tracking-wider mb-2">
                Color
              </label>
              <input
                id="color"
                type="text"
                placeholder="e.g., Pearl White"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-full px-4 py-3 bg-obsidian border-2 border-slate-metal text-slate-100 rounded-lg focus:border-electric-blue focus:outline-none placeholder:text-slate-600 text-base"
              />
            </div>

            {/* License Plate */}
            <div className="md:col-span-2">
              <label htmlFor="licensePlate" className="block text-sm font-bold text-slate-300 uppercase tracking-wider mb-2">
                License Plate
              </label>
              <input
                id="licensePlate"
                type="text"
                placeholder="e.g., ABC-1234"
                value={formData.licensePlate}
                onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value.toUpperCase() })}
                className="w-full px-4 py-3 bg-obsidian border-2 border-slate-metal text-slate-100 rounded-lg focus:border-electric-blue focus:outline-none placeholder:text-slate-600 text-base uppercase"
              />
            </div>

          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-4">
            <button
              type="button"
              onClick={() => setOpen(false)}
              disabled={isLoading}
              className="flex-1 px-6 py-3 bg-transparent border-2 border-slate-metal hover:border-electric-blue text-slate-100 hover:text-electric-blue font-semibold rounded-lg transition-all text-base uppercase tracking-wider disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-6 py-3 bg-electric-blue hover:bg-electric-blue-dark text-white font-bold rounded-lg transition-all glow-hover text-base uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Adding...' : 'Add Vehicle'}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
