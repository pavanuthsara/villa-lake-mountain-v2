# Villa Lake Mountain Project
Design file (Figma) - https://www.figma.com/design/Ductl4dn4dSqI0TbOJen35/Villa-lake-mountain-wireframes?node-id=79-98&t=yQNYTEyAUOBfHhWk-1

### Guide for developers
1.  Clone the project
2.  Run `npm install` command in the root folder to install dependencies
3.  `npm run dev` to start the project

### Where things live
- **Words and photos**: `src/content` and `public/uploads`. The owner edits these at `/admin`. See [editor setup](docs/editor-setup.md) and the [owner guide](docs/owner-guide.md).
- **Villa pages**: all three share `src/pages/villaPages/VillaPage.jsx`, with data from `src/data/villas.js`.
- **Design tokens** (colours, type, spacing, radius, shadows): `tailwind.config.js`. Buttons, links and form fields: `src/index.css`.
- **Photos**: add the file to `public/uploads`, then use `<Photo src="/uploads/name.webp" />`. The build makes the smaller copies.

### Branch naming convention
Use following naming convention when creating branches

`<your-name>/feat/ticket-no`

If it is a bug fix use `fix` instead of `feat` (feat means feature)

eg: `pavan/feat/20` or `pavan/fix/11 `

Current Domain : <a>https://villalakemountain.netlify.app/</a>
