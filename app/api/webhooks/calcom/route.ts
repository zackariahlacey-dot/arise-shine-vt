/**
 * CAL.COM WEBHOOK HANDLER
 * 
 * Handles booking creation events from Cal.com.
 * Creates appointment records in Supabase and sends confirmations.
 * 
 * Webhook URL: https://ariseandshinevt.com/api/webhooks/calcom
 * 
 * Premium Automotive Tech Stack
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { sendAppointmentConfirmation } from '@/lib/resend/client'

/**
 * Cal.com webhook payload types
 */
interface CalComBookingPayload {
  triggerEvent: 'BOOKING_CREATED' | 'BOOKING_CANCELLED' | 'BOOKING_RESCHEDULED'
  payload: {
    uid: string
    title: string
    startTime: string
    endTime: string
    attendees: Array<{
      name: string
      email: string
      timeZone: string
    }>
    organizer: {
      name: string
      email: string
      timeZone: string
    }
    metadata: Record<string, any>
    responses: Record<string, any>
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CalComBookingPayload = await request.json()

    console.log('📅 Cal.com webhook received:', body.triggerEvent)

    // Handle BOOKING_CREATED event
    if (body.triggerEvent === 'BOOKING_CREATED') {
      try {
        await handleBookingCreated(body)
        console.log('✅ Booking processed successfully')
      } catch (error) {
        console.error('❌ Error handling booking:', error)
        // Don't throw - acknowledge receipt to Cal.com
      }
    }

    // Handle BOOKING_CANCELLED event
    if (body.triggerEvent === 'BOOKING_CANCELLED') {
      try {
        await handleBookingCancelled(body)
        console.log('✅ Booking cancellation processed')
      } catch (error) {
        console.error('❌ Error handling cancellation:', error)
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('❌ Cal.com webhook error:', error)
    // Return 200 to acknowledge receipt
    return NextResponse.json(
      { error: 'Webhook handler error', received: true },
      { status: 200 }
    )
  }
}

/**
 * Handle new booking creation
 * Creates appointment record and sends confirmation
 */
async function handleBookingCreated(webhook: CalComBookingPayload) {
  const supabase = await createClient()
  const { payload } = webhook

  // Extract booking details
  const attendee = payload.attendees[0]
  if (!attendee) {
    console.error('❌ No attendee found in booking')
    throw new Error('Missing attendee information')
  }

  const customerEmail = attendee.email
  const customerName = attendee.name
  const appointmentDateTime = new Date(payload.startTime)
  const appointmentDate = appointmentDateTime.toISOString().split('T')[0]
  const appointmentTime = appointmentDateTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })

  // Extract service type from title or metadata
  const serviceType = payload.metadata?.serviceType || 
                     payload.responses?.serviceType || 
                     payload.title ||
                     'Custom Service'

  // Extract vehicle details from booking notes or metadata
  const vehicleId = payload.metadata?.vehicleId || payload.responses?.vehicleId
  const vehicleDetails = payload.metadata?.vehicleDetails || 
                        payload.responses?.vehicleDetails ||
                        payload.metadata?.notes ||
                        payload.responses?.notes ||
                        null

  console.log('📅 [CAL.COM] Creating appointment for:', customerEmail)
  console.log('🕒 [CAL.COM] Date:', appointmentDate, 'Time:', appointmentTime)
  console.log('🔧 [CAL.COM] Service:', serviceType)
  if (vehicleDetails) {
    console.log('🚗 [CAL.COM] Vehicle details provided:', vehicleDetails)
  }

