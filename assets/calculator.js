/* =========================================================
   Lux Molecules - Peptide Calculator core
   Builds the shared control panel, runs the math, and
   calls a page-supplied render(results) callback.

   Math (U-100 insulin syringe, 100 units = 1 mL):
     concentration (mg/mL) = strength / water
     volume (mL)           = dose / concentration
     units                 = volume * 100
     doses per vial        = strength / dose
   ========================================================= */

const DOSE_OPTIONS     = [0.1, 0.25, 0.5, 1, 2.5, 5, 7.5, 10, 12.5, 15, 50];
const STRENGTH_OPTIONS = [5, 10, 15, 30, 50, 100, 1000];
const WATER_OPTIONS    = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 5.0];

const state = { dose: 0.25, strength: 10, water: 3.0 };

function compute() {
  const { dose, strength, water } = state;
  const concentration = strength / water;          // mg/mL
  const volumeML = dose / concentration;            // mL
  const units = volumeML * 100;                     // U-100 units
  const doses = strength / dose;                    // total doses per vial
  return {
    dose, strength, water,
    concentration,
    volumeML,
    units,
    doses,
    // formatted helpers
    f: {
      dose: fmt(dose) + ' mg',
      doseMcg: fmt(dose * 1000) + ' mcg',
      strength: fmt(strength) + ' mg',
      water: fmt(water) + ' mL',
      concentration: round(concentration, 2) + ' mg/mL',
      volumeML: round(volumeML, 3) + ' mL',
      units: round(units, 1) + ' u',
      unitsNum: round(units, 1),
      doses: Math.floor(doses) + '',
    }
  };
}

function fmt(n) {
  return (Math.round(n * 1000) / 1000).toString();
}
function round(n, d) {
  const p = Math.pow(10, d);
  return (Math.round(n * p) / p).toString();
}

let renderCb = () => {};
const groups = {};

function buildGroup(key, label, hint, options, unit, container) {
  const field = document.createElement('div');
  field.className = 'field';
  field.innerHTML = `
    <div class="field-label">${label}</div>
    <div class="field-hint">${hint}</div>
    <div class="pills"></div>`;
  const pills = field.querySelector('.pills');

  options.forEach(val => {
    const btn = document.createElement('button');
    btn.className = 'pill';
    btn.textContent = fmt(val) + unit;
    btn.dataset.val = val;
    btn.addEventListener('click', () => {
      state[key] = val;
      sync();
    });
    pills.appendChild(btn);
  });

  // "Other" custom numeric input
  const other = document.createElement('input');
  other.type = 'number';
  other.min = '0';
  other.step = 'any';
  other.placeholder = 'Other';
  other.className = 'pill other-input';
  other.addEventListener('input', () => {
    const v = parseFloat(other.value);
    if (!isNaN(v) && v > 0) { state[key] = v; sync(); }
  });
  pills.appendChild(other);

  container.appendChild(field);
  groups[key] = { options, pills, other };
}

function sync() {
  // refresh active states
  Object.entries(groups).forEach(([key, g]) => {
    let matched = false;
    g.pills.querySelectorAll('.pill[data-val]').forEach(p => {
      const on = parseFloat(p.dataset.val) === state[key];
      p.classList.toggle('active', on);
      if (on) matched = true;
    });
    if (matched) g.other.value = '';
  });
  renderCb(compute());
}

function initCalculator(opts) {
  renderCb = opts.render || renderCb;
  const host = document.getElementById('calc-controls');
  buildGroup('dose', 'Dose of Peptide',
    'How much peptide per injection · 0.1 mg = 100 mcg (µg)',
    DOSE_OPTIONS, 'mg', host);
  buildGroup('strength', 'Peptide Strength',
    'Total amount in your vial · Common: BPC-157 10mg · NAD+ 1000mg',
    STRENGTH_OPTIONS, 'mg', host);
  buildGroup('water', 'Bacteriostatic Water',
    'Sets the concentration · GLP-1s 2–3mL · Peptides 3mL · NAD+ 5mL',
    WATER_OPTIONS, 'mL', host);
  sync();
}

window.LuxCalc = { init: initCalculator, compute };
