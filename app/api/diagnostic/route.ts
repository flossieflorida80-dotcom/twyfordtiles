import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function GET() {
  const diagnostics = {
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    environmentVariables: {
      RESEND_API_KEY: process.env.RESEND_API_KEY ? '✓ Present' : '✗ Missing',
      ORDER_RECEIVER_EMAIL: process.env.ORDER_RECEIVER_EMAIL || 'Not set',
      EMAIL_FROM: process.env.EMAIL_FROM || 'Not set',
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'Not set',
      NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || 'Not set',
    },
    resendTest: null as { success: boolean; error?: string; details?: any } | null,
  }

  // Test Resend configuration
  try {
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      diagnostics.resendTest = {
        success: false,
        error: 'RESEND_API_KEY is not configured',
      }
    } else {
      const resend = new Resend(apiKey)
      const fromEmail = process.env.EMAIL_FROM || 'noreply@twyfordtilesltd.co.ke'
      const toEmail = process.env.ORDER_RECEIVER_EMAIL || 'twyfordtilesltd@gmail.com'

      // Try to get domains to verify sender
      try {
        const domains = await resend.domains.list()
        diagnostics.resendTest = {
          success: true,
          details: {
            domains: domains.data?.map((d: any) => ({ name: d.name, verified: d.verified })),
            configuredSender: fromEmail,
            configuredRecipient: toEmail,
          },
        }
      } catch (domainError: any) {
        diagnostics.resendTest = {
          success: false,
          error: `Failed to list domains: ${domainError.message}`,
          details: domainError.response || domainError.statusCode,
        }
      }
    }
  } catch (error: any) {
    diagnostics.resendTest = {
      success: false,
      error: error.message,
      details: error.stack,
    }
  }

  return NextResponse.json(diagnostics)
}
