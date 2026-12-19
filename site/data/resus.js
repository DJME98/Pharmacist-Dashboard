// ACLS and PALS content. Algorithms are written in this app's own words and layout.
// Set `review` to { status: 'verified', by, date } after pharmacist sign-off.
const UNREVIEWED = { status: 'unverified', by: null, date: null };

const dose = (fields) => ({ review: UNREVIEWED, ...fields });


// Products for volume to give. Prefilled syringes come first and are highlighted.
// `conc` is per mL in `unit` (mg or mcg). `lines` are the dose lines the product applies to.
const SYR = 'syringe', VIAL = 'vial', BAG = 'bag';
const EPI_SYR = { kind: SYR, name: 'Prefilled syringe 0.1 mg/mL (1 mg/10 mL)', conc: 0.1, unit: 'mg', ref: 'luerjetCatalog' };
const EPI_VIAL = { kind: VIAL, name: 'Vial 1 mg/mL (1 mL), undiluted', conc: 1, unit: 'mg', ref: 'epiVialLabel' };
const ATRO_SYR = { kind: SYR, name: 'Prefilled syringe 0.1 mg/mL (1 mg/10 mL)', conc: 0.1, unit: 'mg', ref: 'luerjetCatalog' };
const ATRO_VIAL = { kind: VIAL, name: 'Vial 0.4 mg/mL', conc: 0.4, unit: 'mg', ref: 'atropineVialLabel' };
const LIDO_SYR = { kind: SYR, name: 'Prefilled syringe 2%, 20 mg/mL (100 mg/5 mL)', conc: 20, unit: 'mg', ref: 'luerjetCatalog' };
const LIDO_VIAL = { kind: VIAL, name: 'Vial 1%, 10 mg/mL', conc: 10, unit: 'mg', ref: 'lidoVialLabel' };
const AMIO = { kind: SYR, name: 'Prefilled syringe or vial 50 mg/mL (150 mg/3 mL)', conc: 50, unit: 'mg', ref: 'amioLabel' };
const ADENO = { kind: SYR, name: 'Prefilled syringe or vial 3 mg/mL (6 mg/2 mL, 12 mg/4 mL)', conc: 3, unit: 'mg', ref: 'adenosineLabel' };
const NALOX_SYR = { kind: SYR, name: 'Prefilled syringe 1 mg/mL (2 mg/2 mL)', conc: 1, unit: 'mg', ref: 'naloxoneSyrLabel' };
const NALOX_VIAL = { kind: VIAL, name: 'Vial 0.4 mg/mL', conc: 0.4, unit: 'mg', ref: 'naloxoneVialLabel' };
const products = (...list) => list;

const A = ['ahaAclsCa', 'aha25Part9'];
const AB = ['ahaAclsBrady', 'aha25Part9'];
const AT = ['ahaAclsTachy', 'ahaAclsTachyText', 'aha25Part9'];
const P = ['ahaPalsCa', 'aha25Part8'];

