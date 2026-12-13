let simulatedFrames = 0;
const tick = (s = 0) => {
  skip();
  for (let i = 0; i <= Math.round(s * 30); i++) {
    simulatedFrames++;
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
function startSaga(i, fresh = false) {
  expedition = 0;
  skyChapter = chambersMode = encore = false;
  sagaRequested = featureRequested = true;
  if (fresh) delete store[sagaKey(i)];
  start(i);
  tick();
  if (modelKey !== sagaKey(i)) throw Error("Saga save collision " + i);
}

function reportRoute(label) {
  console.log(
    "Simulated movement and interaction time",
    label,
    Math.round(simulatedFrames / 30),
    "seconds, skips films and reading",
  );
  simulatedFrames = 0;
}
function startLesson(i, fresh = false) {
  expedition = 0;
  skyChapter = chambersMode = encore = bossRequested = false;
  lessonRequested = sagaRequested = featureRequested = true;
  if (fresh) {
    delete store[lessonKey(i)];
    delete store[sagaKey(i)];
  }
  start(i);
  tick();
  if (!learning || modelKey !== lessonKey(i))
    throw Error("Lesson save collision " + i);
}
