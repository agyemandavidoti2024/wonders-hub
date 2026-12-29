/*
  ============================================================
  WONDERS HUB — SHOP SETTINGS (edit this file)
  ============================================================
  This is the only file you normally need to edit.

  - Change a price: edit the "price" number for that product.
  - Change the WhatsApp number: edit whatsappNumber below.
    Use country code + number, digits only, no "+" or spaces.
    Example Ghana: "233500620727"
  - Hide a product: set available: false
  - Top picks: set topPick: true on a product.
  - Product artwork lives in assets/ (image + imageAlt below).

  After editing, save the file and re-upload / redeploy.
  ============================================================
*/

window.SHOP_CONFIG = {
  shopName: "WONDERS HUB",
  fullShopName: "ALLTIME GOD AND WONDERS HUB",

  // WhatsApp orders only
  whatsappNumber: "233500620727",
  whatsappDisplay: "+233 50 062 0727",

  email: "otiagyeman85@gmail.com",

  products: [
    {
      id: "apple-music",
      name: "Apple Music",
      category: "Music",
      badge: "3 months",
      price: 80,
      priceLabel: "",
      description: "Apple Music subscription for 3 months.",
      benefit: "Three months of music, ordered simply on WhatsApp.",
      features: [
        "Apple Music subscription",
        "Duration: 3 months",
        "Price shown: GH₵80",
        "Confirm availability on WhatsApp before paying"
      ],
      image: "assets/apple-music.svg",
      imageAlt: "Apple Music artwork — 3 months at WONDERS HUB",
      topPick: true,
      searchWords: "apple music songs streaming subscription top pick",
      available: true
    },
    {
      id: "amazon-prime-video",
      name: "Amazon Prime Video",
      category: "Video",
      badge: "6 months account",
      price: 100,
      priceLabel: "",
      description: "Amazon Prime Video account for 6 months.",
      benefit: "Six months of Prime Video on one account.",
      features: [
        "Amazon Prime Video account",
        "Duration: 6 months",
        "Price shown: GH₵100",
        "Confirm availability on WhatsApp before paying"
      ],
      image: "assets/amazon-prime-video.svg",
      imageAlt: "Amazon Prime Video artwork — 6 months account at WONDERS HUB",
      topPick: true,
      searchWords: "amazon prime video movies series account top pick",
      available: true
    },
    {
      id: "netflix",
      name: "Netflix",
      category: "Video",
      badge: "1 month",
      price: 30,
      priceLabel: "",
      description: "Netflix for 1 month.",
      benefit: "One month of Netflix at a simple, clear price.",
      features: [
        "Netflix for 1 month",
        "Price shown: GH₵30",
        "Ask on WhatsApp if you need any detail confirmed",
        "Confirm availability on WhatsApp before paying"
      ],
      image: "assets/netflix.svg",
      imageAlt: "Netflix artwork — 1 month at WONDERS HUB",
      topPick: true,
      searchWords: "netflix movies series video top pick",
      available: true
    },
    {
      id: "icloud-storage",
      name: "iCloud Storage",
      category: "Storage",
      badge: "50GB · 3 months",
      price: 80,
      priceLabel: "",
      description: "50GB iCloud storage for 3 months. 200GB and 2TB available on request — ask on WhatsApp.",
      benefit: "More room for photos, videos, backups and files.",
      features: [
        "50GB for 3 months — GH₵80",
        "200GB and 2TB available on request",
        "Helps when free 5GB iCloud storage is full",
        "Ask on WhatsApp for the larger-size price"
      ],
      image: "assets/icloud-storage.svg",
      imageAlt: "iCloud Storage artwork — 50GB for 3 months at WONDERS HUB",
      topPick: false,
      searchWords: "icloud storage 50gb 200gb 2tb iphone backup photos full",
      available: true
    },
    {
      id: "snapchat-plus",
      name: "Snapchat Plus",
      category: "Social",
      badge: "12 months",
      price: 150,
      priceLabel: "",
      description: "Snapchat Plus subscription for 12 months.",
      benefit: "A full 12 months of Snapchat Plus.",
      features: [
        "Snapchat Plus subscription",
        "Duration: 12 months",
        "Price shown: GH₵150",
        "Confirm availability on WhatsApp before paying"
      ],
      image: "assets/snapchat-plus.svg",
      imageAlt: "Snapchat Plus artwork — 12 months at WONDERS HUB",
      topPick: true,
      searchWords: "snapchat plus snap social subscription top pick",
      available: true
    },
    {
      id: "apple-itunes-codes",
      name: "Apple iTunes Codes",
      category: "Gift Cards",
      badge: "Amount on request",
      price: null,
      priceLabel: "Price on request",
      description: "Order an iTunes code, redeem it to your Apple balance, and use it for TikTok Coins or other Apple / App Store purchases. No fixed price is shown because prices can change with the exchange rate — message on WhatsApp for today's price.",
      benefit: "Top up your Apple balance for TikTok Coins and App Store purchases.",
      features: [
        "Amount and price on request",
        "Redeem the code to your Apple balance",
        "Use it for TikTok Coins or other Apple / App Store purchases",
        "Price can change with the exchange rate — ask for today's price"
      ],
      image: "assets/apple-itunes-codes.svg",
      imageAlt: "Apple iTunes Codes artwork — amount on request at WONDERS HUB",
      topPick: false,
      searchWords: "apple itunes code gift card balance tiktok coins app store redeem",
      available: true
    },
    {
      id: "custom-request",
      name: "Custom Request",
      category: "Help",
      badge: "Ask us",
      price: null,
      priceLabel: "Price on request",
      description: "Need another subscription, help with an online payment, or a tech solution? Tell us what you need on WhatsApp.",
      benefit: "Not listed? Ask us — we may still be able to help.",
      features: [
        "Help with other subscriptions",
        "Help with online payments",
        "Help with tech solutions",
        "Price confirmed on WhatsApp before you pay"
      ],
      image: "assets/custom-request.svg",
      imageAlt: "Custom Request artwork — ask WONDERS HUB for help",
      topPick: false,
      searchWords: "custom request help payment subscription tech solution other",
      available: true,
      isCustom: true
    }
  ]
};
