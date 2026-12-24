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
      title: "Minha foto preferida",
      text: "Meu amor, essa é uma das nossas fotos mais bonitas. ❤️",
      photo: "fotos/IMG-20261212-WA0109.jpg"
    },

    {
      title: "Eu e você",
      text: "Foi uma das fotos que eu mais apreciei e até ficou em um fundo de conversa nosso.",
      photo: "fotos/IMG-20260814-WA0140.jpg"
    },

    {
      title: "Sol na cara",
      text: "Eu amo demais essa foto pelas memórias que ela carrega, um dia bem loco no jardim botânico.",
      photo: "fotos/IMG-20260928-WA0095.jpg"
    },

    {
      title: "Eu arrumando o cabelo",
      text: "Essa ficou muito fofa por que não tem cara de ser uma foto forçada, sabe?.",
      photo: "fotos/IMG-20260928-WA0096.jpg"
    },

    {
      title: "Beijocas",
      text: "Outra do dia do jardim, foi um dos melhores passeios que tivemos juntos, sério.",
      photo: "fotos/IMG-20260928-WA0097.jpg"
    },

    {
      title: "A gente na sua casinha",
      text: "Gosto de olhar para essa foto e imaginar a gente adulto dividindo nossa cama na ilha.",
      photo: "fotos/IMG-20261004-WA0010.jpg"
    },

    {
      title: "Você bem fortinho",
      text: "Também uma das fotos mais loucas e legais que a gente tem juntos.",
      photo: "fotos/IMG-20261113-WA0024.jpg"
    },

    {
      title: "O filtro",
      text: "Gosto de lembrar desse dia, eu lembro de como eu fiquei estranhando você querer tirar uma foto comigo. E foi nesse dia que a gente falou que se amava pela primeira vez KKKK",
      photo: "fotos/IMG-20261127-WA0047.jpg"
    },

    {
      title: "Oi, escondida",
      text: "Essa foto é uma das mais fofas, ok.",
      photo: "fotos/IMG-20261205-WA0048.jpeg"
    },

    {
      title: "Nós no mueller",
      text: "Eu amo todos os rolês que a gente dá e esse foi um dos mais fofos e calmos.",
      photo: "fotos/IMG-20261212-WA0112.jpg"
    },

    {
      title: "Feliz Natal!",
      text: "Nossa fotinha mais recente que ficou uma gracinha. Eu te amo muito meu amorzinho. ❤️",
      photo: "fotos/IMG-20261222-WA0009.jpeg"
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
      text: "Obrigada por ter mandado aquela mensagem naquele dia, eu agradeço todos os dias por ter você ao meu lado e adoro ver você evoluir cada vez mais e se tornar alguém tão incrível, eu te admiro muito meu amor. ❤️"
    },

    {
      title: "Uma surpresa dourada ✨",
      text: "Quero dizer apenas que antes eu não me via em algum futuro, nem sequer pensava nisso e planejava só levar a vida como fosse de ser, mas com você do meu lado agora eu sei o que eu quero. Eu não minto quando digo que quero passar uma vida inteira com você, é muita verdade nisso. Saiba que eu vou estar aqui com você sempre e também em outras vidas."
    },

    {
      title: "Seu último presente 🎄",
      text: "Você foi meu melhor presentinho de aniversário atrasado KKKK eu fiz esse site de todo meu coração e espero que você tenha gostado, eu te amo muito. Feliz Natal, meu amor, Ashualak!"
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
