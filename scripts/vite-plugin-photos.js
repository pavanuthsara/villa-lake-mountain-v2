import { createHash } from "node:crypto";
import { readdir } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const MODULE_ID = "virtual:photos";
const RESOLVED_ID = `\0${MODULE_ID}`;
const PHOTO = /\.(jpe?g|png|webp|avif)$/i;
const WIDTHS = [640, 1280, 2000];
const QUALITY = 76;

const hex = (channels) =>
  `#${[...channels].map((value) => value.toString(16).padStart(2, "0")).join("")}`;

/** Upright, at most 2000px wide, so the smaller copies are quick to make. */
const openPhoto = async (path) => {
  const { data, info } = await sharp(path)
    .autoOrient()
    .resize({ width: WIDTHS.at(-1), withoutEnlargement: true })
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const raw = { width: info.width, height: info.height, channels: info.channels };
  const average = await sharp(data, { raw }).removeAlpha().resize(1, 1, { fit: "fill" }).raw().toBuffer();
  return {
    copy: (width) => sharp(data, { raw }).resize({ width }).webp({ quality: QUALITY }).toBuffer(),
    details: { width: info.width, height: info.height, color: hex(average.subarray(0, 3)) },
  };
};

/**
 * Lets the owner upload photos straight from a phone. The build writes web-sized
 * copies of everything in public/uploads, and `virtual:photos` maps each upload
 * to its copies, dimensions and average colour. The dev server skips the copies.
 */
export default function photos() {
  let config;
  let folder;

  const describe = async (context, file) => {
    const url = `/uploads/${file}`;
    const path = join(folder, file);
    try {
      const { copy, details } = await openPhoto(path);
      if (config.command === "serve") return [url, { src: encodeURI(url), ...details }];

      const smaller = WIDTHS.filter((width) => width < details.width);
      const copies = await Promise.all(
        [...smaller, details.width].map(async (width) => {
          const source = await copy(width);
          const hash = createHash("sha256").update(source).digest("hex").slice(0, 8);
          const name = parse(file).name.replace(/[^\w-]+/g, "-");
          const fileName = `${config.build.assetsDir}/${name}-${width}-${hash}.webp`;
          context.emitFile({ type: "asset", fileName, source });
          return { width, url: config.base + fileName };
        }),
      );
      return [
        url,
        {
          src: copies[Math.min(1, copies.length - 1)].url,
          srcSet: copies.map((entry) => `${entry.url} ${entry.width}w`).join(", "),
          ...details,
        },
      ];
    } catch (error) {
      // One unreadable photo must not stop the owner's other changes from publishing
      context.warn(`Using ${file} as uploaded, because it could not be resized: ${error.message}`);
      return [url, { src: encodeURI(url) }];
    }
  };

  return {
    name: "photos",
    configResolved(resolved) {
      config = resolved;
      folder = join(resolved.publicDir, "uploads");
    },
    resolveId: (id) => (id === MODULE_ID ? RESOLVED_ID : undefined),
    async load(id) {
      if (id !== RESOLVED_ID) return;
      const queue = (await readdir(folder)).filter((file) => PHOTO.test(file));
      const entries = [];
      // Four at a time, to keep memory use low on the build server
      const worker = async () => {
        while (queue.length) entries.push(await describe(this, queue.shift()));
      };
      await Promise.all(Array.from({ length: 4 }, worker));
      return `export default ${JSON.stringify(Object.fromEntries(entries))}`;
    },
    configureServer(server) {
      const refresh = (path) => {
        const module = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (path.startsWith(folder) && module) server.reloadModule(module);
      };
      server.watcher.on("add", refresh).on("change", refresh).on("unlink", refresh);
    },
  };
}
