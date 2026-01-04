// Helper to strip HTML tags for security
function sanitize(str) {
  if (!str) return "";
  return String(str).replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function onRequestPost(context) {
  try {
    const request = context.request;
    const params = await request.json();

    // --- SECURITY: HONEYPOT CHECK ---
    if (params.honey) {
      return new Response("Spam detected", { status: 400 });
    }

    // --- SECURITY: SANITIZE INPUTS ---
    const products = sanitize(params.products || "No products");
    const total = sanitize(params.total || "0");
    const country = sanitize(params.country || "Unknown");
    const email = sanitize(params.email || "No Email");
    const telegram = sanitize(params.telegram || "Unknown");

    // Get secrets from Environment Variables
    // WORKAROUND: Handle potential trailing space in env var name (common copy-paste error)
    const botToken = context.env.TELEGRAM_BOT_TOKEN || context.env["TELEGRAM_BOT_TOKEN "];
    const chatId = context.env.TELEGRAM_CHAT_ID || context.env["TELEGRAM_CHAT_ID "];

    if (!botToken || !chatId) {
      return new Response("Server Error: Missing tokens", { status: 500 });
    }

    const date = new Date().toLocaleString("en-US", { timeZone: "Africa/Casablanca" });

    const message = `🛒 <b>NEW ORDER!</b>

👤 <b>Customer Info:</b>
📧 <b>Email:</b> ${email}
💬 <b>Telegram:</b> ${telegram}
🌍 <b>Country:</b> ${country}

📦 <b>Items Ordered:</b>
${products}

💰 <b>Total: $${total}</b>

⏰ <b>${date}</b>`;

    const data = {
      chat_id: chatId,
      text: message,
      parse_mode: "HTML"
    };

    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const response = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      return new Response(JSON.stringify({ message: "Success!" }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    } else {
      const errorText = await response.text();
      return new Response(JSON.stringify({ error: "Telegram API Error", details: errorText }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

  } catch (e) {
    return new Response(JSON.stringify({ error: "Invalid Request" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
}
