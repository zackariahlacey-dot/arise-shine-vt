/**
 * RESEND CLIENT - Transactional Emails
 * 
 * Handles all email communications for Arise & Shine VT.
 * Premium email delivery for customer notifications.
 * 
 * Premium Automotive Tech Stack
 */

import { Resend } from 'resend'

if (!process.env.RESEND_API_KEY) {
  throw new Error('Missing RESEND_API_KEY environment variable')
}

/**
 * Resend client instance
 * Configured with production API key
 */
export const resend = new Resend(process.env.RESEND_API_KEY)

/**
 * Email sender configuration
 * Use your verified domain in production
 */
export const EMAIL_FROM = 'Arise & Shine VT <hello@ariseandshinevt.com>'

/**
 * Send thank you email after service payment
 * 
 * @param to - Customer email address
 * @param customerName - Customer's name
 * @param amount - Payment amount
 * @param pointsEarned - Reward points earned
 */
export async function sendThankYouEmail({
  to,
  customerName,
  amount,
  pointsEarned,
}: {
  to: string
  customerName: string
  amount: number
  pointsEarned: number
}) {
  try {
    const { data, error } = await resend.emails.send({
      from: EMAIL_FROM,
      to,
      subject: 'Thank You for Your Service! 🚗✨',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Thank You - Arise & Shine VT</title>
            <style>
              body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                line-height: 1.6;
                color: #1e293b;
                background-color: #f8fafc;
                margin: 0;
                padding: 0;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
              }
              .header {
                background: linear-gradient(135deg, #050505 0%, #1e293b 100%);
                padding: 40px 20px;
                text-align: center;
              }
              .header h1 {
                color: #0ea5e9;
                font-size: 28px;
                font-weight: 900;
                font-style: italic;
                text-transform: uppercase;
                margin: 0;
                letter-spacing: 2px;
              }
              .header p {
                color: #94a3b8;
                margin: 10px 0 0 0;
                font-size: 14px;
              }
              .content {
                padding: 40px 30px;
              }
              .greeting {
                font-size: 18px;
                font-weight: 600;
                color: #0f172a;
                margin-bottom: 20px;
              }
              .message {
                color: #475569;
                margin-bottom: 30px;
                font-size: 16px;
              }
              .stats-container {
                background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
                border-radius: 8px;
                padding: 25px;
                margin: 30px 0;
              }
              .stat {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 15px 0;
                border-bottom: 1px solid #cbd5e1;
              }
              .stat:last-child {
                border-bottom: none;
              }
              .stat-label {
                color: #64748b;
                font-size: 14px;
                text-transform: uppercase;
                letter-spacing: 1px;
                font-weight: 600;
              }
              .stat-value {
                color: #0ea5e9;
                font-size: 24px;
                font-weight: 900;
                font-style: italic;
              }
              .cta-button {
                display: inline-block;
                background: #0ea5e9;
                color: #ffffff;
                padding: 16px 32px;
                text-decoration: none;
                border-radius: 8px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin: 20px 0;
                font-size: 14px;
                box-shadow: 0 4px 12px rgba(14, 165, 233, 0.3);
              }
              .footer {
                background-color: #f8fafc;
                padding: 30px;
                text-align: center;
                color: #64748b;
                font-size: 14px;
              }
              .footer a {
                color: #0ea5e9;
                text-decoration: none;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>ARISE & SHINE VT</h1>
                <p>Vermont's Premier Mobile Detailing</p>
              </div>
              
              <div class="content">
                <div class="greeting">
                  Hi ${customerName},
                </div>
                
                <div class="message">
                  Thank you for choosing Arise & Shine VT! Your vehicle is now looking its absolute best, and we're grateful for your trust in our premium detailing services.
                </div>
                
                <div class="stats-container">
                  <div class="stat">
                    <span class="stat-label">Service Total</span>
                    <span class="stat-value">$${(amount / 100).toFixed(2)}</span>
                  </div>
                  <div class="stat">
                    <span class="stat-label">Rewards Earned</span>
                    <span class="stat-value">${pointsEarned} pts</span>
                  </div>
                </div>
                
                <div class="message">
                  Your reward points have been added to your Digital Garage account. Keep earning points with every service to unlock exclusive rewards!
                </div>
                
                <center>
                  <a href="https://ariseandshinevt.com/garage" class="cta-button">
                    View My Digital Garage
                  </a>
                </center>
                
                <div class="message" style="margin-top: 30px;">
                  Need another service? We're here to keep your vehicle shining all year round.
                </div>
              </div>
              
              <div class="footer">
                <p>
                  <strong>Arise & Shine VT</strong><br>
                  Premium Mobile Detailing<br>
                  <a href="https://ariseandshinevt.com">ariseandshinevt.com</a>
                </p>
                <p style="margin-top: 20px; font-size: 12px; color: #94a3b8;">
                  This is a transactional email from Arise & Shine VT.<br>
                  You received this because you completed a service with us.
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    if (error) {
      throw error
    }

    return { success: true, data }
  } catch (error) {
    console.error('Failed to send thank you email:', error)
    throw error
  }
}

/**
 * Send appointment confirmation email
 * 
 * @param to - Customer email address
 * @param customerName - Customer's name
 * @param appointmentDate - Appointment date
 * @param appointmentTime - Appointment time
 * @param serviceType - Type of service booked
 */
export async function sendAppointmentConfirmation({
  to,
  customerName,
  appointmentDate,
  appointmentTime,
  serviceType,
}: {
  to: string
  customerName: string
  appointmentDate: string
  appointmentTime: string
  serviceType: string
}) {
  try {
    const { data, error } = await resend.emails.send({
      from: EMAIL_FROM,
      to,
      subject: 'Appointment Confirmed - Arise & Shine VT 📅',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; }
              .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; }
              .header { background: linear-gradient(135deg, #050505 0%, #1e293b 100%); padding: 40px 20px; text-align: center; }
              .header h1 { color: #0ea5e9; font-size: 28px; font-weight: 900; font-style: italic; text-transform: uppercase; margin: 0; }
              .content { padding: 40px 30px; }
              .greeting { font-size: 18px; font-weight: 600; color: #0f172a; margin-bottom: 20px; }
              .message { color: #475569; margin-bottom: 30px; }
              .appointment-box { background: #f1f5f9; border-left: 4px solid #0ea5e9; padding: 20px; margin: 20px 0; }
              .appointment-box strong { color: #0ea5e9; display: block; margin-bottom: 5px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>ARISE & SHINE VT</h1>
              </div>
              <div class="content">
                <div class="greeting">Hi ${customerName},</div>
                <div class="message">Your appointment has been confirmed! We're looking forward to making your vehicle shine.</div>
                <div class="appointment-box">
                  <strong>Service:</strong> ${serviceType}
                  <strong>Date:</strong> ${appointmentDate}
                  <strong>Time:</strong> ${appointmentTime}
                </div>
                <div class="message">We'll send you a reminder before your appointment. See you soon!</div>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    if (error) {
      throw error
    }

    return { success: true, data }
  } catch (error) {
    console.error('Failed to send appointment confirmation:', error)
    throw error
  }
}
