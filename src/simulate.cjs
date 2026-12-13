const fs = require("node:fs"),
  read = (f) => fs.readFileSync(f, "utf8");
let source = [
  "graphics",
  "prototype",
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
const result = require("esbuild").buildSync({
  stdin: {
    contents:
      mock +
      source +
      read("isles.test.js") +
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
      (process.argv.includes("--walk") ? read("traversal.test.js") : "") +
      "\nfeatureRequested=false;\n" +
      (process.argv.includes("--full")
        ? read("stress.test.js")
        : read("expeditions.test.js")),
    resolveDir: process.cwd(),
  },
  bundle: true,
  platform: "node",
  write: false,
});

new Function(result.outputFiles[0].text)();
