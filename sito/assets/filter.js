const it = document.documentElement.lang.startsWith("it");
const entries = [...document.querySelectorAll('#refs .csl-entry, .event')];
const tools = document.getElementById('tools');
if(entries.length && tools) {
  const box=document.createElement('input'), select=document.createElement('select'), count=document.createElement('output');
  box.type='search';
  box.placeholder=it?'Cerca autore, titolo o rivista':'Search author, title or journal';
  if(document.querySelector('.event')) box.placeholder=it?'Cerca convegno, luogo o tema':'Search event, location or topic';
  box.setAttribute('aria-label',box.placeholder);
  select.setAttribute('aria-label',it?'Anno':'Year');
  select.add(new Option(it?'Tutti gli anni':'All years',''));
  for(const entry of entries) entry.dataset.year=entry.textContent.trim().slice(0,4);
  for(const year of [...new Set(entries.map(e=>e.dataset.year))].sort().reverse()) select.add(new Option(year,year));
  tools.className='find';
  tools.append(box,select,count);
  function filter(){
    let n=0;
    for(const entry of entries){
      entry.hidden=!!((select.value && entry.dataset.year!==select.value) || !entry.textContent.toLowerCase().includes(box.value.toLowerCase().trim()));
      if(!entry.hidden) n++;
    }
    count.textContent=n+' / '+entries.length;
  }
  box.oninput=select.onchange=filter;
  filter();
}
