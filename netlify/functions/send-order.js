const https = require('https');

exports.handler = async function(event, context) {
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Method Not Allowed" };
    }

    try {
        const params = JSON.parse(event.body);
        const products = params.products || "No products";
        const total = params.total || "0";
        const country = params.country || "Unknown";
        const email = params.email || "No Email";
        const paymentMethod = params.paymentMethod || "Unknown";

        // Get secrets from Environment Variables
        const botToken = process.env.TELEGRAM_BOT_TOKEN;
        const chatId = process.env.TELEGRAM_CHAT_ID;

        if (!botToken || !chatId) {
            return { statusCode: 500, body: "Server Error: Missing tokens" };
        }

        const message = `
📦 *NEW ORDER RECEIVED!*
--------------------------------
💰 *Total:* $${total}
🌍 *Country:* ${country}
📧 *Email:* ${email}
💳 *Method:* ${paymentMethod}
--------------------------------
🛒 *Items:*
${products}
        `;

        const data = JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: "Markdown"
        });

        const options = {
            hostname: 'api.telegram.org',
            port: 443,
            path: `/bot${botToken}/sendMessage`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        };

        // Return a promise to handle the async https request
        return new Promise((resolve, reject) => {
            const req = https.request(options, (res) => {
                resolve({
                    statusCode: 200,
                    body: JSON.stringify({ message: "Success!" })
                });
            });

            req.on('error', (error) => {
                resolve({
                    statusCode: 500,
                    body: JSON.stringify({ error: error.message })
                });
            });

            req.write(data);
            req.end();
        });

    } catch (e) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: "Invalid Request" })
        };
    }
};
