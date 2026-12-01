const tooltips = document.querySelectorAll(".progress__tooltip");

tooltips.forEach((tooltip) => {
  const step = tooltip.parentElement;
  step.addEventListener("pointerenter", () => {
    tooltip.hidden = false;
  });
  step.addEventListener("focusin", () => {
    tooltip.hidden = false;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    tooltips.forEach((tooltip) => {
      tooltip.hidden = true;
    });
  }
});
