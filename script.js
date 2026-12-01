// 1. ANIMASI SCROLL REVEAL (BERGERAK SETIAP KALI DIGULIR)
const aosElements = document.querySelectorAll("[data-aos]");
const aosTimers = new WeakMap();

const aosObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const el = entry.target;
      const delay = Number(el.getAttribute("data-aos-delay") || 0);

      if (entry.isIntersecting) {
        const timer = setTimeout(() => {
          el.classList.add("aos-animate");
        }, delay);
        aosTimers.set(el, timer);
      } else {
        // Reset saat keluar layar agar bergerak lagi ketika digulir kembali
        clearTimeout(aosTimers.get(el));
        el.classList.remove("aos-animate");
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -30px 0px",
  },
);

aosElements.forEach((el) => aosObserver.observe(el));

// 2. ACTIVE NAVBAR LINK SAAT SCROLL
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) {
      current = sec.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// 3. INTERAKSI ID CARD (FLIP & TILT 3D)
const idCard = document.getElementById("id-card");

function flipIdCard() {
  idCard.classList.toggle("flipped");
}

idCard.addEventListener("mousemove", (e) => {
  const rect = idCard.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  idCard.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
});

idCard.addEventListener("mouseleave", () => {
  idCard.style.transform = "rotateY(0deg) rotateX(0deg)";
});

// 4. SLIDER GAMBAR PADA KARTU PROYEK
function moveSlide(btn, direction) {
  const slider = btn.closest(".project-slider");
  const slides = slider.querySelectorAll(".slide");
  let activeIndex = Array.from(slides).findIndex((s) =>
    s.classList.contains("active"),
  );

  slides[activeIndex].classList.remove("active");
  activeIndex = (activeIndex + direction + slides.length) % slides.length;
  slides[activeIndex].classList.add("active");
}

// 5. POP-UP DETAIL PROYEK (SMOOTH SPRING MODAL)
const modalData = {
  hijaiyah: {
    badge: "GAME-BASED LEARNING • PROYEK KOMPETISI",
    title: "Game Edukasi Pengenalan Huruf Hijaiyah",
    html: `
      <p><strong>Peran Saya:</strong> Bertanggung jawab sebagai <em> Game Programmer </em> untuk seluruh logika kode dan interaksi di dalam game.</p>
      <ul>
        <li>Merancang alur perpindahan antarmuka mulai dari menu utama, pengenalan huruf hijaiyah, hingga mode evaluasi belajar.</li>
        <li>Menulis skrip pencocokan input pengguna dengan pelafalan audio huruf secara akurat.</li>
        <li>Membangun sistem penilaian dan umpan balik langsung agar pengguna mengetahui perkembangan belajarnya.</li>
      </ul>
    `,
  },
  webdev: {
    badge: "WEB DEVELOPMENT • PORTAL KOMPETISI",
    title: 'Website Portal Kompetisi "Competia"',
    html: `
      <p><strong>Peran Saya:</strong> Berperan sebagai <em>Web Programmer</em> dalam membangun fungsionalitas dan struktur halaman portal web Competia.</p>
      <ul>
        <li>Membangun katalog daftar kompetisi lengkap dengan fitur pencarian, pengurutan tenggat waktu (<em>deadline</em>), dan filter berdasarkan kategori lomba.</li>
        <li>Mengembangkan halaman formulir <em>Submit Lomba</em> serta <em>Hubungi Kami</em> yang terstruktur dan responsif.</li>
        <li>Menyusun tata letak antarmuka halaman artikel/blog serta bagian profil tim pengembang agar nyaman diakses di berbagai ukuran layar.</li>
      </ul>
    `,
  },
  lms: {
    badge: "WEB IMAGE EDITOR • SELESAI",
    title: "PixelLab — Studio Edit Warna & Filter Berbasis Web",
    html: `
      <p><strong>Peran Saya:</strong> Pengembang individu pada mata kuliah <em>Desain dan Pemrograman Web</em>.</p>
      <ul>
        <li>Membangun antarmuka editor foto interaktif menggunakan <strong>HTML5, CSS3, dan JavaScript Canvas</strong> yang berjalan langsung di browser.</li>
        <li>Mengimplementasikan pengaturan <em>tone</em> warna secara <em>real-time</em> meliputi <em>Brightness</em>, <em>Contrast</em>, <em>Saturation</em>, <em>Grayscale</em>, dan <em>Blur</em> beserta kode parameter yang dapat disalin.</li>
        <li>Menyediakan koleksi <em>preset</em> warna siap pakai (<em>Vivid Cinema</em>, <em>Noir Monochrome</em>) serta fitur unduh/ekspor hasil foto.</li>
      </ul>
    `,
  },
};

function openProjectModal(key) {
  const item = modalData[key];
  document.getElementById("modal-badge").textContent = item.badge;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-body").innerHTML = item.html;
  document.getElementById("detail-modal").classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

function closeModalBackdrop(event, id) {
  if (event.target.id === id) {
    closeModal(id);
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal("detail-modal");
  }
});

// 6. MINAT KAJIAN & RENCANA PENGEMBANGAN KE DEPAN
const researchTopics = {
  game: {
    title: "Pengembangan Game Edukasi Berbasis Logika & Algoritma",
    desc: "Ke depannya, saya berencana memperdalam pengembangan <em>game</em> edukasi dengan menerapkan mekanik <em>Game-Based Learning</em> yang lebih terstruktur. Tujuannya adalah menciptakan media pembelajaran interaktif yang tidak hanya menarik secara visual, tetapi juga mampu melatih pola pikir logis dan pemecahan masalah pengguna secara bertahap melalui sistem tantangan, umpan balik otomatis, dan evaluasi hasil belajar yang terukur.",
  },
  ai: {
    title:
      "Integrasi Artificial Intelligence & Large Language Model (LLM) untuk Edukasi",
    desc: "Saya tertarik mengeksplorasi pemanfaatan kecerdasan buatan dan model bahasa besar (LLM) sebagai asisten belajar interaktif yang adaptif. Fokus pengembangannya adalah membantu siswa memahami konsep-konsep abstrak seperti algoritma pemrograman melalui bimbingan bertahap, simulasi tanya-jawab kontekstual, serta penyesuaian tingkat kesulitan materi berdasarkan kemampuan masing-masing pengguna.",
  },
  vr: {
    title:
      "Media Pembelajaran Imersif Berbasis Virtual Reality (VR) & Augmented Reality (AR)",
    desc: "Berangkat dari pengenalan teknologi imersif di perkuliahan, saya ingin mengembangkan media simulasi visual berbasis VR/AR untuk materi pembelajaran yang sulit diamati secara langsung. Dengan menghadirkan lingkungan tiga dimensi yang interaktif, pengguna diharapkan dapat memahami cara kerja sistem maupun konsep teknis secara lebih nyata dan mudah diingat.",
  },
  iot: {
    title: "Pengembangan Sistem Terintegrasi Berbasis IoT & Cloud Computing",
    desc: "Dengan memadukan latar belakang Teknik Komputer dan Jaringan (TKJ) serta pemrograman web, saya berencana mempelajari arsitektur <em>Internet of Things</em> (IoT) dan komputasi awan. Rencana jangka panjangnya adalah merancang purwarupa sistem pemantauan atau alat bantu praktik interaktif yang menghubungkan perangkat keras dengan antarmuka web secara waktu nyata (<em>real-time</em>).",
  },
};

function selectTopic(key, btn) {
  document
    .querySelectorAll(".res-chip")
    .forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");

  const output = document.getElementById("topic-output");
  output.style.opacity = "0";
  output.style.transform = "translateY(8px)";

  setTimeout(() => {
    const data = researchTopics[key];
    output.innerHTML = `
      <h4>${data.title}</h4>
      <p>${data.desc}</p>
    `;
    output.style.opacity = "1";
    output.style.transform = "translateY(0)";
  }, 160);
}
