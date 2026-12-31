(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const show = (n, text) => el('d' + n).querySelector('output').textContent = text;
  // Preset-only models. Never coerce a missing selection into zero.
  function model(n, ids, render, clear = () => {}) {
    const choices = ids.map(id => el(id).options && Array.from(el(id).options, o => o.value));
    function update() {
      const values = ids.map(id => el(id).value);
      if (values.some((v, i) => !v || !el(ids[i]).checkValidity() ||
          (choices[i] && !choices[i].includes(v)))) {
        clear();
        show(n, 'Select a listed value.');
        return;
      }
      show(n, render(...values));
    }
    el('d' + n).addEventListener('input', update);
    update();
  }

  model(1, ['cmd', 'base'], (cmd, r) => {
    if (cmd === 'LOW') return 'OFF · LED off · base 0 mA · load 0 mA · loss 0 mW\nCollector voltage unknown · drive target N/A';
    const base = Math.max(0, (5 - .8) / (1000 * r) - .8 / 100000);
    const limit = (5 - 2 - .2) / 330;
    const load = Math.min(40 * base, limit);
    const drop = 5 - 2 - 330 * load;
    const state = load === limit ? 'Load-limited / saturated model' : 'Partial conduction (model)';
    return `${state} · LED conducting\nBase ${(1000 * base).toFixed(5)} mA · load ${(1000 * load).toFixed(3)} mA\nVCE ${drop.toFixed(3)} V · loss ${(1000 * drop * load).toFixed(3)} mW\nDrive target ${base >= limit / 10 ? 'met' : 'not met'} · verify the real device.`;
  });

  model(2, ['gate'], pair => {
    const [gate, source] = pair.split(' / ').map(Number);
    const drive = gate - source;
    const notes = {
      0: 'OFF command for normal polarity.',
      1: 'Threshold region. Low resistance is not guaranteed.',
      2: 'Threshold region. Low resistance is not guaranteed.',
      3.3: 'No cited ON-resistance guarantee at this drive.',
      5: '35 mΩ maximum at the 4.5 V datasheet test point.',
      10: '22 mΩ maximum at the 10 V datasheet test point.'
    };
    return `VGS = ${gate} − ${source} = ${drive} V\n${notes[drive]} Check minimum drive, gate limits, temperature and test conditions.`;
  });

  const bars = [...el('d3').querySelectorAll('meter')];
  model(3, ['amps','ohms'], (i, milli) => {
    const r = milli / 1000;
    const watts = [i * .5, i * i * r];
    bars.forEach((bar, j) => { bar.value = watts[j]; });
    return `BJT ${watts[0]} W · MOSFET ${+watts[1].toFixed(5)} W\nMOSFET drop ${+(i * r).toFixed(5)} V`;
  }, () => bars.forEach(bar => { bar.value = 0; }));

  model(4, ['coil'], () => {
    const state = el('coil').selectedIndex;
    el('route').textContent = ['+5 V → coil → switch → 0 V', 'Coil ↓ → diode ↑ → coil top', 'Open switch · no current', '⚠ Uncontrolled voltage risk'][state];
    el('d4').classList.toggle('risk', state === 3);
    return [
      'Settled ON · about 50 mA. Supply → coil → drain → source → return. The diode blocks.',
      'Protected turn-off · drain initially about 5.7 V. Coil current decays down the winding and up through the diode A → K, back to the coil top.',
      'Settled OFF · about 0 mA. Drain near 5 V through the intact coil.',
      'Hypothetical only · potentially damaging voltage transient. Value not predicted. Never remove protection.'
    ][state];
  }, () => {
    el('route').textContent = '';
    el('d4').classList.remove('risk');
  });

  model(5, ['hz','duty'], (hz, duty) => {
    const period = 1000 / hz;
    const width = 200 * duty / 100;
    const path = width === 0 ? 'M54 114H454' : width === 200 ? 'M54 24H454' :
      `M54 24h${width}V114H254V24h${width}V114H454`;
    el('wave').setAttribute('d', path);
    el('mid').textContent = period + ' ms';
    el('end').textContent = 2 * period + ' ms';
    return `${duty}% · period ${period} ms · ON ${period * duty / 100} ms · average ${5 * duty / 100} V`;
  }, () => {
    el('wave').removeAttribute('d');
    el('mid').textContent = el('end').textContent = '';
  });

  // One row per supplied observation. Keep the same ordering as the worksheet.
  const actions = [
    ['Verify current and load response','Replace controller','Raise supply arbitrarily','Bypass protection'],
    ['Assume isolation','Confirm OFF, isolate before passive tests','Remove pull-down','Force load ON'],
    ['Replace MOSFET','Powered diode test','Check command, gate network and reference','Short gate to supply'],
    ['Raise gate indefinitely','Ignore lost output','Bypass switch','Isolate, check return, pinout, wiring and device'],
    ['Isolate, check unwanted return or shorted switch','Fit larger fuse','Continue powered tests','Force conflicting commands'],
    ['Increase limit','Stop, isolate and check source, load and wiring','Override protection','Keep operating'],
    ['Assume load works','Replace gate resistor','Isolate and check load and feed continuity','Ignore zero current'],
    ['Exceed supply rating','Assume coil works','Bridge contacts','Isolate, check coil rating, continuity and manual']
  ];
  const cases = el('cases'), action = el('action'), data = el('diagnoses').tBodies[0].rows;
  function choose() {
    const i = cases.selectedIndex;
    action.replaceChildren(new Option('Select a response…', ''));
    show(6, '');
    if (i < 0) {
      el('reading').textContent = 'Select a case.';
      return;
    }
    el('reading').textContent = (i === 7 ? 'Relay · ' : 'Low side · nominal 5 V / 1 kΩ · ') + data[i].cells[1].textContent;
    actions[i].forEach((text, j) => action.add(new Option('ABCD'[j] + '. ' + text, j)));
  }
  cases.addEventListener('input', choose);
  action.addEventListener('input', () => {
    const i = cases.selectedIndex, j = i % 4;
    if (action.selectedIndex <= 0 || i < 0) return show(6, '');
    show(6, (Number(action.value) === j ? 'Correct. ' : 'Reconsider. ') +
      actions[i][j] + '. ' + data[i].cells[2].textContent + ' A reading alone cannot identify every cause.');
  });
  el('restart').onclick = () => { cases.selectedIndex = 0; choose(); cases.focus(); };
  choose();

  const quiz = el('quiz'), questions = [...quiz.querySelectorAll('fieldset')];
  const score = el('score');
  function clearFeedback() {
    score.textContent = '';
    questions.forEach(q => { q.querySelector('p').hidden = true; });
  }
  quiz.oninput = clearFeedback;
  quiz.onreset = () => { clearFeedback(); quiz.querySelector('input').focus(); };
  quiz.onsubmit = event => {
    event.preventDefault();
    let marks = 0;
    for (const q of questions) {
      const selected = q.querySelector(':checked');
      const correct = selected?.value === q.dataset.answer;
      if (correct) marks += 2;
      const note = q.querySelector('p');
      note.dataset.explanation ||= note.textContent;
      note.textContent = (correct ? 'Correct. ' : selected ? 'Review. ' : 'Unanswered. ') + note.dataset.explanation;
      note.hidden = false;
    }
    score.textContent = `${marks} / 20 (${marks * 5}%). Review the explanations above.`;
    score.focus();
  };
})();
