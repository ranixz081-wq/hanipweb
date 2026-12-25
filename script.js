// =========================================
// 1. DATA MATERI (Modular & kaya elemen visual)
// =========================================
const materiData = {
  hipertensi: {
    title: "Hipertensi",
    slides: [
      {
        label: "Pengenalan",
        shortLabel: "Pengenalan",
        theme: "theme-blue",
        accentColor: "#1B4965",
        icon: "pulse",
        heading: "Apa Itu Hipertensi?",
        paragraphs: [
          "Slot pengenalan singkat mengenai tekanan darah tinggi dengan bahasa sederhana bagi masyarakat umum dan keluarga."
        ],
        chips: ["Media Ringkas", "Bahasa Ramah Awam", "Cocok Dibaca di HP"],
        points: [],
        note: "Draf sementara — isi final dan batasan definisi menunggu acuan resmi penelitian."
      },
      {
        label: "Faktor Risiko",
        shortLabel: "Risiko",
        theme: "theme-amber",
        accentColor: "#B45309",
        icon: "target",
        heading: "Apa Saja Faktor Pemicunya?",
        paragraphs: [
          "Beragam hal dapat meningkatkan risiko tekanan darah tinggi. Pemisahan dua kelompok ini memudahkan pembaca memahami apa yang bisa segera diperbaiki."
        ],
        cards: [
          {
            title: "Tidak Dapat Diubah",
            desc: "Slot contoh faktor bawaan (seperti usia atau riwayat keluarga)."
          },
          {
            title: "Dapat Diubah",
            desc: "Slot contoh kebiasaan harian (seperti pola makan, aktivitas fisik, atau manajemen stres)."
          }
        ],
        points: [],
        note: "Draf sementara — daftar poin final mengikuti literatur tim peneliti."
      },
      {
        label: "Deteksi & Tanda",
        shortLabel: "Deteksi",
        theme: "theme-teal",
        accentColor: "#1F6E65",
        icon: "gauge",
        heading: "Tanda & Pemeriksaan Tekanan Darah",
        paragraphs: [
          "Sebagian kasus dapat berlangsung tanpa keluhan jelas, sehingga pemeriksaan rutin penting untuk memantau dua angka berikut."
        ],
        metrics: [
          { label: "Angka Atas (Sistolik)", value: "Slot batas mmHg" },
          { label: "Angka Bawah (Diastolik)", value: "Slot batas mmHg" }
        ],
        points: [
          "Slot contoh keluhan umum bila tekanan darah meningkat.",
          "Slot pengingat posisi dan persiapan sebelum pengukuran."
        ],
        note: "Draf sementara — nilai batas klinis wajib disamakan dengan pedoman Bu Vira."
      },
      {
        label: "Kendali Harian",
        shortLabel: "Kendali",
        theme: "theme-green",
        accentColor: "#2D6A4F",
        icon: "shield",
        heading: "Langkah Sederhana di Rumah",
        paragraphs: [
          "Kebiasaan kecil yang dilakukan konsisten setiap hari membantu menjaga tekanan darah lebih stabil."
        ],
        listType: "checklist",
        points: [
          "Slot anjuran pola makan seimbang dan pembatasan natrium.",
          "Slot anjuran aktivitas fisik ringan yang sesuai kondisi.",
          "Slot pengingat jadwal kontrol dan kepatuhan terapi."
        ],
        note: "Draf sementara — sesuaikan dengan poin penyuluhan penelitian."
      },
      {
        label: "Tanda Bahaya",
        shortLabel: "Bahaya",
        theme: "theme-danger",
        accentColor: "#C1121F",
        icon: "warning",
        heading: "Kapan Harus Segera Periksa?",
        paragraphs: [
          "Bagian ini sengaja diberi warna merah khusus agar responden langsung mengenali kondisi yang membutuhkan penanganan segera."
        ],
        listType: "alert",
        points: [
          "Slot daftar tanda bahaya darurat sesuai pedoman klinis penelitian.",
          "Slot arahan cepat menuju fasilitas layanan kesehatan terdekat."
        ],
        note: "Draf sementara — kriteria rujukan wajib diverifikasi oleh tim peneliti."
      }
    ]
  }
};

