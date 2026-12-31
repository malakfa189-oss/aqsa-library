// ===== الكود الرئيسي للموقع (كل الصفحات بتستخدم هاد الملف) =====
(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);

  // ---------- المفضلة (بتنحفظ في المتصفح) ----------
  const KEY = "aqsa-library-favs";

  function readFavs() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  }

  function writeFavs(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) {
      /* إذا المتصفح منع التخزين، بتضل المفضلة شغالة لحد ما تسكّري الصفحة */
    }
  }

  let favs = readFavs();
  const isFav = (id) => favs.includes(id);

  function toggleFav(id) {
    favs = isFav(id) ? favs.filter((x) => x !== id) : favs.concat(id);
    writeFavs(favs);
    syncFavUI();
    document.dispatchEvent(new CustomEvent("favschange"));
  }

  // تحديث شارة العدد وكل أزرار القلب
  function syncFavUI() {
    document.querySelectorAll("[data-fav-badge]").forEach((el) => {
      el.textContent = favs.length;
      el.hidden = favs.length === 0;
    });
    document.querySelectorAll(".heart").forEach((btn) => {
      const on = isFav(Number(btn.dataset.id));
      btn.setAttribute("aria-pressed", String(on));
      btn.classList.toggle("on", on);
      btn.textContent = on ? "♥" : "♡";
    });
  }

  // ---------- بطاقة الكتاب (كتاب ثلاثي الأبعاد على الرف) ----------
  function bookCard(b, large) {
    const el = document.createElement("article");
    el.className = "book-slot";
    el.setAttribute("aria-label", b.title);
    el.innerHTML =
      '<div class="stage"><div class="book tone-' + b.tone + (large ? " large" : "") + '">' +
      '<div class="book-spine"></div>' +
      '<div class="book-cover">' +
      '<div class="cover-top"><span>#' + String(b.id).padStart(2, "0") + "</span></div>" +
      '<h3 dir="auto">' + b.title + "</h3>" +
      '<p dir="auto">' + (b.author || "جامعة الأقصى") + "</p>" +
      "</div></div></div>" +
      '<div class="plank"></div>' +
      '<div class="slot-meta">' +
      '<div class="slot-tags"><span class="tag">' + b.category + "</span>" +
      '<span class="status ' + (b.available ? "ok" : "out") + '">' + (b.available ? "متوفر" : "معار") + "</span></div>" +
      '<button type="button" class="heart" data-id="' + b.id + '" aria-pressed="false" aria-label="حفظ «' + b.title + '» في رفّي">♡</button>' +
      "</div>";
    el.querySelector(".heart").addEventListener("click", () => toggleFav(b.id));
    return el;
  }

  // ---------- قائمة الجوال ----------
  function initMenu() {
    const btn = $("#menuBtn");
    const nav = $("#mainNav");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  // ---------- الصفحة الرئيسية ----------
  function initHome() {
    const bod = $("#bookOfDay");
    if (!bod) return;

    let current = null;
    function pick() {
      const pool = BOOKS.filter((b) => b.available && b !== current);
      current = pool[Math.floor(Math.random() * pool.length)];
      bod.replaceChildren(bookCard(current, true));
      syncFavUI();
    }
    pick();
    $("#surprise").addEventListener("click", pick);

    $("#statBooks").textContent = BOOKS.length;
    $("#statCourses").textContent = new Set(BOOKS.map((b) => b.category)).size;
    $("#statAvailable").textContent = BOOKS.filter((b) => b.available).length;

    $("#featured").replaceChildren(
      ...BOOKS.filter((b) => b.available).slice(0, 6).map((b) => bookCard(b))
    );

    $("#courseList").replaceChildren(
      ...[...new Set(BOOKS.map((b) => b.category))].map((cname) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.className = "chip";
        a.href = "books.html";
        const n = BOOKS.filter((b) => b.category === cname).length;
        a.innerHTML = "<span></span><b>" + n + "</b>";
        a.firstChild.textContent = cname;
        li.appendChild(a);
        return li;
      })
    );
  }

  // ---------- صفحة الكتب: بحث + فلترة + رفّي ----------
  function initBooks() {
    const results = $("#results");
    if (!results) return;

    const form = $("#filters");
    const q = $("#search");
    const cat = $("#category");
    const only = $("#onlyAvailable");
    const count = $("#count");
    const myShelf = $("#myShelf");
    const shelfEmpty = $("#shelfEmpty");

    [...new Set(BOOKS.map((b) => b.category))].forEach((c) => {
      cat.add(new Option(c, c));
    });

    function render() {
      const term = q.value.trim().toLowerCase();
      const list = BOOKS.filter(
        (b) =>
          (!term || (b.title + " " + (b.author || "")).toLowerCase().includes(term)) &&
          (!cat.value || b.category === cat.value) &&
          (!only.checked || b.available)
      );
      count.textContent = "عرض " + list.length + " من " + BOOKS.length + " كتاب";
      if (list.length === 0) {
        const p = document.createElement("p");
        p.className = "empty";
        p.textContent = "ما في كتب بتطابق البحث. جرّب كلمة ثانية أو غيّر الفلتر.";
        results.replaceChildren(p);
      } else {
        results.replaceChildren(...list.map((b) => bookCard(b)));
      }
      syncFavUI();
    }

    function renderShelf() {
      const mine = BOOKS.filter((b) => isFav(b.id));
      myShelf.replaceChildren(...mine.map((b) => bookCard(b)));
      shelfEmpty.hidden = mine.length > 0;
      syncFavUI();
    }

    form.addEventListener("input", render);
    form.addEventListener("change", render);
    form.addEventListener("submit", (e) => e.preventDefault());
    document.addEventListener("favschange", renderShelf);

    render();
    renderShelf();
  }

  // ---------- صفحة الاستعارة: التحقق من النموذج ----------
  function initContact() {
    const form = $("#borrowForm");
    if (!form) return;

    const bookSel = $("#fbook");
    BOOKS.filter((b) => b.available).forEach((b) => bookSel.add(new Option(b.title, String(b.id))));

    const fields = {
      name: { el: $("#fname"), check: (v) => v.trim().length >= 3 || "أدخل اسمك الكامل (3 أحرف على الأقل)." },
      sid: { el: $("#fsid"), check: (v) => /^\d{6,10}$/.test(v.trim()) || "الرقم الجامعي أرقام فقط، من 6 إلى 10 أرقام." },
      email: {
        el: $("#femail"),
        check: (v) =>
          v.trim() === ""
            ? "البريد الإلكتروني مطلوب."
            : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "اكتب بريداً صحيحاً مثل name@example.com"
      },
      book: { el: bookSel, check: (v) => v !== "" || "اختر كتاباً من القائمة." }
    };

    function validateField(key) {
      const f = fields[key];
      const res = f.check(f.el.value);
      const box = f.el.closest(".field");
      const err = box.querySelector(".err");
      if (res === true) {
        box.classList.remove("invalid");
        err.textContent = "";
        f.el.removeAttribute("aria-invalid");
        return true;
      }
      box.classList.add("invalid");
      err.textContent = res;
      f.el.setAttribute("aria-invalid", "true");
      return false;
    }

    Object.keys(fields).forEach((key) => {
      fields[key].el.addEventListener("blur", () => validateField(key));
      fields[key].el.addEventListener("input", () => {
        if (fields[key].el.closest(".field").classList.contains("invalid")) validateField(key);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const results = Object.keys(fields).map((k) => validateField(k));
      if (!results.every(Boolean)) {
        const firstBad = Object.keys(fields).find((k) => fields[k].el.closest(".field").classList.contains("invalid"));
        fields[firstBad].el.focus();
        return;
      }
      const name = fields.name.el.value.trim();
      const bookTitle = bookSel.options[bookSel.selectedIndex].text;
      const days = $("#fdays").value;
      const box = $("#formResult");
      box.textContent =
        "شكراً " + name + "، تم تسجيل طلب استعارة «" + bookTitle + "» لمدة " + days +
        " يوماً. هاد موقع تجريبي لمشروع جامعي، فالطلب ما انرسل لأي جهة.";
      box.hidden = false;
      form.reset();
    });
  }

  initMenu();
  initHome();
  initBooks();
  initContact();
  syncFavUI();
})();
