const tick = (s = 0) => {
  skip();
  for (let i = 0; i <= Math.round(s * 30); i++) {
    time += 1 / 30;
    elapsed += 1 / 30;
    update(1 / 30);
    if (film) break;
  }
};
const tap = (name) => {
  let a = tags.find(
    (t) => t.enabled && t.el.textContent.toLowerCase().includes(name),
  );
  if (!a) throw Error("lost " + name);
  a.el.onclick();
};
const tools = () => $("#tools").children;
function check(msg, cond) {
  console.log(msg, book, $("#mission").textContent);
  if (!cond) throw Error(msg);
}
start(0);
tick();
for (let i = 0; i < 12; i++) {
  tick(0.1);
  let a = tags[0].obj;
  p.x = a.position.x;
  p.z = a.position.z;
  for (let j = 0; j < 4; j++) {
    slider.value = j * 333;
    tick(2);
    if (tags[0].enabled) {
      if (i === 5) tools()[0].onclick();
      act();
      break;
    }
  }
  if (book.step !== i + 1) throw Error("time " + i);
}
tick();
act();
check("Eons", book.ending);
start(1);
tick();
for (let j = 0; j < 1300 && book.step !== 12; j++) {
  tick(0.01);
  if (btn.textContent === "Pulse") {
    if ($("#mission").textContent.includes("now")) act();
    else tick(0.06);
  } else if (btn.textContent === "Stop") tick(0.5);
  else {
    act();
    tick(0.02);
  }
}
check("Gravity", book.step === 12);
start(2);
tick();
for (let name of wildlife.slice(1, 12).concat("Human")) {
  let target = scene.children.find(
    (m) =>
      m.children.length > 12 &&
      m.children.some(
        (o) => o.material?.transparent && o.material.opacity < 0.24,
      ),
  );
  p.copy(target.position);
  tick(1);
  if (name === "Human") tools()[2].onclick();
  else tap(name.toLowerCase());
  tick(2);
  if (book.step >= 1 && book.step <= 10) {
    for (let i = 0; i < 3; i++) {
      tick(0.01);
      let trial = scene.children.find(
        (m) => m.children.length === 3 && m.children[2].children.length === 11,
      );
      p.copy(trial.position);
      if (name !== "Eagle" && name !== "Raven") act();
      for (let frame = 0; frame < 25 && book.trial === i; frame++) {
        if (name === "Eagle" && trial.position.y > p.y + 5) act();
        if (name === "Raven") act();
        tick(0.01);
      }
      if (book.trial !== i + 1)
        throw Error(
          name +
            " missed trial " +
            i +
            " " +
            book.trial +
            " " +
            $("#status").textContent,
        );
    }
  }
  p.copy(target.position);
  tick(0.1);
  act();
  tick(0.1);
  console.log(name, book.step);
}
check("Soulshift", book.step === 12);
start(3);
tick();
for (let path of [
  [1, 2, 3],
  [3, 2, 1],
  [1, 3, 2],
  [2, 3, 1],
  [4, 2, 1],
]) {
  for (let i of path) {
    while (
      !tags.find(
        (t) =>
          t.enabled &&
          t.el.textContent ===
            ["", "Rain garden", "Glass winter", "Ember city", "Star nursery"][
              i
            ],
      )
    ) {
      if (i === 4) {
        tap("rain");
        tick(1.5);
        tap("ember");
        tick(1.5);
      } else if (i === 3 && $("#meter").textContent.includes("Observatory")) {
        tap("rain");
        tick(1.5);
      } else {
        act();
        tick(0.1);
        if (btn.hidden && i !== 1 && i !== 2) throw Error("no portal");
      }
    }
    tap(["", "rain", "glass", "ember", "star nursery"][i]);
    tick(1.5);
    if (!outing) tools()[0].onclick();
    driveCity();
    tick(0.1);
  }
  while (!btn.hidden) {
    act();
    tick(0.2);
  }
  tools()[0].onclick();
  tick(0.1);
}
check("Worlds", book.step === 5);
chambersMode = true;
start(4);
tick();
for (let l = 0; l < 6; l++) {
  for (let j = 0; j < chambers[l].length - 2; j++) {
    for (let delay = 0; delay < 50; delay++) {
      tick(delay * 0.11);
      tools()[0].onclick();
      tick(3.05);
      if ($("#mission").textContent.includes("Rewind")) {
        act();
        tick(0.1);
        break;
      }
      if (delay === 49) throw Error("room " + l + " seal " + j);
    }
  }
  tick(8.7);
  tools()[0].onclick();
  tick(4.6);
  console.log(l, book.step, $("#meter").textContent);
  if (book.step !== l + 1) throw Error("gate");
  skip();
  act();
  tick();
}