export const ADULT_DOSES = [
  dose({ id: 'a-epi', group: 'Cardiac arrest', name: 'Epinephrine', route: 'IV/IO push', refs: A,
    lines: [{ label: 'Dose', text: '1 mg every 3 to 5 min', amount: 1, amountUnit: 'mg' }],
    products: products({ ...EPI_SYR, lines: [0] }, { ...EPI_VIAL, lines: [0] }),
    note: 'Give as soon as feasible for nonshockable rhythms, and after initial defibrillation attempts fail for shockable rhythms.' }),
  dose({ id: 'a-amio', group: 'Cardiac arrest', name: 'Amiodarone', route: 'IV/IO push (bolus)', refs: A,
    lines: [{ label: 'First dose', text: '300 mg bolus', amount: 300, amountUnit: 'mg' }, { label: 'Second dose', text: '150 mg', amount: 150, amountUnit: 'mg' }],
    products: products({ ...AMIO, lines: [0, 1] }),
    note: 'For refractory VF/pVT.' }),
  dose({ id: 'a-lido', group: 'Cardiac arrest', name: 'Lidocaine', route: 'IV/IO push', refs: A, weightBased: true,
    lines: [
      { label: 'First dose', range: [1, 1.5], unit: 'mg' },
      { label: 'Second dose', range: [0.5, 0.75], unit: 'mg' },
    ],
    products: products({ ...LIDO_SYR, lines: [0, 1] }, { ...LIDO_VIAL, lines: [0, 1] }),
    note: 'Alternative to amiodarone for refractory VF/pVT.' }),
  dose({ id: 'a-shock', group: 'Cardiac arrest', name: 'Defibrillation', route: 'Unsynchronized shock', refs: A,
    lines: [
      { label: 'Biphasic', text: 'Device recommendation (e.g., 120 to 200 J); if unknown, maximum available' },
      { label: 'Later shocks', text: 'Equivalent; higher doses may be considered' },
      { label: 'Monophasic', text: '360 J' },
    ] }),
  dose({ id: 'a-atropine', group: 'Bradycardia', name: 'Atropine', route: 'IV push', refs: AB,
    lines: [{ label: 'Dose', text: '1 mg every 3 to 5 min', amount: 1, amountUnit: 'mg' }, { label: 'Total limit', text: '3 mg' }],
    products: products({ ...ATRO_SYR, lines: [0] }, { ...ATRO_VIAL, lines: [0] }) }),
  dose({ id: 'a-dopamine', group: 'Bradycardia', name: 'Dopamine infusion', route: 'Continuous IV infusion', refs: AB, weightBased: true,
    lines: [{ label: 'Rate', range: [5, 20], unit: 'mcg/min' }],
    products: products({ kind: BAG, name: 'Premixed bag 1600 mcg/mL (400 mg/250 mL)', conc: 1600, unit: 'mcg', ref: 'dopaminePremixLabel', lines: [0] }, { kind: BAG, name: 'Premixed bag 3200 mcg/mL (800 mg/250 mL)', conc: 3200, unit: 'mcg', ref: 'dopaminePremixLabel', lines: [0] }),
    note: 'Titrate to response and taper slowly.' }),
  dose({ id: 'a-epi-inf', group: 'Bradycardia', name: 'Epinephrine infusion', route: 'Continuous IV infusion', refs: AB,
    lines: [{ label: 'Rate', text: '2 to 10 mcg/min', amount: [2, 10], amountUnit: 'mcg/min' }],
    products: products({ kind: BAG, name: 'Premixed bag 16 mcg/mL (4 mg/250 mL)', conc: 16, unit: 'mcg', ref: 'adrenalinPremixLabel', lines: [0] }),
    note: 'Titrate to response.' }),
  dose({ id: 'a-adenosine', group: 'Tachycardia', name: 'Adenosine', route: 'Rapid IV push, then rapid NS flush', refs: AT,
    lines: [{ label: 'First dose', text: '6 mg', amount: 6, amountUnit: 'mg' }, { label: 'Second dose', text: '12 mg if required', amount: 12, amountUnit: 'mg' }],
    products: products({ ...ADENO, lines: [0, 1] }),
    note: 'Regular rhythm only; for wide-QRS, regular and monomorphic only. Do not give for unstable, irregularly irregular, or polymorphic wide-complex tachycardia. 1 mg may be adequate with a central line or after heart transplant.' }),
  dose({ id: 'a-amio-vt', group: 'Tachycardia', name: 'Amiodarone (VT with a pulse)', route: 'IV infusion over 10 min, then continuous infusion', refs: AT,
    lines: [{ label: 'Load', text: '150 mg over 10 min; repeat as needed if VT recurs', amount: 150, amountUnit: 'mg' }, { label: 'Maintenance', text: '1 mg/min for the first 6 h', amount: 1, amountUnit: 'mg/min' }],
    products: products({ kind: BAG, name: 'Premixed bag 1.5 mg/mL (150 mg/100 mL)', conc: 1.5, unit: 'mg', ref: 'nexteroneLabel', lines: [0], note: 'over 10 min' }, { kind: BAG, name: 'Premixed bag 1.8 mg/mL (360 mg/200 mL)', conc: 1.8, unit: 'mg', ref: 'nexteroneLabel', lines: [1] }, { kind: VIAL, name: 'Vial 50 mg/mL, diluted in 100 mL D5W for the load', conc: 50, unit: 'mg', ref: 'amioLabel', lines: [0] }) }),
  dose({ id: 'a-procainamide', group: 'Tachycardia', name: 'Procainamide', route: 'IV infusion at 20 to 50 mg/min', refs: AT, weightBased: true,
    lines: [
      { label: 'Load', text: '20 to 50 mg/min' },
      { label: 'Stop at', perKg: 17, unit: 'mg' },
      { label: 'Maintenance', text: '1 to 4 mg/min' },
    ],
    products: products({ kind: VIAL, name: 'Vial 100 mg/mL', conc: 100, unit: 'mg', ref: 'procainamideLabel', lines: [1] }, { kind: VIAL, name: 'Vial 500 mg/mL', conc: 500, unit: 'mg', ref: 'procainamideLabel', lines: [1] }),
    note: 'Stop the load if the arrhythmia is suppressed, hypotension occurs, QRS widens by more than 50%, or the maximum is reached. Avoid with prolonged QT or CHF.' }),
  dose({ id: 'a-cardiovert', group: 'Tachycardia', name: 'Synchronized cardioversion', route: 'Synchronized shock; sedate when feasible', refs: ['aha25Part9', 'ahaAclsTachy'],
    lines: [
      { label: 'Atrial fibrillation', text: 'At least 200 J; increase if it fails' },
      { label: 'Atrial flutter', text: '200 J; increase if it fails' },
      { label: 'Other rhythms', text: 'Device recommendation; if unknown, maximum setting' },
      { label: 'Sustained polymorphic VT', text: 'Immediate unsynchronized shock at maximum setting' },
    ] }),
];

