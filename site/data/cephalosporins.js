// Cephalosporins by generation. Doses, forms, and spectrum come from each product's US prescribing information.
// `forms` lists dosage forms; `hl` lists the forms to highlight.
// Coverage values: y = reliable activity, p = partial or variable, n = no useful activity, u = not established in the label.
// `pct` adds surveillance susceptibility for some cells; `key` is the one-line difference shown with the drug.

export const CEPH_COVERAGE = [
  { id: 'mssa', label: 'MSSA' },
  { id: 'spyo', label: 'S. pyogenes' },
  { id: 'spn', label: 'S. pneumoniae' },
  { id: 'mrsa', label: 'MRSA' },
  { id: 'hflu', label: 'H. influenzae' },
  { id: 'mcat', label: 'Moraxella' },
  { id: 'ekp', label: 'E. coli, Klebsiella, Proteus' },
  { id: 'ampc', label: 'Enterobacter, Serratia (AmpC)' },
  { id: 'pseudo', label: 'Pseudomonas' },
  { id: 'anaer', label: 'B. fragilis' },
  { id: 'esbl', label: 'ESBL' },
  { id: 'cre', label: 'Carbapenem-resistant' },
];

// Percent of isolates susceptible at PK/PD breakpoints, where surveillance data compare the drugs directly.
// Cells with a percentage are graded from it: 90% or more covers, 50% to 89% partial, under 50% no.
export const PCT_SOURCES = {
  us2004: 'US surveillance 1998 to 2001 (Clin Lab Med 2004)',
  alexander2003: 'Alexander Project 1998 to 2000 (Jacobs 2003)',
};

export function gradeFromPct(pct) {
  return pct >= 90 ? 'y' : pct >= 50 ? 'p' : 'n';
}

export const COVERAGE_LABEL = { y: 'Covers', p: 'Partial or variable', n: 'No', u: 'Not established' };

