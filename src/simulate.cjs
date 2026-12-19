const fs = require("node:fs"),
  read = (f) => fs.readFileSync(f, "utf8");
let source = [
  "graphics",
  "prototype",
  "collision",
  "riverVista",
  "riverMotor",
  "bellTower",
  "riverPilot",
  "tidePort",
  "rescueSkiff",
  "floodline",
  "ferryman",
  "coast",
  "encounters",
  "landscape",
  "isles",
  "living",
  "undersea",
  "scenes",
  "story",
  "wilds",
  "valley",
  "campaigns",
  "cinema",
  "voyages",
  "gaze",
  "spirit",
  "hearth",
  "branches",
  "playtime",
  "skies",
  "hero",
  "horizon",
  "materials",
  "shafts",
  "district",
  "orbitart",
  "reflections",
  "bounce",
  "ambience",
  "woodland",
  "collection",
  "vista",
  "feature",
  "lineage",
  "dilation",
  "convoy",
  "nested",
  "seven",
  "saga",
  "kingdom",
  "fleet",
  "crownbeast",
  "packs",
  "citysaga",
  "tides",
  "orchard",
  "slingshot",
  "wildheart",
  "clockwork",
  "lanternsea",
  "circuit",
  "controls",
]
  .map((x) => read(x + ".js"))
  .join("\n");
source = source.slice(
  0,
  source.lastIndexOf("expedition=Number(") > 0
    ? source.lastIndexOf("expedition=Number(")
    : source.lastIndexOf("expedition = Number("),
);
source = source.replace(
  /new T\.WebGLRenderer\([^)]*\)/,
  "{shadowMap:{},setPixelRatio(){},setSize(){}}",
);

const mock = `
var innerWidth=1200,innerHeight=720,devicePixelRatio=1,onresize,onkeydown,onkeyup,onblur,onwheel
let list={},store={}
function mockEl(){return {children:[],style:{},classList:{toggle(){},remove(){},add(){}},append(el){this.children.push(el)},replaceChildren(){this.children=[]}}}
let document={body:mockEl(),querySelector(q){return list[q]??=mockEl()},querySelectorAll(){return []},createElement:mockEl}
let localStorage={getItem(k){return store[k]},setItem(k,v){store[k]=v}}
`;
const endurance = process.argv.indexOf("--endurance");
function enduranceSuite() {
  const i = Number(process.argv[endurance + 1]),
    hours = Number(process.argv[endurance + 2] || 24);
  if (
    !Number.isInteger(i) ||
    i < 0 ||
    i > 4 ||
    !Number.isInteger(hours) ||
    hours < 1
  )
    throw Error("Usage: node simulate.cjs --endurance GAME_INDEX HOURS");
  return (
    `const enduranceGame=${i},enduranceHours=${hours};` +
    read("endurance.test.js")
  );
}
const result = require("esbuild").buildSync({
  stdin: {
    contents:
      mock +
      source +
      read("simulation-helpers.js") +
      (endurance !== -1
        ? enduranceSuite()
        : process.argv.includes("--courier") ? read("courier.test.js")
        : process.argv.includes("--hour") ? read("borrowedHour.test.js")
        : process.argv.includes("--rain") ? read("rain.test.js")
        : process.argv.includes("--voyage") ? read("voyage.test.js")
        : process.argv.includes("--packDepth") ? read("packDepth.test.js")
        : process.argv.includes("--riverDepth") ? read("riverDepth.test.js")
        : process.argv.includes("--cityDepth") ? read("cityDepth.test.js")
        : process.argv.includes("--fleetDepth") ? read("fleetDepth.test.js") + read("solarSail.test.js")
        : process.argv.includes("--tideDepth") ? read("tideDepth.test.js")
        : process.argv.includes("--circuit") ? read("circuit.test.js")
        : process.argv.includes("--time") ? read("playtime.test.js")
        : process.argv.includes("--orchard") ? read("orchard.test.js")
        : process.argv.includes("--slingshot") ? read("slingshot.test.js")
        : process.argv.includes("--wildheart") ? read("wildheart.test.js")
        : process.argv.includes("--clockwork") ? read("clockwork.test.js")
        : process.argv.includes("--lanternsea") ? read("lanternsea.test.js")
        : process.argv.includes("--motor") ? read("riverMotor.test.js")
        : process.argv.includes("--flood") ? read("floodline.test.js")
        : process.argv.includes("--bell") ? read("bellTower.test.js")
        : process.argv.includes("--collision") ? read("collision.test.js")
        : process.argv.includes("--boss")
          ? read("clash.test.js") + read("lesson.test.js")
          : process.argv.includes("--night")
            ? read("citysaga.test.js")
            : process.argv.includes("--migration")
              ? read("migration.test.js")
              : process.argv.includes("--routes")
                ? read("kingdom.test.js") +
                  read("fleet.test.js") +
                  read("packs.test.js") +
                  read("migration.test.js") +
                  read("citysaga.test.js") +
                  read("tides.test.js")
                : read("isles.test.js") +
                  read("progression.test.js") +
                  read("branches.test.js") +
                  read("skies.test.js") +
                  read("scenes.test.js") +
                  read("coast.test.js") +
                  read("encounters.test.js") +
                  read("living.test.js") +
                  read("undersea.test.js") +
                  read("discovery.test.js") +
                  read("graphics.test.js") +
                  read("feature.test.js") +
                  read("lineage.test.js") +
                  read("dilation.test.js") +
                  read("convoy.test.js") +
                  read("nested.test.js") +
                  read("seven.test.js") +
                  `for(let i=0;i<5;i++)if(records(i).length!==endings[i].length)throw Error("Missing ending "+i+JSON.stringify(records(i)));
  console.log("24 endings saved across 5 chapters");` +
                  (process.argv.includes("--walk")
                    ? read("traversal.test.js")
                    : "") +
                  read("saga.test.js") +
                  read("clash.test.js") +
                  read("lesson.test.js") +
                  read("kingdom.test.js") +
                  read("fleet.test.js") +
                  read("packs.test.js") +
                  read("migration.test.js") +
                  read("citysaga.test.js") +
                  read("tides.test.js") +
                  "\nsagaRequested=false;\nfeatureRequested=false;\n" +
                  (process.argv.includes("--full")
                    ? read("stress.test.js")
                    : read("expeditions.test.js"))),
    resolveDir: process.cwd(),
  },
  bundle: true,
  platform: "node",
  write: false,
});

new Function(result.outputFiles[0].text)();
