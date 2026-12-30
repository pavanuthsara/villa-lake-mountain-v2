import contact from "../content/contact.json";

export const SITE_NAME = "Villa Lake Mountain";
export const EMAIL = contact.email;
export const WHATSAPP_NUMBER = contact.whatsapp.replace(/\D/g, ""); // wa.me takes digits only
export const ADDRESS = contact.address;

export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=villa+lake+mountain&ie=UTF-8#lrd=0x3ae16b5d99461a91:0x5013b5883573575c,1,,,,";

export const channels = {
  whatsapp: { name: "WhatsApp", url: `https://wa.me/${WHATSAPP_NUMBER}` },
  telegram: { name: "Telegram", url: contact.telegram },
  instagram: { name: "Instagram", url: contact.instagram },
  facebook: { name: "Facebook", url: contact.facebook },
  airbnb: { name: "Airbnb", url: contact.airbnb },
  booking: { name: "Booking.com", url: contact.booking },
};

// Sections of the home page. The ids are public: people link to /#villas.
export const sections = [
  { id: "services", label: "Services" },
  { id: "location", label: "Location" },
  { id: "reviews", label: "Reviews" },
];