export const CEPH_GENERATIONS = [
  {
    id: 'g1', label: '1st generation', short: '1st',
    gains: 'Best for MSSA and streptococci. Covers community E. coli, Klebsiella, and Proteus mirabilis.',
    gaps: 'Little H. influenzae activity; no Pseudomonas, anaerobes, MRSA, or enterococci. Poor CSF penetration.',
    drugs: [
      { id: 'cefazolin', name: 'Cefazolin', ref: 'cefazolinLabel', forms: ['IV', 'IM'], hl: ['IV'],
        cov: { mssa: 'y', spyo: 'y', spn: 'y', mrsa: 'n', hflu: 'n', mcat: 'u', ekp: 'y', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        adult: '250 mg to 1 g every 6 to 8 h; 1 to 1.5 g every 6 h for severe infections (rarely up to 12 g/day). Surgical prophylaxis 2 g (3 g if 120 kg or more).',
        peds: '25 to 50 mg/kg/day in 3 or 4 doses; up to 100 mg/kg/day for severe infections. Safety not established in premature infants and neonates.' },
      { id: 'cephalexin', name: 'Cephalexin', ref: 'cephalexinLabel', forms: ['Capsule 250 mg', 'Capsule 500 mg', 'Capsule 750 mg', 'Tablet 250 mg, 500 mg', 'Suspension 25 mg/mL', 'Suspension 50 mg/mL'], hl: ['Capsule 250 mg', 'Capsule 500 mg', 'Suspension 50 mg/mL'],
        cov: { mssa: 'y', spyo: 'y', spn: 'y', mrsa: 'n', hflu: 'p', mcat: 'p', ekp: 'y', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        adult: '250 mg every 6 h or 500 mg every 12 h; up to 4 g/day in divided doses.',
        peds: 'Over 1 year: 25 to 50 mg/kg/day divided; 50 to 100 mg/kg/day for severe infections; otitis media 75 to 100 mg/kg/day divided every 6 h. Not over the adult dose.' },
      { id: 'cefadroxil', name: 'Cefadroxil', ref: 'cefadroxilLabel', forms: ['Capsule 500 mg', 'Tablet 1 g', 'Suspension 25, 50, 100 mg/mL'], hl: ['Capsule 500 mg'],
        cov: { mssa: 'y', spyo: 'y', spn: 'u', mrsa: 'n', hflu: 'n', mcat: 'u', ekp: 'y', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        adult: '1 to 2 g/day once daily or in 2 doses.',
        peds: '30 mg/kg/day once daily or in 2 doses.' },
    ],
  },
  {
    id: 'g2', label: '2nd generation', short: '2nd',
    gains: 'Cefuroxime and cefoxitin add H. influenzae and Moraxella and more gram-negative rods; cefaclor and cefprozil are listed as covering them, but most isolates are not susceptible at achievable levels. Cefoxitin, a cephamycin, adds anaerobes, including B. fragilis.',
    gaps: 'Weaker against staphylococci than 1st generation, especially cefoxitin. No Pseudomonas, MRSA, or enterococci.',
    drugs: [
      { id: 'cefaclor', name: 'Cefaclor', ref: 'cefaclorLabel', forms: ['Capsule 250 mg', 'Capsule 500 mg', 'Extended-release tablet 500 mg', 'Suspension 25, 37.5, 50, 75 mg/mL'], hl: ['Capsule 250 mg'],
        cov: { mssa: 'y', spyo: 'y', spn: 'n', mrsa: 'n', hflu: 'n', mcat: 'n', ekp: 'y', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        pct: { spn: [20, 'us2004'], hflu: [5, 'us2004'] },
        key: 'Weakest oral option for respiratory pathogens: S. pneumoniae 20%, H. influenzae 5%, most Moraxella resistant.',
        adult: '250 mg every 8 h; may double for severe infections.',
        peds: '1 month and older: 20 mg/kg/day divided every 8 h; 40 mg/kg/day for otitis media and severe infections. Maximum 1 g/day.' },
      { id: 'cefprozil', name: 'Cefprozil', ref: 'cefprozilLabel', forms: ['Tablet 250 mg', 'Tablet 500 mg', 'Suspension 25 mg/mL', 'Suspension 50 mg/mL'], hl: ['Suspension 50 mg/mL'],
        cov: { mssa: 'y', spyo: 'y', spn: 'p', mrsa: 'n', hflu: 'n', mcat: 'n', ekp: 'p', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        pct: { spn: [72, 'us2004'], hflu: [23, 'us2004'] },
        key: 'S. pneumoniae like cefuroxime and cefdinir (72%), but poor against H. influenzae (23%) and most Moraxella.',
        adult: '250 to 500 mg every 12 h, or 500 mg every 24 h.',
        peds: '6 months to 12 years: 7.5 to 15 mg/kg every 12 h (otitis media 15 mg/kg every 12 h); skin infections 20 mg/kg every 24 h.' },
      { id: 'cefuroxime', name: 'Cefuroxime', ref: 'cefuroximeLabel', forms: ['Tablet 250 mg', 'Tablet 500 mg', 'IV', 'IM'], hl: ['Tablet 250 mg', 'IV'],
        cov: { mssa: 'y', spyo: 'y', spn: 'p', mrsa: 'n', hflu: 'p', mcat: 'y', ekp: 'y', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        pct: { spn: [73, 'us2004'], hflu: [83, 'us2004'] },
        key: 'Middle ground: S. pneumoniae 73%, H. influenzae 83%.',
        adult: 'Oral 250 to 500 mg every 12 h. IV 750 mg to 1.5 g every 8 h; 1.5 g every 6 h for severe infections.',
        peds: 'Oral tablets (can swallow whole): 125 to 250 mg every 12 h. IV, over 3 months: 50 to 100 mg/kg/day divided every 6 to 8 h.' },
      { id: 'cefoxitin', name: 'Cefoxitin', ref: 'cefoxitinLabel', cephamycin: true, forms: ['IV'], hl: ['IV'],
        cov: { mssa: 'p', spyo: 'y', spn: 'y', mrsa: 'n', hflu: 'y', mcat: 'u', ekp: 'y', ampc: 'n', pseudo: 'n', anaer: 'y', esbl: 'n', cre: 'n' },
        key: 'Covers anaerobes, including B. fragilis.',
        adult: '1 to 2 g every 6 to 8 h; up to 12 g/day for severe infections. Prophylaxis 2 g.',
        peds: '3 months and older: 80 to 160 mg/kg/day in 4 to 6 doses. Maximum 12 g/day.' },
    ],
  },
  {
    id: 'g3', label: '3rd generation', short: '3rd',
    gains: 'Broad gram-negative activity and strong against streptococci, including S. pneumoniae. Ceftriaxone reaches the CSF. Ceftazidime adds Pseudomonas.',
    gaps: 'Weaker against MSSA than 1st generation (ceftazidime and cefixime especially). No ESBL, MRSA, enterococci, or anaerobes. Only ceftazidime covers Pseudomonas.',
    drugs: [
      { id: 'cefdinir', name: 'Cefdinir', ref: 'cefdinirLabel', forms: ['Capsule 300 mg', 'Suspension 25 mg/mL', 'Suspension 50 mg/mL'], hl: [],
        cov: { mssa: 'y', spyo: 'y', spn: 'p', mrsa: 'n', hflu: 'y', mcat: 'y', ekp: 'p', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        pct: { spn: [72, 'us2004'], hflu: [94, 'us2004'], mcat: [100, 'alexander2003'] },
        key: 'Best oral activity against H. influenzae (94%) and Moraxella (100%); S. pneumoniae 72%.',
        adult: '300 mg every 12 h or 600 mg every 24 h.',
        peds: '6 months to 12 years: 7 mg/kg every 12 h or 14 mg/kg every 24 h. Maximum 600 mg/day.' },
      { id: 'cefixime', name: 'Cefixime', ref: 'cefiximeLabel', forms: ['Capsule 400 mg', 'Chewable tablet 100, 150, 200 mg', 'Suspension 20 mg/mL', 'Suspension 40 mg/mL', 'Suspension 100 mg/mL'], hl: ['Suspension 20 mg/mL'],
        cov: { mssa: 'n', spyo: 'y', spn: 'p', mrsa: 'n', hflu: 'y', mcat: 'y', ekp: 'y', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        pct: { spn: [66, 'us2004'], hflu: [99.8, 'alexander2003'], mcat: [100, 'alexander2003'] },
        key: 'Strong against H. influenzae and Moraxella; no staphylococcal activity; S. pneumoniae 66%.',
        adult: '400 mg daily, as one dose or 200 mg every 12 h.',
        peds: '6 months and older: 8 mg/kg/day, as one dose or 4 mg/kg every 12 h. Over 45 kg or 12 years: adult dose.' },
      { id: 'cefpodoxime', name: 'Cefpodoxime', ref: 'cefpodoximeLabel', forms: ['Tablet 100 mg', 'Tablet 200 mg', 'Suspension 10 mg/mL', 'Suspension 20 mg/mL'], hl: ['Tablet 100 mg', 'Tablet 200 mg'],
        cov: { mssa: 'p', spyo: 'y', spn: 'y', mrsa: 'n', hflu: 'y', mcat: 'y', ekp: 'y', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        adult: '100 to 400 mg every 12 h, by infection.',
        peds: '2 months to under 12 years: 5 mg/kg every 12 h (maximum 200 mg per dose).' },
      { id: 'ceftriaxone', name: 'Ceftriaxone', ref: 'ceftriaxoneLabel', forms: ['IV', 'IM'], hl: ['IV'],
        cov: { mssa: 'p', spyo: 'y', spn: 'y', mrsa: 'n', hflu: 'y', mcat: 'y', ekp: 'y', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        pct: { hflu: [100, 'alexander2003'] },
        key: 'Reaches the CSF; once-daily dosing.',
        adult: '1 to 2 g once daily or divided every 12 h. Maximum 4 g/day.',
        peds: '50 to 75 mg/kg/day once daily or divided every 12 h (maximum 2 g/day); meningitis 100 mg/kg/day (maximum 4 g/day). Do not use in neonates who need IV calcium.' },
      { id: 'ceftazidime', name: 'Ceftazidime', ref: 'ceftazidimeLabel', forms: ['IV', 'IM'], hl: ['IV'],
        cov: { mssa: 'p', spyo: 'p', spn: 'p', mrsa: 'n', hflu: 'y', mcat: 'y', ekp: 'y', ampc: 'n', pseudo: 'y', anaer: 'n', esbl: 'n', cre: 'n' },
        key: 'Covers Pseudomonas but is weak against gram-positive organisms.',
        adult: '1 g every 8 to 12 h; 2 g every 8 h for meningitis and severe infections.',
        peds: '1 month to 12 years: 30 to 50 mg/kg every 8 h (maximum 6 g/day). Neonates: 30 mg/kg every 12 h.' },
    ],
  },
  {
    id: 'g4', label: '4th generation', short: '4th',
    gains: 'Pseudomonas plus MSSA and streptococci in one drug. More stable than 3rd generation against AmpC beta-lactamases (Enterobacter, Citrobacter, Serratia).',
    gaps: 'Not reliable for ESBL producers. No MRSA, enterococci, or anaerobes.',
    drugs: [
      { id: 'cefepime', name: 'Cefepime', ref: 'cefepimeLabel', forms: ['IV', 'IM'], hl: ['IV'],
        cov: { mssa: 'y', spyo: 'y', spn: 'y', mrsa: 'n', hflu: 'y', mcat: 'y', ekp: 'y', ampc: 'y', pseudo: 'y', anaer: 'n', esbl: 'n', cre: 'n' },
        key: 'Covers AmpC producers (Enterobacter, Serratia, Citrobacter) and Pseudomonas.',
        adult: '0.5 to 2 g every 8 to 12 h by infection; 2 g every 8 h for Pseudomonas and febrile neutropenia.',
        peds: '2 months to 16 years: 50 mg/kg every 12 h; every 8 h for febrile neutropenia. Not over the adult dose.' },
    ],
  },
  {
    id: 'g5', label: '5th generation (anti-MRSA)', short: '5th',
    gains: 'The only cephalosporin class with MRSA activity. Keeps streptococcal and common gram-negative coverage.',
    gaps: 'No Pseudomonas, ESBL, enterococci, or anaerobes.',
    drugs: [
      { id: 'ceftaroline', name: 'Ceftaroline (Teflaro)', ref: 'ceftarolineLabel', forms: ['IV'], hl: ['IV'],
        cov: { mssa: 'y', spyo: 'y', spn: 'y', mrsa: 'y', hflu: 'y', mcat: 'y', ekp: 'y', ampc: 'n', pseudo: 'n', anaer: 'n', esbl: 'n', cre: 'n' },
        key: 'The only one here active against MRSA.',
        adult: '600 mg every 12 h.',
        peds: '2 months to under 2 years: 8 mg/kg every 8 h. 2 years and older: 12 mg/kg every 8 h up to 33 kg; over 33 kg, 400 mg every 8 h or 600 mg every 12 h.' },
    ],
  },
  {
    id: 'g6', label: 'Resistant gram-negative agents', short: 'MDR',
    gains: 'For multidrug-resistant gram-negative infections: ESBL producers and resistant Pseudomonas. Ceftazidime-avibactam covers KPC and OXA-48 carbapenemases; cefiderocol also covers metallo-beta-lactamases, Acinetobacter, and Stenotrophomonas.',
    gaps: 'Little or no gram-positive or anaerobic activity: add other agents when these may be involved. Reserve for resistant organisms.',
    drugs: [
      { id: 'ceftazidime-avibactam', name: 'Ceftazidime-avibactam (Avycaz)', ref: 'avycazLabel', forms: ['IV'], hl: [],
        cov: { mssa: 'p', spyo: 'p', spn: 'p', mrsa: 'n', hflu: 'y', mcat: 'u', ekp: 'y', ampc: 'y', pseudo: 'y', anaer: 'n', esbl: 'y', cre: 'p' },
        adult: '2.5 g every 8 h, infused over 2 h.',
        peds: '6 months and older: 62.5 mg/kg every 8 h (maximum 2.5 g). Lower mg/kg doses from birth to 6 months.' },
      { id: 'ceftolozane-tazobactam', name: 'Ceftolozane-tazobactam (Zerbaxa)', ref: 'zerbaxaLabel', forms: ['IV'], hl: [],
        cov: { mssa: 'n', spyo: 'p', spn: 'p', mrsa: 'n', hflu: 'u', mcat: 'u', ekp: 'y', ampc: 'p', pseudo: 'y', anaer: 'n', esbl: 'y', cre: 'n' },
        adult: '1.5 g every 8 h (intra-abdominal with metronidazole, urinary); 3 g every 8 h for hospital-acquired and ventilator pneumonia.',
        peds: 'From 32 weeks gestational age: 30 mg/kg every 8 h for intra-abdominal or urinary infection (maximum 1.5 g); higher doses for pneumonia.' },
      { id: 'cefiderocol', name: 'Cefiderocol (Fetroja)', ref: 'fetrojaLabel', forms: ['IV'], hl: ['IV'],
        cov: { mssa: 'n', spyo: 'n', spn: 'n', mrsa: 'n', hflu: 'u', mcat: 'u', ekp: 'y', ampc: 'y', pseudo: 'y', anaer: 'n', esbl: 'y', cre: 'y' },
        adult: '2 g every 8 h infused over 3 h (CrCl 60 to 119 mL/min); 2 g every 6 h if CrCl is 120 mL/min or more.',
        peds: 'Not established under 18 years.' },
    ],
  },
];

export const CEPH_NOTES = [
  'No cephalosporin covers enterococci, Listeria, or atypical organisms (Mycoplasma, Chlamydophila, Legionella).',
  'Coverage marks summarize each label’s microbiology section. Percentages are isolates susceptible at PK/PD breakpoints in surveillance studies from 1998 to 2001, the most recent that test these oral drugs side by side; resistance has changed since. Local susceptibility patterns decide empiric choice.',
  'All are cleared by the kidneys except ceftriaxone (biliary and renal): adjust doses for reduced kidney function as each label directs.',
];

export const CEPH_REFS = ['us2004', 'alexander2003', 'cefazolinLabel', 'cephalexinLabel', 'cefadroxilLabel', 'cefaclorLabel', 'cefprozilLabel', 'cefuroximeLabel', 'cefoxitinLabel', 'cefdinirLabel', 'cefiximeLabel', 'cefpodoximeLabel', 'ceftriaxoneLabel', 'ceftazidimeLabel', 'cefepimeLabel', 'ceftarolineLabel', 'avycazLabel', 'zerbaxaLabel', 'fetrojaLabel'];
