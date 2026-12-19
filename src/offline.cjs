// Run after build.cjs. The game must work under file: without any network requests.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const dest = path.resolve(process.argv[2] || "../../offline/Worlds");
if (dest === root || dest.startsWith(root + path.sep))
  throw Error("Choose a folder outside the published site");
fs.mkdirSync(dest, { recursive: true });
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const encode = (file) =>
  fs.readFileSync(path.join(root, file)).toString("base64");
const write = (name, value) => fs.writeFileSync(path.join(dest, name), value);
const mime = {
  hdr: "application/octet-stream",
  png: "image/png",
  webp: "image/webp",
  glb: "model/gltf-binary",
};
const files = fs.readdirSync(root);
const assets = files.filter((f) =>
  /^[A-Za-z0-9_]+\.(?:webp|glb|png|hdr)$/.test(f),
);
const pattern = new RegExp(
  "\\b(?:" + assets.map((f) => f.replace(".", "\\.")).join("|") + ")",
  "g",
);
const code = read("game.js")
  .replace(
    pattern,
    (file) => "data:" + mime[file.split(".").pop()] + ";base64," + encode(file),
  )
  .replace(/<\/script/gi, "<\\/script");
write(
  "index.html",
  read("src/shell.html")
    .replace("FONTDATA", () => encode("Cinzel.ttf"))
    .replace("GAMECODE", () => code),
);
const launcher = read("stories/index.html")
  .replaceAll("../Cinzel.ttf", "Cinzel.ttf")
  .replaceAll("../elsewhere-game-", "elsewhere-game-")
  .replace(
    '"../" + slug + "/?chapter=feature"',
    '"index.html?variant=" + (current+1) + "&chapter=feature"',
  );
if (launcher.includes("../") || !launcher.includes("index.html?variant="))
  throw Error("Unresolved launcher link");
write("Play.html", launcher);
for (const name of files
  .filter((n) => /^elsewhere-game-\d+-cover.jpg$/.test(n))
  .concat(["MODELS.md", "OFL.txt", "THREE-LICENSE.txt", "Cinzel.ttf"]))
  fs.copyFileSync(path.join(root, name), path.join(dest, name));
