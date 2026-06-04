const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const modalOverlay = document.getElementById('modal-overlay');
const btnClose = document.getElementById('btn-close');

// Na samom startu prebacujemo dugme u fixed ili absolute poziciju 
// da bi pretraživač odmah znao tačne fiksne dimenzije dugmeta
btnNo.style.position = 'fixed';

function flee() {
  // 1. Dobijamo tačne dimenzije ekrana u realnom vremenu
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  // 2. Dobijamo tačne dimenzije dugmeta (npr. širina oko 80px, visina oko 45px)
  const btnWidth = btnNo.offsetWidth;
  const btnHeight = btnNo.offsetHeight;

  // 3. Izračunavamo maksimalne sigurne koordinate da dugme nikada ne izleti van ekrana
  // Oduzimamo dodatnih 30px kao sigurnosnu zonu od ivica ekrana
  const maxX = screenWidth - btnWidth - 30;
  const maxY = screenHeight - btnHeight - 30;

  // 4. Generišemo nasumične koordinte (Math.max osigurava da ne ode u minus ili nulu)
  const randomX = Math.max(30, Math.floor(Math.random() * maxX));
  const randomY = Math.max(30, Math.floor(Math.random() * maxY));

  // 5. Primena novih koordinata
  btnNo.style.left = `${randomX}px`;
  btnNo.style.top = `${randomY}px`;
}

// Rešenje za desktop: Dugme beži bez prestanka čim miš krene da uđe na njegovu površinu
btnNo.addEventListener('mouseenter', () => {
  flee();
});

// Dodatni osigurač za desktop: Ako korisnik uspe da klikne (npr. brzim prečicama), 
// odmah ga pomeri i poništi klik
btnNo.addEventListener('click', (e) => {
  e.preventDefault();
  flee();
});

// Rešenje za mobilne telefone: Beži čim prst krene da dodirne dugme
btnNo.addEventListener('touchstart', (e) => {
  e.preventDefault(); // Zaustavlja standardni klik na mobilnom
  flee();
});

// Otvaranje modala na klik "Yes"
btnYes.addEventListener('click', () => {
  modalOverlay.classList.add('active');
});

// Zatvaranje modala na klik "Dogovoreno!"
btnClose.addEventListener('click', () => {
  modalOverlay.classList.remove('active');
  
  // Opciono: Vrati dugme na početno mesto kada se modal zatvori
  btnNo.style.position = 'relative';
  btnNo.style.left = 'auto';
  btnNo.style.top = 'auto';
});