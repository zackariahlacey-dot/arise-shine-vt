/**
 * STRIPE WEBHOOK HANDLER
 * 
 * Handles payment completion events from Stripe.
 * Awards reward points and sends thank you emails.
 * 
 * Webhook URL: https://ariseandshinevt.com/api/webhooks/stripe
 * 
 * Premium Automotive Tech Stack
 */

import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { stripe, verifyStripeWebhook } from '@/lib/stripe/client'
import { createClient } from '@/lib/supabase/server'
import { sendThankYouEmail } from '@/lib/resend/client'
import Stripe from 'stripe'

export async function POST(request: NextRequest) {
  try {
    // Get raw body for signature verification
    const body = await request.text()
    const headersList = await headers()
    const signature = headersList.get('stripe-signature')

    if (!signature) {
      console.error('❌ Missing Stripe signature')
      return NextResponse.json(
        { error: 'Missing signature' },
        { status: 400 }
      )
    }

    // Verify webhook signature
    let event: Stripe.Event
    try {
      event = verifyStripeWebhook(body, signature)
    } catch (error) {
      console.error('❌ Webhook signature verification failed:', error)
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      )
    }

    console.log('✅ Stripe webhook received:', event.type)

    // Handle checkout.session.completed event
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session

      try {
        await handleCheckoutCompleted(session)
        console.log('✅ Checkout completed successfully')
      } catch (error) {
        console.error('❌ Error handling checkout:', error)
        // Don't return error - we still want to acknowledge receipt
      }
    }

    // Handle payment_intent.succeeded event
    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent
      console.log('✅ Payment succeeded:', paymentIntent.id)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('❌ Webhook error:', error)
    // Return 200 to acknowledge receipt even on error
    // Prevents Stripe from retrying on non-recoverable errors
    return NextResponse.json(
      { error: 'Webhook handler error', received: true },
      { status: 200 }
    )
  }
}

/**
 * Handle successful checkout completion
 * Awards service points and sends thank you email
 */
