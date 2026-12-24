document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // CONTADOR DESDE 03/06/2026
  // =====================================

  const startDate = new Date(2026, 5, 3, 0, 0, 0);

  function updateCounter() {
    const now = new Date();
    let difference = Math.max(0, now - startDate);

    const days = Math.floor(difference / 86400000);
    difference %= 86400000;

    const hours = Math.floor(difference / 3600000);
    difference %= 3600000;

    const minutes = Math.floor(difference / 60000);
    difference %= 60000;

    const seconds = Math.floor(difference / 1000);

    document.getElementById("days").textContent =
      `${days} dias`;

    document.getElementById("clock").textContent =
      `${String(hours).padStart(2, "0")}:` +
      `${String(minutes).padStart(2, "0")}:` +
      `${String(seconds).padStart(2, "0")}`;
  }

  updateCounter();
  setInterval(updateCounter, 1000);


  // =====================================
  // 11 BOLINHAS E SUAS FOTOGRAFIAS
  // =====================================

  const ornaments = [

    // BOLINHA 1 - FOTO FAVORITA NO TOPO
    {
      title: "Nossa foto favorita",
      text: "Aqui vai uma lembrança especial nossa. ❤️",
      photo: "fotos/IMG-20261212-WA0109.jpg"
    },

    {
      title: "Um momento especial",
      text: "Um daqueles momentos que merecem ficar guardados para sempre.",
      photo: "fotos/IMG-20260614-WA0140.jpg"
    },

    {
      title: "Você e eu",
      text: "Uma foto, uma lembrança e tantos sentimentos envolvidos.",
      photo: "fotos/IMG-20260928-WA0095.jpg"
    },

    {
      title: "Meu sorriso favorito",
      text: "Algumas pessoas tornam os dias mais especiais simplesmente por existirem.",
      photo: "fotos/IMG-20260928-WA0096.jpg"
    },

    {
      title: "Nossa história",
      text: "Cada momento faz parte de uma história que ainda estamos escrevendo.",
      photo: "fotos/IMG-20260928-WA0097.jpg"
    },

    {
      title: "Um carinho",
      text: "Que nunca faltem motivos para sorrirmos juntos.",
      photo: "fotos/IMG-20261004-WA0010.jpg"
    },

    {
      title: "Minha companhia",
      text: "Os momentos mais simples também podem se tornar inesquecíveis.",
      photo: "fotos/IMG-20261113-WA0024.jpg"
    },

    {
      title: "Uma memória",
      text: "Quero guardar com carinho cada pedacinho da nossa história.",
      photo: "fotos/IMG-20261127-WA0047.jpg"
    },

    {
      title: "Meu presente",
      text: "Entre tantas coisas bonitas, conhecer você foi uma surpresa especial.",
      photo: "fotos/IMG-20261205-WA0048.jpeg"
    },

    {
      title: "Mais uma lembrança",
      text: "Que venham muitos outros momentos para recordar.",
      photo: "fotos/IMG-20261212-WA0113.jpg"
    },

    {
      title: "Feliz Natal!",
      text: "Que este Natal seja mais uma lembrança bonita da nossa história. ❤️",
      photo: "fotos/IMG-20261222-WA0059.jpeg"
    }

  ];


  // =====================================
  // POSIÇÕES DAS 11 BOLINHAS
  // =====================================

  const positions = [
    { left: 50, top: 21 },
    { left: 36, top: 37 },
    { left: 64, top: 37 },
    { left: 26, top: 54 },
    { left: 48, top: 51 },
    { left: 72, top: 54 },
    { left: 18, top: 70 },
    { left: 38, top: 69 },
    { left: 61, top: 69 },
    { left: 82, top: 70 },
    { left: 50, top: 84 }
  ];

  const ornamentsContainer =
    document.getElementById("ornaments");

  ornaments.forEach((ornament, index) => {

    const ball = document.createElement("button");

    ball.className = "ornament";
    ball.type = "button";

    ball.setAttribute(
      "aria-label",
      `Abrir bolinha ${index + 1}: ${ornament.title}`
    );

    ball.style.left = `${positions[index].left}%`;
    ball.style.top = `${positions[index].top}%`;
    ball.style.transform = "translate(-50%, -50%)";

    // Foto
    const photo = document.createElement("img");

    photo.src = ornament.photo;
    photo.alt = `Fotografia da lembrança ${index + 1}`;

    ball.appendChild(photo);

    ball.classList.add("has-photo");

    // Abrir a cartinha
    ball.addEventListener("click", () => {
      openModal(ornament.title, ornament.text);
    });

    ornamentsContainer.appendChild(ball);

  });


  // =====================================
  // PISCA-PISCAS
  // =====================================

  const lightsContainer =
    document.getElementById("lights");

  const lightPositions = [
    [40, 19], [60, 20],
    [33, 29], [48, 32], [67, 30],
    [25, 42], [43, 43], [58, 42], [75, 43],
    [18, 55], [35, 57], [55, 55], [70, 57], [83, 55],
    [13, 69], [29, 73], [48, 72], [67, 73], [87, 69],
    [23, 83], [41, 82], [61, 84], [78, 81]
  ];

  lightPositions.forEach((position, index) => {

    const light = document.createElement("span");

    light.className = "light";
    light.style.left = `${position[0]}%`;
    light.style.top = `${position[1]}%`;

    light.style.animationDelay =
      `${(index % 5) * 0.25}s`;

    lightsContainer.appendChild(light);

  });


  // =====================================
  // CAIXINHAS DE MENSAGENS
  // =====================================

  const modal = document.getElementById("modal");

  const modalTitle =
    document.getElementById("modalTitle");

  const modalText =
    document.getElementById("modalText");

  const closeModal =
    document.getElementById("closeModal");

  function openModal(title, text) {

    modalTitle.textContent = title;
    modalText.textContent = text;

    modal.classList.add("active");

    document.body.style.overflow = "hidden";

    closeModal.focus();

  }

  function closeBox() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

  }

  closeModal.addEventListener("click", closeBox);

  modal.addEventListener("click", (event) => {

    if (event.target === modal) {
      closeBox();
    }

  });

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      closeBox();
    }

  });


  // =====================================
  // PRESENTES
  // =====================================

  const gifts = [

    {
      title: "Um presente para você 🎁",
      text: "Este presente é só uma pequena forma de demonstrar o quanto você é especial. Feliz Natal! ❤️"
    },

    {
      title: "Uma surpresa dourada ✨",
      text: "Que a nossa história continue cheia de momentos bonitos, carinho e lembranças especiais."
    },

    {
      title: "Meu último presente 🎄",
      text: "O presente mais bonito é poder compartilhar momentos especiais com você. Feliz Natal, Dudu!"
    }

  ];

  document.querySelectorAll(".gift").forEach((gift) => {

    gift.addEventListener("click", () => {

      const index = Number(gift.dataset.gift);

      const selectedGift = gifts[index];

      if (selectedGift) {

        openModal(
          selectedGift.title,
          selectedGift.text
        );

      }

    });

  });


  // =====================================
  // NEVE ANIMADA
  // =====================================

  const snow = document.getElementById("snow");

  for (let i = 0; i < 35; i++) {

    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = "❄";

    flake.style.left = `${Math.random() * 100}%`;

    flake.style.fontSize =
      `${8 + Math.random() * 12}px`;

    flake.style.animationDuration =
      `${7 + Math.random() * 12}s`;

    flake.style.animationDelay =
      `${Math.random() * 10}s`;

    snow.appendChild(flake);

  }

});
