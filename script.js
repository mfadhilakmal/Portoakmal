/* =========================================================
   script.js — perilaku interaktif dosir portofolio
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initNavToggle();
  initScrollSpy();
  initScrollProgress();
  initReveal();
  initImagePlaceholders();
  initBackToTop();
});

/* Tahun otomatis di footer */
function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* Menu navigasi mobile */
function initNavToggle() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  nav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* Menyorot tautan navigasi sesuai bagian yang sedang dilihat */
function initScrollSpy() {
  const links = Array.from(document.querySelectorAll(".nav-link[href^='#']"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* Garis progres pembacaan di bagian atas halaman */
function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;

  const update = () => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const height = doc.scrollHeight - doc.clientHeight;
    const percent = height > 0 ? (scrollTop / height) * 100 : 0;
    bar.style.width = `${percent}%`;
  };

  document.addEventListener("scroll", update, { passive: true });
  update();
}

/* Animasi muncul saat elemen ".reveal" masuk area pandang */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (items.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}

/**
 * Sistem placeholder gambar dokumentasi.
 * Setiap <img class="doc-photo"> diberi src seperti "images/pictures1.jpg".
 * Jika berkas belum tersedia, gambar otomatis diganti tampilan placeholder
 * bertuliskan nomor urut (mis. "PICTURES 1") beserta petunjuk isinya,
 * sehingga tata letak tetap rapi sebelum foto asli diunggah.
 *
 * Cara mengganti gambar:
 * 1. Simpan foto Anda di folder /images
 * 2. Beri nama sesuai urutan: pictures1.jpg, pictures2.jpg, pictures3.jpg, dst.
 * 3. Pastikan ekstensi berkas sesuai (.jpg/.jpeg/.png) atau sesuaikan atribut
 *    src pada index.html jika menggunakan ekstensi lain.
 */
function initImagePlaceholders() {
  const photos = document.querySelectorAll(".doc-photo");

  photos.forEach((img) => {
    const frame = img.closest(".doc-photo-frame, .cover-photo-frame");
    const placeholder = frame ? frame.querySelector(".photo-placeholder") : null;

    const showPlaceholder = () => {
      img.hidden = true;
      if (placeholder) placeholder.hidden = false;
    };

    if (img.complete) {
      if (img.naturalWidth === 0) showPlaceholder();
    }

    img.addEventListener("error", showPlaceholder, { once: true });
  });
}

/* Tombol kembali ke atas */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  const toggleVisibility = () => {
    const shouldShow = window.scrollY > 600;
    btn.hidden = !shouldShow;
  };

  document.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
