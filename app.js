const languageButtons = document.querySelectorAll('[data-lang]');
const translatedElements = document.querySelectorAll('[data-en][data-tr]');

function setLanguage(language) {
  const selected = language === 'tr' ? 'tr' : 'en';
  document.documentElement.lang = selected;
  translatedElements.forEach(element => {
    element.textContent = element.dataset[selected];
  });
  document.querySelectorAll('[data-en-label][data-tr-label]').forEach(element => {
    element.setAttribute('aria-label', element.dataset[selected + 'Label']);
  });
  languageButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === selected));
  });
  try {
    localStorage.setItem('portfolio-language', selected);
  } catch {
    // Storage fallback
  }
}

languageButtons.forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

let preferredLanguage = 'en';
try {
  preferredLanguage = localStorage.getItem('portfolio-language') || 'en';
} catch {
  // Default language
}
setLanguage(preferredLanguage);
document.getElementById('year').textContent = new Date().getFullYear();

const projectTrack = document.getElementById('project-track');
const projectPrev = document.getElementById('project-prev');
const projectNext = document.getElementById('project-next');
const projectPosition = document.getElementById('project-position');
const projectCards = [...projectTrack.querySelectorAll('.project')];
const projectPages = [];
const pageSize = 3;
for (let start = 0; start < projectCards.length; start += pageSize) {
  const page = document.createElement('div');
  page.className = 'project-page';
  page.append(...projectCards.slice(start, start + pageSize));
  projectTrack.append(page);
  projectPages.push(page);
}
projectTrack.classList.add('is-paged');
let projectIndex = 0;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function updateProjectControls() {
  if (!projectPages.length) {
    projectPrev.disabled = projectNext.disabled = true;
    projectPosition.textContent = '00 / 00';
    return;
  }
  const left = projectTrack.getBoundingClientRect().left;
  const distances = projectPages.map(page => Math.abs(page.getBoundingClientRect().left - left));
  projectIndex = distances.indexOf(Math.min(...distances));
  projectPrev.disabled = projectIndex === 0;
  projectNext.disabled = projectIndex === projectPages.length - 1;
  const label = String(projectIndex + 1).padStart(2,'0') + ' / ' + String(projectPages.length).padStart(2,'0');
  if (projectPosition.textContent !== label) projectPosition.textContent = label;
}
function showProjectPage(index) {
  const page = projectPages[Math.max(0,Math.min(projectPages.length - 1,index))];
  if (!page) return;
  const left = page.getBoundingClientRect().left - projectTrack.getBoundingClientRect().left + projectTrack.scrollLeft;
  projectTrack.scrollTo({left,behavior:reducedMotion.matches ? 'auto' : 'smooth'});
}
projectPrev.addEventListener('click',() => showProjectPage(projectIndex - 1));
projectNext.addEventListener('click',() => showProjectPage(projectIndex + 1));
projectTrack.addEventListener('keydown',event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showProjectPage(projectIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
projectTrack.addEventListener('scroll',updateProjectControls,{passive:true});
window.addEventListener('resize',updateProjectControls);
updateProjectControls();
