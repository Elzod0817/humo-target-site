/**
 * Humo Logistics - Central Configuration
 * Barcha tashqi havolalar va marketing parametrlari
 */

export const APP_CONFIG = {
  // Google Play do'konidagi ilova havolasi:
  // Agar ilova hali chiqmagan bo'lsa "#download" yoki "" qo'yiladi.
  // Bunda tugma bosilganda avtomatik "Ilova tez kunda Google Play'ga chiqadi" xabari chiqadi.
  // Tayyor bo'lgach esa, to'g'ridan-to'g'ri haqiqiy havola (masalan "https://play.google.com/...") ochiladi.
  GOOGLE_PLAY_URL: "#download",
  
  // Telegram kanali (yangiliklar va relizlar haqida ma'lumot)
  TELEGRAM_CHANNEL_URL: "https://t.me/humologistics117",
  
  // Telegram aloqa / qo'llab-quvvatlash boti yoki admini
  TELEGRAM_SUPPORT_URL: "https://t.me/Humo_Logistics_admin",
  
  // Instagram sahifasi
  INSTAGRAM_URL: "https://www.instagram.com/humo.logistics.uz/#",

  // Aloqa telefon raqami
  SUPPORT_PHONE: "+998 71 200 00 00",
  
  // Meta Pixel ID (Facebook / Instagram Ads tracking)
  META_PIXEL_ID: "123456789012345",
  
  // Google Analytics ID
  GA_MEASUREMENT_ID: "G-XXXXXXXXXX"
};

/**
 * Google Play havolasi haqiqiy mavjudligini tekshirish yordamchisi
 */
export const isGooglePlayLive = () => {
  return (
    typeof APP_CONFIG.GOOGLE_PLAY_URL === 'string' &&
    APP_CONFIG.GOOGLE_PLAY_URL.trim() !== '' &&
    !APP_CONFIG.GOOGLE_PLAY_URL.trim().startsWith('#')
  );
};
