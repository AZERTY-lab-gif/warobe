# WAROBE

Your wardrobe, in your pocket. A free web app (PWA): photograph your clothes, WAROBE cuts them out and hangs them on swipeable rails; put outfits together on a flat-lay board, plan your week, share the images.

- Everything is stored on the phone (IndexedDB). Backups are JSON files that include the photos.
- Background removal runs in the browser with [@imgly/background-removal](https://github.com/imgly/background-removal-js) (AGPL-3.0), loaded from jsDelivr; the model is downloaded once and kept by the service worker. Without a connection, a simpler cut-out is used.
- Languages: English, French, Spanish, Korean.

Because the background-removal library is AGPL-3.0, this app is also offered under the AGPL-3.0: its full source is this repository.

Deploy: Netlify, publish directory `public` (see netlify.toml). No build step, no server functions.
