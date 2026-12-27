(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  /* Schedule */
  $("#schedule-note").textContent = S.scheduleNote;
  Object.keys(S.schedule).forEach(function (day) {
    var box = el("div", "day"), ul = el("ul");
    box.appendChild(el("h3", "", day));
    S.schedule[day].forEach(function (c) {
      var li = el("li");
      li.appendChild(el("time", "", c[0]));
      li.appendChild(el("b", "", c[1]));
      li.appendChild(el("small", "", c[2]));
      ul.appendChild(li);
    });
    box.appendChild(ul);
    $("#week").appendChild(box);
  });

  /* Plans */
  $("#plans-note").textContent = S.plansNote;
  S.plans.forEach(function (p) {
    var card = el("article", "plan" + (p.highlight ? " hot" : ""));
    var head = el("div", "head"), price = el("p", "price", p.price), ul = el("ul");
    head.appendChild(el("h3", "", p.name));
    if (p.badge) head.appendChild(el("span", "badge", p.badge));
    price.appendChild(el("small", "", p.period));
    p.features.forEach(function (f) { ul.appendChild(el("li", "", f)); });
    var a = el("a", "btn " + (p.highlight ? "btn-dark" : "btn-line"), "Start with a free class");
    a.dataset.wa = S.trialMessage + " I'm interested in the " + p.name + " plan.";
    [head, price, el("p", "", p.summary), ul, a].forEach(function (n) { card.appendChild(n); });
    $("#plans").appendChild(card);
  });

  /* Links */
  $("#address").textContent = S.address;
  function external(a, url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  all("[data-wa]").forEach(function (a) {
    var msg = encodeURIComponent(a.dataset.wa || S.trialMessage);
    if (S.useWhatsApp) external(a, "https://wa.me/" + S.whatsapp + "?text=" + msg);
    else if (a.hasAttribute("data-wa-only")) a.remove();
    else a.href = "sms:+" + S.whatsapp + "?&body=" + msg;
  });
  all("[data-maps]").forEach(function (a) {
    external(a, "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(S.mapsDestination));
  });
  all("[data-ig]").forEach(function (a) {
    external(a, "https://www.instagram.com/" + S.instagram + "/");
    a.textContent = "@" + S.instagram;
  });
  $("[data-tel]").textContent = S.phoneDisplay;
  all("[data-tel],[data-tel-call]").forEach(function (a) { a.href = "tel:+" + S.whatsapp; });
  $("[data-sms]").href = "sms:+" + S.whatsapp + "?&body=" + encodeURIComponent(S.trialMessage);

  /* Mobile menu */
  var menu = $("#menu"), menuBtn = $(".menu-btn"), contact = $(".contact");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
    document.documentElement.style.overflow = open ? "hidden" : "";
    contact.hidden = open;
  }
  menuBtn.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  window.matchMedia("(min-width:960px)").addEventListener("change", function () { setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
    contact.open = false;
  });
  document.addEventListener("click", function (e) { if (!contact.contains(e.target)) contact.open = false; });

  /* Heavy bag: every hit works toward the next belt */
  var belts = [
    { at: 0, name: "White", color: "#f4f4f2" },
    { at: 5, name: "Blue", color: "#1f5fd0" },
    { at: 12, name: "Purple", color: "#7a3bb5" },
    { at: 20, name: "Brown", color: "#75421f" },
    { at: 30, name: "Black", color: "#101113" }
  ];
  var swing = $("#swing"), body = $("#body"), belt = $("#belt"), text = $("#bag-text"), bag = $(".bag");
  var calm = window.matchMedia("(prefers-reduced-motion:reduce)");
  var angle = 0, speed = 0, squash = 0, hits = 0, running = false, last = 0;

  function frame(now) {
    var dt = Math.min((now - last) / 1000, 0.03); last = now;
    var max = window.innerWidth < 640 ? 9 : 17;
    speed += (-26 * angle - 1.5 * speed) * dt;
    angle += speed * dt;
    if (Math.abs(angle) > max) { angle = max * Math.sign(angle); speed *= -0.3; }
    squash *= Math.pow(0.0005, dt);
    swing.style.transform = "rotate(" + angle.toFixed(3) + "deg)";
    body.style.transform = "scale(" + (1 - squash).toFixed(3) + "," + (1 + squash * 0.25).toFixed(3) + ")";
    running = Math.abs(angle) > 0.03 || Math.abs(speed) > 0.05 || squash > 0.002;
    if (running) requestAnimationFrame(frame);
  }
  function push(force, dent) {
    if (calm.matches) return;
    speed += force; squash = dent;
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  }

  bag.addEventListener("click", function (e) {
    var r = bag.getBoundingClientRect();
    var fromLeft = e.detail === 0 ? hits % 2 === 0 : e.clientX < r.left + r.width / 2;
    push((fromLeft ? -1 : 1) * 55, 0.13);
    thump();
    hits++;
    var i = belts.length - 1;
    while (hits < belts[i].at) i--;
    var b = belts[i], next = belts[i + 1];
    belt.style.setProperty("--belt", b.color);
    belt.classList.toggle("black", !next);
    if (!next) text.textContent = "Black belt! The real one takes years. Day one is free.";
    else {
      var left = next.at - hits;
      text.textContent = b.name + " belt. " + left + (left === 1 ? " hit" : " hits") + " to " + next.name.toLowerCase() + ".";
    }
  });
  setTimeout(function () { if (!hits) push(18, 0); }, 900);

  /* Sound: off until the visitor turns it on */
  var ctx = null, soundOn = false, soundBtn = $("#sound");
  soundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    soundBtn.textContent = soundOn ? "Turn sound off" : "Turn sound on";
    if (soundOn && !ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    thump();
  });
  function thump() {
    if (!soundOn || !ctx) return;
    var t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.16);
    g.gain.setValueAtTime(0.6, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + 0.25);
  }
})();
