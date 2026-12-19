{
  const verify = (v, i, label) => {
    if (!v) throw Error(names[i] + " " + label);
  };
  for (let i = 0; i < 5; i++) {
    startSaga(i, true);
    book.sentinel = "protected";
    save();
    enterVoyage();
    tick(0.23);
    verify(activeVoyage(), i, "did not open");
    const first = book;
    enterVoyage();
    verify(first === book, i, "duplicate opening");
    save();
    startSaga(i);
    verify(activeVoyage() && book.sentinel === "protected", i, "resume");
    const labels = [
      "Return to charter",
      "Return to port",
      "Return to valley",
      "Back to Lio",
      "Pause rescue",
    ];
    const exit = tools().find((el) => el.textContent === labels[i]);
    verify(exit && !exit.hidden, i, "missing exit");
    exit.onclick();
    tick(0.23);
    verify(!activeVoyage(), i, "could not suspend");
    enterVoyage();
    tick(0.23);
    verify(
      activeVoyage() && book.sentinel === "protected",
      i,
      "lost suspended chapter",
    );
    console.log(names[i] + " entered, reloaded, suspended and resumed");
  }
}
