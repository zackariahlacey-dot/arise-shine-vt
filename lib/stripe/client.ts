/**
 * STRIPE CLIENT - Payment Processing
 * 
 * Configured for Arise & Shine VT production environment.
 * Handles payment processing and webhook verification.
 * 
 * Premium Automotive Tech Stack
 */

import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing STRIPE_SECRET_KEY environment variable')
}

/**
 * Stripe client instance
 * Configured with production API key
 */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
})

/**
 * Verify Stripe webhook signature
 * Ensures webhooks are authentic and from Stripe
 * 
 * @param body - Raw request body
 * @param signature - Stripe signature from headers
 * @returns Verified Stripe event
 */
export function verifyStripeWebhook(
  body: string | Buffer,
  signature: string
): Stripe.Event {
  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    throw new Error('Missing STRIPE_WEBHOOK_SECRET environment variable')
  }

  try {
    return stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (error) {
    throw new Error(`Webhook signature verification failed: ${error}`)
  }
}
