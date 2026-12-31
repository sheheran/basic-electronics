(() => {
const $=id=>document.getElementById(id);const on=(id,event,fn)=>$(id).addEventListener(event,fn);const put=(id,v)=>$(id).textContent=v;
const lessons=[...document.querySelectorAll('.lesson')],links=[...document.querySelectorAll('[data-nav]')];let present=false,current=0;function show(i){current=Math.max(0,Math.min(lessons.length-1,i));lessons.forEach((s,j)=>s.hidden=present&&j!==current);links.forEach((a,j)=>{a.classList.toggle('active',j===current);if(j===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});put('page-count',`${current+1} / ${lessons.length}`);$('prev').disabled=current===0;$('next').disabled=current===lessons.length-1;if(present){

  const heading = lessons[current].querySelector('h2');
  heading.tabIndex = -1;
  heading.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});history.replaceState(null,'','#'+lessons[current].id);}}function setMode(v){present=v;document.body.classList.toggle('presenting',v);$('mode').setAttribute('aria-pressed',String(v));put('mode',v?'Exit presentation':'Present');document.querySelector('.present-bar').hidden=!v;show(current);if(!v){$('mode').focus({preventScroll:true});lessons[current].scrollIntoView({block:'start'});}}on('mode','click',()=>{if(!present){const i=lessons.findIndex(s=>s.getBoundingClientRect().bottom>100);if(i>=0)current=i;}setMode(!present);});on('prev','click',()=>show(current-1));on('next','click',()=>show(current+1));links.forEach((a,i)=>a.addEventListener('click',e=>{if(present)e.preventDefault();show(i);}));document.addEventListener('keydown', e => {
  if (!present || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    setMode(false);
    return;
  }
  if (e.target.closest('input,select,button,textarea,a,summary,table,figure,.plot,[contenteditable]')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    show(current + (e.key === 'ArrowRight' ? 1 : -1));
  }
});
const hashIndex=lessons.findIndex(s=>'#'+s.id===location.hash);show(hashIndex>=0?hashIndex:0);
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{if(present)return;const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(visible.length)show(Number(visible[0].target.dataset.index));},{rootMargin:'-85px 0px -65% 0px'});lessons.forEach(s=>observer.observe(s));}

const scrollAreas = document.querySelectorAll('.lesson > table, .lesson > figure, .lesson details table');
function updateScrollAreas() {
  for (const area of scrollAreas) {
    const overflow = area.clientWidth && area.scrollWidth > area.clientWidth + 1;
    const hint = area.previousElementSibling;
    if (hint?.classList.contains('scroll-hint')) hint.hidden = !overflow;
    if (overflow) {
      area.tabIndex = 0;
      area.setAttribute('aria-label', area.closest('.lesson').querySelector('h2').textContent + ' — scroll horizontally');
    } else {
      area.removeAttribute('tabindex');
      area.removeAttribute('aria-label');
    }
  }
}
const sizes = new ResizeObserver(updateScrollAreas);
scrollAreas.forEach(area => {
  const hint = document.createElement('span');
  hint.hidden = true;
  hint.className = 'small scroll-hint';
  hint.textContent = 'Scroll horizontally to see the full ' + (area.matches('table') ? 'table' : 'diagram') + ' →';
  area.before(hint);
  sizes.observe(area);
});
updateScrollAreas();

  const responses = document.querySelectorAll('.response');
  responses.forEach(box => {
    const inputs = box.querySelectorAll('textarea, input[type=text], select[data-correct]');
    const button = box.querySelector('button');
    const answer = box.querySelector('p');
    function reveal(visible) {
      answer.hidden = !visible;
      button.setAttribute('aria-expanded',String(visible));
      button.textContent = visible ? 'Hide answer' : 'Reveal answer';
    }
    box.addEventListener('input', event => {
      if (event.target.type === 'checkbox') return;
      button.disabled = !Array.from(inputs).some(field => field.value.trim());
      reveal(false);
    });
    button.addEventListener('click', () => reveal(answer.hidden));
  });
  document.querySelector('#clear')?.addEventListener('click', () => {
    responses.forEach(box => {
      box.querySelectorAll('textarea, input[type=text]').forEach(input => input.value = '');
      box.querySelectorAll('select').forEach(select => select.selectedIndex = 0);
      box.dispatchEvent(new Event('input'));
    });
    responses[0].querySelector('textarea, input, select').focus();
  });
})();
