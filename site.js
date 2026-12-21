const filters = document.querySelector('.filters');
const buttons = Array.from(filters.querySelectorAll('button'));
const papers = Array.from(document.querySelectorAll('.papers article'));
const status = document.getElementById('results');
function applyFilter(key, announce) {
  let count = 0;
  for (const paper of papers) {
    paper.hidden = key !== 'all' && paper.dataset.topic !== key;
    if (!paper.hidden) count++;
  }
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === key));
  if (announce) status.textContent = count + (count === 1 ? ' paper shown' : ' papers shown');
}
filters.hidden = false;
for (const button of buttons) button.addEventListener('click', () => applyFilter(button.dataset.filter, true));
for (const link of document.querySelectorAll('.directions a')) link.addEventListener('click', () => applyFilter('all', false));
window.addEventListener('hashchange', () => {
  const id = window.location.hash.substring(1);
  if (papers.some(paper => paper.id === id && paper.hidden)) {
    applyFilter('all', false);
    document.getElementById(id)?.scrollIntoView();
  }
});
