const partyDate = new Date("October 30, 2026 19:00:00").getTime();
const countdownElement = document.getElementById("countdown");

const updateCountdown = setInterval(function () {
  const now = new Date().getTime();
  const distance = partyDate - now;

  // Cálculo do tempo
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Exibe o resultado no elemento
  countdownElement.innerHTML =
    days +
    " dias | " +
    hours +
    " horas | " +
    minutes +
    " minutos | " +
    seconds +
    " segundos";

  // Quando a contagem terminar
  if (distance < 0) {
    clearInterval(updateCountdown);
    countdownElement.innerHTML = "A FESTA COMEÇOU! CORRA!";
  }
}, 1000);
