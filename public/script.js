// Midnight Slimes: little bits of night-sky magic
(function () {
  "use strict";

  // ----- twinkling stars -----
  var starLayer = document.querySelector(".stars");
  if (starLayer) {
    var count = Math.min(90, Math.floor(window.innerWidth / 14));
    for (var i = 0; i < count; i++) {
      var s = document.createElement("span");
      s.className = "star";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
      s.style.animationDuration = (2.2 + Math.random() * 2.5).toFixed(2) + "s";
      var size = 2 + Math.random() * 2.5;
      s.style.width = size + "px";
      s.style.height = size + "px";
      starLayer.appendChild(s);
    }
  }

  // ----- mobile nav -----
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ----- scroll reveal -----
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // ----- order form -> friendly prefilled email -----
  var form = document.getElementById("orderForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);

      var addons = [];
      form.querySelectorAll('input[name="addons"]:checked').forEach(function (cb) {
        addons.push(cb.value);
      });

      var subject = "Custom slime order from " + data.get("name");
      var body =
        "Howdy Midnight Slimes! 🌙\n\n" +
        "Name: " + data.get("name") + "\n" +
        "Email: " + data.get("email") + "\n" +
        "Slime base: " + data.get("base") + "\n" +
        "Jar size: " + data.get("size") + "\n" +
        "Add-ons: " + (addons.length ? addons.join(", ") : "none yet") + "\n\n" +
        "My dream slime:\n" + data.get("idea") + "\n\n" +
        "- sent from midnightslimes.com";

      window.location.href =
        "mailto:howdy@midnightslimes.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  // ----- footer year -----
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
