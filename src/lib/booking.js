import { WHATSAPP_NUMBER } from "../data/site";

export const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const formatDate = (isoDate) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/** Dates and guests are optional; without them this is the plain booking request. */
export const bookingMessage = (villaName, { checkIn, checkOut, guests } = {}) => {
  const parts = [`Hello, I would like to book the ${villaName}.`];
  if (checkIn) parts.push(`Check-in: ${formatDate(checkIn)}.`);
  if (checkOut) parts.push(`Check-out: ${formatDate(checkOut)}.`);
  if (guests) parts.push(`Guests: ${guests}.`);
  return parts.join(" ");
};

export const bookingUrl = (villaName, details) =>
  whatsappUrl(bookingMessage(villaName, details));

/** YYYY-MM-DD in the visitor's own time zone, as date inputs expect. */
export const toIsoDate = (date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

export const nextDay = (isoDate) => {
  const date = new Date(`${isoDate}T00:00:00`);
  date.setDate(date.getDate() + 1);
  return toIsoDate(date);
};
