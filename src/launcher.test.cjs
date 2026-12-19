const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const saved = [
  { kingdom: { manifest: { active: true, votes: [1, 0], home: [3] } } },
  { fleetSaga: { rain: { active: true, routes: [0] } } },
  { antlers: { active: true, choices: [1, 1, 0] } },
  { citySaga: { railway: { active: true, votes: [1, 1, 1, 0] } } },
  { tides: { wind: { active: true, rescued: [{}, {}] } } },
];
const slug = ["eons", "falling-up", "soulshift", "worlds-within", "afterlife"];
const counts = ["11 of 40", "1 of 6", "3 of 6", "4 of 6", "2 of 8"];
for (const file of ["../stories/index.html", ...process.argv.slice(2)]) {
  const offline = file !== "../stories/index.html";
  const html = fs.readFileSync(file, "utf8");
  const el = {};
  function element() {
    return {
      children: [],
      firstChild: {},
      classList: { toggle() {} },
      focus() {},
      append(x) {
        this.children.push(x);
      },
      setAttribute() {},
      cloneNode() {
        return element();
      },
    };
  }
  const storage = {};
  const sandbox = {
    window: { addEventListener() {} },
    Image: element,
    history: { replaceState() {} },
    localStorage: {
      getItem(key) {
        return storage[key] || null;
      },
    },
    location: { hash: "" },
    document: {
      createElement: element,
      addEventListener() {},
      querySelector(s) {
        return (el[s] ??= element());
      },
    },
  };
  vm.runInNewContext(html.split("<script>")[1].split("</script>")[0], sandbox);
  slug.forEach((name, i) => {
    const key = "elsewhere.saga.1." + i;
    const base = offline
      ? "index.html?variant=" + (i + 1) + "&chapter="
      : "../" + name + "/?chapter=";
    el.nav.children[i].onclick();
    assert.equal(el["#voyage"].href, base + "voyage");
    const title = el["#voyage"].textContent;
    storage[key] = JSON.stringify(saved[i]);
    el.nav.children[i].onclick();
    assert.equal(el["h2"].textContent, title);
    assert.ok(el["p"].textContent.startsWith(counts[i]));
    assert.equal(el["#voyage"].textContent, "Resume " + title);
    storage[key] = JSON.stringify(saved[i], (k, v) =>
      k === "active" ? false : v,
    ).replace('"active":false', '"active":false,"ending":"done"');
    el.nav.children[i].onclick();
    assert.equal(el["#voyage"].href, base + "saga");
  });
  console.log(
    "Five fresh, in-progress and complete campaign links passed",
    file,
  );
}
