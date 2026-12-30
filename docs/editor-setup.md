# Editor setup

The owner edits the site at `/admin` with [Decap CMS](https://decapcms.org/). Each save is a commit to `main`, and Netlify then publishes the site.

## What the owner can edit

| Editor page | File |
| --- | --- |
| Main sections of the home page | `src/content/home.json` |
| Services | `src/content/services.json` |
| Guest reviews | `src/content/reviews.json` |
| Villa pages and their home page cards | `src/content/upper-villa.json`, `ground-villa.json`, `entire-villa.json` |
| Contact details and links | `src/content/contact.json` |
| Photo captions | `src/content/photo-captions.json` |

Photos are in `public/uploads`. The build makes web-sized copies of each one (`scripts/vite-plugin-photos.js`), so the owner can upload photos straight from a phone. The camera originals of the first photos are still in `src/assets`.

The layout, colours, menu and page addresses stay in the code. The fields in the editor are defined in `public/admin/config.yml`. If you rename a field there, rename it in the JSON file and the component too.

## Connect the login (once)

The login uses [Decap Turbo](https://decapcms.org/docs/turbo-getting-started/), which lets the owner sign in without a GitHub account. The free plan covers one site, one person and 100 saves a month.

1. Sign up at <https://turbo.decapcms.org/signup> with the owner's email address, because the free plan has one seat. Let the owner choose the password.
2. Connect GitHub: install the Turbo GitHub App on the account that owns the repository Netlify deploys, and select only that repository.
3. Create a site in Turbo:
   - Repository: the one Netlify deploys
   - Branch: `main`
   - Config path: `public/admin/config.yml`
   - Admin URL: `https://villalakemountain.netlify.app/admin/`
4. Copy the Site ID into `turbo_site_id` in `public/admin/config.yml`, then merge and deploy.
5. Open `/admin/`, sign in, change one word and publish. Check that the commit appears in GitHub and that the site updates.

## Netlify limits

On Netlify's credit-based free plan, each production deploy costs 15 of the 300 monthly credits, and all sites in the account pause when the credits run out. That is at most 20 saves a month, before visitor traffic. Check the plan under Billing in Netlify. The owner should make all changes to a page before pressing Publish.

## Undo a change

Revert the owner's commit in GitHub, or publish an earlier deploy from the Deploys page in Netlify.

## Try the editor on your computer

Run `npx decap-server` and `npm run dev` in two terminals, then open <http://localhost:5173/admin/index.html>. Edits change the files on your computer and need no login.