  try {
    // Try to find existing user profile by email
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, full_name, email')
      .eq('email', customerEmail)
      .single()

    let userProfile = profile

    // If profile doesn't exist, create one for this customer
    if (profileError || !profile) {
      console.log('📝 [CAL.COM] Creating new profile for customer:', customerEmail)
      console.log('👤 [CAL.COM] This is a first-time customer booking - welcome!')
      
      try {
        const { data: newProfile, error: createError } = await supabase
          .from('profiles')
          .insert({
            email: customerEmail,
            full_name: customerName,
            reward_points: 0,
            member_status: 'Silver Member',
          })
          .select()
          .single()

        if (createError) {
          console.error('❌ [CAL.COM] Failed to create profile:', createError.message)
          console.error('❌ [CAL.COM] Customer email:', customerEmail)
          console.error('❌ [CAL.COM] Appointment will not be saved, but confirmation email will be sent')
          
          // Still send confirmation email
          await sendAppointmentConfirmation({
            to: customerEmail,
            customerName,
            appointmentDate: appointmentDateTime.toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            }),
            appointmentTime,
            serviceType,
          })
          return
        }

        userProfile = newProfile
        console.log('✅ [CAL.COM] New profile created successfully for:', customerEmail)
      } catch (createError) {
        console.error('❌ [CAL.COM] Exception creating profile:', createError)
        
        // Send confirmation email anyway
        await sendAppointmentConfirmation({
          to: customerEmail,
          customerName,
          appointmentDate: appointmentDateTime.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          }),
          appointmentTime,
          serviceType,
        })
        return
      }
    }

    if (!userProfile) {
      console.error('❌ [CAL.COM] No profile available after creation attempt')
      return
    }

    // Get vehicle ID if not provided in metadata
    let finalVehicleId = vehicleId
    if (!finalVehicleId) {
      console.log('🚗 [CAL.COM] No vehicle ID provided, checking for existing vehicles')
      
      // Use the most recent vehicle for this user
      const { data: vehicle, error: vehicleError } = await supabase
        .from('vehicles')
        .select('id, make, model, year')
        .eq('user_id', userProfile.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single()
      
      if (vehicle) {
        finalVehicleId = vehicle.id
        console.log('✅ [CAL.COM] Found vehicle:', vehicle.year, vehicle.make, vehicle.model)
      } else {
        console.log('ℹ️ [CAL.COM] No vehicles in garage yet for this customer')
        console.log('ℹ️ [CAL.COM] They can add vehicle details later in Digital Garage')
      }
    } else {
      console.log('✅ [CAL.COM] Vehicle ID provided in booking:', finalVehicleId)
    }

    // Create appointment record
    console.log('📝 [CAL.COM] Saving appointment to database')
    
    // Combine notes with vehicle details if provided
    let appointmentNotes = payload.metadata?.notes || payload.responses?.notes || ''
    if (vehicleDetails && !appointmentNotes.includes(vehicleDetails)) {
      appointmentNotes = appointmentNotes 
        ? `${appointmentNotes}\n\nVehicle: ${vehicleDetails}`
        : `Vehicle: ${vehicleDetails}`
    }
    
    const { data: appointment, error: appointmentError } = await supabase
      .from('appointments')
      .insert({
        user_id: userProfile.id,
        vehicle_id: finalVehicleId || null,
        service_type: serviceType as any,
        appointment_date: appointmentDate,
        appointment_time: appointmentTime,
        location: payload.metadata?.location || payload.responses?.location || 'Mobile Service',
        status: 'Confirmed',
        notes: appointmentNotes || null,
      })
      .select()
      .single()

    if (appointmentError) {
      console.error('❌ [CAL.COM] Failed to create appointment:', appointmentError.message)
      console.error('❌ [CAL.COM] Customer:', customerEmail)
      console.error('❌ [CAL.COM] Customer will receive email but appointment may not show in garage')
      throw appointmentError
    }

    console.log('✅ [CAL.COM] Appointment saved to database - ID:', appointment.id)
    console.log('✅ [CAL.COM] Customer will see this in their Digital Garage')

    // Send confirmation email
    try {
      await sendAppointmentConfirmation({
        to: customerEmail,
        customerName: userProfile.full_name || customerName,
        appointmentDate: appointmentDateTime.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        appointmentTime,
        serviceType,
      })
      console.log('✅ [CAL.COM] Confirmation email sent to', customerEmail)
      console.log('📧 [CAL.COM] Customer has all booking details')
    } catch (emailError) {
      console.error('⚠️ [CAL.COM] Failed to send confirmation email:', emailError)
      console.error('⚠️ [CAL.COM] Customer email:', customerEmail)
      console.error('⚠️ [CAL.COM] Appointment was saved, but customer may not receive email')
      // Don't throw - email failure shouldn't stop the process
    }

  } catch (error) {
    console.error('❌ [CAL.COM] Error in handleBookingCreated:', error)
    console.error('❌ [CAL.COM] Customer may need assistance - review logs carefully')
    throw error
  }
}

/**
 * Handle booking cancellation
 * Updates appointment status
 */
async function handleBookingCancelled(webhook: CalComBookingPayload) {
  const supabase = await createClient()
  const { payload } = webhook

  const attendee = payload.attendees[0]
  if (!attendee) {
    console.error('❌ No attendee found in cancellation')
    return
  }

  console.log('❌ [CAL.COM] Processing cancellation for:', attendee.email)

  try {
    // Find the appointment by date/time and user email
    const appointmentDateTime = new Date(payload.startTime)
    const appointmentDate = appointmentDateTime.toISOString().split('T')[0]

    const { data: profile } = await supabase
      .from('profiles')
      .select('id, full_name')
      .eq('email', attendee.email)
      .single()

    if (!profile) {
      console.warn('⚠️ [CAL.COM] Profile not found for cancellation')
      console.warn('⚠️ [CAL.COM] Email:', attendee.email)
      console.warn('⚠️ [CAL.COM] Customer may not have registered yet')
      return
    }

    console.log('📝 [CAL.COM] Updating appointment status to Cancelled')

    // Update appointment status to cancelled
    const { error: updateError } = await supabase
      .from('appointments')
      .update({ 
        status: 'Cancelled',
        updated_at: new Date().toISOString()
      })
      .eq('user_id', profile.id)
      .eq('appointment_date', appointmentDate)

    if (updateError) {
      console.error('❌ [CAL.COM] Failed to update appointment:', updateError.message)
      console.error('❌ [CAL.COM] Customer:', attendee.email)
    } else {
      console.log('✅ [CAL.COM] Appointment cancelled in database')
      console.log('✅ [CAL.COM] Customer will see updated status in Digital Garage')
    }

  } catch (error) {
    console.error('❌ [CAL.COM] Error in handleBookingCancelled:', error)
    console.error('❌ [CAL.COM] Cancellation acknowledged but may not be reflected in database')
    // Don't throw - acknowledge receipt
  }
}

// Runtime configuration
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
