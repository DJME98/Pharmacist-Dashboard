import { put } from './dom.js';
import { CEPH_GENERATIONS, CEPH_COVERAGE, COVERAGE_LABEL, CEPH_NOTES, CEPH_REFS, PCT_SOURCES } from './data/cephalosporins.js';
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
        CEPH_COVERAGE.map((c) => {
          const v = d.cov[c.id];
          const pct = d.pct?.[c.id];
          const title = pct ? `${COVERAGE_LABEL[v]}: ${pct[0]}% susceptible, ${PCT_SOURCES[pct[1]]}` : COVERAGE_LABEL[v];
          return h('td', { class: `cov cov-${v}`, title },
            h('span', { 'aria-hidden': 'true' }, SYMBOL[v]), pct && h('small', { class: 'cov-pct' }, `${pct[0]}%`),
            h('span', { class: 'sr-only' }, title));
        }))),
    ]))));
  put(mount,
    h('h1', {}, 'Cephalosporins'),
    h('p', {}, 'Each generation trades some gram-positive strength for wider gram-negative reach, until cefepime covers both. Doses are for normal kidney function.'),
    h('div', { class: 'tier-scale gen-scale', role: 'img', 'aria-label': 'Generations from first to resistant gram-negative agents' },
      CEPH_GENERATIONS.map((g) => h('span', { class: `tier-step ${g.id}` }, h('b', {}, g.short), h('small', {}, g.drugs.length === 1 ? g.drugs[0].name.split(' ')[0] : `${g.drugs.length} drugs`)))),
    h('ul', { class: 'plain' }, CEPH_NOTES.map((n) => h('li', {}, n))),
    CEPH_GENERATIONS.map((g) => h('section', { class: `tier ${g.id}` },
      h('header', { class: 'tier-head' }, h('h2', {}, g.label)),
      h('p', { class: 'tier-note' }, h('b', {}, 'Gains: '), g.gains),
      h('p', { class: 'tier-note' }, h('b', {}, 'Gaps: '), g.gaps),
      h('div', { class: 'scroll' }, h('table', { class: 'data list ceph' },
        h('thead', {}, h('tr', {}, ['Drug', 'Forms', 'Adult dose', 'Pediatric dose'].map((x) => h('th', { scope: 'col' }, x)))),
        h('tbody', {}, g.drugs.map((d) => h('tr', { class: d.hl.length ? 'hl' : '' },
          h('td', {}, d.name, d.cephamycin && h('span', { class: 'basis' }, 'Cephamycin'), d.key && h('span', { class: 'ceph-key' }, d.key)),
          h('td', {}, formsCell(d)), h('td', {}, d.adult), h('td', {}, d.peds)))))))),
    h('h2', { class: 'cov-head' }, 'Coverage'),
    h('p', { class: 'cov-legend' }, ['y', 'p', 'n', 'u'].map((k) => h('span', { class: `cov cov-${k}` }, `${SYMBOL[k]} ${COVERAGE_LABEL[k]}`))),
    coverage,
    h('p', { class: 'basis' }, 'Percentages: isolates susceptible at PK/PD breakpoints, US surveillance 1998 to 2001 and the Alexander Project 1998 to 2000. Cells without a percentage summarize the label.'),
    h('details', { class: 'sources' }, h('summary', {}, 'Sources'),
      h('ol', { class: 'row-refs' }, CEPH_REFS.map((id) => {
        const r = REFERENCES[id];
        return h('li', {}, h('a', { href: r.url, target: '_blank', rel: 'noopener' }, r.cite), r.note && h('span', { class: 'ref-note' }, ` ${r.note}`));
      }))));
}
