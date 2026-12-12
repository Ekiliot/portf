export const SITE_CONFIG = {
  brandName: "ekiliot.dev",
  authorName: "Ekiliot",
  city: "Chișinău, MD",
  timeZone: "Europe/Chisinau",
  telegramUsername: "ekiliot",
  whatsappPhone: "37369123456",
  instagramUrl: "https://instagram.com/ekiliot",
  githubUrl: "https://github.com/Ekiliot",
  projects: {
    auraNails: "https://nailschisinau.vercel.app",
    roastAndGo: "https://roastgo.vercel.app",
    luxeGiftBox: "https://luxgiftbox.vercel.app",
  },
};

export function buildTelegramUrl(text?: string): string {
  const base = `https://t.me/${SITE_CONFIG.telegramUsername}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppUrl(text?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.whatsappPhone}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}
