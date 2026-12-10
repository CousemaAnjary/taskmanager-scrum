const dateElement = document.querySelector('#current-date');

dateElement.textContent = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}).format(new Date());

