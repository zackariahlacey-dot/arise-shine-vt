import { Sidebar } from '@/components/garage/Sidebar'
import { Header } from '@/components/garage/Header'
import { RewardsBar } from '@/components/garage/RewardsBar'
import { VehicleCard } from '@/components/garage/VehicleCard'
import { EmptyGarageState } from '@/components/garage/EmptyGarageState'
import { AddVehicleModal } from '@/components/garage/AddVehicleModal'
import { calculateShineStatus } from '@/lib/utils/shineCalculator'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function GaragePage() {
  const supabase = await createClient()

  // Check authentication
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    redirect('/login')
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // Fetch user's vehicles
  const { data: vehicles } = await supabase
    .from('vehicles')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  // Fetch recent service records
  const { data: recentServices } = await supabase
    .from('service_records')
    .select('*')
    .eq('user_id', user.id)
    .order('service_date', { ascending: false })
    .limit(5)

  // Fetch upcoming appointments
  const { data: upcomingAppointments } = await supabase
    .from('appointments')
    .select('*')
    .eq('user_id', user.id)
    .gte('appointment_date', new Date().toISOString().split('T')[0])
    .order('appointment_date', { ascending: true })
    .limit(1)

  // Calculate user stats
  const totalServices = recentServices?.length || 0
  const rewardPoints = profile?.reward_points || 0
  const memberStatus = profile?.member_status || 'Silver Member'
  const fullName = profile?.full_name || user.email?.split('@')[0] || 'Member'

  // Calculate rewards progress
  const nextMilestone = 1000 // Next reward at 1000 points
  const rewardsProgress = Math.min((rewardPoints / nextMilestone) * 100, 100)
  const pointsUntilReward = Math.max(nextMilestone - rewardPoints, 0)

  return (
    <div className="min-h-screen flex bg-obsidian">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <Header 
          userName={fullName}
          memberStatus={memberStatus}
        />
        
        {/* Rewards Progress Bar */}
        <RewardsBar 
          progress={rewardsProgress}
          amountUntilReward={pointsUntilReward}
          nextReward="Premium Detail Package"
        />
        
        {/* Main Dashboard Content */}
        <main className="flex-1 p-6 md:p-8 lg:p-12">
          <div className="max-w-7xl mx-auto space-y-10">
            
            {/* Member Status HUD */}
            <div className="glass-card p-8 md:p-10 rounded-2xl glow">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-black italic uppercase text-electric-blue mb-2">
                    {memberStatus}
                  </h2>
                  <p className="text-xl md:text-2xl text-slate-300">
                    Welcome back, {fullName.split(' ')[0]}
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Service Points */}
                  <div className="text-center sm:text-right">
                    <p className="text-base md:text-lg text-slate-400 uppercase tracking-wider mb-2">
                      Service Points
                    </p>
                    <p className="text-5xl md:text-6xl font-black italic text-electric-blue">
                      {rewardPoints.toLocaleString()}
                    </p>
                  </div>
                  
                  {/* Next Reward Progress */}
                  <div className="text-center sm:text-right">
                    <p className="text-base md:text-lg text-slate-400 uppercase tracking-wider mb-2">
                      Until Next Reward
                    </p>
                    <p className="text-5xl md:text-6xl font-black italic text-orange-400">
                      {pointsUntilReward}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Vehicle Cards Section */}
            {vehicles && vehicles.length > 0 ? (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-black italic uppercase text-slate-100">
                    My Vehicles
                  </h3>
                  <AddVehicleModal />
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {vehicles.map((vehicle) => {
                    const shineStatus = calculateShineStatus(vehicle.last_service_date)
                    return (
                      <VehicleCard
                        key={vehicle.id}
                        make={vehicle.make}
                        model={vehicle.model}
                        year={vehicle.year}
                        lastServiceDate={new Date(vehicle.last_service_date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                        totalPointsEarned={vehicle.total_points_earned}
                        shineStatus={shineStatus}
                      />
                    )
                  })}
                </div>
              </div>
            ) : (
              <EmptyGarageState />
            )}

            {/* Quick Stats Grid - Only show if user has vehicles */}
            {vehicles && vehicles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Total Services */}
                <div className="racing-stripe glass-card p-8 rounded-xl hover:scale-105 transition-transform">
                  <div className="pl-4 space-y-3">
                    <p className="text-base md:text-lg text-slate-400 uppercase tracking-wider font-bold">
                      Total Services
                    </p>
                    <p className="text-5xl md:text-6xl font-black text-electric-blue italic">
                      {totalServices}
                    </p>
                    <p className="text-base text-slate-500">
                      Since joining
                    </p>
                  </div>
                </div>

                {/* Rewards Points */}
                <div className="racing-stripe glass-card p-8 rounded-xl hover:scale-105 transition-transform">
                  <div className="pl-4 space-y-3">
                    <p className="text-base md:text-lg text-slate-400 uppercase tracking-wider font-bold">
                      Total Vehicles
                    </p>
                    <p className="text-5xl md:text-6xl font-black text-electric-blue italic">
                      {vehicles.length}
                    </p>
                    <p className="text-base text-slate-500">
                      In your garage
                    </p>
                  </div>
                </div>

                {/* Next Appointment */}
                <div className="racing-stripe glass-card p-8 rounded-xl hover:scale-105 transition-transform">
                  <div className="pl-4 space-y-3">
                    <p className="text-base md:text-lg text-slate-400 uppercase tracking-wider font-bold">
                      Next Service
                    </p>
                    {upcomingAppointments && upcomingAppointments.length > 0 ? (
                      <>
                        <p className="text-3xl md:text-4xl font-black text-electric-blue italic">
                          {new Date(upcomingAppointments[0].appointment_date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric'
                          })}
                        </p>
                        <p className="text-base text-slate-500">
                          {upcomingAppointments[0].appointment_time}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-5xl md:text-6xl font-black text-slate-600 italic">
                          --
                        </p>
                        <p className="text-base text-slate-500">
                          No upcoming bookings
                        </p>
                      </>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* Recent Services - Only show if user has service history */}
            {recentServices && recentServices.length > 0 && (
              <div className="glass-card p-8 md:p-10 rounded-xl">
                <h3 className="text-3xl md:text-4xl font-black italic uppercase text-slate-100 mb-8">
                  Recent Services
                </h3>
                <div className="space-y-4">
                  {recentServices.map((service) => (
                    <div 
                      key={service.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-obsidian-light rounded-lg border border-slate-metal/30 gap-4"
                    >
                      <div>
                        <p className="text-xl md:text-2xl font-bold text-slate-100">
                          {service.service_type}
                        </p>
                        <p className="text-base md:text-lg text-slate-400 mt-1">
                          {new Date(service.service_date).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="text-2xl md:text-3xl text-electric-blue font-black italic">
                          ${service.cost.toFixed(2)}
                        </span>
                        <p className="text-sm text-slate-500 mt-1">
                          +{service.points_earned} points
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  )
}
