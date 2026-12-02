import http from "node:http";
import { Octomailer, ResendProvider, SendGridProvider, BrevoProvider } from "octomailer";

const PORT = Number(process.env.NEWSLETTER_PORT || 5176);
const FROM_EMAIL = process.env.OCTOMAILER_FROM || "Bake Me A Wish <hello@bakemeawish.shop>";

function buildMailer() {
  const providers = [];
  if (process.env.RESEND_API_KEY) {
    providers.push(new ResendProvider(process.env.RESEND_API_KEY, 1));
  }
  if (process.env.SENDGRID_API_KEY) {
    providers.push(new SendGridProvider(process.env.SENDGRID_API_KEY, 1));
  }
  if (process.env.BREVO_API_KEY) {
    providers.push(new BrevoProvider(process.env.BREVO_API_KEY, 1));
  }
  return providers.length > 0 ? new Octomailer(providers) : null;
}

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/api/newsletter") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", async () => {
      try {
        const { email } = JSON.parse(body || "{}");
        if (!email || typeof email !== "string" || !email.includes("@")) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ ok: false, error: "Valid email is required." }));
          return;
        }

        const mailer = buildMailer();
        const payload = {
          from: FROM_EMAIL,
          to: email.trim(),
          subject: "Welcome to Bake Me A Wish, Lucknow! 🎂",
          html: `
            <div style="font-family: Arial, sans-serif; color: #4D4D4F; max-width: 560px; margin: 0 auto; padding: 24px; background: #FFFFFF; border: 2px solid #A29384; border-radius: 16px;">
              <h1 style="color: #E53935; margin-top: 0;">Sweet Moments. Made Special.</h1>
              <p>Hi there,</p>
              <p>Thank you for joining the <strong>Bake Me A Wish</strong> newsletter! You’ll be the first to hear about our 100% eggless celebration cakes, seasonal tea-time loaves, festive hampers, and baking workshops in Gomti Nagar, Lucknow.</p>
              <p style="background: #DFD1C4; padding: 12px 16px; border-radius: 10px;">
                <strong>Order anytime on WhatsApp:</strong> +91 77059 82880<br/>
                <em>48-hour advance order • 50% booking advance</em>
              </p>
              <p>With love,<br/><strong>Reshu Jindal &amp; the Bake Me A Wish Team</strong></p>
            </div>
          `,
          text: "Welcome to Bake Me A Wish, Lucknow! Thank you for subscribing. Order anytime on WhatsApp: +91 77059 82880 (48-hour advance order).",
        };

        if (mailer) {
          await mailer.send(payload);
        } else {
          console.log("[Octomailer] No provider API key set; simulated welcome email to:", email);
        }

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true, simulated: !mailer }));
      } catch (err) {
        console.error("[Octomailer] Error:", err);
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: "Failed to send welcome email." }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Octomailer newsletter server listening on http://127.0.0.1:${PORT}`);
});
