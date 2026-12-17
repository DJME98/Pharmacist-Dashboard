import test from 'node:test';
import assert from 'node:assert/strict';
import { CEPH_GENERATIONS, CEPH_COVERAGE, CEPH_REFS, PCT_SOURCES, gradeFromPct } from '../site/data/cephalosporins.js';
import { REFERENCES } from '../site/data/references.js';

const all = CEPH_GENERATIONS.flatMap((g) => g.drugs);

test('every cephalosporin has a full coverage row, doses, forms, and a label reference', () => {
  for (const d of all) {
    for (const c of CEPH_COVERAGE) assert.ok(['y', 'p', 'n', 'u'].includes(d.cov[c.id]), `${d.id} ${c.id}`);
    assert.ok(d.adult && d.peds && d.forms.length, d.id);
    for (const f of d.hl) assert.ok(d.forms.includes(f), `${d.id} highlights unknown form ${f}`);
    assert.ok(REFERENCES[d.ref], d.ref);
    assert.ok(CEPH_REFS.includes(d.ref), d.ref);
  }
  for (const id of CEPH_REFS) assert.ok(REFERENCES[id], id);
});

test('highlighted products match the list given', () => {
  const hl = Object.fromEntries(all.filter((d) => d.hl.length).map((d) => [d.id, d.hl]));
  assert.deepEqual(hl, {
    cefazolin: ['IV'], cephalexin: ['Capsule 250 mg', 'Capsule 500 mg', 'Suspension 50 mg/mL'], cefadroxil: ['Capsule 500 mg'],
    cefaclor: ['Capsule 250 mg'], cefprozil: ['Suspension 50 mg/mL'], cefuroxime: ['Tablet 250 mg', 'IV'], cefoxitin: ['IV'],
    cefixime: ['Suspension 20 mg/mL'], cefpodoxime: ['Tablet 100 mg', 'Tablet 200 mg'], ceftriaxone: ['IV'], ceftazidime: ['IV'],
    cefepime: ['IV'], ceftaroline: ['IV'], cefiderocol: ['IV'],
  });
});

test('only ceftaroline covers MRSA and no cephalosporin is listed without a generation color', () => {
  assert.deepEqual(all.filter((d) => d.cov.mrsa === 'y').map((d) => d.id), ['ceftaroline']);
  for (const g of CEPH_GENERATIONS) assert.match(g.id, /^g[1-6]$/);
});

test('cells with surveillance percentages are graded from them', () => {
  for (const d of all) for (const [col, [pct, src]] of Object.entries(d.pct ?? {})) {
    assert.equal(d.cov[col], gradeFromPct(pct), `${d.id} ${col}`);
    assert.ok(PCT_SOURCES[src] && REFERENCES[src], src);
  }
});

test('cefprozil and cefdinir differ on H. influenzae and Moraxella', () => {
  const by = (id) => all.find((d) => d.id === id);
  assert.notEqual(by('cefprozil').cov.hflu, by('cefdinir').cov.hflu);
  assert.notEqual(by('cefprozil').cov.mcat, by('cefdinir').cov.mcat);
});
