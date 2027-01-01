const welcome = document.querySelector('#welcome');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (!location.hash && welcome.showModal) {
  const seal = welcome.querySelector('.seal');
  const names = document.querySelector('h1');
  welcome.showModal();
  const timer = setTimeout(openInvitation, 5000);
  seal.addEventListener('click', openInvitation);
  welcome.addEventListener('close', () => {
    clearTimeout(timer);
    names.focus({preventScroll: true});
  });

  function openInvitation() {
    clearTimeout(timer);
    seal.removeEventListener('click', openInvitation);
    if (!welcome.open) return;
    if (reducedMotion.matches || !welcome.animate) {
      welcome.close();
      return;
    }

    // Let the photograph develop behind the paper as the seal lifts.
    if (location.protocol !== 'file:') {
      import('./assets/moments/moments.js').catch(() => { /* The unfiltered photo remains visible. */ });
    }
    seal.animate([
      {transform: 'scale(1)'},
      {transform: 'scale(.94)', offset: .16},
      {transform: 'translateY(-28px) scale(1.13)', opacity: 1, offset: .62},
      {transform: 'translateY(-50px) scale(1.16)', opacity: 0}
    ], {duration: 950, easing: 'ease-in-out', fill: 'forwards'});
    welcome.querySelector('.invitation').animate([
      {opacity: 1}, {opacity: 0, transform: 'translateY(-12px)'}
    ], {delay: 450, duration: 500, easing: 'ease-in', fill: 'forwards'});
    welcome.animate([{opacity: 1}, {opacity: 0}], {
      delay: 500, duration: 1200, easing: 'ease-in-out', fill: 'forwards'
    });
    const reveal = document.querySelector('.details').animate([
      {opacity: 0, transform: 'translateY(22px)'},
      {opacity: 1, transform: 'translateY(0)'}
    ], {delay: 1000, duration: 1400, easing: 'cubic-bezier(.22,.72,.24,1)', fill: 'backwards'});
    reveal.onfinish = () => welcome.close();
    welcome.addEventListener('close', () => reveal.cancel(), {once: true});
  }
}

const start = Date.parse(document.querySelector('time.date').dateTime);
const countdown = document.querySelector('#countdown');
const fields = countdown.querySelectorAll('b');
function tick() {
  const seconds = Math.ceil((start - Date.now()) / 1000);
  countdown.hidden = seconds <= 0;
  if (countdown.hidden) return;
  const values = [seconds / 86400, seconds / 3600 % 24, seconds / 60 % 60, seconds % 60];
  fields.forEach((field, i) => {
    field.textContent = String(Math.floor(values[i])).padStart(2, '0');
  });
  setTimeout(tick, 1000);
}
tick();

document.querySelectorAll('.confirm').forEach(button => {
  button.addEventListener('click', () => {
    const reply = document.getElementById(button.getAttribute('aria-describedby'));
    reply.textContent = 'Potwierdzanie obecności będzie dostępne wkrótce. Twoja odpowiedź nie została wysłana.';
  });
});
