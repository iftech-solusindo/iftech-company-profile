export const introScript = `(function () {
  var intro = document.getElementById("intro");
  var bar = document.createElement("meta");
  var left = false;

  function leave() {
    if (left) return;
    left = true;
    bar.content = getComputedStyle(document.body).backgroundColor;
    document.body.style.setProperty("--intro-y", scrollY + "px");
    intro.dataset.leave = "";
    setTimeout(function () { intro.hidden = true; }, 1500);
  }

  bar.name = "theme-color";
  bar.content = "#171717";
  document.head.appendChild(bar);
  intro.hidden = false;
  addEventListener("pointerdown", leave, { once: true });
  addEventListener("keydown", leave, { once: true });

  requestAnimationFrame(function () {
    setTimeout(function () {
      if (document.readyState === "complete") return leave();
      addEventListener("load", leave);
      setTimeout(leave, 3300);
    }, 1700);
  });
})()`;
