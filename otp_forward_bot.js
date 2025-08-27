const { Telegraf } = require('telegraf');

const botToken = 'YOUR_BOT_TOKEN_HERE'; // তোমার Bot token
const otpSource = -1002970288925;       // OTP Source Group ID
const otpForwardTo = -1002472760331;   // OTP Forward Target Group ID
const yourGroupLink = "https://t.me/+qFQKzYAgx-k4NTk1";  // তোমার গ্রুপ লিঙ্ক

const bot = new Telegraf(botToken);

bot.on('message', async (ctx) => {
    const chatId = ctx.chat.id;

    // শুধু OTP source গ্রুপ থেকে মেসেজ নিবে
    if (chatId === otpSource) {
        const text = ctx.message.text || '';

        // 4-8 সংখ্যার OTP খুঁজবে
        const otpMatch = text.match(/\b\d{4,8}\b/);
        if (otpMatch) {
            // ফরওয়ার্ড না করে নতুন মেসেজ পাঠাবে target group এ
            const messageToSend = text;

            try {
                await ctx.telegram.sendMessage(
                    otpForwardTo,
                    messageToSend,
                    {
                        reply_markup: {
                            inline_keyboard: [
                                [
                                    { text: "🔐 OTP Group Join Here", url: yourGroupLink }
                                ]
                            ]
                        }
                    }
                );
                console.log('OTP forwarded:', messageToSend);
            } catch (err) {
                console.error('Error forwarding OTP:', err);
            }
        }
    }
});

bot.launch()
    .then(() => console.log('✅ OTP Forwarder bot is running...'))
    .catch(console.error);

// Graceful stop on termination signals
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
