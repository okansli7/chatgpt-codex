// ===============================
// Yanimdavale - script.js
// ===============================

const WHATSAPP_NUMBER = "905467875184"; // +90 546 787 51 84

const buildWaLink = (text) => {
  const msg = encodeURIComponent(text);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
};

const setWaLinks = () => {
  const baseText = "Merhaba Yanimdavale! Şoförlü vale hizmeti için rezervasyon yapmak istiyorum.";

  const links = [
    { id: "waFloat", text: baseText },
    { id: "waTop", text: baseText },
    { id: "waNav", text: baseText },
    { id: "waQuick", text: baseText },
    { id: "waPrice", text: "Merhaba Yanimdavale! Hemen fiyat almak istiyorum. Konum + saat paylaşacağım." },
    { id: "waPkg1", text: "Merhaba Yanimdavale! Tek yön / saatlik şoför için fiyat almak istiyorum." },
    { id: "waPkg2", text: "Merhaba Yanimdavale! Gidiş–dönüş (Konfor) paket için fiyat almak istiyorum." },
    { id: "waPkg3", text: "Merhaba Yanimdavale! Kurumsal / VIP paket için teklif almak istiyorum." },
  ];

  links.forEach(({ id, text }) => {
    const el = document.getElementById(id);
    if (el) el.href = buildWaLink(text);
  });
};

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
if (burger && menu) {
  burger.addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => menu.classList.remove("open"));
  });
}

const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);

    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("email") || "").toString().trim();
    const pickup = (data.get("pickup") || "").toString().trim();
    const dropoff = (data.get("dropoff") || "").toString().trim();
    const datetime = (data.get("datetime") || "").toString().trim();
    const note = (data.get("message") || "-").toString().trim();

    const text =
`Merhaba Yanimdavale!
Şoförlü vale için rezervasyon talebi:

Ad Soyad: ${name}
Telefon: ${phone}
Alış Konumu: ${pickup}
Bırakış Konumu: ${dropoff}
Tarih / Saat: ${datetime}
Not: ${note}`;

    window.open(buildWaLink(text), "_blank", "noopener,noreferrer");
  });
}

const slider = document.getElementById("heroSlider");
if (slider) {
  const slides = Array.from(slider.querySelectorAll(".hero-slide"));
  const dotsWrap = slider.querySelector(".hero-dots");

  if (slides.length && dotsWrap) {
    let index = slides.findIndex((s) => s.classList.contains("is-active"));
    if (index < 0) index = 0;

    dotsWrap.innerHTML = "";
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hero-dot" + (i === index ? " active" : "");
      b.setAttribute("aria-label", `Slide ${i + 1}`);
      b.addEventListener("click", () => {
        go(i);
        resetAuto();
      });
      dotsWrap.appendChild(b);
    });

    const renderDots = () => {
      const dots = Array.from(dotsWrap.querySelectorAll(".hero-dot"));
      dots.forEach((d, i) => d.classList.toggle("active", i === index));
    };

    const go = (i) => {
      slides[index].classList.remove("is-active");
      index = (i + slides.length) % slides.length;
      slides[index].classList.add("is-active");
      renderDots();
    };

    let timer = setInterval(() => go(index + 1), 10000);

    const resetAuto = () => {
      clearInterval(timer);
      timer = setInterval(() => go(index + 1), 10000);
    };

    slider.addEventListener("mouseenter", () => clearInterval(timer));
    slider.addEventListener("mouseleave", resetAuto);
  }
}

setWaLinks();

const waPriceBtn = document.getElementById("waPrice");
if (waPriceBtn) {
  waPriceBtn.addEventListener("click", () => {
    waPriceBtn.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    const baseText = "Merhaba Yanimdavale! Hemen fiyat almak istiyorum. Konum + saat bilgilerini aşağıya ekleyeceğim.";
    const locationText = "Konum: (örnek: Kadıköy)";
    const timeText = "Saat: (örnek: 21:30)";
    const finalMessage = `${baseText}\n${locationText}\n${timeText}`;

    window.open(buildWaLink(finalMessage), "_blank", "noopener,noreferrer");
  });
}

const themeToggleBtn = document.getElementById("themeToggle");
const body = document.body;

const setTheme = (theme) => {
  body.classList.remove("theme-light", "theme-dark");
  body.classList.add(theme);
  localStorage.setItem("theme", theme);
  if (themeToggleBtn) {
    themeToggleBtn.querySelector(".theme-toggle-icon").textContent = theme === "theme-dark" ? "☀️" : "🌙";
  }
};

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "theme-dark" || savedTheme === "theme-light") {
  setTheme(savedTheme);
} else {
  setTheme("theme-light");
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const isDarkMode = body.classList.contains("theme-dark");
    setTheme(isDarkMode ? "theme-light" : "theme-dark");
  });
}
