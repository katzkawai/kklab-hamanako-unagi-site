/* ==========================================================================
   浜名湖うなぎ処 湖月 — main.js
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------
     共通ヘッダー・フッターの注入
     ------------------------------------------------------------------ */
  var CURRENT_PAGE = document.body.dataset.page || "";

  /* data-page 属性 → 対応するHTMLファイル名（.html除く）の対応表 */
  var PAGE_TO_HREF = {
    home: "index",
    about: "about",
    menu: "menu",
    farm: "farm",
    access: "access",
    reserve: "reserve"
  };

  var NAV_ITEMS = [
    { href: "index.html", label: "ホーム", en: "HOME" },
    { href: "about.html", label: "浜名湖うなぎとは", en: "ABOUT" },
    { href: "menu.html", label: "メニュー", en: "MENU" },
    { href: "farm.html", label: "養殖のこだわり", en: "FARM" },
    { href: "access.html", label: "アクセス", en: "ACCESS" }
  ];

  function navHtml() {
    var currentHref = PAGE_TO_HREF[CURRENT_PAGE] || "";
    return NAV_ITEMS.map(function (item) {
      var active = item.href.replace(".html", "") === currentHref ? " is-active" : "";
      return (
        '<a href="' + item.href + '" class="header__nav-link' + active + '">' +
        item.label +
        "</a>"
      );
    }).join("");
  }

  function headerHtml() {
    return (
      '<header class="header" id="site-header">' +
      '  <div class="container header__inner">' +
      '    <a href="index.html" class="header__brand" aria-label="浜名湖うなぎ処 湖月 ホーム">' +
      '      <span class="header__brand-mark" aria-hidden="true">湖</span>' +
      '      <span class="header__brand-name">浜名湖うなぎ処 湖月<small>HAMANAKO UNAGI</small></span>' +
      "    </a>" +
      '    <button class="header__toggle" id="nav-toggle" aria-label="メニューを開く" aria-expanded="false" aria-controls="site-nav">' +
      "      <span></span><span></span><span></span>" +
      "    </button>" +
      '    <nav class="header__nav" id="site-nav" aria-label="メインナビゲーション">' +
      navHtml() +
      '      <a href="reserve.html" class="header__cta">ご予約はこちら</a>' +
      "    </nav>" +
      "  </div>" +
      "</header>"
    );
  }

  function footerHtml() {
    var year = new Date().getFullYear();
    return (
      '<footer class="footer">' +
      '  <div class="container">' +
      '    <div class="footer__grid">' +
      "      <div>" +
      '        <p class="footer__brand-name">浜名湖うなぎ処 湖月<small>HAMANAKO UNAGI RESTAURANT</small></p>' +
      '        <p class="footer__desc">静岡県浜松市・浜名湖畔に構えるうなぎ料理専門店。汽水湖の恵みを育むうなぎを、炭火の香りとともに。</p>' +
      "      </div>" +
      "      <div>" +
      '        <p class="footer__nav-title">MENU</p>' +
      '        <nav class="footer__nav" aria-label="フッターナビゲーション">' +
      '          <a href="index.html">ホーム</a>' +
      '          <a href="about.html">浜名湖うなぎとは</a>' +
      '          <a href="menu.html">メニュー</a>' +
      '          <a href="farm.html">養殖のこだわり</a>' +
      '          <a href="access.html">アクセス</a>' +
      "        </nav>" +
      "      </div>" +
      "      <div>" +
      '        <p class="footer__nav-title">INFORMATION</p>' +
      '        <nav class="footer__nav" aria-label="店舗情報">' +
      '          <a href="access.html">〒431-0102 静岡県浜松市北区三ヶ日町…</a>' +
      '          <a href="access.html">TEL 053-000-0000</a>' +
      '          <a href="access.html">営業時間 11:00 – 20:00</a>' +
      '          <a href="reserve.html">ご予約</a>' +
      "        </nav>" +
      "      </div>" +
      "    </div>" +
      '    <div class="footer__bottom">' +
      '      <p class="footer__copyright">© ' + year + ' 浜名湖うなぎ処 湖月 All Rights Reserved.</p>' +
      '      <p class="footer__note">※本サイトはサンプル用に作成した架空の店舗サイトです。住所・電話番号・営業時間などの店舗情報はすべて架空のものです。</p>' +
      "    </div>" +
      "  </div>" +
      "</footer>"
    );
  }

  function injectShell() {
    var headerSlot = document.getElementById("site-header");
    var footerSlot = document.getElementById("site-footer");
    if (headerSlot) {
      headerSlot.outerHTML = headerHtml();
    }
    if (footerSlot) {
      footerSlot.outerHTML = footerHtml();
    }
  }

  /* ------------------------------------------------------------------
     モバイルナビ
     ------------------------------------------------------------------ */
  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function closeNav() {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "メニューを開く");
      document.body.style.overflow = "";
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
      document.body.style.overflow = open ? "hidden" : "";
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ------------------------------------------------------------------
     ヘッダーのスクロール演出 & トップへ戻る
     ------------------------------------------------------------------ */
  function initScrollEffects() {
    var header = document.getElementById("site-header");
    var toTop = document.getElementById("to-top");

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 40);
      if (toTop) toTop.classList.toggle("is-visible", y > 600);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ------------------------------------------------------------------
     スクロールリビール
     ------------------------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-inview"); });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     起動
     ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    injectShell();
    initNav();
    initScrollEffects();
    initReveal();
  });
})();