export const PEDS_DOSES = [
  dose({ id: 'p-epi', group: 'Cardiac arrest', name: 'Epinephrine', route: 'IV/IO push', refs: [...P, 'ahaPalsBrady'],
    lines: [
      { label: 'Dose', perKg: 0.01, unit: 'mg', max: 1 },
      { label: 'Repeat', text: 'Every 3 to 5 min' },
    ],
    products: products({ ...EPI_SYR, lines: [0] }, { ...EPI_VIAL, lines: [0], note: 'hard to measure in small children' }),
    note: 'Nonshockable: first dose as early as possible. Shockable: may be reasonable after 2 defibrillation attempts.' }),
  dose({ id: 'p-amio', group: 'Cardiac arrest', name: 'Amiodarone', route: 'IV/IO push (bolus)', refs: P,
    lines: [
      { label: 'First dose', perKg: 5, unit: 'mg', max: 300 },
      { label: 'Later doses', perKg: 5, unit: 'mg', max: 150 },
      { label: 'Limit', text: 'Up to 3 doses' },
    ],
    products: products({ ...AMIO, lines: [0, 1] }),
    note: 'For refractory VF/pVT.' }),
  dose({ id: 'p-lido', group: 'Cardiac arrest', name: 'Lidocaine', route: 'IV/IO push', refs: [...P, 'redcrossPalsCa'],
    lines: [{ label: 'Loading dose', perKg: 1, unit: 'mg' }, { label: 'Repeat dose', perKg: 0.5, unit: 'mg' }],
    products: products({ ...LIDO_SYR, lines: [0, 1] }, { ...LIDO_VIAL, lines: [0, 1] }), note: 'Alternative to amiodarone. Repeat the bolus if an infusion starts more than 15 min after the first dose (Red Cross 2025).' }),
  dose({ id: 'p-shock', group: 'Cardiac arrest', name: 'Defibrillation', route: 'Unsynchronized shock', refs: P,
    lines: [
      { label: 'First shock', perKg: 2, unit: 'J' },
      { label: 'Second shock', perKg: 4, unit: 'J' },
      { label: 'Later shocks', range: [4, 10], unit: 'J' },
    ],
    note: 'Never exceed 10 J/kg or the adult dose.' }),
  dose({ id: 'p-atropine', group: 'Bradycardia', name: 'Atropine', route: 'IV/IO push', refs: ['ahaPalsBrady', 'aha25Part8'],
    lines: [{ label: 'Dose', perKg: 0.02, unit: 'mg', max: 0.5, min: 0.1 }, { label: 'Repeat', text: 'May repeat once' }],
    products: products({ ...ATRO_SYR, lines: [0] }, { ...ATRO_VIAL, lines: [0] }),
    note: 'For increased vagal tone or primary AV block.' }),
  dose({ id: 'p-adenosine', group: 'Tachycardia', name: 'Adenosine', route: 'Rapid IV/IO push, then 5 to 10 mL NS flush', refs: ['redcrossPalsTachy', 'aha25Part8'],
    lines: [
      { label: 'First dose', perKg: 0.1, unit: 'mg', max: 6 },
      { label: 'Second dose', perKg: 0.2, unit: 'mg', max: 12 },
    ],
    products: products({ ...ADENO, lines: [0, 1] }) }),
  dose({ id: 'p-cardiovert', group: 'Tachycardia', name: 'Synchronized cardioversion', route: 'Synchronized shock; sedate if it does not delay care', refs: ['aha25Part8', 'redcrossPalsTachy'],
    lines: [
      { label: 'First shock', range: [0.5, 1], unit: 'J' },
      { label: 'If ineffective', perKg: 2, unit: 'J' },
    ] }),
  dose({ id: 'p-naloxone', group: 'Other', name: 'Naloxone', route: 'IV/IO, IM, or SC', refs: ['redcrossPalsOpioid'],
    lines: [
      { label: 'Dose', perKg: 0.1, unit: 'mg', max: 2 },
      { label: 'Community devices', text: '0.4 mg IM or 2 mg intranasal' },
      { label: 'Repeat', text: 'Every 2 to 3 min as needed' },
    ],
    products: products({ ...NALOX_SYR, lines: [0] }, { ...NALOX_VIAL, lines: [0] }) }),
  dose({ id: 'p-lido-inf', group: 'Infusions', name: 'Lidocaine', route: 'Continuous IV/IO infusion', refs: ['redcrossPalsCa'],
    lines: [{ label: 'Rate', range: [20, 50], unit: 'mcg/min' }],
    products: products({ kind: BAG, name: 'Premixed bag 4 mg/mL (2 g/500 mL)', conc: 4000, unit: 'mcg', ref: 'lidoPremixLabel', lines: [0] }) }),
];

