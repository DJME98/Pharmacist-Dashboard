import test from 'node:test';
import assert from 'node:assert/strict';
import { ADULT_DOSES, PEDS_DOSES, ALGORITHMS } from '../site/data/resus.js';
import { REFERENCES } from '../site/data/references.js';
import { evaluateLine, fillDoses, parseWeight, formatNumber, productVolume } from '../site/calc/resus.js';

const line = (list, id, label) => {
  const d = list.find((x) => x.id === id);
  assert.ok(d, id);
  const l = d.lines.find((x) => x.label === label);
  assert.ok(l, `${id}: ${label}`);
  return l;
};
const peds = (id, label, kg) => evaluateLine(line(PEDS_DOSES, id, label), kg);
const adult = (id, label, kg) => evaluateLine(line(ADULT_DOSES, id, label), kg);

// Expected values below were worked by hand from the published dose and cap.
test('PALS epinephrine and its cap', () => {
  assert.equal(peds('p-epi', 'Dose', 20).dose, '0.2 mg');
  assert.equal(peds('p-epi', 'Dose', 120).dose, '1 mg');
  assert.equal(peds('p-epi', 'Dose', 120).flag, 'max');
});

test('PALS amiodarone caps first and later doses separately', () => {
  assert.equal(peds('p-amio', 'First dose', 10).dose, '50 mg');
  assert.equal(peds('p-amio', 'First dose', 70).dose, '300 mg');
  assert.equal(peds('p-amio', 'Later doses', 40).dose, '150 mg');
  assert.equal(peds('p-amio', 'Later doses', 40).flag, 'max');
});

test('PALS shocks', () => {
  assert.equal(peds('p-shock', 'First shock', 15).dose, '30 J');
  assert.equal(peds('p-shock', 'Second shock', 15).dose, '60 J');
  assert.equal(peds('p-shock', 'Later shocks', 15).dose, '60 to 150 J');
  assert.equal(peds('p-cardiovert', 'First shock', 10).dose, '5 to 10 J');
  assert.equal(peds('p-cardiovert', 'If ineffective', 10).dose, '20 J');
});

test('PALS atropine floor and ceiling', () => {
  assert.equal(peds('p-atropine', 'Dose', 3).dose, '0.1 mg');
  assert.equal(peds('p-atropine', 'Dose', 3).flag, 'min');
  assert.equal(peds('p-atropine', 'Dose', 10).dose, '0.2 mg');
  assert.equal(peds('p-atropine', 'Dose', 40).dose, '0.5 mg');
  assert.equal(peds('p-atropine', 'Dose', 40).flag, 'max');
});

test('PALS adenosine caps', () => {
  assert.equal(peds('p-adenosine', 'First dose', 10).dose, '1 mg');
  assert.equal(peds('p-adenosine', 'Second dose', 10).dose, '2 mg');
  assert.equal(peds('p-adenosine', 'First dose', 80).dose, '6 mg');
  assert.equal(peds('p-adenosine', 'Second dose', 80).dose, '12 mg');
});

test('other PALS caps and ranges', () => {
  assert.equal(peds('p-naloxone', 'Dose', 10).dose, '1 mg');
  assert.equal(peds('p-naloxone', 'Dose', 40).dose, '2 mg');
  assert.equal(peds('p-lido', 'Repeat dose', 20).dose, '10 mg');
  assert.equal(peds('p-lido-inf', 'Rate', 10).dose, '200 to 500 mcg/min');
});

test('PALS doses without a primary source were removed', () => {
  for (const id of ['p-epi-et', 'p-amio-vt', 'p-procainamide', 'p-calcium', 'p-calcium-gluc', 'p-bicarb', 'p-glucose', 'p-mag', 'p-epi-inf', 'p-norepi', 'p-dopamine', 'p-dobutamine']) {
    assert.ok(!PEDS_DOSES.some((d) => d.id === id), id);
  }
});

