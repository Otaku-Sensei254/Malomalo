export interface EmailPayload {
  to: string;
  name: string;
  date: string;
  time: string;
  partySize: number;
  id: string;
}

export async function sendReservationEmail(payload: EmailPayload) {
  const { to, name, date, time, partySize, id } = payload;

  if (!to) {
    console.log("[email] no recipient, skipping");
    return;
  }

  const from = process.env.EMAIL_FROM || "reservations@malomalorestaurant.co.ke";

  // Mock email delivery. In production, wire this to Resend when
  // RESEND_API_KEY is configured and the `resend` package is installed.
  console.log("[mock email] Reservation confirmation:", {
    to,
    from,
    subject: "Reservation received — Malo Malo BBQ",
    name,
    date,
    time,
    partySize,
    id,
  });
}
