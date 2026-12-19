const fs = require("node:fs");
const source = (name) => fs.readFileSync(name + ".js", "utf8");
const segment = (name, a, b) => source(name).split(a)[1].split(b)[0];
module.exports = `
const {max,PI,sin,cos}=Math, tau=2*PI, C=x=>new T.Color(x), isSoftware=false, window={},scene=new T.Scene();
function group(${segment("prototype", "function group(", "function animal(").split("function ")[0]}
function mesh(${segment("prototype", "function mesh(", "\n}")}}
function animal(${segment("prototype", "function animal(", "function miniature(")}
${source("wilds")}
const wildlife =${segment("valley", "const wildlife =", "function soul(")}
return {creature,wildlife}
`;
