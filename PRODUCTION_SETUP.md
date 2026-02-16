# 🚀 Production Setup Guide - Arise & Shine VT

Complete deployment instructions for ariseandshinevt.com

## ✅ Backend Business Engine Status

### **Installed & Configured**
- [x] Stripe SDK (Live Keys)
- [x] Resend SDK (Email)
- [x] Stripe Webhook Handler
- [x] Cal.com Webhook Handler
- [x] Environment Variables
- [x] Error Handling & Logging

## 🔐 Environment Variables

All production keys are configured in `.env.local` (never commit this file—see `.gitignore`):

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=[REDACTED_SUPABASE_URL]
NEXT_PUBLIC_SUPABASE_ANON_KEY=[REDACTED_SUPABASE_ANON_KEY]

# Stripe (LIVE KEYS)
STRIPE_SECRET_KEY=[REDACTED_STRIPE_KEY]
STRIPE_WEBHOOK_SECRET=[REDACTED_WEBHOOK_SECRET]

# Cal.com
CALCOM_API_KEY=[REDACTED_CALCOM_KEY]

# Resend
RESEND_API_KEY=[REDACTED_RESEND_KEY]

# Site
NEXT_PUBLIC_SITE_URL=https://ariseandshinevt.com
```

## 📋 Deployment Checklist

### **1. Vercel Deployment**

Deploy to Vercel:
```bash
npm run build  # Test locally first
vercel --prod  # Deploy to production
```

Or connect your GitHub repo to Vercel for automatic deployments.

### **2. Add Environment Variables to Vercel**

Go to your Vercel project settings → Environment Variables and add:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET` (get this after configuring webhook)
- `CALCOM_API_KEY`
- `RESEND_API_KEY`
- `NEXT_PUBLIC_SITE_URL`

### **3. Configure Stripe Webhook**

1. Go to Stripe Dashboard → **Developers** → **Webhooks**
2. Click **Add endpoint**
3. Enter URL: `https://ariseandshinevt.com/api/webhooks/stripe`
4. Select events to listen for:
   - `checkout.session.completed`
   - `payment_intent.succeeded`
5. Copy the **Signing secret** (starts with `whsec_`)
6. Add it to Vercel as `STRIPE_WEBHOOK_SECRET`

### **4. Configure Cal.com Webhook**

1. Go to Cal.com → **Settings** → **Developer** → **Webhooks**
2. Click **New Webhook**
3. Enter URL: `https://ariseandshinevt.com/api/webhooks/calcom`
4. Select events:
   - `BOOKING_CREATED`
   - `BOOKING_CANCELLED`
   - `BOOKING_RESCHEDULED`
5. Save webhook

### **5. Configure Resend Email Domain**

1. Go to Resend Dashboard → **Domains**
2. Add domain: `ariseandshinevt.com`
3. Add DNS records (SPF, DKIM, DMARC)
4. Verify domain
5. Update `EMAIL_FROM` in `lib/resend/client.ts`:
   ```ts
   export const EMAIL_FROM = 'Arise & Shine VT <hello@ariseandshinevt.com>'
   ```

## 🎯 How It Works

### **Stripe Payment Flow**

```
Customer completes payment
    ↓
Stripe sends webhook to /api/webhooks/stripe
    ↓
Verify signature ✓
    ↓
Calculate reward points (1 point per $1)
    ↓
Update user's reward points in Supabase
    ↓
Create service history record
    ↓
Reset vehicle shine status to 100%
    ↓
Send thank you email via Resend
    ↓
✅ Complete
```

### **Cal.com Booking Flow**

```
Customer books appointment
    ↓
Cal.com sends webhook to /api/webhooks/calcom
    ↓
Extract booking details
    ↓
Find user by email in Supabase
    ↓
Create appointment record
    ↓
Send confirmation email via Resend
    ↓
✅ Complete
```

## 🛡️ Error Handling

Both webhooks are designed to **fail gracefully**:

- ✅ Always return `200 OK` to acknowledge receipt
- ✅ Log errors to console (visible in Vercel logs)
- ✅ Don't crash on missing data
- ✅ Continue even if emails fail
- ✅ Handle missing user profiles

## 📊 Monitoring & Logs

### **View Webhook Logs**

**Vercel:**
- Go to your project → **Deployments** → Select deployment → **Functions**
- View real-time logs for each webhook call

**Stripe:**
- Dashboard → **Developers** → **Webhooks** → Click your endpoint
- See all webhook attempts and responses

**Cal.com:**
- Settings → **Developer** → **Webhooks** → View logs

### **Log Emojis for Easy Scanning**

```
✅ Success
❌ Error
⚠️ Warning
💰 Payment related
📅 Appointment related
🚗 Vehicle related
📧 Email related
```

## 🧪 Testing Webhooks Locally

### **Test Stripe Webhook**

1. Install Stripe CLI:
   ```bash
   brew install stripe/stripe-cli/stripe
   ```

2. Login to Stripe:
   ```bash
   stripe login
   ```

3. Forward webhooks to local:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

4. Trigger test event:
   ```bash
   stripe trigger checkout.session.completed
   ```

### **Test Cal.com Webhook**

Use a tool like [webhook.site](https://webhook.site) or ngrok:

```bash
ngrok http 3000
# Use ngrok URL in Cal.com webhook settings
```

## 📧 Email Templates

Both email templates are designed with:
- ✅ Premium automotive branding
- ✅ Mobile-responsive design
- ✅ Professional typography
- ✅ Electric blue accents
- ✅ Clear call-to-action buttons

Emails are sent via Resend with full HTML formatting.

## 🔒 Security Best Practices

1. **Webhook Signatures**
   - ✅ All webhooks verify signatures
   - ✅ Prevents unauthorized requests

2. **Environment Variables**
   - ✅ Never commit `.env.local` to git
   - ✅ Use Vercel's encrypted env vars

3. **Error Handling**
   - ✅ Graceful failures
   - ✅ No sensitive data in error messages
   - ✅ Always acknowledge receipt

4. **Database Security**
   - ✅ Row Level Security (RLS) enabled
   - ✅ Users can only access their own data

## 🎨 Service History Terminology

All database logs use the term **"Service History"** instead of technical jargon:

- ✅ "Service History" (not "transaction log")
- ✅ "Service Records" (not "order history")
- ✅ "Total Services" (not "order count")

## 🚀 Go Live!

Once everything is configured:

1. ✅ Deploy to Vercel
2. ✅ Add environment variables
3. ✅ Configure Stripe webhook
4. ✅ Configure Cal.com webhook
5. ✅ Verify Resend domain
6. ✅ Test a payment
7. ✅ Test a booking
8. ✅ Monitor logs

## 📞 Support

If you encounter issues:
- Check Vercel function logs
- Verify webhook signatures
- Ensure all env vars are set
- Test with Stripe CLI locally

---

Built with ❤️ for Premium Automotive Excellence

Production ready for **ariseandshinevt.com** 🚗✨
