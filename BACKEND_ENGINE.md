# 🔧 Backend Business Engine - Arise & Shine VT

Complete backend infrastructure for ariseandshinevt.com

## ✅ What's Built

Your production-ready backend includes:

### **💳 Payment Processing**
- Stripe integration with live keys
- Automatic webhook handling
- Signature verification for security
- 1 point per $1 spent reward system

### **📅 Appointment Booking**
- Cal.com webhook integration
- Automatic appointment creation
- Customer profile linking
- Email confirmations

### **📧 Email Communications**
- Professional HTML templates
- Thank you emails after payment
- Appointment confirmations
- Mobile-responsive design

### **🗄️ Database Operations**
- Automatic point updates
- Service history tracking
- Vehicle shine status resets
- Appointment record creation

## 📂 File Structure

```
arise-shine-vt/
├── app/
│   └── api/
│       └── webhooks/
│           ├── stripe/
│           │   └── route.ts        ⚡ Payment webhook
│           └── calcom/
│               └── route.ts        ⚡ Booking webhook
├── lib/
│   ├── stripe/
│   │   └── client.ts               💳 Stripe SDK
│   ├── resend/
│   │   └── client.ts               📧 Email SDK
│   ├── supabase/
│   │   ├── client.ts               🗄️ Browser client
│   │   ├── server.ts               🗄️ Server client
│   │   └── queries.ts              🗄️ Database helpers
│   └── webhooks/
│       ├── test-helpers.ts         🧪 Testing utilities
│       └── README.md               📖 Webhook docs
└── .env.local                       🔐 Environment vars
```

## 🚀 Quick Start

### **1. Environment Setup** ✓

All keys are configured in `.env.local`:
```env
✅ STRIPE_SECRET_KEY
✅ CALCOM_API_KEY
✅ RESEND_API_KEY
✅ NEXT_PUBLIC_SITE_URL
✅ Supabase credentials
```

### **2. Deploy to Vercel**

```bash
# Build and test locally
npm run build

# Deploy to production
vercel --prod
```

### **3. Configure Webhooks**

**Stripe:**
1. Dashboard → Webhooks → Add endpoint
2. URL: `https://ariseandshinevt.com/api/webhooks/stripe`
3. Events: `checkout.session.completed`, `payment_intent.succeeded`
4. Copy webhook secret → Add to Vercel env vars

**Cal.com:**
1. Settings → Developer → Webhooks → New
2. URL: `https://ariseandshinevt.com/api/webhooks/calcom`
3. Events: `BOOKING_CREATED`, `BOOKING_CANCELLED`

**Resend:**
1. Add domain: `ariseandshinevt.com`
2. Add DNS records
3. Verify domain

### **4. Test Everything**

- [ ] Make test payment
- [ ] Create test booking
- [ ] Check Vercel logs
- [ ] Verify emails received
- [ ] Check Supabase data

## 💡 How It Works

### **Payment Flow**

```
Customer pays $150
    ↓
Stripe webhook fires
    ↓
Award 150 points
    ↓
Create service record
    ↓
Reset shine to 100%
    ↓
Send thank you email
    ↓
✅ Complete
```

### **Booking Flow**

```
Customer books appointment
    ↓
Cal.com webhook fires
    ↓
Find customer profile
    ↓
Create appointment
    ↓
Send confirmation
    ↓
✅ Complete
```

## 🎯 Features

### **Smart Point System**
- Automatically calculates: `$1 = 1 point`
- Updates user's total points
- Tracks points per vehicle
- Ready for tiered rewards

### **Service History**
- Automatic record creation
- Links to vehicle & user
- Stores service type, cost, points
- Timestamps all entries

### **Vehicle Tracking**
- Resets shine status to 100% after service
- Increments service count
- Accumulates points earned
- Updates last service date

### **Professional Emails**
- Premium automotive branding
- Shows payment details
- Displays points earned
- Direct links to Digital Garage

