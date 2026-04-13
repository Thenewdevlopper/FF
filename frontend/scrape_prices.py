import requests
import re
import time

urls = [
    "https://www.z2u.com/product-31019/ChatGPT-Plus-1-month.html",
    "https://www.z2u.com/product-31021/ChatGPT-Plus-3-months.html",
    "https://www.z2u.com/product-31022/ChatGPT-Plus-6-months.html",
    "https://www.z2u.com/product-887759/Claude-AI-Team-Standard-seat-1-Month-Account-Member-Account.html",
    "https://www.z2u.com/product-316377/Personal-Account-NFLX-180-Days-4K-UHD-Premium-Not-Need-VPN.html",
    "https://www.z2u.com/items-12316465/Adobe-Acrobat-Pro-1-Year-Official-For-Mac-Windows-Warranty.html",
    "https://www.z2u.com/product-874687/AI-Voice-Changer-Microsoft-key-Europe.html",
    "https://www.z2u.com/product-543220/DaVinci-AI-Image-Generator-Microsoft-key-United-States.html",
    "https://www.z2u.com/product-869295/Youtube-Premium-Family-Plan-Member-for-5-Months-Youtube.html",
    "https://www.z2u.com/product-333784/Spotify-Individual-Premium-6-Months-Key.html",
    "https://www.z2u.com/items-12224801/DeepL-Advanced-1-Month-Translate-Up-to-20-Files-20MB-Each-Premium-Access.html",
    "https://www.z2u.com/items-12769024/New-AI-Sora-2-version-invitation-code-Will-be-shipped-automatically-after-payment.html",
    "https://www.z2u.com/product-7721/1-Year-Premium-Nitro-2-Boost-Discord.html",
    "https://www.z2u.com/product-7720/1-Month-Premium-Nitro-2-Boost-Discord.html",
    "https://www.z2u.com/product-31136/Apple-TV-12-months-12-months.html",
    "https://www.z2u.com/items-9899460/On-Your-Own-Email-Envato-Elements-1-Month-Unlimited-Downloads-90-Days-Warranty-Private-Account.html",
    "https://www.z2u.com/product-671049/Canva-Teams-12-Months-Member-Invitation.html",
    "https://www.z2u.com/product-7656/Midjourney-Monthly-Pro-Plan-Subscription-Top-up.html",
    "https://www.z2u.com/items-10174866/Linkedin-Business-Premium-Plan-12-Months-Activation-on-Your-Personal-Linkedin-Account-Fast-Delivery.html",
    "https://www.z2u.com/product-862519/Duolingo-MAX-12-Month-Family-Plan-Group-Invite.html",
    "https://www.z2u.com/product-885582/Duolingo-MAX-Individual-12-Months-Top-Up.html",
    "https://www.z2u.com/product-872286/Super-Duolingo-Individual-12-Months-Top-Up.html",
    "https://www.z2u.com/items-13122924/Gemini-Subscriptions-product-title-hkQgT.html"
]

results = []
for url in urls:
    try:
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
        resp = requests.get(url, headers=headers, timeout=10)
        html = resp.text
        # Z2U prices usually appear in <span class="sell-price text-amount"> or <span class="price">
        match = re.search(r'class="sell-price[^>]*>(?:<[^>]+>)*([\d\.]+)(?:<[^>]+>)*</span>', html)
        if match:
            price = match.group(1)
        else:
            match = re.search(r'<span class="price[^"]*">\s*([\d\.]+)\s*</span>', html)
            if match:
                price = match.group(1)
            else:
                price = "Not Found"
        results.append({"url": url, "price": price})
        time.sleep(1)
    except Exception as e:
        results.append({"url": url, "price": f"Error: {e}"})

import json
print(json.dumps(results, indent=2))
