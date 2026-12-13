export function setupOpening() {
  const replay = document.querySelector<HTMLButtonElement>("#replay")!;
  const duration = document.querySelector<HTMLSelectElement>(".motion select")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const stage = document.querySelector<HTMLElement>(".book")!;
  const frames = stage.querySelector<HTMLElement>(".frames")!;
  const title = stage.querySelector<HTMLElement>("h1")!;
  const word = stage.querySelector<HTMLElement>(".word")!;
  const sheet = document.createElement("div");
  sheet.style.cssText =
    "position:absolute;background:#242521;pointer-events:none;opacity:0";
  stage.prepend(sheet);
  let animations: Animation[] = [];
  function stop() {
    animations.forEach((a) => a.cancel());
    animations = [];
  }
  function play() {
    stop();
    if (reduced.matches) return;
    const bounds = stage.getBoundingClientRect();
    const photo = frames.getBoundingClientRect();
    const label = word.getBoundingClientRect();
    const size = Math.min(
      bounds.width * 0.72,
      innerHeight * 0.47,
      photo.width * 0.85,
    );
    const x = bounds.width / 2,
      y = Math.min(bounds.height, innerHeight - bounds.top) / 2;
    const move = (rect: DOMRect, scale: number, dy: number) =>
      "translate(" +
      (bounds.left + x - rect.left - rect.width / 2) +
      "px," +
      (bounds.top + y + dy - rect.top - rect.height / 2) +
      "px) scale(" +
      scale +
      ")";
    const timing = {
      duration: Number(duration.value),
      easing: "cubic-bezier(.45,0,.17,1)",
    };
    function animate(el: Element, keyframes: Keyframe[]) {
      animations.push(el.animate(keyframes, timing));
    }
    Object.assign(sheet.style, {
      width: size + "px",
      height: size * 1.4 + "px",
      left: x - size / 2 + "px",
      top: y - size * 0.7 + "px",
    });
    animate(sheet, [
      { opacity: 1 },
      { opacity: 1, offset: 0.22 },
      { opacity: 0, transform: "scaleX(1.12)", offset: 0.67 },
      { opacity: 0 },
    ]);
    const start = {
      transform: move(photo, (size * 0.64) / photo.width, size * 0.06),
    };
    animate(frames, [start, { ...start, offset: 0.18 }, { transform: "none" }]);
    const mark = {
      transform: move(label, (size * 0.62) / label.width, -size * 0.5),
      color: "#f7f6f1",
    };
    const narrow = matchMedia("(max-width:700px)").matches;
    animate(word, [
      mark,
      { ...mark, offset: 0.18 },
      { transform: "none", color: "#20201d", offset: narrow ? 0.64 : 1 },
    ]);
    for (const element of [
      title,
      stage.querySelector("p")!,
      stage.querySelector(".stepper")!,
    ]) {
      animate(element, [
        { opacity: 0, transform: "translateY(18px)" },
        { opacity: 0, offset: narrow ? 0.68 : 0.52 },
        { opacity: 1, transform: "none" },
      ]);
    }
  }
  function syncMotion() {
    stop();
    replay.disabled = duration.disabled = reduced.matches;
    replay.textContent = reduced.matches ? "Reduced motion" : "↻  Replay";
  }
  reduced.addEventListener("change", syncMotion);
  window.addEventListener("resize", stop);
  stage.addEventListener("focusin", stop);
  stage.addEventListener("pointerdown", stop);
  const preview = document.querySelector("#preview")!;
  preview.addEventListener("click", play);
  preview.addEventListener("focus", stop);
  replay.onclick = play;
  syncMotion();
  play();
}
