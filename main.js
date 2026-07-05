const duaas = [
    "اللهم احفظ أهل غزة، وكن لهم عونًا ونصيرًا.",
    "اللهم اربط على قلوبهم، وثبّت أقدامهم، وانصرهم على من عاداهم.",
    "اللهم اشفِ جرحاهم، وتقبّل شهداءهم، وفكّ أسر أسراهم.",
    "اللهم اجعل غزة آمنة مطمئنة، وارزقها من كل خير.",
    "اللهم عليك بالظالمين فإنهم لا يعجزونك."
  ];

  let currentIndex = 0;

  function updateDuaa() {
    const duaaText = document.getElementById('duaaText');
    duaaText.textContent = duaas[currentIndex];
  }

  function nextDuaa() {
    currentIndex = (currentIndex + 1) % duaas.length;
    updateDuaa();
  }

  function prevDuaa() {
    currentIndex = (currentIndex - 1 + duaas.length) % duaas.length;
    updateDuaa();
  }

  function toggleMenu() {
    const nav = document.querySelector('nav');
    const hamburger = document.querySelector('.hamburger');
    nav.classList.toggle('active');
    hamburger.classList.toggle('active');
  }
