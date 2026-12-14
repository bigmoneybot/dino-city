# dino.city

A cute, animated side-scrolling town where every resident is a dinosaur. Wander the street, click a dinosaur, and learn real facts about its species. Collect all seven in the Field Guide.

Residents: Triceratops, Tyrannosaurus rex, Velociraptor, Stegosaurus, Parasaurolophus, Brachiosaurus, Spinosaurus.

## Run locally

No build step. Serve the folder with any static server:

    python3 -m http.server 8000

Then open http://localhost:8000.

## Structure

- `index.html`, `style.css` - page, HUD, fact card, field guide
- `js/art.js` - the dinosaurs, drawn as inline SVG
- `js/scene.js` - buildings, props and parallax backdrops (inline SVG)
- `js/data.js` - dinosaur facts, with source links for each
- `js/audio.js` - procedural music and sound effects (Web Audio, no audio files)
- `js/main.js` - camera, input, fact card, field guide, mini-map

Facts were checked against museum and journal sources, which are linked on each dinosaur's card.
