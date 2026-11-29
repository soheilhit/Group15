/* ==========================================================
   app.js - اسکریپت کوچک مشترک همه صفحات (Group15)
   ۱) تم روشن/تیره  ۲) منوی موبایل  ۳) جستجو در جدول
   ۴) حذف ردیف  ۵) فرم‌های نمایشی  ۶) شمارنده حضور و غیاب  ۷) ورود
   ========================================================== */
(function () {
  var KEY = "g15-theme";
  var root = document.documentElement;

  /* تم را همین‌جا (قبل از نمایش صفحه) تعیین می‌کنیم تا چشمک نزند */
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  var theme = stored();
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  root.setAttribute("data-theme", theme);
  root.classList.add("js");

  function toast(msg) {
    var old = document.querySelector(".toast");
    if (old) old.remove();
    var t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  }
  function closeModal() {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  document.addEventListener("DOMContentLoaded", function () {
    /* ---- تغییر تم ---- */
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem(KEY, next); } catch (e) {}
      });
    });

    /* ---- منوی موبایل ---- */
    var body = document.body;
    document.querySelectorAll("[data-menu]").forEach(function (b) {
      b.addEventListener("click", function () { body.classList.toggle("menu-open"); });
    });
    document.querySelectorAll("[data-close]").forEach(function (b) {
      b.addEventListener("click", function () { body.classList.remove("menu-open"); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { body.classList.remove("menu-open"); if (location.hash) closeModal(); }
    });

    /* ---- جستجو در جدول ---- */
    document.querySelectorAll("input[data-filter]").forEach(function (inp) {
      var target = document.querySelector(inp.getAttribute("data-filter"));
      if (!target) return;
      inp.addEventListener("input", function () {
        var q = inp.value.trim();
        target.querySelectorAll("tbody tr").forEach(function (tr) {
          tr.hidden = q !== "" && tr.textContent.indexOf(q) === -1;
        });
      });
    });

    /* ---- حذف ردیف (با تأیید) ---- */
    var pending = null;
    document.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        pending = b.closest("tr, .mini-card");
        var name = b.getAttribute("data-del");
        var el = document.getElementById("del-name");
        if (el) el.textContent = name;
      });
    });
    document.querySelectorAll("[data-del-confirm]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        if (pending) { pending.remove(); pending = null; toast("حذف شد"); }
        closeModal();
      });
    });

    /* ---- فرم‌های نمایشی (بدون سرور) ---- */
    document.querySelectorAll("form[data-demo]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        toast(f.getAttribute("data-demo") || "ذخیره شد");
        f.reset();
        if (f.closest(".modal")) closeModal();
      });
    });

    /* ---- شمارنده حضور و غیاب ---- */
    var att = document.querySelector("[data-att]");
    if (att) {
      var count = function () {
        ["p", "l", "a"].forEach(function (k) {
          var n = att.querySelectorAll('input[type="radio"][value="' + k + '"]:checked').length;
          var out = document.querySelector('[data-count="' + k + '"]');
          if (out) out.textContent = n.toLocaleString("fa-IR");
        });
      };
      att.addEventListener("change", count);
      count();
    }

    /* ---- ورود نمایشی ---- */
    var login = document.querySelector("form[data-login]");
    if (login) {
      login.addEventListener("submit", function (e) {
        e.preventDefault();
        var r = login.querySelector('input[name="role"]:checked');
        location.href = "pages/" + (r ? r.value : "parent") + "-dashboard.html";
      });
    }
  });
})();
