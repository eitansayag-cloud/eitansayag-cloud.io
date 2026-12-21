const control = document.querySelector('.bib-search');
const input = document.querySelector('#find-paper');
const groups = Array.from(document.querySelectorAll('.bib-year'));
const live = document.querySelector('#bib-count');
const empty = document.querySelector('#bib-empty');
const normalize = value => value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '');
const catalogue = groups.map(group => {
  const year = group.querySelector('h2').textContent;
  const rows = Array.from(group.querySelectorAll('.bib-row')).map(row => ({
    row, corpus: normalize([year, row.textContent, ...Array.from(row.querySelectorAll('a')).map(link => link.href)].join(' '))
  }));
  return {group, rows};
});
const labels = {
  spherical: 'Spherical spaces and the Plancherel formula',
  local: 'Characters over local fields',
  continuity: 'Automatic continuity and norms',
  periods: 'Automorphic periods and distinction'
};
const requested = new URLSearchParams(location.search).get('topic');
const topic = Object.hasOwn(labels, requested) ? requested : null;
if (topic) {
  const summary = document.createElement('p');
  summary.className = 'bib-topic';
  summary.textContent = 'Topic: ' + labels[topic] + '. ';
  const clear = document.createElement('a');
  clear.href = 'publications.html';
  clear.textContent = 'Show all papers';
  summary.append(clear);
  control.before(summary);
}
control.hidden = false;
const apply = () => {
  const terms = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
  let count = 0;
  for (const {group, rows} of catalogue) {
    let found = 0;
    for (const {row, corpus} of rows) {
      row.hidden = (topic !== null && !(row.dataset.topics || '').split(' ').includes(topic)) || !terms.every(term => corpus.includes(term));
      if (!row.hidden) found++;
    }
    count += found;
    group.hidden = found === 0;
  }
  empty.hidden = count !== 0;
  live.textContent = count === 1 ? '1 record' : count + ' records';
};
input.addEventListener('input', apply);
apply();
