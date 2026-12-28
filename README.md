# Villa Lake Mountain Project
Design file (Figma) - https://www.figma.com/design/Ductl4dn4dSqI0TbOJen35/Villa-lake-mountain-wireframes?node-id=79-98&t=yQNYTEyAUOBfHhWk-1

### Guide for developers
1.  Clone the project
2.  Run `npm install` command in the root folder to install dependencies
3.  `npm run dev` to start the project

### Where things live
- **Villa content** (names, guest limits, details, amenities, photos): `src/data/villas.js`. All three villa pages share `src/pages/villaPages/VillaPage.jsx`.
- **Reviews, services, contact links**: the other files in `src/data`.
- **Design tokens** (colours, type, spacing, radius, shadows): `tailwind.config.js`. Buttons, links and form fields: `src/index.css`.
- **Photos**: originals stay in `src/assets`. To add one, list it in `scripts/optimize_images.py`, run `python scripts/optimize_images.py` (needs `pip install pillow`), then use `<Photo name="..." />`.

### Branch naming convention
Use following naming convention when creating branches

`<your-name>/feat/ticket-no`

If it is a bug fix use `fix` instead of `feat` (feat means feature)

eg: `pavan/feat/20` or `pavan/fix/11 `

Current Domain : <a>https://villalakemountain.netlify.app/</a>
