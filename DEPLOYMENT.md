# Twyford Tiles Kenya - Deployment Guide

## Environment Variables Required

Before deploying to Vercel, you must configure the following environment variables in your Vercel project settings:

### Required Environment Variables

1. **RESEND_API_KEY**
   - Your Resend API key
   - Value: Your actual Resend API key (get from https://resend.com)
   - This is used to send order notification emails

2. **ORDER_RECEIVER_EMAIL**
   - The business email address where order notifications should be sent
   - Value: `twyfordtilesltd@gmail.com`

3. **EMAIL_FROM**
   - The verified sender email address in Resend
   - Value: `noreply@twyfordtilesltd.co.ke`
   - Note: This email must be verified in your Resend dashboard

### Optional Environment Variables

4. **NEXT_PUBLIC_SITE_URL**
   - Your website URL
   - Value: `https://twyfordtilesltd.co.ke`

5. **NEXT_PUBLIC_WHATSAPP_NUMBER**
   - Your WhatsApp business number
   - Value: `254135370940`

## How to Add Environment Variables in Vercel

1. Go to your Vercel project dashboard
2. Click on **Settings** tab
3. Click on **Environment Variables**
4. Add each variable with its value:
   - Name: `RESEND_API_KEY`
   - Value: Your actual Resend API key
   - Environment: Production, Preview, Development (select all)
5. Repeat for each variable
6. Click **Save**
7. Redeploy your project

## Resend Setup

1. Create an account at https://resend.com
2. Verify your sender domain or email address
3. Add the verified email to the `EMAIL_FROM` environment variable
4. Ensure your API key has the correct permissions

## Deployment Steps

1. Push your code to GitHub
2. Import the repository in Vercel
3. Configure environment variables as shown above
4. Deploy

## Testing After Deployment

1. Test the checkout flow:
   - Add products to cart
   - Proceed to checkout
   - Fill in customer details
   - Submit order
   - Verify order confirmation page appears
   - Check if emails are received

2. Test WhatsApp ordering:
   - Use the "Order via WhatsApp" button
   - Verify WhatsApp opens with correct message

3. Test mobile responsiveness:
   - Test on Android and iOS devices
   - Verify two-column product grid on mobile
   - Verify checkout forms work on mobile

## Product Prices Updated

The following product prices have been updated:

- 20 × 30 cm: KES 1,500 (25 pieces per pack)
- 25 × 40 cm: KES 1,640 (15 pieces per pack)
- 30 × 60 cm: KES 2,100 (8 pieces per pack)
- 30 × 30 cm: KES 900 (17 pieces per pack)
- 40 × 40 cm: KES 1,200 (12 pieces per pack)
- 50 × 50 cm: KES 1,550 (7 pieces per pack)
- 60 × 60 cm: KES 2,550 (4 pieces per pack)

## New Features Added

1. **Server-side Order Submission API**
   - Endpoint: `/api/orders`
   - Validates customer information
   - Generates order and invoice numbers
   - Sends emails via Resend

2. **Professional Order Confirmation Page**
   - Displays order number and invoice number
   - Allows customers to download invoice PDF
   - Shows next steps

3. **Automatic Invoice Generation**
   - PDF invoices generated on order submission
   - Professional layout with company branding
   - Includes all order details

4. **Email Notifications**
   - Business receives order notification email
   - Customer receives confirmation email with invoice PDF (if email provided)

5. **Improved Checkout Form**
   - Better validation for phone and email
   - "Place Order" button for API submission
   - "Order via WhatsApp" button as alternative

## Important Notes

- The Resend API key is provided but should be kept secure
- Never commit the API key to public repositories
- Environment variables are used to keep sensitive data secure
- The sender email must be verified in Resend for emails to work
- If email sending fails, the order is still saved and the customer is informed
