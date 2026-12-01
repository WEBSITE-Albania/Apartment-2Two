/* ==========================================================================
   Apartment 2two — Landing page behaviour
   Vanilla JavaScript, no dependencies.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;

  // Tell the CSS that JavaScript is running, so entrance animations can
  // start from a hidden state (without JS, everything is simply visible).
  root.classList.add("js");

  /* ------------------------------------------------------------------
     1. Entrance animation
     Wait for the logo to be ready (or a short timeout) so the whole
     composition fades in together rather than in pieces.
     ------------------------------------------------------------------ */
  function reveal() {
    if (root.classList.contains("is-loaded")) return;
    // Two frames ensure the hidden state is painted before transitioning.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        root.classList.add("is-loaded");
      });
    });
  }

  var logo = document.querySelector(".brand__logo");

  if (logo && !logo.complete) {
    logo.addEventListener("load", reveal, { once: true });
    logo.addEventListener("error", reveal, { once: true });
    setTimeout(reveal, 1200); // safety net on slow connections
  } else {
    reveal();
  }

  /* ------------------------------------------------------------------
     2. Ripple effect on buttons
     A soft circular ripple expands from the exact tap/click point.
     ------------------------------------------------------------------ */
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function createRipple(event) {
    if (reduceMotion) return;

    var button = event.currentTarget;
    var rect = button.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) * 2;

    // Keyboard activation has no pointer position — ripple from the centre.
    var x = event.clientX ? event.clientX - rect.left : rect.width / 2;
    var y = event.clientY ? event.clientY - rect.top : rect.height / 2;

    var ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x - size / 2 + "px";
    ripple.style.top = y - size / 2 + "px";

    button.appendChild(ripple);
    ripple.addEventListener("animationend", function () {
      ripple.remove();
    });
  }

  var buttons = document.querySelectorAll(".btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("pointerdown", createRipple);
  }

  /* ------------------------------------------------------------------
     3. Restore state when returning via the browser "back" button
     (iOS Safari may restore the page from cache mid-animation).
     ------------------------------------------------------------------ */
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) root.classList.add("is-loaded");
  });
})();
