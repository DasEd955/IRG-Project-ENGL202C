// Small screen navigation helpers. Without this script the contents list
// simply stays open and the header menu starts at its first item, so nothing
// depends on it.
(function () {
  // On phones the header menu is one row that scrolls sideways. Scroll it so
  // the highlighted current page is visible.
  // The CSS snaps the row to whole items; data-more tells it which edge to fade.
  var menu = document.querySelector(".primary-nav");
  if (menu) {
    var markEdges = function () {
      var more = [];
      if (menu.scrollLeft > 1) more.push("left");
      if (menu.scrollLeft + menu.clientWidth < menu.scrollWidth - 1) more.push("right");
      menu.setAttribute("data-more", more.join(" "));
    };
    var current = menu.querySelector(".primary-nav__link[aria-current]");
    if (current && menu.scrollWidth > menu.clientWidth) {
      var items = menu.querySelectorAll(".primary-nav__list > li");
      var target = current.parentNode;
      var pad = parseFloat(getComputedStyle(menu).scrollPaddingLeft) || 0;
      if (target.offsetLeft + target.offsetWidth > menu.clientWidth) {
        // Start the row on the earliest whole item that still shows the current one.
        var start = target;
        for (var i = 0; i < items.length; i++) {
          if (target.offsetLeft + target.offsetWidth - items[i].offsetLeft <= menu.clientWidth - 2 * pad) {
            start = items[i];
            break;
          }
        }
        var wanted = start.offsetLeft - pad;
        var room = menu.scrollWidth - menu.clientWidth;
        if (wanted > room) {
          var list = menu.querySelector(".primary-nav__list");
          list.style.paddingRight = (parseFloat(getComputedStyle(list).paddingRight) + wanted - room) + "px";
        }
        menu.scrollLeft = wanted;
      }
    }
    markEdges();
    menu.addEventListener("scroll", markEdges, { passive: true });
    window.addEventListener("resize", markEdges);
  }

  // Contents toggle.
  var toc = document.querySelector("[data-toc]");
  if (!toc) return;

  var button = toc.querySelector(".toc__toggle");
  if (!button) return;

  function setOpen(open) {
    toc.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
  }

  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  // Escape closes the open list and returns focus to the button.
  toc.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toc.classList.contains("is-open")) {
      setOpen(false);
      button.focus();
    }
  });
})();
