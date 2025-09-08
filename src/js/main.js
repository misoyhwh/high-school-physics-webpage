import { displacement } from './kinematics.js';

fetch('/data/constants.json').then(r => r.ok ? r.json() : { g: 9.80665 }).catch(() => ({ g: 9.80665 })).then(constants => {
  const form = document.getElementById('kinematics-form');
  const out = document.getElementById('s-output');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v0 = Number(document.getElementById('v0').value);
    const a = Number(document.getElementById('a').value || constants.g);
    const t = Number(document.getElementById('t').value);
    try {
      const s = displacement({ v0, a, t });
      out.textContent = `Displacement: ${s.toFixed(3)} m`;
    } catch (err) {
      out.textContent = 'Please enter valid numbers.';
    }
  });
});

