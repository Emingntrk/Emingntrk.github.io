const languageButtons = document.querySelectorAll('[data-lang]');
const translatedElements = document.querySelectorAll('[data-en][data-tr]');

function setLanguage(language) {
  const selected = language === 'tr' ? 'tr' : 'en';
  document.documentElement.lang = selected;
  translatedElements.forEach(element => {
    element.textContent = element.dataset[selected];
  });
  languageButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === selected));
  });
  try {
    localStorage.setItem('portfolio-language', selected);
  } catch {
    // The page remains usable when browser storage is unavailable.
  }
}

languageButtons.forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

let preferredLanguage = 'en';
try {
  preferredLanguage = localStorage.getItem('portfolio-language') || 'en';
} catch {
  // Use English when browser storage is unavailable.
}
setLanguage(preferredLanguage);
document.getElementById('year').textContent = new Date().getFullYear();
