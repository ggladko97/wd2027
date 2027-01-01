const welcome = document.querySelector('#welcome');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (!location.hash && welcome.showModal) {
  welcome.showModal();
  welcome.querySelector('button').onclick = async () => {
    if (!reducedMotion.matches && welcome.animate) {
      await welcome.animate([{opacity: 1}, {opacity: 0}], 680).finished;
    }
    welcome.close();
    document.querySelector('h1').focus({preventScroll: true});
  };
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

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('waiting');
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll('h2, li, figure, #rsvp, .pin').forEach(element => {
    element.classList.add('waiting');
    reveal.observe(element);
  });
}

document.querySelector('#confirm').onclick = async () => {
  const text = 'Cześć! Potwierdzam obecność na Waszym weselu 5 czerwca 2027 r. Do zobaczenia!';
  if (navigator.share) {
    try {
      await navigator.share({text});
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  const reply = document.querySelector('#reply');
  reply.hidden = false;
  const message = reply.querySelector('textarea');
  message.value = text;
  message.select();
};
