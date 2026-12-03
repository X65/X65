// Some browsers only allow keyboard scrolling after a region receives focus.
const scrollRegions = document.querySelectorAll(".yue .table-wrapper, .yue .highlight pre");
const watchScrollRegions = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    if (target.scrollWidth > target.clientWidth) {
      target.tabIndex = 0;
    } else {
      target.removeAttribute("tabindex");
    }
  }
});

for (const region of scrollRegions) {
  watchScrollRegions.observe(region);
}

// Keep the destination visible when someone follows a link from the drawer.
const outline = document.querySelector(".localtoc");
const closeOutline = document.querySelector(".rside-close");
outline?.addEventListener("click", (event) => {
  if (event.target.closest('a[href^="#"]') && closeOutline?.getAttribute("aria-expanded") === "true") {
    closeOutline.click();
  }
});
