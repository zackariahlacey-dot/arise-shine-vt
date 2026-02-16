# 🚗 ARISE & SHINE VT

**Vermont's Premier Mobile Detailing & Digital Garage**

A production-ready, full-stack automotive detailing platform with premium "Midnight Garage" aesthetic, built for [ariseandshinevt.com](https://ariseandshinevt.com).

---

## ✨ What's Inside

### **🎨 Premium Design System**
- **Obsidian Black** (#050505) backgrounds with glassmorphism
- **Electric Blue** (#0ea5e9) accents with glow effects
- **Slate Metal** borders and secondary elements
- Performance-inspired typography (bold, italic, uppercase)
- Mobile-first responsive design

### **🏠 Landing Page**
- High-converting hero section
- Service statistics showcase
- "Digital Garage" pitch
- Premium automotive branding
- Fully responsive layout

### **🚘 Digital Garage Dashboard**
- Sidebar navigation with elegant icons
- User profile with member status (Silver/Gold/Platinum)
- Rewards progress bar with subtle glow
- Vehicle cards with "Shine Meter"
- Service history tracking
- Recent services display

### **⚡ Vehicle Shine System**
- Real-time shine status calculation (0-100%)
- Color-coded health (Blue → Yellow → Red)
- Automatic degradation based on last service
- Smart call-to-action when shine drops below 50%
- Glassmorphic card design

### **💳 Payment Processing**
- Stripe integration (live keys ready)
- Automatic reward points (1 point per $1)
- Service history recording
- Thank you email automation
- Webhook signature verification

### **📅 Appointment Booking**
- Cal.com integration
- Automatic appointment creation
- Email confirmations
- Profile and vehicle linking
- Status tracking

### **📧 Email System**
- Professional HTML templates
- Thank you emails after payment
- Appointment confirmations
- Mobile-responsive design
- Resend API integration

### **🗄️ Database (Supabase)**
- User profiles with rewards
- Vehicle tracking with shine status
- Service records history
- Appointment management
- Rewards system
- Row Level Security (RLS)

---

## 🚀 Quick Start

### **1. Clone & Install**

```bash
git clone https://github.com/yourusername/arise-shine-vt.git
cd arise-shine-vt
npm install
```

### **2. Environment Setup**

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

Required variables:
- Supabase URL and anon key
- Stripe secret key and webhook secret
- Cal.com API key
- Resend API key
- Site URL

### **3. Database Setup**

Run the SQL schema in your Supabase dashboard:
```bash
# File: supabase/schema.sql
```

See `SUPABASE_SETUP.md` for detailed instructions.

### **4. Run Development Server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### **5. Deploy to Production**

```bash
npm run build
vercel --prod
```

See `PRODUCTION_SETUP.md` for complete deployment guide.

---

## 📂 Project Structure

```
arise-shine-vt/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── globals.css                 # Design system
│   ├── garage/
│   │   ├── page.tsx                # Dashboard
│   │   └── demo/page.tsx           # Component demos
│   └── api/
│       └── webhooks/
│           ├── stripe/route.ts     # Payment webhook
│           └── calcom/route.ts     # Booking webhook
├── components/
│   └── garage/
│       ├── Sidebar.tsx             # Navigation
│       ├── Header.tsx              # User header
│       ├── RewardsBar.tsx          # Progress bar
│       └── VehicleCard.tsx         # Shine meter
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Browser client
│   │   ├── server.ts               # Server client
│   │   └── queries.ts              # Database helpers
│   ├── stripe/
│   │   └── client.ts               # Payment SDK
│   ├── resend/
│   │   └── client.ts               # Email SDK
│   ├── utils/
│   │   └── shineCalculator.ts     # Shine logic
│   └── webhooks/
│       ├── test-helpers.ts         # Testing utils
│       └── README.md               # Webhook docs
├── types/
│   └── database.ts                 # TypeScript types
├── supabase/
│   └── schema.sql                  # Database schema
├── middleware.ts                   # Auth protection
└── .env.local                      # Environment vars (gitignored)
```

---

## 🎯 Key Features

### **Shine Status System**

Vehicles have a "shine status" that degrades over time:
- **Day 0-7**: Stays at 100% (perfect)
- **Day 8-30**: Slow decline (95-75%)
- **Day 31-60**: Moderate decline (75-50%)
- **Day 61-90**: Faster decline (50-25%)
- **Day 90+**: Bottoms out (25-10%)

When shine drops below 50%, customers see a friendly "Book Now" CTA.

### **Reward Points System**

- Earn 1 point per $1 spent
- Track points per vehicle
- Member tiers: Silver, Gold, Platinum
- Unlock rewards based on points
- View progress in dashboard

### **Professional Emails**

- Branded HTML templates
- Electric blue accents
- Mobile-responsive
- Clear call-to-actions
- Automatic delivery via Resend

---

## 📚 Documentation

- **[BACKEND_ENGINE.md](BACKEND_ENGINE.md)** - Complete backend overview
- **[PRODUCTION_SETUP.md](PRODUCTION_SETUP.md)** - Deployment guide
- **[SUPABASE_SETUP.md](SUPABASE_SETUP.md)** - Database setup
- **[lib/webhooks/README.md](lib/webhooks/README.md)** - Webhook integration
- **[components/garage/README.md](components/garage/README.md)** - Component docs

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Database**: Supabase (PostgreSQL)
- **Payments**: Stripe
- **Booking**: Cal.com
- **Email**: Resend
- **Deployment**: Vercel
- **Language**: TypeScript

---

## 🔒 Security

- ✅ Webhook signature verification
- ✅ Row Level Security in database
- ✅ Environment variables encrypted
- ✅ HTTPS everywhere
- ✅ No sensitive data in logs
- ✅ Authenticated routes protected

---

## 🧪 Testing

### **Local Webhook Testing**

```bash
# Stripe
stripe listen --forward-to localhost:3000/api/webhooks/stripe
stripe trigger checkout.session.completed

# Cal.com (with ngrok)
ngrok http 3000
```

### **Component Demo**

Visit `/garage/demo` to see all component states.

---

## 📈 Monitoring

**Production Logs:**
- Vercel: Dashboard → Functions
- Stripe: Dashboard → Webhooks
- Cal.com: Settings → Webhooks

**Log Convention:**
```
✅ Success    💰 Payment      📅 Appointment
❌ Error      🚗 Vehicle      📧 Email
⚠️ Warning
```

---

## 🎨 Design System

### **Colors**
- Obsidian: `#050505`
- Electric Blue: `#0ea5e9`
- Slate Metal: `#334155`

### **Typography**
- Headers: Bold, italic, uppercase
- Body: Clean, professional
- Weights: 600-900 for headers

### **Effects**
- `.glow` - Subtle blue glow
- `.glow-hover` - Enhanced glow on hover
- `.glass-card` - Glassmorphism effect
- `.racing-stripe` - Accent line with glow

---

## 🚀 Deployment Checklist

- [ ] Build passes locally (`npm run build`)
- [ ] All env vars in Vercel
- [ ] Database schema deployed
- [ ] Stripe webhook configured
- [ ] Cal.com webhook configured
- [ ] Resend domain verified
- [ ] Test payment in production
- [ ] Test booking in production
- [ ] Monitor logs for 24 hours

---

## 📝 License

Private project for Arise & Shine VT.

---

## 🤝 Contributing

This is a private project. For questions or support, contact the development team.

---

## 📞 Support

For technical issues:
1. Check relevant documentation file
2. Review Vercel function logs
3. Verify environment variables
4. Test webhooks locally

---

**Built with ❤️ for Premium Automotive Excellence**

**Ready for ariseandshinevt.com** 🚗✨