// Pembuat ikon SVG murni (tanpa innerHTML / tanpa pustaka luar)
const SVG_NS = "http://www.w3.org/2000/svg";

function addSvgEl(parent, tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, val]) => el.setAttribute(key, String(val)));
  parent.appendChild(el);
  return el;
}

function buildIconSvg(name) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  if (name === "pulse") {
    addSvgEl(svg, "path", { d: "M3 12h4l3-7 4 14 3-7h4" });
  } else if (name === "target") {
    addSvgEl(svg, "circle", { cx: 12, cy: 12, r: 9 });
    addSvgEl(svg, "circle", { cx: 12, cy: 12, r: 5 });
    addSvgEl(svg, "circle", { cx: 12, cy: 12, r: 1.5, fill: "currentColor", stroke: "none" });
  } else if (name === "gauge") {
    addSvgEl(svg, "path", { d: "M3.34 19a10 10 0 1 1 17.32 0" });
    addSvgEl(svg, "path", { d: "M12 14l4-4" });
    addSvgEl(svg, "circle", { cx: 12, cy: 14, r: 1.4, fill: "currentColor", stroke: "none" });
  } else if (name === "shield") {
    addSvgEl(svg, "path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" });
    addSvgEl(svg, "path", { d: "M9 12l2 2 4-4" });
  } else if (name === "warning") {
    addSvgEl(svg, "path", {
      d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
    });
    addSvgEl(svg, "line", { x1: 12, y1: 9, x2: 12, y2: 13 });
    addSvgEl(svg, "circle", { cx: 12, cy: 17, r: 1, fill: "currentColor", stroke: "none" });
  }

  return svg;
}

// =========================================
// 2. DROPDOWN NAVIGASI "MATERI"
// =========================================
const navDropdown = document.getElementById("nav-dropdown");
const materiMenuBtn = document.getElementById("materi-menu-btn");
const materiDropdownMenu = document.getElementById("materi-dropdown-menu");

function setDropdownOpen(isOpen) {
  materiMenuBtn.setAttribute("aria-expanded", String(isOpen));
  materiDropdownMenu.hidden = !isOpen;
}

materiMenuBtn.addEventListener("click", () => {
  const isOpen = materiMenuBtn.getAttribute("aria-expanded") === "true";
  setDropdownOpen(!isOpen);
});

document.addEventListener("click", (event) => {
  if (!navDropdown.contains(event.target)) {
    setDropdownOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !materiDropdownMenu.hidden) {
    setDropdownOpen(false);
    materiMenuBtn.focus();
  }
});

// =========================================
// 3. BANNER CAROUSEL 2 SLIDE (Manual)
// =========================================
const bannerTrack = document.getElementById("banner-track");
const bannerSlides = Array.from(bannerTrack.querySelectorAll(".banner-slide"));
const bannerDots = Array.from(document.querySelectorAll(".banner-dot"));
const bannerPrevBtn = document.getElementById("banner-prev");
const bannerNextBtn = document.getElementById("banner-next");
const bannerCounter = document.getElementById("banner-counter");

let currentBanner = 0;

function updateBanner(index) {
  const total = bannerSlides.length;
  currentBanner = (index + total) % total;
  bannerTrack.style.transform = `translateX(-${currentBanner * 100}%)`;
  bannerCounter.textContent = `${currentBanner + 1} / ${total}`;

  bannerSlides.forEach((slide, i) => {
    const isActive = i === currentBanner;
    slide.setAttribute("aria-hidden", String(!isActive));
    const link = slide.querySelector("a");
    if (link) {
      link.tabIndex = isActive ? 0 : -1;
    }
  });

  bannerDots.forEach((dot, i) => {
    const isActive = i === currentBanner;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-current", String(isActive));
  });
}

bannerPrevBtn.addEventListener("click", () => updateBanner(currentBanner - 1));
bannerNextBtn.addEventListener("click", () => updateBanner(currentBanner + 1));