const ADULT_CPR = 'High-quality CPR: at least 2 in (5 cm), 100 to 120/min, full recoil. Switch compressors every 2 min.';
const ADULT_AIR = 'Without an advanced airway: 30:2. With one: 1 breath every 6 s and continuous compressions. Use waveform capnography.';
const ADULT_CAUSES = 'Reversible causes: hypovolemia, hypoxia, hydrogen ion, hypo-/hyperkalemia, hypothermia, tension pneumothorax, tamponade, toxins, pulmonary thrombosis, coronary thrombosis.';

const PEDS_CPR = 'High-quality CPR: at least 1/3 of chest depth, 100 to 120/min, full recoil. Switch compressors every 2 min.';
const PEDS_AIR = 'Without an advanced airway: 15:2 with 2 rescuers before puberty; 30:2 otherwise. With one: continuous compressions, 1 breath every 2 to 3 s.';
const PEDS_CAUSES = 'Reversible causes: hypovolemia, hypoxia, hydrogen ion, hypoglycemia, hypo-/hyperkalemia, hypothermia, tension pneumothorax, tamponade, toxins, pulmonary thrombosis, coronary thrombosis.';

const SHOCKABLE = (yes, no) => [{ label: 'Shockable', to: yes }, { label: 'Not shockable', to: no }];

