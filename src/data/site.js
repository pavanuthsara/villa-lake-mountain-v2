export const SITE_NAME = "Villa Lake Mountain";
export const EMAIL = "villalakemountain@gmail.com";
export const WHATSAPP_NUMBER = "917709589459";

export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=villa+lake+mountain&ie=UTF-8#lrd=0x3ae16b5d99461a91:0x5013b5883573575c,1,,,,";

export const channels = {
  whatsapp: { name: "WhatsApp", url: `https://wa.me/${WHATSAPP_NUMBER}` },
  telegram: { name: "Telegram", url: "https://t.me/Villalakemountain" },
  instagram: { name: "Instagram", url: "https://www.instagram.com/villalakemountain/" },
  facebook: { name: "Facebook", url: "https://www.facebook.com/villalakemountain/" },
  airbnb: { name: "Airbnb", url: "https://www.airbnb.co.uk/rooms/1677953261025277903" },
  booking: { name: "Booking.com", url: "https://www.booking.com/hotel/lk/villa-lake-mountain.en-gb.html" },
};

// Sections of the home page. The ids are public: people link to /#villas.
export const sections = [
  { id: "services", label: "Services" },
  { id: "location", label: "Location" },
  { id: "reviews", label: "Reviews" },
];
