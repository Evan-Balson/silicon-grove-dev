# Silicon Grove · Evan Balson

## GitHub Pages

1. Extract the ZIP. Put its contents at the root of your publishing branch, with index.html and rooms.html side by side. Include the assets, css, js and projects directories and the hidden .nojekyll file.
2. In the repository, open Settings → Pages. Select Deploy from a branch, choose the branch and /(root), then save.
3. Open the published URL shown by GitHub. Use the exact filename case when replacing assets.

The site uses relative paths. No build or package installation is required.

## Local preview

Extract the entire ZIP first. Double-click index.html in the extracted folder. Keep the other files and folders beside it. No server is needed for a normal local preview. External links and online video embeds still require internet access.

When opened from disk, js/local.js provides embedded copies of the two island backgrounds, the icon atlas and the rooms.html shell. If you change those specific files, update the corresponding local copies too. GitHub Pages uses the original files directly. All other assets and project scripts are shared.

For an optional server preview, run python3 -m http.server 8000 --bind 127.0.0.1 in the folder and open http://127.0.0.1:8000/.

## Editing

- projects/profile.js contains the journal, skills, experience and contact sections.
- projects/hpc.js contains the HPC projects, societyURL and societyPhotos. Replace each photo slot with an object such as {src:"assets/rooms/society-01.webp", alt:"Members at a workshop"} and add the image file.
- projects/architecture.js and projects/machine-learning.js contain the project write-ups and media references.
- projects/links.js contains the repository and publication links. The pending publication links and society URL still use #.
- js/world.js controls the map, routes and Embedded Systems construction notice. js/welcome.js controls the greeting. js/characters.js contains sprite references.
- js/rooms.js contains room layouts and interactions. js/room-assets.js maps room artwork. css/world.css and css/rooms.css contain the styles.
- Embedded Systems remains under construction. The earlier interior code is still present. All files in a published static site are publicly readable, including hidden content.

Test room navigation, the return flag, mobile layout and external embeds in the published site. LinkedIn may restrict embedded playback.
