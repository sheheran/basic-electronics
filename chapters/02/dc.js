// Static figures and worked examples remain available without JavaScript.
(() => {
  const fmt = n => Number(n.toPrecision(5)).toString();
  const numeric = (name, label, value, min, max) =>
    '<label>' + label + ' (' + min + '–' + max + ')' +
    '<input type="number" step="any" id="' + name + '" min="' + min +
    '" max="' + max + '" value="' + value + '" required></label>';

  function choice(name, label, options) {
    return '<label>' + label + '<select id="' + name + '">' +
      options.map(x => '<option>' + x + '</option>').join('') + '</select></label>';
  }

  function demo(section, title, prompt, fields, calculate) {
    const box = document.getElementById('demo-' + section);
    box.innerHTML = '<div class="demo-label">LIVE DEMONSTRATION</div><h3>' + title +
      '</h3><p>' + prompt + '</p><div class="controls">' + fields.join('') +
      '</div><div class="plot" tabindex="0" role="group" aria-label="Circuit display"></div>' +
      '<output class="readout" id="result-' + section + '" aria-live="polite"></output>';
    const plot = box.querySelector('.plot');
    const result = box.querySelector('output');
    const controls = [...box.querySelectorAll('input,select')];
    function showFigure(number) {
      const svg = document.querySelector('#fig-' + number + ' svg').cloneNode(true);
      plot.replaceChildren(svg);
      return svg;
    }
    function update() {
      const values = {};
      let error = '';
      for (const field of controls) {
        if (field.tagName === 'SELECT') {
          values[field.id] = field.selectedIndex;
          continue;
        }
        const valid = field.validity.valid && Number.isFinite(field.valueAsNumber);
        field.setAttribute('aria-invalid', String(!valid));
        field.setAttribute('aria-describedby', result.id);
        if (!valid) error ||= 'Enter a finite value in range for ' + field.labels[0].textContent + '.';
        values[field.id] = field.valueAsNumber;
      }
      plot.hidden = Boolean(error);
      result.textContent = error || calculate(values, showFigure);
    }
    box.addEventListener('input', update);
    box.hidden = false;
    update();
  }

  demo(5, 'Read a resistor characteristic',
    'Predict the slope when resistance doubles. Enter a measured current in the same reference direction. A negative reading means the opposite direction.',
    [numeric('volts','Supply V',10,0,24), numeric('ohms','Resistance Ω',1000,100,10000),
     numeric('measured','Measured mA',9.9,-250,250)], ({volts:v,ohms:r,measured:m}, show) => {
      const i = 1000*v/r;
      const svg = show(3);
      // Use a fixed voltage range and a labelled current scale large enough for the operating point.
      const xmax = Math.max(25, Math.ceil(i/5)*5);
      const end = Math.min(xmax,25000/r);
      const x = a => 80+400*a/xmax;
      const y = b => 165-140*b/25;
      svg.setAttribute('aria-label','Voltage against current. Resistance ' + r + ' ohms.');
      svg.innerHTML = '<path d="M80 20V165H490" fill="none" stroke="#18364c" stroke-width="2"/>' +
        '<text x="8" y="100">V (V)</text><text x="460" y="211">I (mA)</text>';
      for (let j=0; j<=5; j++) {
        const a = j*xmax/5, b = 5*j;
        svg.innerHTML += '<path d="M80 '+y(b)+'H480 M'+x(a)+' 25V165" stroke="#bed0dc"/>' +
          '<text x="62" text-anchor="end" y="'+(y(b)+5)+'">'+b+'</text>' +
          '<text x="'+x(a)+'" text-anchor="middle" y="187">'+a+'</text>';
      }
      svg.innerHTML += '<path d="M80 165L'+x(end)+' '+y(end*r/1000)+'" stroke="#166398" stroke-width="3"/>' +
        '<circle cx="'+x(i)+'" cy="'+y(v)+'" r="6" fill="#c24812"/>';
      return 'I = '+v+' / '+r+' A = '+fmt(i)+' mA   |   P = '+fmt(v*i)+' mW\n' +
        'Absolute difference: '+fmt(Math.abs(m-i))+' mA' +
        (i ? ' ('+fmt(Math.abs(m-i)*100/i)+'%)' : ' (percentage undefined at 0 mA)') +
        '\nThe dot marks the calculated operating point. Slope = '+fmt(r/1000)+' V/mA.';
    });

  demo(8, 'Same resistors, different connections',
    'Which arrangement draws more current from 12 V?',
    [choice('network','Connection',['Series','Parallel'])], ({network},show) => {
      show(network ? 5 : 4);
      const rt = network ? 1/(1/1000+1/2000) : 3000;
      const total = 12000/rt;
      return 'Total: '+fmt(rt)+' Ω   |   '+fmt(total)+' mA\n' +
        [1,2].map(k => {
          const i = network ? 12/k : total;
          return 'R'+k+' ('+k+' kΩ): '+fmt(k*i)+' V, '+fmt(i)+' mA';
        }).join('\n') + (network ? '\nBoth branches share 12 V.' : '\nBoth resistors carry the same current.');
    });

  const load = choice('loaded','Load connection',['Disconnected','Connected']);
  demo(10, 'Load a 12 V divider',
    'Predict the change in output when RL is connected. Compare the two cases, then inspect the selected circuit.',
    [numeric('upper','R1 · kΩ',3,0.1,100),numeric('lower','R2 · kΩ',1,0.1,100),
     numeric('load','RL · kΩ',1,0.1,100),load], ({upper:a,lower:b,load:l,loaded},show) => {
      const svg = show(loaded ? 8 : 7);
      svg.setAttribute('aria-label',loaded ? 'Loaded divider with RL in parallel with R2' : 'Unloaded divider');
      for (const item of svg.querySelectorAll('text')) {
        const name = item.textContent.split(' ')[0];
        const k = {R1:a,R2:b,RL:l}[name];
        if (k) item.textContent = name+' = '+fmt(k)+' kΩ';
      }
      const open = 12*b/(a+b);
      const eq = b*l/(b+l);
      const closed = 12*eq/(a+eq);
      const v = loaded ? closed : open;
      const currents = [(12-v)/a,v/b,loaded?v/l:0];
      return 'Unloaded: '+fmt(open)+' V   |   Loaded: '+fmt(closed)+' V\n' +
        (loaded ? 'Connected' : 'Disconnected')+' · Vout = '+fmt(v)+' V · lower equivalent = '+fmt(loaded?eq:b)+' kΩ\n' +
        currents.map((i,j) => ['R1','R2','RL'][j]+': '+fmt(i)+' mA, '+fmt(i*(j?v:12-v))+' mW').join('\n');
    });

  demo(12, 'Walk the 18 V loop',
    'Start at 0 V. Follow the highlighted element clockwise. What remains after the last drop?',
    [choice('step','Traversal',['1 · Source rise','2 · R1 drop','3 · R2 drop'])], ({step},show) => {
      show(11).querySelector(['.source','.first','.second'][step]).classList.add('focus-part');
      return ['Source: 0 + 18 = 18 V','R1: 18 − (3 mA × 2 kΩ) = 12 V',
              'R2: 12 − (3 mA × 4 kΩ) = 0 V\nLoop check: +18 − 6 − 12 = 0 V'][step];
    });

  demo(13, 'Compare fault states',
    'Conceptual model only. Never short a supply. Predict the reading for a 12 V source with 0.5 Ω internal resistance and a 12 Ω load.',
    [choice('fault','Circuit state',['Normal','Open','Shorted load'])], ({fault},show) => {
      const svg = show(13);
      svg.querySelectorAll('g').forEach((g,i) => g.classList.add(i===fault?'focus-part':'dim'));
      return ['Normal: 12 / (0.5 + 12) = 0.96 A. Load voltage = 11.52 V.',
              'Open: 0 A. The full 12 V appears across the break.',
              'Short: 12 / 0.5 = 24 A in this model. Load voltage = 0 V. Actual protection may limit or disconnect current.'][fault];
    });

  demo(14, 'Trace the missing voltage',
    'Use the combined forward and return resistance. Current is a specified measurement, not a prediction for a motor or converter. What happens to heating when current doubles?',
    [numeric('path','Path Ω',0.3,0.01,2),numeric('amps','Measured A',2,0,10)], ({path:r,amps:i},show) => {
      show(14);
      const drop = i*r;
      return 'Drop = '+i+' × '+r+' = '+fmt(drop)+' V ('+fmt(drop*100/24)+'%)\n' +
        'Load = 24 − '+fmt(drop)+' = '+fmt(24-drop)+' V\nPath loss = '+i+'² × '+r+' = '+fmt(i*drop)+' W';
    });

  const responses = document.querySelectorAll('.response');
  responses.forEach(box => {
    const input = box.querySelector('textarea');
    const button = box.querySelector('button');
    const answer = box.querySelector('p');
    function reveal(visible) {
      answer.hidden = !visible;
      button.setAttribute('aria-expanded',String(visible));
      button.textContent = visible ? 'Hide answer' : 'Reveal answer';
    }
    input.addEventListener('input', () => {
      button.disabled = !input.value.trim();
      reveal(false);
    });
    button.addEventListener('click', () => reveal(answer.hidden));
  });
  document.querySelector('#clear').addEventListener('click', () => {
    responses.forEach(box => {
      const input = box.querySelector('textarea');
      input.value = '';
      input.dispatchEvent(new Event('input'));
    });
    responses[0].querySelector('textarea').focus();
  });
})();
