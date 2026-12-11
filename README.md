# VibeBuilders

Static one-page portfolio for VibeBuilders, a two-person software studio. There is no build step or dependency.

## Fill in before publishing

Edit [`public/config.js`](public/config.js): both developer details, email if available, the WhatsApp number, and The First Rule Club project details. Add desktop and mobile screenshot files under `public/assets/`, then set `desktopImage` and `mobileImage` to paths such as `assets/tfrc-desktop.png`. Set `appProject.enabled` to `true` only when the second project's name and details are ready. Add `siteUrl` and `shareImage` when the final domain and social preview image exist; `shareImage` should be a path such as `assets/share.jpg`.

If both contact details are empty, enquiry buttons remain harmless page links. WhatsApp numbers should include country code, digits only. The current config uses `917598986411` and opens WhatsApp with the requested prefilled message.

## Preview locally

From this folder, run `python -m http.server 8000 -d public` and open http://localhost:8000. A local server is recommended so image paths and browser behavior match deployment.

## Deploy to Cloudflare Pages Free

Create a Pages project, choose **Direct Upload**, and drag the `public/` folder into the upload area. The folder already contains `index.html` at its root. No build command or output directory is needed for this static site. For a Git-connected project, use `public` as the output directory and leave the build command empty.
