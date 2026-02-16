# 🔔 Webhook Integration - Arise & Shine VT

Production-ready webhook handlers for Stripe payments and Cal.com bookings.

## 📋 Overview

The backend business engine handles:
- 💳 **Stripe Payments** - Award points, update service history, send emails
- 📅 **Cal.com Bookings** - Create appointments, send confirmations
- 📧 **Resend Emails** - Professional transactional emails

## 🎯 Features

### **Stripe Webhook Handler**
- ✅ Verifies webhook signatures for security
- ✅ Awards 1 reward point per $1 spent
- ✅ Creates service history records
- ✅ Resets vehicle shine status to 100%
- ✅ Sends professional thank you emails
- ✅ Graceful error handling

### **Cal.com Webhook Handler**
- ✅ Captures booking details
- ✅ Creates appointment in Supabase
- ✅ Links to user profile and vehicle
- ✅ Sends confirmation emails
- ✅ Handles cancellations

### **Resend Email Service**
- ✅ Branded HTML email templates
- ✅ Mobile-responsive design
- ✅ Professional styling
- ✅ Clear call-to-action buttons

## 🔗 Webhook URLs

**Production:**
- Stripe: `https://ariseandshinevt.com/api/webhooks/stripe`
- Cal.com: `https://ariseandshinevt.com/api/webhooks/calcom`

**Local Testing:**
- Stripe: `http://localhost:3000/api/webhooks/stripe`
- Cal.com: `http://localhost:3000/api/webhooks/calcom`

## 🔐 Security

### **Stripe Signature Verification**

All Stripe webhooks must have a valid signature:

```typescript
const signature = headers.get('stripe-signature')
const event = verifyStripeWebhook(body, signature)
```

Invalid signatures are rejected with `400 Bad Request`.

### **Environment Variables**

Required secrets (store in `.env.local`, never commit):
```env
STRIPE_SECRET_KEY=[REDACTED_STRIPE_KEY]
STRIPE_WEBHOOK_SECRET=[REDACTED_WEBHOOK_SECRET]
CALCOM_API_KEY=[REDACTED_CALCOM_KEY]
RESEND_API_KEY=[REDACTED_RESEND_KEY]
```

## 📊 Data Flow

### **Stripe Payment Flow**

```
1. Customer completes checkout
2. Stripe sends webhook event
3. Verify signature ✓
4. Extract customer email & amount
5. Find user profile in Supabase
6. Calculate points (1 per $1)
7. Update reward points
8. Create service record
9. Update vehicle shine → 100%
10. Send thank you email
11. Return 200 OK
```

### **Cal.com Booking Flow**

```
1. Customer books appointment
2. Cal.com sends webhook event
3. Extract booking details
4. Find user by email
5. Get/assign vehicle
6. Create appointment record
7. Send confirmation email
8. Return 200 OK
```

## 🧪 Testing

### **Test Stripe Webhooks**

Using Stripe CLI:
```bash
# Install
brew install stripe/stripe-cli/stripe

# Login
stripe login

# Forward to local
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# Trigger test event
stripe trigger checkout.session.completed
```

### **Test Cal.com Webhooks**

Using ngrok:
```bash
# Install ngrok
brew install ngrok

# Start tunnel
ngrok http 3000

# Use ngrok URL in Cal.com settings
https://YOUR_ID.ngrok.io/api/webhooks/calcom
```

### **Test Emails Locally**

Create test route:
```typescript
// app/api/test-email/route.ts
import { sendThankYouEmail } from '@/lib/resend/client'

export async function GET() {
  await sendThankYouEmail({
    to: 'test@example.com',
    customerName: 'Test User',
    amount: 15000,
    pointsEarned: 150,
  })
  return Response.json({ sent: true })
}
```

## 📧 Email Templates

### **Thank You Email**

Sent after successful payment:
- Premium automotive design
- Shows amount paid
- Displays points earned
- Link to Digital Garage
- Mobile-responsive

