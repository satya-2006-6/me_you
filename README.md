# HAPPY BIRTHDAY NANNU ❤️

A no-build, responsive seven-page birthday and love-proposal experience. It uses vanilla HTML, CSS, and JavaScript; no packages or server-side code are required.

## Run locally

1. Keep `index.html`, `styles.css`, and `script.js` together in one folder.
2. Open `index.html` in a recent browser, or serve the folder with any static file server. For example, with Python installed:

   ```sh
   python -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

The decorative memory frames can be replaced by selecting an image on page 3. Those images stay local to the current browser session and are not uploaded anywhere. The music control starts a gentle synthesized instrumental only after it is clicked.

## Deploy to Netlify

Drag the folder containing the three site files into [Netlify Drop](https://app.netlify.com/drop), or connect its Git repository in Netlify. No build command is needed; publish the folder containing `index.html`.

## Deploy to Vercel

Import the repository in Vercel, select **Other** as the framework preset, leave the build command empty, and set the output directory to `.`. Alternatively, install the Vercel CLI and run `vercel` from this folder.

## Personalize

- The default memory photo is `assets/nannu-memory.png`; select its frame to replace it with your own.
- Edit the birthday message, letter, captions, and proposal copy in `index.html` or `script.js`.
- The Google Fonts link is optional; the site includes system-serif fallbacks when offline.
