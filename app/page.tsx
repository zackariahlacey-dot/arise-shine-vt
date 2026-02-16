export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 py-20 md:px-12 lg:px-24">
        <div className="z-10 max-w-6xl w-full flex flex-col items-center text-center space-y-12">
          
          {/* Hero Header */}
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black italic uppercase tracking-wider bg-linear-to-r from-slate-100 via-slate-300 to-slate-100 bg-clip-text text-transparent">
              ARISE & SHINE VT
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-slate-300 font-light tracking-wide">
              Vermont's Premier Mobile Detailing & Digital Care
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
            <a 
              href="/garage/book"
              className="flex-1 bg-electric-blue hover:bg-electric-blue-dark text-white font-bold text-lg uppercase tracking-wider px-8 py-5 rounded-lg transition-all duration-300 glow-hover text-center"
            >
              Book Your Service
            </a>
            <a 
              href="/garage"
              className="flex-1 bg-transparent border-2 border-slate-metal hover:border-electric-blue text-slate-100 font-bold text-lg uppercase tracking-wider px-8 py-5 rounded-lg transition-all duration-300 hover:text-electric-blue text-center"
            >
              My Digital Garage
            </a>
          </div>

          {/* The Garage Pitch */}
          <div className="glass-card p-8 md:p-10 rounded-2xl max-w-3xl w-full space-y-4 glow">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-1 bg-electric-blue rounded-full"></div>
              <h3 className="text-2xl md:text-3xl font-bold text-electric-blue uppercase italic">
                Your Digital Garage
              </h3>
              <div className="w-12 h-1 bg-electric-blue rounded-full"></div>
            </div>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              Track your vehicle's care history and earn reward points with every visit. 
              We keep detailed records of every service, so you can focus on the road ahead.
            </p>
          </div>

          {/* Service Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-16">
            
            {/* Stat Card 1 */}
            <div className="racing-stripe glass-card p-8 rounded-xl hover:scale-105 transition-transform duration-300">
              <div className="space-y-3 pl-4">
                <p className="text-4xl md:text-5xl font-black text-electric-blue italic">
                  1,200+
                </p>
                <p className="text-lg md:text-xl text-slate-300 uppercase tracking-wide font-semibold">
                  Total Vehicles Cared For
                </p>
                <p className="text-sm text-slate-500">
                  Trusted by Vermont drivers since day one
                </p>
              </div>
            </div>

            {/* Stat Card 2 */}
            <div className="racing-stripe glass-card p-8 rounded-xl hover:scale-105 transition-transform duration-300">
              <div className="space-y-3 pl-4">
                <p className="text-4xl md:text-5xl font-black text-electric-blue italic">
                  98.5%
                </p>
                <p className="text-lg md:text-xl text-slate-300 uppercase tracking-wide font-semibold">
                  Customer Satisfaction Score
                </p>
                <p className="text-sm text-slate-500">
                  Excellence delivered every time
                </p>
              </div>
            </div>

            {/* Stat Card 3 */}
            <div className="racing-stripe glass-card p-8 rounded-xl hover:scale-105 transition-transform duration-300">
              <div className="space-y-3 pl-4">
                <p className="text-4xl md:text-5xl font-black text-electric-blue italic">
                  8,400+
                </p>
                <p className="text-lg md:text-xl text-slate-300 uppercase tracking-wide font-semibold">
                  Rewards Unlocked
                </p>
                <p className="text-sm text-slate-500">
                  Points earned by loyal customers
                </p>
              </div>
            </div>

          </div>

          {/* Trust Badge */}
          <div className="mt-16 opacity-70">
            <p className="text-sm text-slate-500 uppercase tracking-widest">
              Professional • Reliable • Premium Care
            </p>
          </div>

        </div>
      </section>
    </main>
  )
}