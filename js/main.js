// WAJIB DISESUAIKAN: gunakan kode negara 62, tanpa tanda +, spasi, atau angka 0 di depan.
    const WHATSAPP_NUMBER = "6281255151323";
    const DEFAULT_MESSAGE = "Halo Titik.Koma.Dev, saya tertarik membuat website untuk bisnis saya. Boleh konsultasi?";
    function waUrl(message) {
      if (!/^62\d{8,15}$/.test(WHATSAPP_NUMBER)) return "https://wa.me/?text=" + encodeURIComponent(message);
      return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
    }
    document.getElementById("main-wa").href = waUrl(DEFAULT_MESSAGE);
    document.getElementById("floating-wa").href = waUrl(DEFAULT_MESSAGE);
    document.getElementById("year").textContent = new Date().getFullYear();

    document.querySelectorAll(".package-link").forEach(link => {
      link.addEventListener("click", () => {
        const pkg = link.dataset.package || "paket website";
        document.getElementById("main-wa").href = waUrl("Halo Titik.Koma.Dev, saya tertarik dengan paket " + pkg + ". Boleh minta informasi lebih lanjut?");
      });
    });

    const cardScene = document.getElementById("developer-card-scene");
    const developerCard = document.getElementById("developer-card");
    if (cardScene && developerCard) {
      const flipCard = () => developerCard.classList.toggle("is-flipped");
      cardScene.addEventListener("click", flipCard);
      cardScene.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          flipCard();
        }
      });
      cardScene.addEventListener("pointermove", event => {
        if (developerCard.classList.contains("is-flipped") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = cardScene.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        developerCard.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
      });
      cardScene.addEventListener("pointerleave", () => {
        if (!developerCard.classList.contains("is-flipped")) developerCard.style.transform = "";
      });
    }

    document.querySelectorAll(".faq-question").forEach(button => {
      button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const isOpen = item.classList.toggle("active");
        button.setAttribute("aria-expanded", String(isOpen));
      });
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: .12});
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
