'use strict';
(() => {
  const byId = id => document.getElementById(id);
  const form = byId('filters'), grid = byId('projects'), search = byId('search');
  const controls = ['domain','kind','method-filter','evidence-filter'].map(byId);
  const keys = ['subjects','kind','method','evidence'];
  const normalize = text => text.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const records = JSON.parse(byId('catalogue-data').textContent);
  const indexed = records.map(record => ({record,card:byId(record.id),text:normalize(byId(record.id).textContent)}));
  function filter() {
    const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const entry of indexed) {
      const matches = words.every(word => entry.text.includes(word)) && controls.every((control,i) => !control.value || (Array.isArray(entry.record[keys[i]]) ? entry.record[keys[i]].includes(control.value) : entry.record[keys[i]] === control.value));
      entry.card.hidden = !matches; visible += Number(matches);
    }
    byId('result-count').textContent = `Showing ${visible} of ${records.length} records`;
    byId('empty').hidden = visible > 0;
  }
  form.hidden = false; byId('view-switch').hidden = false;
  form.addEventListener('submit',event => event.preventDefault());
  form.addEventListener('input',filter); form.addEventListener('change',filter);
  form.addEventListener('reset',() => {search.value='';controls.forEach(control => control.value='');filter();});
  document.querySelectorAll('[data-subject]').forEach(link => link.addEventListener('click',() => {search.value='';controls.forEach(control => control.value='');byId('domain').value=link.dataset.subject;filter();}));
  byId('view-switch').addEventListener('click',event => {
    const button=event.target.closest('[data-view]');if(!button)return;
    grid.classList.toggle('compact',button.dataset.view==='compact');
    byId('view-switch').querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed',String(item===button)));
  });
  // Cross-links reveal the intended record even when a previous filter hid it.
  function revealHash(){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target?.classList.contains('project-card')&&target.hidden){form.reset();target.scrollIntoView();}}
  window.addEventListener('hashchange',revealHash);revealHash();
  byId('download-data').href=URL.createObjectURL(new Blob([JSON.stringify(records,null,2)+'\n'],{type:'application/json'}));
})();
