(() => {
  'use strict';
  const chapters = window.practicalElectronicsChapters;
  const sidebar = document.querySelector('[data-course-chapter]');
  const current = Number(sidebar.dataset.courseChapter);
  const base = new URL(current === 1 ? './' : '../../', location.href);
  const storageKey = 'practical-electronics:completed:' + base.pathname;
  const offline = location.protocol === 'file:';
  function clamp(value) {
    return Number.isInteger(value) ? Math.min(chapters.length, Math.max(0, value)) : 0;
  }
  function storedProgress() {
    try { return clamp(Number(localStorage.getItem(storageKey))); }
    catch { return 0; }
  }
  const progressInLink = offline ? clamp(Number(new URLSearchParams(location.search).get('completed'))) : 0;
  const openThrough = clamp(window.practicalElectronicsSettings?.openThroughChapter) || 1;
  let completed = Math.max(storedProgress(), progressInLink);

  function lessonUrl(chapter, hash = '') {
    const url = new URL(chapters[chapter - 1].path, base);
    if (offline && completed) url.searchParams.set('completed', completed);
    url.hash = hash;
    return url.href;
  }
  function make(tag, label = '') {
    const element = document.createElement(tag);
    element.textContent = label;
    return element;
  }
  function link(label, href) {
    const item = make('a', label);
    item.href = href;
    return item;
  }

  const originalNav = sidebar.querySelector('nav');
  const menu = make('details');
  menu.className = 'course-menu';
  const mobile = matchMedia('(max-width: 780px)');
  menu.open = !mobile.matches;
  mobile.addEventListener('change', event => { menu.open = !event.matches; });
  const overview = make('summary', 'Course chapters');
  const items = chapters.map(({title}, index) => {
    const group = make('details');
    group.className = 'course-chapter';
    group.open = index + 1 === current && Boolean(location.hash);
    const heading = make('summary');
    const name = make('span', (index + 1) + '. ' + title);
    const state = make('small');
    const body = make('div');
    heading.append(name, state);
    group.append(heading, body);
    return {group, body, state};
  });
  menu.append(overview, ...items.map(i => i.group));
  sidebar.prepend(menu);
  const oldTitle = sidebar.querySelector('.aside-title');
  if (oldTitle) oldTitle.hidden = true;

  const welcome = document.getElementById('course-welcome');
  const finish = make('section');
  finish.className = 'course-completion';
  finish.setAttribute('data-web-only', '');
  finish.setAttribute('aria-labelledby', 'course-completion-title');
  const finishHeading = make('h2', 'Chapter progress');
  finishHeading.id = 'course-completion-title';
  const hint = make('p');
  hint.setAttribute('role', 'status');
  const action = make('button', 'Mark chapter complete');
  action.type = 'button';
  const onward = make('div');
  finish.append(finishHeading, hint, action, onward);
  const assessment = document.querySelector('#assessment, #s-6-9, #s-review');
  if (assessment) assessment.after(finish);
  else document.querySelector('main footer')?.before(finish);

  function render() {
    const next = Math.min(chapters.length, completed + 1);
    overview.textContent = 'Course chapters · ' + completed + '/' + chapters.length + ' complete';
    items.forEach(({body, state}, index) => {
      const chapter = index + 1;
      const available = chapter <= Math.max(openThrough, next);
      state.textContent = chapter <= completed ? 'Completed' :
        available ? 'Available' : 'Locked · finish Chapter ' + (chapter - 1);
      if (chapter === current) state.textContent += ' · Current lesson';
      if (chapter === current && originalNav.parentElement === body && available) return;
      body.replaceChildren();
      if (!available) {
        body.append(make('p', 'Finish the preceding chapter to open these sections in the study sequence.'));
        return;
      }
      body.append(link('Open Chapter ' + chapter, lessonUrl(chapter)));
      if (chapter === current) body.append(originalNav);
      else {
        const nav = make('nav');
        nav.setAttribute('aria-label', 'Chapter ' + chapter + ' subsections');
        chapters[index].sections.forEach(([hash, label]) => {
          nav.append(link(label, lessonUrl(chapter, hash)));
        });
        body.append(nav);
      }
    });

    if (welcome) {
      const label = completed === chapters.length ? 'Review Chapter 6' : (completed ? 'Continue with Chapter ' + next : 'Start guided study');
      const summary = make('p', completed + ' of ' + chapters.length + ' available chapters complete. Review the assessment and mark each chapter complete in order.');
      const firstSection = completed === chapters.length ? '' : chapters[next - 1].sections[0][0];
      welcome.replaceChildren(make('h2', 'Study in sequence'), summary, link(label, lessonUrl(next, firstSection)));
    }
    action.hidden = current !== completed + 1;
    const returnFocus = onward.contains(document.activeElement);
    onward.replaceChildren();
    if (current <= completed) {
      hint.textContent = 'Chapter ' + current + ' complete.';
      if (current < chapters.length) onward.append(link('Continue to Chapter ' + (current + 1), lessonUrl(current + 1)));
    } else if (current === completed + 1) {
      hint.textContent = 'After studying and reviewing the assessment, mark this chapter complete to record your progress.';
    } else {
      hint.textContent = 'Complete Chapter ' + next + ' first to record progress in sequence.';
      onward.append(link('Go to Chapter ' + next, lessonUrl(next)));
    }
    if (returnFocus) onward.querySelector('a')?.focus();
  }

  action.addEventListener('click', () => {
    if (current !== completed + 1) return;
    completed = current;
    let saved = false;
    try {
      localStorage.setItem(storageKey, String(completed));
      saved = true;
    } catch { /* Continue using links when storage is unavailable for local files. */ }
    if (offline) {
      const url = new URL(location.href);
      url.searchParams.set('completed', completed);
      try { history.replaceState(null, '', url); } catch {}
    }
    render();
    if (!saved && !offline) hint.textContent += ' Browser storage is unavailable. Progress may reset when you leave.';
    const nextLink = onward.querySelector('a');
    if (nextLink) nextLink.focus();
    else { finishHeading.tabIndex = -1; finishHeading.focus(); }
  });
  window.addEventListener('storage', event => {
    if (event.key === storageKey) { completed = Math.max(storedProgress(), progressInLink); render(); }
  });
  window.addEventListener('hashchange', () => {
    if (location.hash) items[current - 1].group.open = true;
  });
  render();
})();