export const ALGORITHMS = [
  {
    id: 'acls-arrest', kind: 'acls', name: 'Cardiac arrest', start: 'start', refs: ['ahaAclsCa', 'aha25Part9'], review: UNREVIEWED,
    steps: {
      start: { title: 'Start resuscitation', lines: ['Start CPR, give oxygen by bag-mask, attach monitor/defibrillator.', ADULT_CPR, ADULT_AIR], ask: 'What is the rhythm?', branches: [{ label: 'VF or pulseless VT', to: 's1' }, { label: 'Asystole or PEA', to: 'n1' }] },
      s1: { title: 'Shock', lines: ['Biphasic: {{a-shock:0}}. Monophasic: {{a-shock:2}}.', 'CPR for 2 min. Get IV/IO access.'], ask: 'Rhythm check', branches: SHOCKABLE('s2', 'n2') },
      s2: { title: 'Shock, then epinephrine', lines: ['Shock. CPR for 2 min.', 'Epinephrine: {{a-epi:0}} ({{a-epi:0:vol}}).', 'Consider an advanced airway and capnography.'], ask: 'Rhythm check', branches: SHOCKABLE('s3', 'n2') },
      s3: { title: 'Shock, then antiarrhythmic', lines: ['Shock. CPR for 2 min.', 'Amiodarone: {{a-amio:0}} ({{a-amio:0:vol}}), then {{a-amio:1}} ({{a-amio:1:vol}}). Or lidocaine: {{a-lido:0}}, then {{a-lido:1}}.', 'Continue epinephrine every 3 to 5 min.', ADULT_CAUSES], ask: 'Rhythm check', branches: SHOCKABLE('s3', 'n2') },
      n1: { title: 'Epinephrine as soon as feasible', lines: ['Epinephrine: {{a-epi:0}} ({{a-epi:0:vol}}).', 'CPR for 2 min. Get IV/IO access.', 'Consider an advanced airway and capnography.'], ask: 'Rhythm check', branches: SHOCKABLE('s3', 'n2') },
      n2: { title: 'CPR and reversible causes', lines: ['CPR for 2 min. Continue epinephrine every 3 to 5 min.', ADULT_CAUSES], ask: 'Rhythm check and signs of ROSC', branches: [{ label: 'Shockable', to: 's3' }, { label: 'Not shockable, no ROSC', to: 'n2' }, { label: 'ROSC', to: 'rosc' }] },
      rosc: { title: 'ROSC', lines: ['Open the post-arrest algorithm.'], branches: [] },
    },
  },
  {
    id: 'acls-brady', kind: 'acls', name: 'Bradycardia', start: 'start', refs: ['ahaAclsBrady', 'aha25Part9'], review: UNREVIEWED,
    steps: {
      start: { title: 'Assess and support', lines: ['Heart rate typically under 50/min and clinically inappropriate.', 'Maintain airway, give oxygen, assist breathing as needed. Attach monitor.', 'Compromise: hypotension, acutely altered mental status, shock, ischemic chest discomfort, or acute heart failure.'], ask: 'Persistent bradycardia with cardiopulmonary compromise?', branches: [{ label: 'Yes', to: 'yes' }, { label: 'No', to: 'no' }] },
      no: { title: 'Observe', lines: ['Identify and treat underlying causes. Support ABCs, consider oxygen, get a 12-lead ECG.'], branches: [] },
      yes: { title: 'Atropine', lines: ['Atropine IV: {{a-atropine:0}} ({{a-atropine:0:vol}}), total limit {{a-atropine:1}}.', 'Look for ischemia, drugs or toxins, hypoxia, and electrolyte abnormality.'], ask: 'Atropine ineffective?', branches: [{ label: 'Yes', to: 'next' }, { label: 'No', to: 'no' }] },
      next: { title: 'Escalate', lines: ['Transcutaneous pacing and/or an infusion.', 'Dopamine: {{a-dopamine:0}}.', 'Epinephrine: {{a-epi-inf:0}}.', 'Consider expert consultation and transvenous pacing.'], branches: [] },
    },
  },
  {
    id: 'acls-tachy', kind: 'acls', name: 'Tachycardia', start: 'start', refs: ['ahaAclsTachy', 'ahaAclsTachyText', 'aha25Part9'], review: UNREVIEWED,
    steps: {
      start: { title: 'Assess and support', lines: ['Rate typically 150/min or above.', 'Maintain airway, oxygen if hypoxemic, monitor rhythm, BP, and SpO2. IV access and a 12-lead ECG if available.', 'Compromise: hypotension, acutely altered mental status, shock, ischemic chest discomfort, or acute heart failure.'], ask: 'Persistent tachyarrhythmia with compromise?', branches: [{ label: 'Yes', to: 'cv' }, { label: 'No', to: 'qrs' }] },
      cv: { title: 'Synchronized cardioversion', lines: ['Sedate when feasible.', 'AF: {{a-cardiovert:0}}. Flutter: {{a-cardiovert:1}}. Others: {{a-cardiovert:2}}.', 'Regular narrow complex: consider adenosine.'], ask: 'Refractory?', branches: [{ label: 'Yes', to: 'ref' }] },
      qrs: { title: 'Check QRS width', lines: ['Wide means 0.12 s or more.'], ask: 'QRS width', branches: [{ label: 'Wide', to: 'wide' }, { label: 'Narrow', to: 'narrow' }] },
      narrow: { title: 'Narrow complex', lines: ['Vagal maneuvers and adenosine if regular.', 'Adenosine: {{a-adenosine:0}}, then {{a-adenosine:1}}.', 'Beta-blocker or calcium channel blocker.', 'Consider expert consultation.'], branches: [] },
      wide: { title: 'Wide complex', lines: ['Adenosine only if regular and monomorphic: {{a-adenosine:0}}, then {{a-adenosine:1}}.', 'Antiarrhythmic infusion, for example:', 'Procainamide: {{a-procainamide:0}}, stop at {{a-procainamide:1}}. Avoid with prolonged QT or CHF.', 'Amiodarone: {{a-amio-vt:0}}.', 'Consider expert consultation.'], ask: 'Refractory?', branches: [{ label: 'Yes', to: 'ref' }] },
      ref: { title: 'If refractory', lines: ['Look for the underlying cause.', 'Increase energy for the next cardioversion.', 'Add an antiarrhythmic.', 'Consider expert consultation.'], branches: [] },
    },
  },
  {
    id: 'acls-post', kind: 'acls', name: 'Post-arrest', start: 'start', refs: ['ahaAclsPcac', 'aha25Part9'], review: UNREVIEWED,
    steps: {
      start: { title: 'Stabilize', lines: ['Manage airway and confirm placement.', 'FiO2 100% until SpO2 or PaO2 can be measured reliably.', 'SpO2 90% to 98% (PaO2 60 to 105 mmHg).', 'PaCO2 35 to 45 mmHg.', 'MAP 65 mmHg or greater.', '12-lead ECG. Consider CT and/or ultrasound.', 'Treat causes and complications. Consider emergency coronary angiography and/or mechanical circulatory support for persistent ST elevation, cardiogenic shock, recurrent or refractory ventricular arrhythmias, or severe ischemia.', 'Assess off sedation and neuromuscular blockade, if able.'], ask: 'Follows commands?', branches: [{ label: 'Yes', to: 'yes' }, { label: 'No or unsure', to: 'no' }] },
      yes: { title: 'Ongoing critical care', lines: ['Continue critical care. Coronary angiography when appropriate.'], branches: [] },
      no: { title: 'Comatose care', lines: ['PaO2 60 to 105 mmHg. PaCO2 35 to 45 mmHg unless severe acidemia. MAP 65 mmHg or greater.', 'Avoid hypoglycemia (glucose below 70 mg/dL) and hyperglycemia. Consider antibiotics.', 'Deliberate temperature control, 32 to 37.5 °C, started as soon as possible.', 'EEG to evaluate for seizure.', 'Coronary angiography when appropriate.', 'Multimodal prognostication at 72 h or more from ROSC or after normothermia.'], branches: [] },
    },
  },
  {
    id: 'pals-arrest', kind: 'pals', name: 'Cardiac arrest', start: 'start', refs: ['ahaPalsCa', 'aha25Part8', 'zhu2022Broselow'], review: UNREVIEWED,
    steps: {
      start: { title: 'Start resuscitation', lines: ['Start CPR, give oxygen by bag-mask, attach monitor/defibrillator.', PEDS_CPR, PEDS_AIR], ask: 'What is the rhythm?', branches: [{ label: 'VF or pulseless VT', to: 's1' }, { label: 'Asystole or PEA', to: 'n1' }] },
      s1: { title: 'First shock', lines: ['Shock: {{p-shock:0}}.', 'CPR for 2 min. Get IV/IO access.'], ask: 'Rhythm check', branches: SHOCKABLE('s2', 'n2') },
      s2: { title: 'Second shock, then epinephrine', lines: ['Shock: {{p-shock:1}}. CPR for 2 min.', 'Epinephrine: {{p-epi:0}} ({{p-epi:0:vol}}), every 3 to 5 min.', 'Consider an advanced airway and capnography.'], ask: 'Rhythm check', branches: SHOCKABLE('s3', 'n2') },
      s3: { title: 'Later shock, then antiarrhythmic', lines: ['Shock: {{p-shock:2}}. Never exceed the adult dose.', 'CPR for 2 min.', 'Amiodarone: {{p-amio:0}} ({{p-amio:0:vol}}); later doses {{p-amio:1}}, up to 3 doses. Or lidocaine: {{p-lido:0}}.', 'Continue epinephrine every 3 to 5 min.', PEDS_CAUSES], ask: 'Rhythm check', branches: SHOCKABLE('s3', 'n2') },
      n1: { title: 'Epinephrine as early as possible', lines: ['Epinephrine: {{p-epi:0}} ({{p-epi:0:vol}}).', 'CPR for 2 min. Get IV/IO access.', 'Consider an advanced airway and capnography.'], ask: 'Rhythm check', branches: SHOCKABLE('s3', 'n2') },
      n2: { title: 'CPR and reversible causes', lines: ['CPR for 2 min. Continue epinephrine every 3 to 5 min.', PEDS_CAUSES], ask: 'Rhythm check and signs of ROSC', branches: [{ label: 'Shockable', to: 's3' }, { label: 'Not shockable, no ROSC', to: 'n2' }, { label: 'ROSC', to: 'rosc' }] },
      rosc: { title: 'ROSC', lines: ['Open the post-arrest checklist.'], branches: [] },
    },
  },
  {
    id: 'pals-brady', kind: 'pals', name: 'Bradycardia', start: 'start', refs: ['ahaPalsBrady', 'aha25Part8'], review: UNREVIEWED,
    steps: {
      start: { title: 'Assess and support', lines: ['Maintain airway, give oxygen, assist breathing as needed. Attach monitor and watch the pulse.', 'Compromise: acutely altered mental status, signs of shock, or hypotension.'], ask: 'Bradycardia persists with cardiopulmonary compromise?', branches: [{ label: 'Yes', to: 'yes' }, { label: 'No', to: 'no' }] },
      no: { title: 'Observe', lines: ['Identify and treat underlying causes. Support ABCs, consider oxygen and a 12-lead ECG.'], branches: [] },
      yes: { title: 'Treat', lines: ['Start CPR if heart rate is under 60.', 'Get IV/IO access.', 'Epinephrine: {{p-epi:0}} ({{p-epi:0:vol}}).', 'Atropine for increased vagal tone or primary AV block: {{p-atropine:0}} ({{p-atropine:0:vol}}); may repeat once.', 'Treat causes: hypothermia, hypoxia, toxins or medications, raised ICP, vagal tone, heart block.', 'Consider transthoracic or transvenous pacing.', 'Check the pulse every 2 min.'], ask: 'Pulse?', branches: [{ label: 'No pulse', to: 'arrest' }, { label: 'Pulse present', to: 'yes' }] },
      arrest: { title: 'No pulse', lines: ['Go to the cardiac arrest algorithm.'], branches: [] },
    },
  },
  {
    id: 'pals-tachy', kind: 'pals', name: 'Tachycardia', start: 'start', refs: ['redcrossPalsTachy', 'aha25Part8'], review: UNREVIEWED,
    steps: {
      start: { title: 'Assess and support', lines: ['Airway, oxygenation, ventilation. Monitor SpO2, ETCO2, rhythm, BP, and perfusion.', 'IV/IO access as indicated. 12-lead ECG if available; do not delay care.', 'Treat underlying causes.'], ask: 'QRS duration', branches: [{ label: 'Narrow (0.09 s or less)', to: 'narrow' }, { label: 'Wide (over 0.09 s)', to: 'wide' }] },
      narrow: { title: 'Narrow QRS', lines: ['Probable sinus tachycardia: normal P waves, variable R-R, usually under 220 bpm in infants and under 180 bpm in children.', 'Probable SVT: absent or abnormal P waves, little R-R variability, usually 220 bpm or more in infants and 180 bpm or more in children.'], ask: 'Which is more likely?', branches: [{ label: 'Sinus tachycardia', to: 'sinus' }, { label: 'SVT', to: 'svt' }] },
      sinus: { title: 'Sinus tachycardia', lines: ['Identify and treat the underlying cause.'], branches: [] },
      svt: { title: 'SVT', lines: ['Attempt vagal maneuvers; do not delay further care.', 'Adenosine: {{p-adenosine:0}} ({{p-adenosine:0:vol}}), then {{p-adenosine:1}} ({{p-adenosine:1:vol}}). Rapid push with a 5 to 10 mL NS flush.', 'If adenosine fails or access is not immediate, synchronized cardioversion: {{p-cardiovert:0}}, then {{p-cardiovert:1}}.', 'Get expert consultation.'], branches: [] },
      wide: { title: 'Wide QRS, probable VT', lines: ['Inadequate perfusion: hypotension, acutely altered mental status, or signs of shock.'], ask: 'Is perfusion adequate?', branches: [{ label: 'Inadequate', to: 'cv' }, { label: 'Adequate', to: 'stable' }] },
      cv: { title: 'Synchronized cardioversion', lines: ['{{p-cardiovert:0}}, then {{p-cardiovert:1}}.', 'Sedate and give analgesia if it does not delay care.', 'Get expert consultation.'], branches: [] },
      stable: { title: 'Adequate perfusion', lines: ['If regular and monomorphic, consider adenosine: {{p-adenosine:0}}, then {{p-adenosine:1}}.', 'Get expert consultation.', 'Options with expert input: amiodarone, procainamide, or IV sotalol. The 2025 AHA guideline names them as second-line drugs but gives no doses. Not typically given together.'], branches: [] },
    },
  },
  {
    id: 'pals-post', kind: 'pals', name: 'Post-arrest', start: 'start', refs: ['ahaPalsPcac', 'aha25Part8'], review: UNREVIEWED,
    steps: {
      start: { title: 'Post-arrest checklist', lines: [
        'SpO2 94% to 98%, or the child’s normal saturation. PaCO2 appropriate to the condition; limit severe hyper- and hypocapnia.',
        'Telemetry and arterial pressure. Review hemodynamic goals daily. Use lactate and urine output to guide therapy.',
        'Fluids, with or without inotropes or vasopressors, to keep systolic and mean pressure above the 10th percentile for age and sex. Consider echocardiography. Keep electrolytes normal.',
        'Continuous core temperature. Prevent and treat fever. If comatose: 32 to 34 °C then 36 to 37.5 °C, or only 36 to 37.5 °C, for up to 5 days. Prevent shivering. Rewarming carries risk of hypotension, electrolyte abnormalities, hypoglycemia, and seizures.',
        'Continuous EEG if not at baseline and available. Treat seizures. Avoid hypoglycemia.',
        'Treat agitation and pain to a sedation score target.',
        'Use multiple prognostic modalities and wait at least 72 h. Temperature management may alter the assessment.',
      ], branches: [] },
    },
  },
];

