import { VehicleCard } from '@/components/garage/VehicleCard'

/**
 * VEHICLE CARD DEMO PAGE
 * 
 * This page showcases all different states of the Vehicle Card component
 * for testing and design review purposes.
 */
export default function VehicleCardDemoPage() {
  return (
    <div className="min-h-screen p-6 md:p-12 space-y-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-black italic uppercase text-electric-blue mb-4">
            Vehicle Card Demo
          </h1>
          <p className="text-xl text-slate-300">
            All states and variations of the Vehicle Card component
          </p>
        </div>

        {/* Excellent Shine (85-100%) */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-1 w-16 bg-electric-blue rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-100 italic uppercase">
              Excellent Shine (75%+)
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <VehicleCard
              make="Tesla"
              model="Model 3"
              year={2023}
              lastServiceDate="Feb 14, 2026"
              totalPointsEarned={450}
              shineStatus={100}
            />
            <VehicleCard
              make="BMW"
              model="M3"
              year={2024}
              lastServiceDate="Feb 10, 2026"
              totalPointsEarned={780}
              shineStatus={85}
            />
          </div>
        </section>

        {/* Good Condition (50-74%) */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-1 w-16 bg-yellow-400 rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-100 italic uppercase">
              Good Condition (50-74%)
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <VehicleCard
              make="Mercedes"
              model="E-Class"
              year={2022}
              lastServiceDate="Jan 20, 2026"
              totalPointsEarned={920}
              shineStatus={68}
            />
            <VehicleCard
              make="Audi"
              model="Q7"
              year={2023}
              lastServiceDate="Jan 15, 2026"
              totalPointsEarned={540}
              shineStatus={52}
            />
          </div>
        </section>

        {/* Needs Refresh (0-49%) - Shows CTA */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-1 w-16 bg-orange-500 rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-100 italic uppercase">
              Needs Refresh (Below 50%)
            </h2>
          </div>
          <p className="text-slate-400 text-lg">
            Notice the "Book Now" CTA appears when shine drops below 50%
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <VehicleCard
              make="Toyota"
              model="4Runner"
              year={2021}
              lastServiceDate="Dec 10, 2025"
              totalPointsEarned={300}
              shineStatus={42}
            />
            <VehicleCard
              make="Ford"
              model="F-150"
              year={2020}
              lastServiceDate="Nov 25, 2025"
              totalPointsEarned={680}
              shineStatus={18}
            />
          </div>
        </section>

        {/* Different Vehicle Types */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-1 w-16 bg-electric-blue rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-100 italic uppercase">
              Various Vehicle Types
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <VehicleCard
              make="Porsche"
              model="911 Turbo"
              year={2024}
              lastServiceDate="Feb 12, 2026"
              totalPointsEarned={1250}
              shineStatus={95}
            />
            <VehicleCard
              make="Jeep"
              model="Wrangler"
              year={2022}
              lastServiceDate="Jan 28, 2026"
              totalPointsEarned={420}
              shineStatus={78}
            />
            <VehicleCard
              make="Honda"
              model="Civic Type R"
              year={2023}
              lastServiceDate="Dec 30, 2025"
              totalPointsEarned={580}
              shineStatus={48}
            />
          </div>
        </section>

        {/* Edge Cases */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-1 w-16 bg-slate-500 rounded-full"></div>
            <h2 className="text-3xl font-bold text-slate-100 italic uppercase">
              Edge Cases
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Brand new service - 100% */}
            <VehicleCard
              make="Lexus"
              model="RX 350"
              year={2024}
              lastServiceDate="Today"
              totalPointsEarned={50}
              shineStatus={100}
            />
            
            {/* Very neglected - 10% */}
            <VehicleCard
              make="Subaru"
              model="Outback"
              year={2019}
              lastServiceDate="Aug 15, 2025"
              totalPointsEarned={1420}
              shineStatus={10}
            />
          </div>
        </section>

        {/* Design Notes */}
        <section className="glass-card p-8 rounded-xl space-y-4">
          <h3 className="text-2xl font-bold text-electric-blue italic uppercase">
            Design System Notes
          </h3>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="text-electric-blue text-xl">•</span>
              <span><strong>Glassmorphism:</strong> Translucent backgrounds mimic premium car infotainment screens</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-electric-blue text-xl">•</span>
              <span><strong>Color Logic:</strong> Blue = excellent, Yellow = good, Orange/Red = needs attention</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-electric-blue text-xl">•</span>
              <span><strong>CTA Trigger:</strong> "Book Now" button appears automatically when shine drops below 50%</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-electric-blue text-xl">•</span>
              <span><strong>Mobile-First:</strong> All touch targets are 48px+ for easy tapping</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-electric-blue text-xl">•</span>
              <span><strong>Shimmer Effect:</strong> Animated shimmer on progress bars for premium feel</span>
            </li>
          </ul>
        </section>

      </div>
    </div>
  )
}
