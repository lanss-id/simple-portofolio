// Booking link of a self-hosted Cal.diy instance, e.g. https://cal.example.com/alan/30min
// Unset or non-https means booking is not live and the page falls back to email.
export function calBookingUrl(): URL | null {
  const raw = process.env.NEXT_PUBLIC_CAL_BOOKING_URL
  if (!raw) return null
  try {
    const url = new URL(raw)
    return url.protocol === 'https:' ? url : null
  } catch {
    return null
  }
}