// Color group for each dose, used on the dose cards and inside algorithm steps.
export const CATEGORIES = [
  { id: 'pressor', label: 'Epinephrine and vasopressors' },
  { id: 'anti', label: 'Antiarrhythmics' },
  { id: 'elec', label: 'Shocks' },
  { id: 'chol', label: 'Atropine' },
  { id: 'rev', label: 'Naloxone' },
];

export const DOSE_CATEGORY = {
  'a-epi': 'pressor', 'a-dopamine': 'pressor', 'a-epi-inf': 'pressor',
  'a-amio': 'anti', 'a-lido': 'anti', 'a-adenosine': 'anti', 'a-amio-vt': 'anti', 'a-procainamide': 'anti',
  'a-shock': 'elec', 'a-cardiovert': 'elec',
  'a-atropine': 'chol',
  'p-epi': 'pressor',
  'p-amio': 'anti', 'p-lido': 'anti', 'p-adenosine': 'anti', 'p-lido-inf': 'anti',
  'p-shock': 'elec', 'p-cardiovert': 'elec',
  'p-atropine': 'chol',
  'p-naloxone': 'rev',
};

// The published chart for each algorithm, opened from AHA (or Red Cross) servers.
export const CHARTS = {
  'acls-arrest': 'ahaAclsCa', 'acls-brady': 'ahaAclsBrady', 'acls-tachy': 'ahaAclsTachy', 'acls-post': 'ahaAclsPcac',
  'pals-arrest': 'ahaPalsCa', 'pals-brady': 'ahaPalsBrady', 'pals-tachy': 'redcrossPalsTachy', 'pals-post': 'ahaPalsPcac',
};

export const RESUS_ITEMS = [...ADULT_DOSES, ...PEDS_DOSES, ...ALGORITHMS];
