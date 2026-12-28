import manifest from "../assets/optimized/manifest.json";

// Files and manifest are both written by scripts/optimize_images.py
const files = import.meta.glob("../assets/optimized/*.webp", {
  eager: true,
  import: "default",
});

const urlFor = (name, width) => files[`../assets/optimized/${name}-${width}.webp`];

export const getPhoto = (name) => {
  const entry = manifest[name];
  if (!entry) throw new Error(`Unknown photo "${name}"`);
  const { widths, width, height, color } = entry;
  return {
    src: urlFor(name, widths[Math.min(1, widths.length - 1)]),
    srcSet: widths.map((w) => `${urlFor(name, w)} ${w}w`).join(", "),
    width,
    height,
    color,
  };
};
