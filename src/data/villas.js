// The three ways to book. The home page cards, the menus, the booking form and
// the villa pages all read from here. The words and photos are in src/content,
// which the owner edits at /admin.
import upperContent from "../content/upper-villa.json";
import groundContent from "../content/ground-villa.json";
import entireContent from "../content/entire-villa.json";
import { toParagraphs } from "../lib/text";

const createVilla = (slug, content) => ({
  ...content,
  slug,
  route: `/villa/${slug}`,
  facts: [
    { label: "Guests", value: `Up to ${content.maxGuests}` },
    { label: "Bedrooms", value: String(content.bedrooms) },
    { label: "Bathrooms", value: String(content.bathrooms) },
    { label: "Outside", value: content.outside },
  ],
  descriptions: toParagraphs(content.description),
});

export const upper = createVilla("upper", upperContent);
export const ground = createVilla("ground", groundContent);
export const entire = createVilla("entire", entireContent);

export const villas = [upper, ground, entire];
