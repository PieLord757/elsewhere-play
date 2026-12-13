// A replay may uncover different dialogue without replacing the first reward.
{
  for (let i = 0; i < 5; i++) {
    startSaga(i, true);
    book.checkpoint = "previous progress";
    save();
    $("#lesson").onclick();
    tick();
    if (!learning || !activeCue?.instruction || $("#mentorCue").hidden)
      throw Error("Missing coaching " + i);
    const buttons = $("#lessonPad").children;
    const thrust = buttons.find((b) => b.textContent === "W");
    thrust.setPointerCapture = () => {};
    const pointer = { pointerId: 7, preventDefault() {} };
    thrust.onpointerdown(pointer);
    if (!keys.KeyW) throw Error("Missing thrust");
    thrust.onpointercancel(pointer);
    if (keys.KeyW) throw Error("Stuck thrust");
    book.resumeTest = true;
    save();
    restartCurrent();
    tick();
    if (!learning || !book.resumeTest) throw Error("Lesson reset lost state");
    $("#bypass").onclick();
    tick();
    if (
      learning ||
      book.checkpoint !== "previous progress" ||
      book.origin ||
      !$("#mentorCue").hidden
    )
      throw Error("Skip collision " + i);
    startLesson(i);
    if (!book.resumeTest) throw Error("Lesson lost on skip");
    finishLesson("Test", "First result", "first");
    tick();
    if (!book.origin || !sagaLog().includes("First result"))
      throw Error("Missing first result");
    startLesson(i);
    if (book.resumeTest) throw Error("Replay reused completed prologue");
    finishLesson("Test", "Next result", "other");
    tick();
    if (
      book.origin.choice !== "first" ||
      book.checkpoint !== "previous progress" ||
      !sagaLog().includes("Next result")
    )
      throw Error("Replay replaced reward");
    delete store[lessonKey(i)];
    delete store[sagaKey(i)];
  }
  console.log(
    "Five lessons passed touch cancellation, skip, resume, protected rewards and replay",
  );
}
