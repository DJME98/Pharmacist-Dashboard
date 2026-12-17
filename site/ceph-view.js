import { put } from './dom.js';
import { CEPH_GENERATIONS, CEPH_COVERAGE, COVERAGE_LABEL, CEPH_NOTES, CEPH_REFS } from './data/cephalosporins.js';
import { REFERENCES } from './data/references.js';

const SYMBOL = { y: '✓', p: '±', n: '✗', u: '?' };

export function renderCeph(h, mount) {
  const formsCell = (d) => d.forms.map((f, i) => [i > 0 && ', ', d.hl.includes(f) ? h('mark', {}, f) : f]).flat();
  const coverage = h('div', { class: 'scroll' }, h('table', { class: 'data cov-table' },
    h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Drug'), CEPH_COVERAGE.map((c) => h('th', { scope: 'col' }, c.label)))),
    h('tbody', {}, CEPH_GENERATIONS.flatMap((g) => [
      h('tr', { class: `cov-group ${g.id}` }, h('th', { scope: 'rowgroup', colspan: String(CEPH_COVERAGE.length + 1) }, g.label)),
      ...g.drugs.map((d) => h('tr', { class: `${g.id}${d.hl.length ? ' hl' : ''}` },
        h('th', { scope: 'row' }, d.name),
        CEPH_COVERAGE.map((c) => h('td', { class: `cov cov-${d.cov[c.id]}`, title: COVERAGE_LABEL[d.cov[c.id]] },
          h('span', { 'aria-hidden': 'true' }, SYMBOL[d.cov[c.id]]), h('span', { class: 'sr-only' }, COVERAGE_LABEL[d.cov[c.id]]))))),
    ]))));
  put(mount,
    h('h1', {}, 'Cephalosporins'),
    h('p', {}, 'Each generation trades some gram-positive strength for wider gram-negative reach, until cefepime covers both. Doses are for normal kidney function.'),
    h('div', { class: 'tier-scale gen-scale', role: 'img', 'aria-label': 'Generations from first to resistant gram-negative agents' },
      CEPH_GENERATIONS.map((g) => h('span', { class: `tier-step ${g.id}` }, h('b', {}, g.short), h('small', {}, g.drugs.length === 1 ? g.drugs[0].name.split(' ')[0] : `${g.drugs.length} drugs`)))),
    h('ul', { class: 'plain' }, CEPH_NOTES.map((n) => h('li', {}, n))),
    h('h2', {}, 'Coverage'),
    h('p', { class: 'cov-legend' }, ['y', 'p', 'n', 'u'].map((k) => h('span', { class: `cov cov-${k}` }, `${SYMBOL[k]} ${COVERAGE_LABEL[k]}`))),
    coverage,
    CEPH_GENERATIONS.map((g) => h('section', { class: `tier ${g.id}` },
      h('header', { class: 'tier-head' }, h('h2', {}, g.label)),
      h('p', { class: 'tier-note' }, h('b', {}, 'Gains: '), g.gains),
      h('p', { class: 'tier-note' }, h('b', {}, 'Gaps: '), g.gaps),
      h('div', { class: 'scroll' }, h('table', { class: 'data list ceph' },
        h('thead', {}, h('tr', {}, ['Drug', 'Forms', 'Adult dose', 'Pediatric dose'].map((x) => h('th', { scope: 'col' }, x)))),
        h('tbody', {}, g.drugs.map((d) => h('tr', { class: d.hl.length ? 'hl' : '' },
          h('td', {}, d.name, d.cephamycin && h('span', { class: 'basis' }, 'Cephamycin')),
          h('td', {}, formsCell(d)), h('td', {}, d.adult), h('td', {}, d.peds)))))))),
    h('details', { class: 'sources' }, h('summary', {}, 'Sources'),
      h('ol', { class: 'row-refs' }, CEPH_REFS.map((id) => {
        const r = REFERENCES[id];
        return h('li', {}, h('a', { href: r.url, target: '_blank', rel: 'noopener' }, r.cite), r.note && h('span', { class: 'ref-note' }, ` ${r.note}`));
      }))));
}