## 🛡️ Safety & Error Handling

### **Webhook Reliability**
✅ Always returns `200 OK`
✅ Logs all errors without crashing
✅ Graceful degradation
✅ Prevents Stripe retry storms

### **Error Recovery**
- Missing profile? → Still send email
- Email fails? → Points still awarded
- No vehicle? → Service still recorded
- Database error? → Logged, acknowledged

### **Security**
- ✅ Webhook signature verification
- ✅ Environment variable validation
- ✅ Row Level Security in database
- ✅ No sensitive data in logs

## 📊 Monitoring

### **Key Metrics**

Watch these in Vercel logs:
- ✅ `checkout.session.completed` success rate
- ⚠️ Failed email deliveries
- ❌ Database connection errors
- 📊 Point calculations

### **Emoji Log Legend**

```
✅ Success            💰 Payment
❌ Error              📅 Appointment
⚠️ Warning            🚗 Vehicle
```

## 🧪 Local Testing

### **Test Stripe Webhook**
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
stripe trigger checkout.session.completed
```

### **Test Emails**
```bash
# Create test endpoint
curl http://localhost:3000/api/test-email
```

### **Test Cal.com**
```bash
ngrok http 3000
# Use ngrok URL in Cal.com settings
```

## 🎨 Customization

### **Change Point Ratio**

Edit `app/api/webhooks/stripe/route.ts`:
```typescript
// 1 point per $1 (current)
const pointsEarned = Math.floor(amountTotal / 100)

// 2 points per $1
const pointsEarned = Math.floor(amountTotal / 100) * 2

// Tiered bonuses
let pointsEarned = Math.floor(amountTotal / 100)
if (amountTotal >= 20000) pointsEarned *= 1.5  // 50% bonus over $200
```

### **Customize Emails**

Edit `lib/resend/client.ts`:
- Update HTML templates
- Change colors and styling
- Add additional info
- Modify sender details

### **Add More Events**

Add handlers for:
- `payment_intent.payment_failed`
- `BOOKING_RESCHEDULED`
- `BOOKING_CANCELLED`

## 📋 Production Checklist

**Before Going Live:**
- [ ] All env vars in Vercel
- [ ] Stripe webhook configured
- [ ] Cal.com webhook configured
- [ ] Resend domain verified
- [ ] Test payment in production
- [ ] Test booking in production
- [ ] Monitor logs for 24hrs
- [ ] Verify emails deliver
- [ ] Check points update
- [ ] Test shine status reset

**After Launch:**
- [ ] Monitor Vercel logs daily
- [ ] Check Stripe webhook status
- [ ] Verify email delivery rate
- [ ] Review error patterns
- [ ] Update DNS if needed

## 🆘 Common Issues

### **"Missing signature" error**
→ Check `STRIPE_WEBHOOK_SECRET` is set in Vercel

### **"Profile not found"**
→ User needs to sign up before payment

### **Emails not sending**
→ Verify Resend domain DNS records

### **Points not updating**
→ Check Supabase RLS policies

### **Webhook timeout**
→ Check database connection speed

## 📞 Support

**Documentation:**
- `PRODUCTION_SETUP.md` - Deployment guide
- `lib/webhooks/README.md` - Webhook details
- `SUPABASE_SETUP.md` - Database setup

**Logs:**
- Vercel: Dashboard → Functions
- Stripe: Dashboard → Webhooks
- Cal.com: Settings → Webhooks

## 🎉 You're Ready!

Your backend engine is production-ready for **ariseandshinevt.com**

Key capabilities:
- ✅ Process payments
- ✅ Award reward points
- ✅ Track service history
- ✅ Manage appointments
- ✅ Send professional emails
- ✅ Update vehicle status
- ✅ Handle errors gracefully

---

Built with ❤️ for Premium Automotive Excellence

**Ready for ariseandshinevt.com** 🚗✨