bannerDots.forEach((dot) => {
  dot.addEventListener("click", () => updateBanner(Number(dot.dataset.slide)));
});

// =========================================
// 4. SLIDE PRESENTASI & STEPPER
// =========================================
const materiSection = document.getElementById("materi");
const activeTopicName = document.getElementById("active-topic-name");
const slideDeck = document.getElementById("slide-deck");
const slideStepper = document.getElementById("slide-stepper");
const slideStage = document.getElementById("slide-stage");
const slideCounter = document.getElementById("slide-counter");
const slideProgressFill = document.getElementById("slide-progress-fill");
const slidePrevBtn = document.getElementById("slide-prev");
const slideNextBtn = document.getElementById("slide-next");
const toggleAllBtn = document.getElementById("toggle-all-btn");
const allSlidesView = document.getElementById("all-slides-view");

let currentTopicKey = "hipertensi";
let currentSlide = 0;
let isAllView = false;

function buildSlideCard(slide, index, total) {
  const article = document.createElement("article");
  article.className = `slide-card ${slide.theme || "theme-blue"}`;

  // Kepala slide: ikon SVG berwarna + judul
  const header = document.createElement("div");
  header.className = "slide-header";

  const iconBadge = document.createElement("div");
  iconBadge.className = "slide-icon-badge";
  iconBadge.appendChild(buildIconSvg(slide.icon || "pulse"));
  header.appendChild(iconBadge);

  const titleWrap = document.createElement("div");
  const kicker = document.createElement("span");
  kicker.className = "slide-kicker";
  kicker.textContent = `Bagian ${index + 1} dari ${total} \u2022 ${slide.label}`;
  titleWrap.appendChild(kicker);

  const heading = document.createElement("h3");
  heading.textContent = slide.heading;
  titleWrap.appendChild(heading);

  header.appendChild(titleWrap);
  article.appendChild(header);

  // Paragraf pengantar
  (slide.paragraphs || []).forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    article.appendChild(p);
  });

  // Chip sorotan opsional (Slide 1)
  if (slide.chips && slide.chips.length > 0) {
    const chipRow = document.createElement("div");
    chipRow.className = "chip-row";
    slide.chips.forEach((chipText) => {
      const chip = document.createElement("span");
      chip.className = "info-chip";
      chip.textContent = chipText;
      chipRow.appendChild(chip);
    });
    article.appendChild(chipRow);
  }

  // Mini-grid 2 kotak opsional (Slide 2)
  if (slide.cards && slide.cards.length > 0) {
    const grid = document.createElement("div");
    grid.className = "mini-grid";
    slide.cards.forEach((item) => {
      const box = document.createElement("div");
      box.className = "mini-card";
      const h4 = document.createElement("h4");
      h4.textContent = item.title;
      const desc = document.createElement("p");
      desc.textContent = item.desc;
      box.appendChild(h4);
      box.appendChild(desc);
      grid.appendChild(box);
    });
    article.appendChild(grid);
  }

  // Kartu angka tensi opsional (Slide 3)
  if (slide.metrics && slide.metrics.length > 0) {
    const meterBox = document.createElement("div");
    meterBox.className = "meter-box";
    slide.metrics.forEach((m) => {
      const item = document.createElement("div");
      item.className = "meter-item";
      const lbl = document.createElement("span");
      lbl.className = "meter-label";
      lbl.textContent = m.label;
      const val = document.createElement("span");
      val.className = "meter-value";
      val.textContent = m.value;
      item.appendChild(lbl);
      item.appendChild(val);
      meterBox.appendChild(item);
    });
    article.appendChild(meterBox);
  }

  // Daftar poin / checklist / peringatan
  if (slide.points && slide.points.length > 0) {
    const ul = document.createElement("ul");
    if (slide.listType === "checklist") {
      ul.className = "slide-list is-checklist";
    } else if (slide.listType === "alert") {
      ul.className = "slide-list is-alert";
    } else {
      ul.className = "slide-list";
    }
    slide.points.forEach((pointText) => {
      const li = document.createElement("li");
      li.textContent = pointText;
      ul.appendChild(li);
    });
    article.appendChild(ul);
  }

  // Catatan bawah
  if (slide.note) {
    const note = document.createElement("p");
    note.className = "slide-note";
    note.textContent = slide.note;
    article.appendChild(note);
  }

  return article;
}

