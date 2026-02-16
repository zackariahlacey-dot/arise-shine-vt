/**
 * WEBHOOK TESTING HELPERS
 * 
 * Utilities for testing webhook handlers locally.
 * Use these functions to simulate webhook events.
 * 
 * Premium Automotive Tech Stack
 */

/**
 * Test Stripe webhook payload
 * Simulates a successful checkout
 */
export const mockStripeCheckoutSession = {
  id: 'cs_test_123',
  object: 'checkout.session',
  amount_total: 15000, // $150.00
  customer_email: 'test@example.com',
  customer_details: {
    email: 'test@example.com',
    name: 'Alex Thompson',
  },
  metadata: {
    vehicle_id: 'YOUR_VEHICLE_ID_HERE',
    service_type: 'Full Detail Package',
  },
  payment_status: 'paid',
}

/**
 * Test Cal.com webhook payload
 * Simulates a new booking
 */
export const mockCalComBooking = {
  triggerEvent: 'BOOKING_CREATED',
  payload: {
    uid: 'booking_123',
    title: 'Full Detail Package',
    startTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
    endTime: new Date(Date.now() + 25 * 60 * 60 * 1000).toISOString(),
    attendees: [
      {
        name: 'Alex Thompson',
        email: 'test@example.com',
        timeZone: 'America/New_York',
      },
    ],
    organizer: {
      name: 'Arise & Shine VT',
      email: 'hello@ariseandshinevt.com',
      timeZone: 'America/New_York',
    },
    metadata: {
      serviceType: 'Full Detail Package',
      vehicleId: 'YOUR_VEHICLE_ID_HERE',
      location: 'Mobile Service - Burlington, VT',
      notes: 'Please focus on the interior.',
    },
    responses: {},
  },
}

/**
 * Send test Stripe webhook to local server
 * Run this in the browser console or a Node.js script
 */
export async function testStripeWebhook() {
  const response = await fetch('http://localhost:3000/api/webhooks/stripe', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // Note: This will fail signature verification - use Stripe CLI instead
    },
    body: JSON.stringify({
      type: 'checkout.session.completed',
      data: {
        object: mockStripeCheckoutSession,
      },
    }),
  })

  console.log('Response:', await response.json())
}

/**
 * Send test Cal.com webhook to local server
 */
export async function testCalComWebhook() {
  const response = await fetch('http://localhost:3000/api/webhooks/calcom', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(mockCalComBooking),
  })

  console.log('Response:', await response.json())
}

/**
 * Test email sending directly
 */
export async function testThankYouEmail() {
  const { sendThankYouEmail } = await import('@/lib/resend/client')
  
  try {
    const result = await sendThankYouEmail({
      to: 'test@example.com',
      customerName: 'Alex Thompson',
      amount: 15000, // $150.00 in cents
      pointsEarned: 150,
    })
    
    console.log('✅ Email sent successfully:', result)
  } catch (error) {
    console.error('❌ Email failed:', error)
  }
}

/**
 * Test appointment confirmation email
 */
export async function testAppointmentEmail() {
  const { sendAppointmentConfirmation } = await import('@/lib/resend/client')
  
  try {
    const result = await sendAppointmentConfirmation({
      to: 'test@example.com',
      customerName: 'Alex Thompson',
      appointmentDate: 'Saturday, February 17, 2026',
      appointmentTime: '10:00 AM',
      serviceType: 'Full Detail Package',
    })
    
    console.log('✅ Email sent successfully:', result)
  } catch (error) {
    console.error('❌ Email failed:', error)
  }
}

// ============================================
// CLI TESTING INSTRUCTIONS
// ============================================

/*

# Test Stripe Webhooks Locally

1. Install Stripe CLI:
   brew install stripe/stripe-cli/stripe

2. Login:
   stripe login

3. Forward webhooks:
   stripe listen --forward-to localhost:3000/api/webhooks/stripe

4. In another terminal, trigger test event:
   stripe trigger checkout.session.completed

5. Check your local terminal for logs


# Test Cal.com Webhooks Locally

1. Use ngrok or webhook.site:
   ngrok http 3000

2. Add ngrok URL to Cal.com webhook settings:
   https://YOUR_ID.ngrok.io/api/webhooks/calcom

3. Create a test booking in Cal.com

4. Check ngrok logs and your terminal


# Test Emails Locally

1. Create a test route:
   // app/api/test-email/route.ts
   import { testThankYouEmail } from '@/lib/webhooks/test-helpers'
   
   export async function GET() {
     await testThankYouEmail()
     return Response.json({ sent: true })
   }

2. Visit: http://localhost:3000/api/test-email

*/