### **Appointment Confirmation**

Sent after booking:
- Service type
- Date and time
- Location details
- Professional branding

## 🛡️ Error Handling

Both webhooks follow these principles:

1. **Always acknowledge receipt** - Return `200 OK` even on errors
2. **Log everything** - Use emoji-prefixed console logs
3. **Fail gracefully** - Don't crash on missing data
4. **Continue on email failure** - Email errors don't stop processing
5. **Handle missing profiles** - Gracefully handle unregistered users

### **Error Codes**

- `400` - Invalid signature (Stripe only)
- `200` - Success or acknowledged error

### **Logging Convention**

```typescript
✅ Success
❌ Error
⚠️ Warning
💰 Payment
📅 Appointment
🚗 Vehicle
📧 Email
```

## 📈 Monitoring

### **View Logs**

**Vercel (Production):**
- Dashboard → Deployments → Functions
- Real-time function logs
- Error tracking

**Local Development:**
```bash
npm run dev
# Check terminal for webhook logs
```

### **Stripe Dashboard**

- Developers → Webhooks → Your endpoint
- View all webhook attempts
- See response status codes
- Replay failed events

### **Cal.com Dashboard**

- Settings → Developer → Webhooks
- View webhook logs
- Check delivery status

## 🎨 Customization

### **Adjust Point Calculations**

Edit `app/api/webhooks/stripe/route.ts`:
```typescript
// Current: 1 point per $1
const pointsEarned = Math.floor(amountTotal / 100)

// Example: 2 points per $1
const pointsEarned = Math.floor(amountTotal / 100) * 2

// Example: Bonus for large purchases
let pointsEarned = Math.floor(amountTotal / 100)
if (amountTotal >= 20000) {
  pointsEarned = Math.floor(pointsEarned * 1.5) // 50% bonus
}
```

### **Customize Email Templates**

Edit `lib/resend/client.ts`:
- Update HTML in `sendThankYouEmail()`
- Modify styles and branding
- Add additional information
- Change sender email

### **Add Metadata to Payments**

When creating Stripe checkout, add metadata:
```typescript
const session = await stripe.checkout.sessions.create({
  // ... other fields
  metadata: {
    vehicle_id: 'vehicle_123',
    service_type: 'Full Detail Package',
    custom_field: 'any_value',
  },
})
```

Access in webhook:
```typescript
const vehicleId = session.metadata?.vehicle_id
```

## 🚀 Production Checklist

- [ ] Deploy to Vercel
- [ ] Add all environment variables
- [ ] Configure Stripe webhook URL
- [ ] Get Stripe webhook secret
- [ ] Configure Cal.com webhook URL
- [ ] Verify Resend domain
- [ ] Test Stripe payment
- [ ] Test Cal.com booking
- [ ] Monitor logs for 24 hours
- [ ] Verify emails are delivered

## 🆘 Troubleshooting

### **Stripe webhook fails signature verification**

- Ensure `STRIPE_WEBHOOK_SECRET` is set correctly
- Check you're using the secret from the correct webhook endpoint
- Verify webhook URL matches exactly

### **Emails not sending**

- Check Resend API key is valid
- Verify domain is verified in Resend
- Check `EMAIL_FROM` matches verified domain
- Look for errors in Vercel logs

### **User not found**

- Ensure user has a profile in Supabase
- Check email matches exactly
- Verify RLS policies allow access

### **Points not updating**

- Check Supabase connection
- Verify profile exists for email
- Check database permissions
- Look for errors in logs

## 📚 Additional Resources

- [Stripe Webhooks Documentation](https://stripe.com/docs/webhooks)
- [Cal.com Webhooks](https://cal.com/docs/core-features/webhooks)
- [Resend Documentation](https://resend.com/docs)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)

---

Built with ❤️ for Premium Automotive Excellence
