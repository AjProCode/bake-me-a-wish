import { Octomailer, ResendProvider, SendGridProvider, BrevoProvider } from "octomailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { email } = req.body || {};
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ ok: false, error: "Valid email is required." });
  }

  const providers = [];
  if (process.env.RESEND_API_KEY) providers.push(new ResendProvider(process.env.RESEND_API_KEY, 1));
  if (process.env.SENDGRID_API_KEY) providers.push(new SendGridProvider(process.env.SENDGRID_API_KEY, 1));
  if (process.env.BREVO_API_KEY) providers.push(new BrevoProvider(process.env.BREVO_API_KEY, 1));

  if (providers.length === 0) {
    return res.status(200).json({ ok: true, simulated: true });
  }

  const mailer = new Octomailer(providers);
  await mailer.send({
    from: process.env.OCTOMAILER_FROM || "Bake Me A Wish <hello@bakemeawish.shop>",
    to: email.trim(),
    subject: "Welcome to Bake Me A Wish, Lucknow! 🎂",
    html: `<p>Thank you for joining <strong>Bake Me A Wish</strong>! Order anytime on WhatsApp: +91 77059 82880.</p>`,
    text: "Welcome to Bake Me A Wish, Lucknow! Order anytime on WhatsApp: +91 77059 82880.",
  });

  return res.status(200).json({ ok: true, simulated: false });
}