async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const supabase = await createClient()

  // Extract customer information from Stripe session
  const customerEmail = session.customer_email || session.customer_details?.email
  const customerName = session.customer_details?.name || 'Valued Customer'
  const amountTotal = session.amount_total || 0 // Amount in cents
  
  // Calculate service points (1 point per $1 spent)
  const pointsEarned = Math.floor(amountTotal / 100)

  if (!customerEmail) {
    console.error('❌ [STRIPE] No customer email found in checkout session')
    console.error('❌ [STRIPE] Session ID:', session.id)
    throw new Error('Missing customer email - cannot process payment')
  }

  console.log('💰 [STRIPE] Processing payment for:', customerEmail)
  console.log('💵 [STRIPE] Amount paid: $' + (amountTotal / 100).toFixed(2))
  console.log('⭐ [STRIPE] Service Points to award:', pointsEarned)

  try {
    // Try to find existing user profile by email
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, reward_points, full_name, email')
      .eq('email', customerEmail)
      .single()

    let userProfile = profile

    // If profile doesn't exist, create one for this customer
    if (profileError || !profile) {
      console.log('📝 [STRIPE] Creating new profile for customer:', customerEmail)
      console.log('👤 [STRIPE] This is a first-time customer - welcome!')
      
      try {
        const { data: newProfile, error: createError } = await supabase
          .from('profiles')
          .insert({
            email: customerEmail,
            full_name: customerName,
            reward_points: 0, // Will be updated below
            member_status: 'Silver Member',
          })
          .select()
          .single()

        if (createError) {
          console.error('❌ [STRIPE] Failed to create profile:', createError.message)
          console.error('❌ [STRIPE] Customer email:', customerEmail)
          console.error('❌ [STRIPE] This customer will need to sign up manually to see their points')
          
          // Still send thank you email even if we can't create profile
          await sendThankYouEmail({
            to: customerEmail,
            customerName,
            amount: amountTotal,
            pointsEarned,
          })
          return
        }

        userProfile = newProfile
        console.log('✅ [STRIPE] New profile created successfully for:', customerEmail)
      } catch (createError) {
        console.error('❌ [STRIPE] Exception creating profile:', createError)
        
        // Send thank you email anyway
        await sendThankYouEmail({
          to: customerEmail,
          customerName,
          amount: amountTotal,
          pointsEarned,
        })
        return
      }
    }

    if (!userProfile) {
      console.error('❌ [STRIPE] No profile available after creation attempt')
      return
    }

    // Update service points (reward points)
    const currentPoints = userProfile.reward_points || 0
    const newPoints = currentPoints + pointsEarned
    
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ 
        reward_points: newPoints,
        updated_at: new Date().toISOString()
      })
      .eq('id', userProfile.id)

    if (updateError) {
      console.error('❌ [STRIPE] Failed to update service points:', updateError.message)
      console.error('❌ [STRIPE] Customer:', customerEmail)
      throw updateError
    }

    console.log('✅ [STRIPE] Awarded', pointsEarned, 'Points to', customerEmail)
    console.log('📊 [STRIPE] Previous balance:', currentPoints, '→ New balance:', newPoints)

    // Create Service History record (if vehicle info is in metadata)
    if (session.metadata?.vehicle_id && session.metadata?.service_type) {
      console.log('📝 [STRIPE] Creating Service History record')
      console.log('🚗 [STRIPE] Vehicle ID:', session.metadata.vehicle_id)
      console.log('🔧 [STRIPE] Service type:', session.metadata.service_type)
      
      const { error: recordError } = await supabase
        .from('service_records')
        .insert({
          vehicle_id: session.metadata.vehicle_id,
          user_id: userProfile.id,
          service_type: session.metadata.service_type,
          service_date: new Date().toISOString().split('T')[0],
          cost: amountTotal / 100,
          points_earned: pointsEarned,
          notes: `Payment via Stripe - Session: ${session.id}`,
        })

      if (recordError) {
        console.error('⚠️ [STRIPE] Failed to create Service History record:', recordError.message)
        console.error('⚠️ [STRIPE] Service details will not appear in customer history')
        // Don't throw - Service History is optional
      } else {
        console.log('✅ [STRIPE] Service History record created successfully')

        // Update vehicle's last service date and shine status
        const { error: vehicleUpdateError } = await supabase
          .from('vehicles')
          .update({
            last_service_date: new Date().toISOString().split('T')[0],
            shine_status: 100,
            updated_at: new Date().toISOString()
          })
          .eq('id', session.metadata.vehicle_id)

        if (vehicleUpdateError) {
          console.error('⚠️ [STRIPE] Failed to update vehicle shine status:', vehicleUpdateError.message)
        } else {
          console.log('✅ [STRIPE] Vehicle shine status reset to 100%')
          console.log('🚗 [STRIPE] Customer will see their vehicle looking fresh!')
        }
      }
    } else {
      console.log('ℹ️ [STRIPE] No vehicle information in payment metadata')
      console.log('ℹ️ [STRIPE] Service History record not created')
    }

    // Send thank you email with Points information
    try {
      await sendThankYouEmail({
        to: customerEmail,
        customerName: userProfile.full_name || customerName,
        amount: amountTotal,
        pointsEarned,
      })
      console.log('✅ [STRIPE] Thank you email sent to', customerEmail)
      console.log('📧 [STRIPE] Customer will see their', pointsEarned, 'Points earned')
    } catch (emailError) {
      console.error('⚠️ [STRIPE] Failed to send thank you email:', emailError)
      console.error('⚠️ [STRIPE] Customer email:', customerEmail)
      console.error('⚠️ [STRIPE] Points were still awarded, but customer may not receive confirmation')
      // Don't throw - email failure shouldn't stop the process
    }

  } catch (error) {
    console.error('❌ [STRIPE] Error in handleCheckoutCompleted:', error)
    console.error('❌ [STRIPE] Customer may need assistance - review logs carefully')
    throw error
  }
}

// Disable body parsing - required for webhook signature verification
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