function renderStepper() {
  const slides = materiData[currentTopicKey].slides;
  const pills = slides.map((slide, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `step-pill ${slide.theme || "theme-blue"}`;
    if (index === currentSlide) {
      btn.classList.add("is-active");
      btn.setAttribute("aria-current", "step");
    }

    const num = document.createElement("span");
    num.className = "step-num";
    num.textContent = String(index + 1);
    btn.appendChild(num);

    const lbl = document.createElement("span");
    lbl.textContent = slide.shortLabel || slide.label;
    btn.appendChild(lbl);

    btn.addEventListener("click", () => {
      currentSlide = index;
      renderActiveSlide();
    });

    return btn;
  });

  slideStepper.replaceChildren(...pills);
}

function renderActiveSlide() {
  const topic = materiData[currentTopicKey];
  const slides = topic.slides;
  const total = slides.length;
  const slide = slides[currentSlide];

  slideStage.replaceChildren(buildSlideCard(slide, currentSlide, total));
  slideCounter.textContent = `${currentSlide + 1} / ${total}`;
  slideProgressFill.style.width = `${((currentSlide + 1) / total) * 100}%`;
  slideProgressFill.style.backgroundColor = slide.accentColor || "#1B4965";

  renderStepper();

  slidePrevBtn.disabled = currentSlide === 0;
  slideNextBtn.disabled = currentSlide === total - 1;
  slideNextBtn.textContent = currentSlide === total - 1 ? "Akhir materi" : "Selanjutnya \u2192";
}

function renderAllSlides() {
  const slides = materiData[currentTopicKey].slides;
  const cards = slides.map((slide, index) => buildSlideCard(slide, index, slides.length));
  allSlidesView.replaceChildren(...cards);
}

function setAllView(showAll) {
  isAllView = showAll;
  slideDeck.hidden = showAll;
  allSlidesView.hidden = !showAll;
  toggleAllBtn.setAttribute("aria-pressed", String(showAll));
  toggleAllBtn.textContent = showAll ? "Kembali ke mode slide" : "Lihat semua slide";
}

function selectTopic(topicKey, scrollToSection) {
  if (!materiData[topicKey]) return;
  currentTopicKey = topicKey;
  currentSlide = 0;
  activeTopicName.textContent = materiData[topicKey].title;
  renderActiveSlide();
  renderAllSlides();
  setAllView(false);
  if (scrollToSection) {
    materiSection.scrollIntoView({ behavior: "smooth" });
  }
}

slidePrevBtn.addEventListener("click", () => {
  if (currentSlide > 0) {
    currentSlide -= 1;
    renderActiveSlide();
  }
});

slideNextBtn.addEventListener("click", () => {
  const total = materiData[currentTopicKey].slides.length;
  if (currentSlide < total - 1) {
    currentSlide += 1;
    renderActiveSlide();
  }
});

toggleAllBtn.addEventListener("click", () => setAllView(!isAllView));

materiSection.addEventListener("keydown", (event) => {
  if (isAllView) return;
  const total = materiData[currentTopicKey].slides.length;
  if (event.key === "ArrowLeft" && currentSlide > 0) {
    currentSlide -= 1;
    renderActiveSlide();
  } else if (event.key === "ArrowRight" && currentSlide < total - 1) {
    currentSlide += 1;
    renderActiveSlide();
  }
});

document.querySelectorAll("[data-topic]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setDropdownOpen(false);
    selectTopic(btn.dataset.topic, true);
  });
});

document.querySelectorAll("[data-open-topic]").forEach((link) => {
  link.addEventListener("click", () => selectTopic(link.dataset.openTopic, false));
});

updateBanner(0);
selectTopic("hipertensi", false);