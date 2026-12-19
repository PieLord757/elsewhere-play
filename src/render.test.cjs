// Exercise the published HTML and minified bundle with a clean Chrome profile.
// Run from src after build.cjs. Optionally pass the self-contained HTML file.
const fs = require("node:fs"),
  http = require("node:http"),
  os = require("node:os"),
  path = require("node:path"),
  { spawn } = require("node:child_process");
const features = process.env.CHAPTERS;
const offline = process.argv[2],
  routes = ["eons", "falling-up", "soulshift", "worlds-within", "afterlife"];
if (features === "bell" || features === "flood") routes.length = 1;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "elsewhere-render-"));
let child,
  index = 0,
  done = false;
function finish(code) {
  if (done) return;
  done = true;
  clearTimeout(timeout);
  server.close();
  child?.kill();
  setTimeout(() => {
    fs.rmSync(profile, { force: true, recursive: true, maxRetries: 5 });
    process.exit(code);
  }, 900);
}
function probe(stress) {
  // Replay a short shader and asset warmup at 8 fps on a fast GPU.
  if (stress) {
    const raf = window.requestAnimationFrame.bind(window);
    let first,
      count = 0,
      last;
    window.requestAnimationFrame = (cb) =>
      raf((t) => {
        if (last !== t) {
          count++;
          last = t;
        }
        first ??= t;
        cb(first + Math.min(18, count) * 125 + Math.max(0, count - 18) * 16.67);
      });
  }
  const report = (msg) =>
    fetch("/result", { method: "POST", body: String(msg) }).then(
      async (response) => {
        const next = await response.text();
        if (next) location.replace(next);
      },
    );
  window.addEventListener("error", (e) =>
    report(e.message || "Resource failed"),
  );
  window.addEventListener("unhandledrejection", (e) => report(e.reason));
  console.error = (...args) => report(args.join(" ").slice(0, 600));
  const models = new Set();
  let lit = false;
  document.addEventListener("probeready", () => (lit = true), true);
  document.addEventListener("modelready", (e) => models.add(e.detail), true);
  const images = [];
  // Three.js creates images with createElementNS. Material sheets use new Image.
  const proto = HTMLImageElement.prototype,
    source = Object.getOwnPropertyDescriptor(proto, "src");
  Object.defineProperty(proto, "src", {
    ...source,
    set(url) {
      images.push(this);
      source.set.call(this, url);
    },
  });
  window.addEventListener("load", function ready() {
    const cover = document.getElementById("landing");
    if (cover && cover.style.opacity !== "0") {
      if (performance.now() > 12000)
        return report("Opening stuck on " + cover.innerText);
      return setTimeout(ready, 30);
    }

    if (stress) {
      const canvas = document.querySelector("canvas"),
        initial = canvas.width;
      document.querySelector("#skip").click();
      let n = 0;
      return requestAnimationFrame(function observe() {
        if (++n < 30) return requestAnimationFrame(observe);
        if (canvas.width !== initial)
          return report(
            "Opening resolution dropped " + initial + " to " + canvas.width,
          );
        const button = document.querySelector("#quality");
        const fresh = location.pathname === "/eons/";
        if (button.textContent !== (fresh ? "Graphics auto" : "Graphics high"))
          return report("Unexpected initial quality");
        if (fresh) button.click();
        if (
          button.textContent !== "Graphics high" ||
          localStorage.getItem("elsewhere.graphics") !== "1"
        )
          return report("High preset unavailable");
        button.click();
        if (canvas.width >= initial) return report("Light preset failed");
        button.click();
        if (canvas.width !== initial) return report("Detail did not recover");
        button.click();
        report("ok");
      });
    }
    const chapter = new URLSearchParams(location.search).get("chapter");
    if (
      chapter &&
      chapter !== "boss" &&
      !document.body.classList.contains("movie")
    )
      return report("Missing chapter opening");
    document.querySelector("#skip").click();
    let frames = 0;
    function check() {
      if (++frames < 12) return requestAnimationFrame(check);
      const expected = [
        3,
        2,
        3,
        ["encore", "voyage"].includes(chapter) ? 0 : 1,
        4,
      ][
        Number(
          document.body.dataset.start ||
            new URLSearchParams(location.search).get("variant"),
        ) - 1
      ];
      if (chapter) {
        if (
          document.querySelector("#feature").textContent !== "Original story" ||
          !document.querySelector("#mission").textContent.trim()
        )
          return report("No chapter objective");
      }
      if (chapter === "voyage") {
        const i =
          Number(
            document.body.dataset.start ||
              new URLSearchParams(location.search).get("variant"),
          ) - 1;
        const book = JSON.parse(localStorage.getItem("elsewhere.saga.1." + i));
        if (
          ![
            book?.kingdom?.manifest,
            book?.fleetSaga?.rain,
            book?.antlers,
            book?.citySaga?.railway,
            book?.tides?.wind,
          ][i]?.active
        )
          return report("Journey did not save its opening");
      }
      if (chapter === "boss" && document.querySelector("#encounter").hidden) {
        if (document.body.classList.contains("movie"))
          document.querySelector("#skip").click();
        if (frames < 90) return requestAnimationFrame(check);
        return report(
          "No boss in encounter " +
            document.querySelector("#mission").textContent,
        );
      }
      if (models.size !== expected) {
        if (frames < 250) return requestAnimationFrame(check);
        return report(
          "Expected " + expected + " models but loaded " + models.size,
        );
      }
      if (!lit) {
        if (frames < 330) return requestAnimationFrame(check);
        return report("Missing environment lighting");
      }
      const canvas = document.querySelector("canvas"),
        gl = canvas.getContext("webgl2");
      if (!gl || gl.isContextLost() || gl.getError() !== gl.NO_ERROR)
        return report("WebGL failed");
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.drawImage(canvas, 0, 0, 32, 18);
      const rgb = ctx.getImageData(0, 0, 32, 18).data;
      if (new Set(rgb.filter((_, i) => i % 4 === 0)).size < 12)
        return report("Blank canvas");
      const sheets = images.filter((i) =>
        /\.webp$|^data:image\/webp/.test(i.src),
      );
      if (
        !sheets.some((i) => i.naturalWidth === i.naturalHeight) ||
        (location.pathname !== "/falling-up/" &&
          !sheets.some((i) => i.naturalWidth === 3 * i.naturalHeight)) ||
        sheets.some((i) => !i.naturalWidth || !i.naturalHeight)
      )
        return report("Missing detail textures. Check hardware acceleration.");
      if (location.pathname === "/eons/") {
        const slider = document.querySelector('input[type="range"]');
        const controls = document.querySelectorAll("#epochs button");
        if (
          slider.getClientRects().length ||
          (chapter !== "flood" && controls.length !== 5)
        )
          return report("Wrong era controls");
        const previous = slider.value;
        window.dispatchEvent(new WheelEvent("wheel", { deltaY: 620 }));
        if (previous !== slider.value) return report("Wheel changed the era");
        if (
          chapter === "flood" &&
          !document.querySelector("#meter").textContent.includes("Hull")
        )
          return report("Missing skiff controls");
        if (chapter === "bell") {
          if (document.querySelector("#action").textContent !== "Jump")
            return report("Tower missing");
          controls[2].click();
          if (slider.value !== "666") return report("Cannot select Wildwood");
          window.dispatchEvent(
            new KeyboardEvent("keydown", { code: "KeyQ", key: "q" }),
          );
          window.dispatchEvent(
            new KeyboardEvent("keyup", { code: "KeyQ", key: "q" }),
          );
          if (slider.value !== "0") return report("Cannot return to Dune sea");
        }
      }
      if (chapter === "learn") {
        for (const id of ["#speaker", "#speech", "#practice", "#bypass"]) {
          const el = document.querySelector(id),
            r = el.getBoundingClientRect();
          if (
            !el.textContent.trim() ||
            !r.height ||
            r.bottom > innerHeight + 1 ||
            r.left < 0 ||
            r.right > innerWidth + 1
          )
            return report(
              "Missing tutorial cue " +
                id +
                JSON.stringify([
                  el.textContent,
                  r,
                  document.body.className,
                  document.querySelector("#mentorCue").hidden,
                ]),
            );
        }
        document.querySelector("#journal").click();
        if (!document.querySelector("#branches").hidden)
          return report("Campaign saves exposed");
        document.querySelector("#close").click();
        document.querySelector("#bypass").click();
        if (
          document.body.classList.contains("learning") ||
          !document.querySelector("#bypass").hidden
        )
          return report("Skip failed");
      } else if (chapter === "circuit") {
        document.querySelector("#journal").click();
        if (
          !document.querySelector("#branches").hidden ||
          !document
            .querySelector("#entries")
            .textContent.includes("Five Trials")
        )
          return report("Trial journal or save isolation failed");
      } else if (chapter) {
        document.querySelector("#journal").click();
        if (
          document.querySelector("#branches").hidden ||
          !document
            .querySelector("#entries")
            .textContent.includes(
              ["saga", "boss", "bell", "flood", "frontier", "voyage"].includes(
                chapter,
              )
                ? "Campaign record"
                : "Endings found",
            )
        )
          return report("Incomplete journal");
        document.querySelector("#fork").click();
        if (
          document.querySelector("#fork").textContent !==
          "Switch to other timeline"
        )
          return report("Could not branch");
      }
      report("ok");
    }
    requestAnimationFrame(check);
  });
}
const timeout = setTimeout(() => finish(1), 150000);
function target() {
  return (
    "/" +
    routes[index] +
    "/?variant=" +
    (index + 1) +
    (features === "voyage"
      ? "&chapter=voyage"
      : features === "circuit"
        ? "&chapter=circuit"
        : features === "frontier"
          ? "&chapter=frontier"
          : features === "flood"
            ? "&chapter=flood"
            : features === "bell"
              ? "&chapter=bell"
              : features === "learn"
                ? "&chapter=learn"
                : features === "boss"
                  ? "&chapter=boss"
                  : features === "saga"
                    ? "&chapter=saga"
                    : features === "encore"
                      ? "&chapter=encore"
                      : features
                        ? "&chapter=feature"
                        : "")
  );
}
const server = http.createServer((req, res) => {
  const file = req.url.split("?")[0];
  if (file === "/result") {
    let msg = "";
    req
      .on("data", (data) => (msg += data))
      .on("end", () => {
        console.log(routes[index], msg);
        if (msg !== "ok") {
          res.end();
          finish(1);
          return;
        }
        index++;
        res.end(index === routes.length ? "" : target());
        if (index === routes.length) finish(0);
      });
    return;
  }
  if (file === "/" + routes[index] + "/") {
    const html = fs.readFileSync(offline || ".." + file + "index.html", "utf8");
    res.setHeader("Content-Type", "text/html");
    res.end(
      html.replace(
        "<canvas>",
        () =>
          "<script>(" +
          probe +
          ")(" +
          !!process.env.COLD +
          ")</script><canvas>",
      ),
    );
    return;
  }
  if (
    !offline &&
    [
      "/game.js",
      ...fs
        .readdirSync("..")
        .filter((f) => f.endsWith("-cover.jpg"))
        .map((f) => "/" + f),
      "/alpine.webp",
      "/harbor.hdr",
      "/cloud.hdr",
      "/statue.glb",
      "/gauge.glb",
      "/meteor.glb",
      "/cask.glb",
      "/fern.glb",
      "/mossrock.glb",
      "/amphora.glb",
      "/cliff.glb",
      "/sedge.glb",
      ...fs
        .readdirSync("..")
        .filter((name) => /^scan_\w+\.webp$/.test(name))
        .map((name) => "/" + name),
      "/earth.webp",
      "/masonry.webp",
      "/Cinzel.ttf",
      "/firmament.png",
    ].includes(file)
  ) {
    if (file.endsWith(".js"))
      res.setHeader("Content-Type", "application/javascript");
    if (process.env.COLD && file.endsWith(".hdr"))
      return setTimeout(
        () => res.end(fs.readFileSync(".." + file)),
        process.env.COLD === "stall" ? 9000 : 800,
      );
    res.end(fs.readFileSync(".." + file));
    return;
  }
  res.writeHead(404);
  res.end();
});
server.listen(0, "127.0.0.1", () => {
  const chrome =
    process.env.CHROME_BIN ||
    (process.platform === "darwin"
      ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
      : "google-chrome");
  child = spawn(
    chrome,
    [
      "--headless",
      "--no-first-run",
      "--enable-gpu",
      "--user-data-dir=" + profile,
      "--window-size=1024,680",
      "http://127.0.0.1:" + server.address().port + target(),
    ],
    { stdio: "ignore" },
  );
  child.on("error", (e) => {
    console.error(e);
    finish(1);
  });
  child.on("exit", () => finish(1));
});
