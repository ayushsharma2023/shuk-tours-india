# Razorpay Payment Integration Setup

This document outlines the Razorpay payment integration for Shuk Tours India.

## Environment Variables

Add the following to your `.env` file:

```env
# Razorpay
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxx
```

- `RAZORPAY_KEY_ID` - Server-side Razorpay key ID (never exposed to client)
- `RAZORPAY_KEY_SECRET` - Server-side Razorpay key secret (never exposed to client)
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` - Public Razorpay key ID (used in the checkout script)

## Dependencies

```bash
npm install razorpay
```

## Database Migration

The `Payment` model has been added to the Prisma schema. To apply the migration:

```bash
npx prisma migrate dev --name add_payment_model
```

Or if the database is not reachable, apply the migration SQL manually:

```bash
npx prisma db push
```

## API Endpoints

### 1. Create Razorpay Order

`POST /api/create-razorpay-order`

Creates a Razorpay order and persists a Payment record linked to the booking.

Request body:

```json
{
  "amount": 1000,
  "currency": "INR",
  "receipt": "receipt_123",
  "bookingId": "uuid"
}
```

### 2. Verify Razorpay Payment

`POST /api/verify-razorpay-payment`

Verifies the Razorpay payment signature server-side and confirms the booking.

Request body:

```json
{
  "razorpay_order_id": "order_xxx",
  "razorpay_payment_id": "pay_xxx",
  "razorpay_signature": "signature_xxx",
  "bookingId": "uuid"
}
```

## Payment Flow

1. User clicks **Book Now** on a package
2. User fills in traveller details on the booking page
3. Booking is created with status `pending`
4. User is redirected to `/payment?bookingId=<id>`
5. Payment page fetches booking details server-side (never trusts client amount)
6. Razorpay order is created server-side
7. User completes payment in Razorpay checkout modal
8. Payment signature is verified server-side
9. Booking status is updated to `confirmed`
10. Confirmation emails are sent

## Security

- The Razorpay secret key is only used server-side
- The amount is always fetched from the database booking record, never trusted from the client
- Payment signature verification is done server-side using HMAC SHA256
- Bookings are only confirmed after successful signature verification
- Failed payments are recorded with status `failed`
- Users can retry payment for pending bookings

## Test Cards

Use Razorpay test cards for development:

- Card: `4111 1111 1111 1111`
- Expiry: Any future date
- CVV: Any 3 digits
- OTP: `1234` (for test payments)
