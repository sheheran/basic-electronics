(() => {
  'use strict';
  const get = id => document.getElementById(id);

  // Reuse the print geometry, leaving the worked examples unchanged.
  function example(figure, panel, label) {
    const svg = get(figure).querySelector('svg').cloneNode(true);
    const frame = document.createElement('div');
    frame.className = 'plot';
    frame.tabIndex = 0;
    frame.setAttribute('role', 'group');
    frame.setAttribute('aria-label', label);
    frame.append(svg);
    get(panel).querySelector('.controls').before(frame);
    return svg;
  }
  const feeder = example('fig-3', 'demo-1', 'Feeder estimates, scroll horizontally on small screens');
  feeder.setAttribute('aria-label', 'Two-wire feeder. The live results below describe the selected geometry.');
  const node = (key, text) => feeder.querySelector('[data-node=' + key + ']').textContent = text;

  // Range controls enforce their own domains. Check raw values too, before arithmetic.
  function update(panel) {
    const output = panel.querySelector('.readout');
    const values = {};
    for (const field of panel.querySelectorAll('input')) {
      const value = Number(field.value);
      if (!field.value.trim() || !Number.isFinite(value) || value < +field.min || value > +field.max) {
        output.textContent = 'Choose a value within the slider limits.';
        return;
      }
      values[field.id] = value;
      get(field.id + '-value').textContent = field.value;
    }
    const {length, load, contact, current} = values;
    if (panel.id === 'demo-1') {
      const wire = .017 * length / .5;
      const drop = load * 2 * wire;
      node('one', 'R1   ' + wire.toFixed(2) + ' Ω');
      node('two', 'R2   ' + wire.toFixed(2) + ' Ω');
      node('amps', 'I = ' + load + ' A');
      node('route', length + ' m one way · ' + length*2 + ' m loop');
      node('plus', '+ ' + (12 - drop/2).toFixed(2) + ' V');
      node('minus', '+ ' + (drop/2).toFixed(2) + ' V');
      node('across', (12-drop).toFixed(1) + ' V');
      output.textContent = [
        'Loop ' + (2*wire).toFixed(2) + ' Ω',
        'Cable drop ' + drop.toFixed(drop > 0 && drop < .01 ? 3 : 2) + ' V',
        'At device ≈ ' + (12-drop).toFixed(1) + ' V',
        'More current means more drop. Check the device input limits.'
      ].join('\n');
    } else if (panel.id === 'demo-2') {
      const index = get('sensor').selectedIndex;
      const r = [20,10,5][index];
      output.textContent = r ? r + ' kΩ · ' + (5*r/(10+r)).toFixed(1) +
        ' V at the input. Warming lowers both resistance and signal. The controller decides when to request cooling.' :
        'Choose an illustrative sensor condition.';
    } else if (panel.id === 'demo-3') {
      const loss = current**2 * contact;
      get('heat').value = loss;
      const rounded = x => Number(x.toPrecision(2));
      output.textContent = rounded(loss) + ' W local loss · ' + rounded(current*contact) +
        ' V drop. At the same current a poorer contact converts more power to heat.';
    }
  }
  document.querySelectorAll('.demo:not(#demo-4)').forEach(panel => {
    panel.addEventListener('input', () => update(panel));
    update(panel);
  });
  const feedback = get('demo-4').querySelector('.readout');
  get('demo-4').addEventListener('input', event => {
    if (event.target.id === 'scenario') get('function').selectedIndex = 0;
    feedback.textContent = '';
  });
  get('match').addEventListener('click', () => {
    const choice = get('function').value;
    const row = document.querySelector('.scenario-key tbody').rows[get('scenario').selectedIndex];
    if (!choice || !row) {
      feedback.textContent = 'Choose a scenario and protection function first.';
      return;
    }
    const answer = row.cells[1].textContent;
    feedback.textContent = (choice === answer ? 'Correct. ' : 'Review this case. ') +
      answer + '. ' + row.cells[2].textContent + '.';
  });

  // Shared reveal/reset component, with one point per objective or self-marked part.
  const expected = {2:0.5, 5:2};
  const factors = {V:1, mV:.001, W:1, mW:.001};
  const maximum = [3,2,2,2,3,2,4,2];
  const criteria = {
    2:['Plausible cause of voltage loss'],
    3:['Signal purpose in the controller'],
    4:['Limits of continuity testing','Safe action before reuse'],
    5:['Correct power equation','Why the fuse may remain intact'],
    6:['Why a higher rating undermines protection','PPTC response and recovery'],
    8:['First relevant observation or check','Second distinct observation or check']
  };
  const boxes = [...document.querySelectorAll('.response')];
  const points = boxes.map(() => 0);
  boxes.forEach((box, i) => {
    const q = i + 1;
    const marks = box.querySelector('.marks');
    const feedback = box.querySelector('[role=status]');
    const written = box.querySelector('textarea');
    let submitted = false;
    for (const criterion of criteria[q] || []) {
      const label = document.createElement('label');
      const check = document.createElement('input');
      check.type = 'checkbox';
      label.append(check, ' ' + criterion + ' (+1 if correct)');
      marks.append(label);
    }
    function grade() {
      const notes = [];
      let credit = 0;
      box.querySelectorAll('.quantity').forEach((field, j) => {
        const raw = field.querySelector('input').value.trim();
        const unit = field.querySelector('select').value;
        const target = expected[q];
        const value = Number(raw) * factors[unit];
        let result = 'Unanswered';
        if (raw) {
          if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw) || !Number.isFinite(value)) {
            result = 'Invalid number';
          } else if (Math.abs(value - target) <= target * 0.005) {
            result = 'Correct';
            credit++;
          } else result = 'Check calculation and unit';
        }
        notes.push(field.querySelector('label').textContent + ' — ' + result);
      });
      box.querySelectorAll('select[data-correct]').forEach(field => {
        const correct = field.selectedIndex === Number(field.dataset.correct);
        if (correct) credit++;
        notes.push(field.parentElement.firstChild.textContent + ' — ' +
          (correct ? 'Correct' : field.value ? 'Review' : 'Unanswered'));
      });
      if (written) notes.push(written.value.trim() ? 'Self-mark against the key' : 'Written response unanswered');
      points[i] = submitted ? credit + marks.querySelectorAll(':checked').length : 0;
      feedback.textContent = submitted ? notes.join('. ') + '. ' + points[i] + " / " + maximum[i] : '';
      get('score').textContent = points.reduce((a,b) => a+b, 0) + ' / 20';
    }
    box.addEventListener('input', event => {
      if (event.target.type !== 'checkbox') {
        submitted = false;
        marks.hidden = true;
        marks.querySelectorAll('input').forEach(check => check.checked = false);
      }
      grade();
    });
    box.querySelector('button').addEventListener('click', () => {
      submitted = true;
      marks.hidden = get('answer-' + q).hidden || !written?.value.trim();
      grade();
    });
  });
})();