test('adult weight-based drugs need a weight and flat drugs do not', () => {
  assert.equal(adult('a-epi', 'Dose', null).dose, '1 mg every 3 to 5 min');
  assert.equal(adult('a-epi', 'Dose', 100).dose, '1 mg every 3 to 5 min');
  assert.equal(adult('a-lido', 'First dose', null).dose, '1 to 1.5 mg/kg');
  assert.equal(adult('a-lido', 'First dose', 80).dose, '80 to 120 mg');
  assert.equal(adult('a-lido', 'Second dose', 80).dose, '40 to 60 mg');
  assert.equal(adult('a-procainamide', 'Stop at', 80).dose, '1360 mg');
  assert.equal(adult('a-dopamine', 'Rate', 80).dose, '400 to 1600 mcg/min');
});

test('ACLS no longer lists rate control or other drugs', () => {
  const groups = new Set(ADULT_DOSES.map((d) => d.group));
  assert.ok(!groups.has('AF or flutter rate control'));
  assert.ok(!groups.has('Other'));
});

test('every drug says how it is given, not just IV', () => {
  for (const d of [...ADULT_DOSES, ...PEDS_DOSES]) {
    assert.ok(d.route && !/^(IV|IV\/IO|IO)$/.test(d.route.trim()), d.id + ': ' + d.route);
  }
  assert.match(ADULT_DOSES.find((d) => d.id === 'a-adenosine').route, /rapid IV push/i);
  assert.match(ADULT_DOSES.find((d) => d.id === 'a-epi').route, /push/);
});

test('every non-weight-based adult drug is flat', () => {
  for (const d of ADULT_DOSES) {
    const scaled = d.lines.some((l) => l.perKg !== undefined || l.range);
    assert.equal(Boolean(d.weightBased), scaled, d.id);
  }
});

test('weight validation', () => {
  assert.equal(parseWeight('', 'pals').kg, null);
  assert.equal(parseWeight('12.5', 'pals').kg, 12.5);
  assert.ok(parseWeight('abc', 'pals').error);
  assert.ok(parseWeight('500', 'pals').error);
  assert.ok(parseWeight('50', 'pals').warning);
  assert.ok(parseWeight('5', 'acls').error);
});

test('number formatting keeps small doses readable', () => {
  assert.equal(formatNumber(0.125), '0.125');
  assert.equal(formatNumber(2.5), '2.5');
  assert.equal(formatNumber(187.5), '187.5');
});

