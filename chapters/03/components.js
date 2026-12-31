// Each panel is optional. The static lesson, figures and worked examples stand alone.
(() => {
  const get = id => document.getElementById(id);
  const fmt = x => Number(x.toPrecision(6)).toString();
  const opts = items => items.map(x => '<option>' + x + '</option>').join('');
  const select = (id, label, items) => '<label>' + label + '<select id="' + id + '">' + opts(items) + '</select></label>';
  const number = (id, label, value, min, max) => '<label>' + label + ' (' + min + '–' + max +
    ')<input type="number" required step="any" id="' + id + '" value="' + value +
    '" min="' + min + '" max="' + max + '"></label>';

  function panel(n, heading, prediction, fields, extra) {
    const box = get('demo-' + n);
    box.innerHTML = '<div class="demo-label">LIVE DEMONSTRATION · 0' + n + '</div><h3>' + heading +
      '</h3><p>' + prediction + '</p><div class="controls">' + fields.join('') + '</div>' +
      extra + '<output id="result-' + n + '" class="readout" aria-live="polite"></output>';
    box.hidden = false;
    return box;
  }

  function valid(box) {
    let message = '';
    const out = box.querySelector('.readout');
    for (const input of box.querySelectorAll('input[type=number]')) {
      const ok = input.validity.valid && Number.isFinite(input.valueAsNumber);
      input.setAttribute('aria-invalid', String(!ok));
      input.setAttribute('aria-describedby', out.id);
      if (!ok) message ||= 'Enter a finite value in range for ' + input.labels[0].textContent + '.';
    }
    if (message) out.textContent = message;
    return !message;
  }

  const colours = ['Black','Brown','Red','Orange','Yellow','Green','Blue','Violet','Grey','White','Gold','Silver'];
  const paints = ['#151515','#85482a','#ce2d25','#ee8025','#ffdd4a','#25884e','#1a62c4','#884ba5','#888','#fff','#c5972b','#b0bac4'];
  const tolerance = {Brown:1, Red:2, Green:0.5, Blue:0.25, Violet:0.1, Grey:0.05, Gold:5, Silver:10};
  const markings = panel(1, 'Read the markings', 'Predict which band changes the tolerance without changing the nominal resistance.',
    [select('bands','Band count',['4','5']), select('d1','Digit 1',colours.slice(1,10)),
     select('d2','Digit 2',colours.slice(0,10)),select('d3','Digit 3',colours.slice(0,10)),
     select('factor','Multiplier',colours), select('tol','Tolerance',Object.keys(tolerance))],
    '<div class="resistor" aria-hidden="true"></div>');
  function decode() {
    const five = get('bands').value === '5';
    get('d3').parentNode.hidden = !five;
    const digits = (five ? ['d1','d2','d3'] : ['d1','d2']).map(id => colours.indexOf(get(id).value));
    const m = colours.indexOf(get('factor').value);
    const t = tolerance[get('tol').value];
    const body = markings.querySelector('.resistor');
    body.replaceChildren();
    if (!digits[0] || digits.some(d => d < 0 || d > 9) || m < 0 || !t) {
      get('result-1').textContent = 'Choose a valid colour for each band.';
      return;
    }
    const power = m < 10 ? m : 9-m;
    const value = Number(digits.join('')) * 10**power;
    const indices = [...digits,m,colours.indexOf(get('tol').value)];
    for (const index of indices) {
      const band = document.createElement('span');
      band.style.backgroundColor = paints[index];
      body.append(band);
    }
    const ohms = x => x.toLocaleString('en-US',{maximumFractionDigits:8}) + ' Ω';
    get('result-1').textContent = indices.map(i => colours[i]).join(' · ') + '\n' +
      digits.join('') + ' × ' + fmt(10**power) + ' = ' + ohms(value) + ' ±' + t + '%\n' +
      ohms(value*(1-t/100)) + ' to ' + ohms(value*(1+t/100));
  }
  function preset() {
    const five = get('bands').value === '5';
    get('factor').value = five ? 'Brown' : 'Red';
    get('tol').value = five ? 'Brown' : 'Gold';
  }
  preset();
  decode();
  markings.addEventListener('input', e => {
    if (e.target.id === 'bands') preset();
    decode();
  });
  markings.insertAdjacentHTML('beforeend','<h4>SMD practice</h4><p>Use conventional decimal markings only. Decode the selected mark in ohms.</p><div class="controls">' +
    select('smd','Mark',['472','103','1001','4R7','R100']) +
    '<label>Your answer (Ω)<input id="smd-value" type="number" min="0" step="any"></label></div>' +
    '<button type="button" id="smd-check">Check mark</button><output id="smd-status" aria-live="polite"></output>');
  get('smd-check').onclick = () => {
    const answer = get('smd-value').valueAsNumber;
    const correct = [4700,10000,1000,4.7,0.1][get('smd').selectedIndex];
    get('smd-status').textContent = !(answer>0 && Number.isFinite(answer)) ? 'Enter a positive resistance.' :
      answer === correct ? 'Correct: ' + correct + ' Ω.' : 'Try again. R marks a decimal point. A final digit gives the power of ten.';
  };
  get('smd').oninput = () => { get('smd-value').value = ''; get('smd-status').textContent = ''; };
  get('smd-value').oninput = () => { get('smd-status').textContent = ''; };

  // One normalized exponential spans five time constants. Playback uses a fixed teaching time.
  const rc = panel(2, 'Follow a capacitor through five time constants',
    'Predict the effect of doubling R. Charging starts at 0 V. Discharge starts at 5 V with the source disconnected.',
    [number('r','Resistance kΩ',10,0.1,1000),number('c','Capacitance µF',100,0.1,1000),
     select('phase','Circuit',['Charge','Discharge'])],
    '<label>Time in multiples of τ (0–5)<input id="elapsed" type="range" min="0" max="5" step="0.01" value="1"></label>' +
    '<div class="screen" id="rc-graph"></div><button type="button" id="play">Play</button> <button type="button" id="restart">Reset time</button>' +
    '<p class="small" id="speed">Playback spans five time constants in 10 seconds. Use the slider for individual readings.</p>');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  const slider = get('elapsed');
  const voltage = u => 5 * (get('phase').selectedIndex ? Math.exp(-u) : -Math.expm1(-u));
  function point() {
    const u = slider.valueAsNumber;
    const tau = get('r').valueAsNumber * get('c').valueAsNumber / 1000;
    const v = voltage(u);
    slider.setAttribute('aria-valuetext',u+' time constants, '+fmt(u*tau)+' seconds');
    get('cursor').setAttribute('cx',52+92*u);
    get('cursor').setAttribute('cy',204-36*v);
    get('result-2').textContent = 'τ = RC = '+fmt(tau)+' s    |    t = '+u+'τ = '+fmt(u*tau)+' s\nVC = '+v.toFixed(3)+' V';
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    get('play').textContent = 'Play';
    get('result-2').setAttribute('aria-live','polite');
  }
  function drawRC() {
    stop();
    const ok = valid(rc);
    slider.disabled = get('play').disabled = get('restart').disabled = !ok;
    get('rc-graph').hidden = !ok;
    if (!ok) return;
    const tau = get('r').valueAsNumber * get('c').valueAsNumber / 1000;
    const scale = tau < 0.001 ? 1e6 : tau < 1 ? 1e3 : 1;
    const unit = scale === 1e6 ? 'µs' : scale === 1e3 ? 'ms' : 's';
    let plot = '<path d="M52 24V204H512" stroke="#ccdfec" fill="none"/>';
    for (let i=0;i<=5;i++) {
      plot += '<path d="M52 '+(204-36*i)+'h460 M'+(52+92*i)+' 24v180" stroke="#456275"/>' +
        '<text x="32" y="'+(209-36*i)+'">'+i+'</text><text x="'+(52+92*i)+'" y="227">'+Number((i*tau*scale).toPrecision(3))+'</text>';
    }
    const trace = Array.from({length:201},(_,i)=>(52+92*i/40)+','+(204-36*voltage(i/40))).join(' ');
    get('rc-graph').innerHTML = '<svg viewBox="0 0 570 262" role="img" aria-label="Capacitor voltage versus seconds, '+get('phase').value+'">'+
      plot+'<text x="33" y="17">V</text><text x="282" y="252">Time ('+unit+')</text><polyline fill="none" stroke="#67e8c4" stroke-width="3" points="'+trace+'"/><circle id="cursor" r="6" fill="#ffc56b"/></svg>';
    point();
  }
  slider.oninput = () => { stop(); point(); };
  rc.querySelector('.controls').oninput = drawRC;
  get('restart').onclick = () => { stop(); slider.value = 0; point(); };
  get('play').onclick = () => {
    if (frame || motion.matches) return stop();
    if (slider.valueAsNumber >= 5) slider.value = 0;
    const start = performance.now() - 2000*slider.valueAsNumber;
    get('play').textContent = 'Pause';
    get('result-2').setAttribute('aria-live','off');
    function tick(now) {
      slider.value = Math.min(5,(now-start)/2000);
      point();
      if (slider.valueAsNumber >= 5) stop();
      else frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  };
  function motionMode() {
    stop();
    get('play').hidden = get('speed').hidden = motion.matches;
  }
  motion.addEventListener('change',motionMode);
  document.addEventListener('visibilitychange',stop);
  new MutationObserver(() => { if (rc.closest('section').hidden) stop(); })
    .observe(rc.closest('section'),{attributes:true,attributeFilter:['hidden']});
  motionMode();
  drawRC();

  const led = panel(3,'Size the LED resistor',
    'Assume a constant forward drop. Predict how increasing the resistance changes current. Values are calculations only.',
    [number('vs','Supply V',5,0.1,24),number('vf','Assumed VF (V)',2,0.1,5),
     number('series','Series R (Ω)',330,10,100000),number('target','Target mA',10,0.1,30)],
    '<p class="small">Check the actual LED current limit, resistor rating, tolerances and derating before selecting parts.</p>');
  function calculateLED() {
    if (!valid(led)) return;
    const drop = get('vs').valueAsNumber - get('vf').valueAsNumber;
    const ma = 1000*drop/get('series').valueAsNumber;
    get('result-3').textContent = drop <= 0 ?
      'VS ≤ VF. No forward conduction predicted by this approximation. I = 0 mA, resistor power = 0 mW. The target is unreachable.' :
      'For the target: R = '+fmt(drop*1000/get('target').valueAsNumber)+' Ω\nWith the selected resistor: I = '+fmt(ma)+' mA, PR = '+fmt(ma*drop)+' mW';
  }
  led.oninput = calculateLED;
  calculateLED();

  const meter = panel(4,'Check the meter setup',
    'Choose a function and connection for a simulated 5 V trainer and 1 kΩ load. Make all connection changes with power off.',
    [select('function','Function',['DC voltage','DC current','Resistance']),
     select('connection','Connection',['Parallel across source','Series with load','Isolated, off and discharged'])],
    '<div class="meter"><div id="lcd"></div><div id="ports"></div></div><button type="button" id="measure">Check and read</button>');
  function resetMeter() {
    get('ports').textContent = 'COM   /   '+ (get('function').selectedIndex===1 ? 'Fused mA' : 'V / Ω');
    get('lcd').textContent = '— OFF —';
    get('result-4').textContent = 'Simulated output off. Check the lead terminals before reading.';
  }
  meter.oninput = resetMeter;
  get('measure').onclick = () => {
    const mode = get('function').selectedIndex;
    const link = get('connection').selectedIndex;
    const ok = mode === link;
    const reading = ['5.00 V','5.00 mA','1.000 kΩ'][mode];
    get('lcd').textContent = ok ? reading : 'BLOCKED';
    get('result-4').textContent = ok ? reading+' · '+[
      'High input resistance across the two nodes.',
      'Current through the series path is 5 V / 1 kΩ. Switch off before returning the lead to V / Ω.',
      'External power stays off. The isolated resistor is measured by the meter.'
    ][mode] : 'Blocked. Output stays off. '+(mode===1 && link===0 ?
      'Current mode across a source can short it. Insert the fused meter in series with power off.' :
      ['Measure DC voltage across the two powered nodes.','Current requires the fused input in series with the load.','Isolate and discharge the unpowered component before resistance measurement.'][mode]);
  };
  resetMeter();

  const scope = panel(5,'Set the oscilloscope scales',
    'A fixed 500 Hz sine wave spans 6 V peak to peak. Predict the number of divisions before changing the settings.',
    [select('vertical','Input V/div',['0.1','0.2','0.5','1','2','5']),
     select('horizontal','Time (ms/div)',['0.25','0.5','1']),
     select('probe','Matched probe and setting',['1×','10×']),
     select('trigger','Zero-crossing trigger',['Rising','Falling'])],
    '<div id="scope-screen" class="screen"></div><p class="small">Effective V/div at the probe tip = input V/div × probe factor. Trigger is at the left edge.</p>');
  get('vertical').value = '0.2';
  get('horizontal').value = '0.5';
  get('probe').selectedIndex = 1;
  function plotScope() {
    const scale = Number(get('vertical').value) * parseInt(get('probe').value,10);
    const ms = Number(get('horizontal').value);
    const sign = get('trigger').selectedIndex ? -1 : 1;
    let grid = '';
    for (let i=0; i<=10; i++) grid += 'M'+(40+40*i)+' 20v320 ';
    for (let i=0; i<=8; i++) grid += 'M40 '+(20+40*i)+'h400 ';
    const trace = Array.from({length:801},(_,i) => {
      const t = i*ms/80;
      return (40+i/2)+','+(180-120*sign*Math.sin(Math.PI*t)/scale);
    }).join(' ');
    get('scope-screen').innerHTML = '<svg role="img" aria-label="Sine wave, '+get('trigger').value+' trigger" viewBox="0 0 480 380">'+
      '<clipPath id="display"><rect x="40" y="20" width="400" height="320"/></clipPath>'+
      '<path d="'+grid+'" stroke="#406177"/><path d="M40 180H440" stroke="#a3bfd1"/>'+
      '<polyline points="'+trace+'" clip-path="url(#display)" stroke="#67e8c4" stroke-width="2.6" fill="none"/>'+
      '<text x="20" y="185">0 V</text><text x="40" y="362">0</text><text x="240" y="362">Time (ms)</text><text x="440" y="362">'+10*ms+'</text></svg>';
    get('result-5').textContent = 'Effective scale: '+fmt(scale)+' V/div · '+ms+' ms/div\n6 Vpp = '+fmt(6/scale)+' div    |    2 ms = '+fmt(2/ms)+' div'+
      (scale*4 < 3 ? '\nTrace clipped. Increase V/div to see both peaks.' : '');
  }
  scope.oninput = plotScope;
  plotScope();
})();
