// Sizes and colours come from scripts/vite-plugin-photos.js
import photos from "virtual:photos";
import { captions } from "../content/photo-captions.json";

const captionByPhoto = new Map(captions.map(({ photo, caption }) => [photo, caption]));

export const captionFor = (path, fallback = "Villa Lake Mountain") =>
  captionByPhoto.get(path) || fallback;

/** `path` is what the editor stores, such as /uploads/hero-balcony.webp. */
export const getPhoto = (path) => photos[path] ?? { src: encodeURI(path) };