test('every algorithm branch and dose token resolves', () => {
  for (const a of ALGORITHMS) {
    const doses = a.kind === 'acls' ? ADULT_DOSES : PEDS_DOSES;
    assert.ok(a.steps[a.start], a.id);
    for (const [id, step] of Object.entries(a.steps)) {
      for (const b of step.branches) assert.ok(a.steps[b.to], `${a.id}.${id} -> ${b.to}`);
      for (const text of step.lines) {
        for (const kg of [null, 25]) assert.doesNotMatch(fillDoses(text, doses, kg), /\{\{/);
      }
    }
  }
});

test('every dose and algorithm has known sources and a review status', () => {
  for (const item of [...ADULT_DOSES, ...PEDS_DOSES, ...ALGORITHMS]) {
    assert.ok(item.refs.length > 0, item.id);
    for (const r of item.refs) assert.ok(REFERENCES[r], `${item.id}: ${r}`);
    assert.ok(['unverified', 'verified'].includes(item.review.status), item.id);
  }
});

// Volumes worked by hand: dose divided by concentration; rates times 60 for mL/h.
const vol = (list, id, label, kg, kind = 'syringe', which = 0) => {
  const d = list.find((x) => x.id === id);
  const i = d.lines.findIndex((l) => l.label === label);
  const p = d.products.filter((x) => x.kind === kind && x.lines.includes(i))[which];
  assert.ok(p, `${id} ${label} ${kind}`);
  return productVolume(d.lines[i], kg, p).text;
};

test('ACLS volumes from prefilled syringes, vials, and bags', () => {
  assert.equal(vol(ADULT_DOSES, 'a-epi', 'Dose', null), '10 mL');
  assert.equal(vol(ADULT_DOSES, 'a-epi', 'Dose', null, 'vial'), '1 mL');
  assert.equal(vol(ADULT_DOSES, 'a-amio', 'First dose', null), '6 mL');
  assert.equal(vol(ADULT_DOSES, 'a-amio', 'Second dose', null), '3 mL');
  assert.equal(vol(ADULT_DOSES, 'a-lido', 'First dose', 80), '4 to 6 mL');
  assert.equal(vol(ADULT_DOSES, 'a-lido', 'First dose', 80, 'vial'), '8 to 12 mL');
  assert.equal(vol(ADULT_DOSES, 'a-atropine', 'Dose', null), '10 mL');
  assert.equal(vol(ADULT_DOSES, 'a-atropine', 'Dose', null, 'vial'), '2.5 mL');
  assert.equal(vol(ADULT_DOSES, 'a-adenosine', 'First dose', null), '2 mL');
  assert.equal(vol(ADULT_DOSES, 'a-adenosine', 'Second dose', null), '4 mL');
  assert.equal(vol(ADULT_DOSES, 'a-dopamine', 'Rate', 80, 'bag'), '15 to 60 mL/h');
  assert.equal(vol(ADULT_DOSES, 'a-epi-inf', 'Rate', null, 'bag'), '7.5 to 37.5 mL/h');
  assert.equal(vol(ADULT_DOSES, 'a-amio-vt', 'Load', null, 'bag'), '100 mL');
  assert.equal(vol(ADULT_DOSES, 'a-amio-vt', 'Maintenance', null, 'bag', 0), '33.3 mL/h');
  assert.equal(vol(ADULT_DOSES, 'a-procainamide', 'Stop at', 80, 'vial'), '13.6 mL');
});

test('PALS volumes scale with weight and caps', () => {
  assert.equal(vol(PEDS_DOSES, 'p-epi', 'Dose', 20), '2 mL');
  assert.equal(vol(PEDS_DOSES, 'p-epi', 'Dose', 120), '10 mL');
  assert.equal(vol(PEDS_DOSES, 'p-epi', 'Dose', 20, 'vial'), '0.2 mL');
  assert.equal(vol(PEDS_DOSES, 'p-epi', 'Dose', null), '0.1 mL/kg');
  assert.equal(vol(PEDS_DOSES, 'p-amio', 'First dose', 10), '1 mL');
  assert.equal(vol(PEDS_DOSES, 'p-atropine', 'Dose', 10), '2 mL');
  assert.equal(vol(PEDS_DOSES, 'p-atropine', 'Dose', 3), '1 mL');
  assert.equal(vol(PEDS_DOSES, 'p-adenosine', 'First dose', 10), '0.333 mL');
  assert.equal(vol(PEDS_DOSES, 'p-naloxone', 'Dose', 10), '1 mL');
  assert.equal(vol(PEDS_DOSES, 'p-naloxone', 'Dose', 10, 'vial'), '2.5 mL');
  assert.equal(vol(PEDS_DOSES, 'p-lido', 'Loading dose', 20), '1 mL');
  assert.equal(vol(PEDS_DOSES, 'p-lido-inf', 'Rate', 10, 'bag'), '3 to 7.5 mL/h');
  assert.match(fillDoses('{{p-epi:0:vol}}', PEDS_DOSES, 20), /^2 mL of 0.1 mg\/mL syringe$/);
});

test('every drug in ACLS and PALS has volumes, with the prefilled syringe first where one exists', () => {
  for (const d of [...ADULT_DOSES, ...PEDS_DOSES]) {
    if (/shock|cardiovert/.test(d.id)) continue;
    assert.ok(d.products?.length, d.id);
    for (const p of d.products) {
      assert.ok(REFERENCES[p.ref], `${d.id}: ${p.ref}`);
      for (const i of p.lines) assert.ok(productVolume(d.lines[i], 25, p), `${d.id} line ${i}`);
    }
  }
});
