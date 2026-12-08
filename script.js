const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// Navigasi seluler
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
menuToggle.addEventListener("click", () => {
  const opened = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Animasi elemen ketika masuk area layar
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((element) => observer.observe(element));
} else {
  $$(".reveal").forEach((element) => element.classList.add("visible"));
}

// Konten program latihan contoh
const weeks = [
  {
    title: "Minggu 01",
    description: "Jalan cepat 5 menit, lalu selang-seling lari ringan 1 menit dan jalan 2 menit. Ulangi sesuai kemampuan, kemudian akhiri dengan jalan santai.",
    focus: "Fokus: mengenali ritme dan membangun kebiasaan."
  },
  {
    title: "Minggu 02",
    description: "Awali dengan jalan 5 menit. Coba lari ringan 90 detik, lalu berjalan 2 menit. Ulangi beberapa putaran tanpa memaksakan kecepatan.",
    focus: "Fokus: menjaga kenyamanan selama bergerak."
  },
  {
    title: "Minggu 03",
    description: "Lakukan pemanasan, kemudian selang-seling lari ringan 2–3 menit dan jalan 2 menit. Sesuaikan jumlah pengulangan dengan kondisi tubuh.",
    focus: "Fokus: membangun daya tahan secara bertahap."
  },
  {
    title: "Minggu 04",
    description: "Jika tubuh sudah nyaman, tambah sedikit durasi lari dan kurangi jeda jalan secara perlahan. Tetap sisipkan hari istirahat.",
    focus: "Fokus: konsistensi, teknik, dan pemulihan."
  }
];
const detail = $("#programDetail");
$("#programTabs").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-week]");
  if (!button) return;
  const index = Number(button.dataset.week);
  $$("#programTabs button").forEach((tab) => tab.classList.toggle("active", tab === button));
  const week = weeks[index];
  detail.innerHTML = `<span>PROGRAM PEMULA</span><h3>${week.title}</h3><p>${week.description}</p><small>${week.focus}</small>`;
});

// Kalkulator pace
function calculatePace() {
  const distance = Number($("#distance").value);
  const duration = Number($("#duration").value);
  if (!(distance > 0 && duration > 0)) {
    $("#paceResult").textContent = "—";
    $("#speedResult").textContent = "Masukkan jarak dan waktu yang valid.";
    return;
  }
  const seconds = Math.round((duration * 60) / distance);
  const minutes = Math.floor(seconds / 60);
  const remainder = String(seconds % 60).padStart(2, "0");
  const speed = (distance / (duration / 60)).toLocaleString("id-ID", { maximumFractionDigits: 1 });
  $("#paceResult").innerHTML = `${minutes}:${remainder} <small>/ km</small>`;
  $("#speedResult").textContent = `Kecepatan rata-rata ${speed} km/jam`;
}
$("#paceForm").addEventListener("submit", (event) => event.preventDefault());
$("#paceForm").addEventListener("input", calculatePace);
calculatePace();
  
