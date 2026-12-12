const fs = require("fs"),
  read = (p) => fs.readFileSync(p, "utf8");
require("esbuild").buildSync({
  stdin: {
    contents: [
      "graphics.js",
      "prototype.js",
      "ferryman.js",
      "coast.js",
      "encounters.js",
      "landscape.js",
      "isles.js",
      "living.js",
      "undersea.js",
      "scenes.js",
      "story.js",
      "wilds.js",
      "valley.js",
      "campaigns.js",
      "cinema.js",
      "voyages.js",
      "gaze.js",
      "spirit.js",
      "hearth.js",
      "branches.js",
      "playtime.js",
      "skies.js",
      "controls.js",
    ]
      .map(read)
      .join("\n"),
    resolveDir: process.cwd(),
  },
  bundle: true,
  minify: true,
  outfile: "bundle.js",
  legalComments: "inline",
});
const folder = "../";
let dir = folder;
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(dir + ".nojekyll", "");
fs.copyFileSync("bundle.js", dir + "game.js");
fs.copyFileSync("node_modules/three/LICENSE", dir + "THREE-LICENSE.txt");
for (let [i, n] of [
  "",
  "eons",
  "falling-up",
  "soulshift",
  "worlds-within",
  "afterlife",
].entries()) {
  let path = dir + (n ? n + "/" : ""),
    base = n ? "../" : "./";
  fs.mkdirSync(path, { recursive: true });
  let html = read("shell.html")
    .replace("data:font/ttf;base64,FONTDATA", base + "Cinzel.ttf")
    .replace(
      "<script>GAMECODE</script>",
      '<script src="' + base + 'game.js"></script>',
    )
    .replace(
      "<canvas>",
      (i ? '<body data-start="' + i + '">' : "<body>") + "<canvas>",
    )
    .replace(
      "Five playable worlds",
      n ? n.replaceAll("-", " ").toUpperCase() : "Five playable worlds",
    );
  let title = [
    "Elsewhere",
    "Eons",
    "Falling Up",
    "Soulshift",
    "Worlds Within Worlds",
    "Afterlife",
  ][i];
  let desc = [
    "Explore five playable experiments in your browser.",
    "Scroll through 9,000 years and recover three lost relics in a changing valley.",
    "Click a planet to fall into its gravity. Can you walk on all five worlds?",
    "Start human. Inhabit wild animals and follow your missing sister through the valley.",
    "Roll through miniature worlds, change size and rebuild the sun.",
    "Fly across the drowned coast, hear the dead and bring your brother home.",
  ][i];
  let root = "https://sathwik.com/elsewhere-play/";
  let image = root + "elsewhere-game-" + Math.max(0, i - 1) + "-cover.jpg";
  html = html
    .replace(
      "<style>",
      `<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta name="description" content="${desc}"><meta property="og:image" content="${image}"><meta property="og:url" content="${root + (n ? n + "/" : "")}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${image}"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><style>`,
    )
    .replace('game.js"', 'game.js?v=31"');
  fs.writeFileSync(path + "index.html", html);
}
