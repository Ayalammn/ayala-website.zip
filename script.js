/* script.js: builds header/footer, switches language (kk/ru/en), validates the contact form. */
(function () {
  var EMAIL = "ayala.tileuzhan@icloud.com";
  var PAGES = ["index","education","subjects","interests","projects","plans","contact"];
  var page = document.body.dataset.page;
  var lang = "en";
  try { var s = localStorage.getItem("lang"); if (T[s]) lang = s; } catch (e) {}
  var t = function (k) { return T[lang][k] || T.en[k] || k; };

  document.getElementById("hdr").innerHTML =
    '<a class="skip" href="#main" data-i18n="skip"></a><header class="bar"><a class="brand" href="index.html" data-i18n="site"></a>' +
    '<button class="burger" aria-expanded="false" aria-controls="nav" data-i18n="menu"></button>' +
    '<nav id="nav" data-i18n-aria="nav_label"><ul>' +
    PAGES.map(function (p) { return '<li><a href="' + p + '.html"' + (p === page ? ' aria-current="page"' : '') + ' data-i18n="n_' + p + '"></a></li>'; }).join("") +
    '</ul></nav><div class="langs" role="group" data-i18n-aria="lang">' +
    ["kk","ru","en"].map(function (l) { return '<button data-lang="' + l + '" lang="' + l + '">' + l.toUpperCase() + '</button>'; }).join("") +
    '</div></header>';
  document.getElementById("ftr").innerHTML = '<footer><p data-i18n="foot"></p></footer>';

  function apply() {
    document.documentElement.lang = lang;
    document.title = t("title_" + page);
    var m = document.querySelector('meta[name="description"]'); if (m) m.content = t("desc_" + page);
    document.querySelectorAll("[data-i18n]").forEach(function (e) { e.textContent = t(e.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (e) { e.setAttribute("aria-label", t(e.dataset.i18nAria)); });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      apply();
    });
  });
  var burger = document.querySelector(".burger"), nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", String(open));
  });

  var form = document.getElementById("form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var ok = true;
      [["name", function (v) { return v.trim().length > 0; }, "e_name"],
       ["email", function (v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); }, "e_email"],
       ["msg", function (v) { return v.trim().length > 0; }, "e_msg"]].forEach(function (f) {
        var el = form.elements[f[0]], err = document.getElementById("err-" + f[0]), good = f[1](el.value);
        err.dataset.i18n = good ? "" : f[2]; err.textContent = good ? "" : t(f[2]);
        el.setAttribute("aria-invalid", String(!good)); if (!good) ok = false;
      });
      var st = document.getElementById("status");
      if (!ok) { st.textContent = ""; return; }
      st.innerHTML = ""; var s = document.createElement("span"); s.dataset.i18n = "f_ok"; s.textContent = t("f_ok") + " ";
      var a = document.createElement("a"); a.href = "mailto:" + EMAIL; a.textContent = EMAIL; st.append(s, a);
      var body = form.elements.msg.value + "\n\n" + form.elements.name.value + " <" + form.elements.email.value + ">";
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Website message") + "&body=" + encodeURIComponent(body);
    });
  }
  apply();
})();
