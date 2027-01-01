(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const value = id => Number(el(id).value);
  const format = n => Number(n.toFixed(6));
  const series = [[0,5,7,4,5.5,5],[0,5,6,4.5,5.2,5],[0,4,5.3,4.9,5,5]];
  const sampleTimes = [0,.2,.4,.6,.8,1.2];
  const colors = ['#8ce8ff','#ffda88','#ffadbd'];
  function graph(n, duration, low, high, traces, axis, options = {}) {
    const svg = el('d'+n).querySelector('svg');
    const x = t => 68 + 502*t/duration;
    const y = v => 165 - 138*(v-low)/(high-low);
    const label = (a,b,s) => '<text x="'+a+'" y="'+b+'" text-anchor="middle" fill="white" font-size="14">'+s+'</text>';
    let drawing = '';
    const line = (a,b,c,d) => '<path stroke="#557082" fill="none" d="M'+a+' '+b+'L'+c+' '+d+'"/>';
    for(let i=0;i<=10;i++) drawing+=line(x(duration*i/10),27,x(duration*i/10),165);
    for(let i=0;i<=8;i++) drawing+=line(68,27+138*i/8,570,27+138*i/8);
    drawing+=label(32,32,format(high)+' V')+label(32,169,format(low)+' V')+
      label(68,185,0)+label(565,185,format(duration))+label(305,211,axis);
    traces.forEach((trace,i)=>{
      const pts=trace.map(([t,v])=>x(t)+','+y(v)).join(' ');
      drawing+='<polyline clip-path="url(#clip'+n+')" points="'+pts+'" fill="none" stroke="'+colors[i]+'" stroke-width="'+(options.selected===i?4:2.5)+'" stroke-dasharray="'+(['none','8 4','2 3'][i])+'"/>';
      if(options.markers) for(const [t,v] of trace) drawing+='<circle cx="'+x(t)+'" cy="'+y(v)+'" r="'+(options.selected===i?5:3)+'" fill="'+colors[i]+'"/>';
    });
    svg.innerHTML='<defs><clipPath id="clip'+n+'"><rect x="66" y="26" width="507" height="141"/></clipPath></defs>'+drawing;
    svg.setAttribute('aria-label',axis+' · '+el('d'+n).querySelector('output').textContent);
  }
  function pulses(period, fraction, span) {
    if(fraction===0 || fraction===1) return [[0,5*fraction],[span,5*fraction]];
    const pts=[[0,5]];
    for(let start=0;start<span;start+=period) {
      const fall=start+period*fraction, end=start+period;
      pts.push([Math.min(fall,span),5]);
      if(fall<span) pts.push([fall,0],[Math.min(end,span),0]);
      if(end<span) pts.push([end,5]);
    }
    return pts;
  }
  function readout(n,text) { el('d'+n).querySelector('output').textContent=text; }
  const demos=[
    () => {
      const i=el('meter').selectedIndex, avg=[2.5,2.5,1.25][i];
      readout(1,'Average '+avg.toFixed(2)+' V · span '+(i?5:0)+' V. '+(i?'Edges provide timing evidence.':'A steady value supplies no edge timing.'));
      graph(1,4,0,5,[i?pulses(2,i===1?.5:.25,4):[[0,2.5],[4,2.5]]],'Time (ms) · command to virtual 0 V');
    },
    () => {
      const hz=value('frequency'), duty=value('duty'), period=1000/hz;
      readout(2,duty+'% HIGH · programmed period '+format(period)+' ms · HIGH '+format(period*duty/100)+' ms · average '+format(5*duty/100)+' V. '+(duty===0||duty===100?'Flat output. Measured frequency unavailable.':'Measured frequency '+hz+' Hz. Width controls average.'));
      graph(2,4,0,5,[pulses(period,duty/100,4)],'Time (ms) · programmed cycle starts at zero');
    },
    () => {
      const edges=el('edge').selectedIndex?[0,20,60]:[0,20,40,60];
      const intervals=edges.slice(1).map((t,i)=>t-edges[i]);
      readout(3,'Intervals '+intervals.join(', ')+' ms · '+value('ppr')+' PPR. '+(edges.length===4?'Steady 50 Hz → '+3000/value('ppr')+' rpm.':'Irregular data. Compare a longer record and receiver edges before estimating speed.'));
      const pts=edges.flatMap(t=>[[t,0],[t,5],[t+2,5],[t+2,0]]);
      graph(3,62,0,5,[pts],'Time (ms) · edge markers, pulse widths schematic');
    },
    () => {
      const v=value('volts'), t=value('time'), level=value('level');
      const waiting=level>5, clipped=5>6*v;
      readout(4,waiting?'Waiting for trigger. The 6 V rising level is never crossed.':
        (clipped?'Top clipped. Increase V/div. ':'Full trace. ')+format(5/v)+' divisions of swing · '+format(2/t)+' divisions per period · '+format(10*t/2)+' periods across.');
      graph(4,10*t,-2*v,6*v,waiting?[]:[pulses(2,.5,10*t),[[0,level],[10*t,level]]],'Time (ms) · DC · zero two divisions above bottom');
    },
    () => {
      const i=el('rail').selectedIndex, duration=[0,.5,2][i];
      readout(5,i?'Minimum 4.35 V · 650 mV below nominal · '+duration+' ms. '+(i===2?'Reset asserts 1 ms after onset. Release unspecified.':'No assertion. Dip ends before 1 ms.'):'Steady ripple 4.94–5.06 V · 120 mV peak-to-peak. No reset.');
      const supply=i?[[0,5],[1,5],[1,4.35],[1+duration,4.35],[1+duration,5],[4,5]]:
        Array.from({length:17},(_,j)=>[j/4,[5,5.06,5,4.94][j%4]]);
      graph(5,4,4.2,5.2,[supply,[[0,4.5],[4,4.5]]],'Time (ms) · dip onset at 1 ms · dashed threshold');
      const reset=el('reset-trace');
      reset.innerHTML='<path stroke="#ffda88" stroke-width="3" fill="none" d="'+(i===2?'M68 35H319V12H444':'M68 35H570')+'"/><text x="65" y="56" fill="white" font-size="14">Reset inactive</text><text x="319" y="56" fill="white" font-size="14">'+(i===2?'asserted at 2 ms · release unspecified':'No assertion during capture')+'</text>';
    },
    () => {
      const i=el('probe').selectedIndex,peak=Math.max(...series[i]);
      readout(6,'Measured sample peak '+peak+' V · overshoot '+format(peak-5)+' V above 5 V. Compare probe returns first, then compare the two short-return records.');
      graph(6,1.2,0,8,series.map(ys=>ys.map((v,j)=>[sampleTimes[j],v])),'Time (µs) · solid long / dashed short / dotted RC',{markers:true,selected:i});
    }
  ];
  demos.forEach((update,i)=>{
    const form=el('d'+(i+1));
    form.addEventListener('input',update);
    form.addEventListener('reset',()=>requestAnimationFrame(update));
    update();
  });
  const card=el('followup'), check=el('check');
  card.hidden=true;
  check.oninput=()=>{ card.hidden=true; el('choice').textContent=''; el('reveal').disabled=!check.value; };
  el('reveal').onclick=()=>{
    card.hidden=false;
    el('choice').textContent=check.selectedIndex===1?'Another average cannot locate the lost edges. Compare the intermediate record.':'The intermediate record narrows the interval where pulses disappear.';
  };
  el('prediction').oninput=()=>{el('recall').textContent=el('prediction').value || 'Record your prediction in section 6.1.';};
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
