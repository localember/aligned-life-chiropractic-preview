
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var panel = document.querySelector(".mobile-panel");
  var closer = document.querySelector(".nav-close");
  function setOpen(open) {
    if (!panel || !toggle) return;
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close Menu" : "Open Menu");
    document.body.classList.toggle("menu-open", open);
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      setOpen(panel.hidden);
    });
  }
  if (closer) closer.addEventListener("click", function () { setOpen(false); });
  if (panel) {
    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
  document.querySelectorAll("form.preview-form, form#apptForm").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = form.querySelector(".form-success");
      if (msg) msg.style.display = "block";
    });
  });
  var bar = document.querySelector(".mobile-sticky-bar");
  function syncBar() {
    if (!bar) return;
    var menuOpen = document.body.classList.contains("menu-open");
    var show = window.scrollY > 360 && !menuOpen;
    bar.classList.toggle("is-visible", show);
    bar.setAttribute("aria-hidden", show ? "false" : "true");
  }
  window.addEventListener("scroll", syncBar, { passive: true });
  window.addEventListener("resize", syncBar);
  syncBar();
})();
