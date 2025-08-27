from telethon import TelegramClient, events, Button
import re

# ==== TELEGRAM API ====
api_id = 27546550
api_hash = '6d42ef61ed1af72a9cc2610249a47963'

# ==== OTP SOURCE & TARGET ====
otp_source = -1002970288925       # OTP Group (source)
otp_forward_to = -1002472760331   # OTP Group (target)

# ==== CUSTOM LINKS ====
your_group_link = "https://t.me/+qFQKzYAgx-k4NTk1"  # তোমার নতুন গ্রুপ লিঙ্ক

client = TelegramClient("otp_forward_session", api_id, api_hash)

# ✅ OTP FORWARDING
@client.on(events.NewMessage(chats=otp_source))
async def forward_otp(event):
    text = event.raw_text

    # যদি ম্যাসেজে 4-8 সংখ্যার OTP থাকে
    if re.search(r"\b(\d{4,8})\b", text):
        await client.send_message(
            otp_forward_to,
            message=text,
            buttons=[Button.url("🔐 OTP Group Join Here", your_group_link)]
        )

print("✅ OTP Forwarder is running...")
client.start()
client.run_until_disconnected()
