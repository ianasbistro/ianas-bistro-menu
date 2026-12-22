(() => {
  'use strict';
  const data = window.IANA_MENU;
  const root = document.getElementById('menu-content');
  const week = document.getElementById('week');
  if (!data || !root) { if (root) root.textContent = 'Meniul nu poate fi încărcat momentan.'; return; }
  week.textContent = data.week;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const normalize = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  // Data locală a bistroului, indiferent de fusul orar al clientului.
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone:'Europe/Bucharest', year:'numeric', month:'2-digit', day:'2-digit', weekday:'short'
  }).formatToParts(new Date());
  const local = Object.fromEntries(parts.map(p=>[p.type,p.value]));
  const today = [local.year,local.month,local.day].join('-');
  const holiday = data.holiday;
  const closed = holiday && today>=holiday.start && today<=holiday.end;
  const banner = document.getElementById('holiday');
  const menuPause = data.menuPause;
  const paused = menuPause && today>=menuPause.start && today<=menuPause.end;
  if (banner && paused) {
    banner.innerHTML = `<strong>${esc(menuPause.bannerTitle)}</strong><span>${esc(menuPause.bannerMessage)}</span>`;
    banner.hidden = false;
    banner.classList.add('pause-banner');
  } else if (banner && holiday && today<=holiday.end) {
    banner.innerHTML = `<strong>${esc(holiday.title)}</strong><span>${esc(holiday.message)}</span>`;
    banner.hidden = false;
    banner.classList.toggle('closed', !!closed);
  }
  const dated = data.days.some(d=>d.isoDate);
  const current = dated ? data.days.findIndex(d=>d.isoDate===today)
    : (['Mon','Tue','Wed','Thu','Fri'].indexOf(local.weekday));
  let dayIndex = current>=0 && current<data.days.length ? current : (dated ? -1 : 0);
  let tab = 'food', search = '';
  const price = n => `<span class="price">${n} <small>RON</small></span>`;
  const allergens = item => {
    if (item.allergenMessage) return 'Alergeni: ' + item.allergenMessage;
    if (item.allergens?.length) return 'Alergeni: ' + item.allergens.join(', ') + (item.partial ? ' · Confirmă alergenii mezelului cu personalul' : '');
    return item.allergenStatus==='none' ? 'Alergeni: niciunul dintre cei 14 identificați' : 'Alergeni: consultați personalul';
  };
  const dish = (item, id) => `<div class="dish">
    <button class="dish-button" aria-expanded="false" aria-controls="${id}" type="button" data-expand>
      <span class="dish-copy"><span class="dish-title">${esc(item.name)}</span><span class="dish-sub"><span>${esc(item.quantity||'Gramaj neprecizat')}</span><span aria-hidden="true">·</span><span class="allergen-text">${esc(allergens(item))}</span></span></span>
      <span class="expand-icon" aria-hidden="true">⌄</span>
    </button><div id="${id}" class="dish-detail" hidden>
       ${item.ingredients ? `<p><strong>Ingrediente:</strong> ${esc(item.ingredients)}</p>` : '<p>Ingredientele nu au fost furnizate.</p>'}
       ${item.traces ? `<div class="traces"><strong>Posibile urme:</strong> ${esc(item.traces)}</div>`:''}
       ${item.note ? `<p><strong>Notă:</strong> ${esc(item.note)}</p>`:''}

    </div></div>`;
  function renderFood() {
    const day = data.days[dayIndex];
    const selector = `<div class="days" role="group" aria-label="Alege ziua">${data.days.map((d,i)=>`<button type="button" class="day-btn" data-day="${i}" aria-pressed="${i===dayIndex}">${esc(d.label)}</button>`).join('')}</div>`;
    const earlier = dated && today > data.days[data.days.length-1].isoDate;
    const hint = current < 0 && dated
      ? `<p class="days-note">${earlier ? 'Poți consulta meniurile din' : 'Alege o zi din perioada'} ${esc(data.week)}.</p>` : '';
    if (!day) return hint + selector;
    if (day.unavailable && menuPause) {
      return `${hint}${selector}
        <section class="menu-card festive-card" aria-label="Anunț de Crăciun">
          <div class="festive-inner">
            <div class="festive-ornament" aria-hidden="true">❦</div>
            <div class="pending-eyebrow">22–23 decembrie</div>
            <h1>${esc(menuPause.title)}</h1>
            <p class="festive-lead">${esc(menuPause.message)}</p>
            <p>${esc(menuPause.thanks)}</p>
            <p class="festive-return">${esc(menuPause.returnMessage)}</p>
            <div class="festive-greeting">${esc(menuPause.greeting)}</div>
          </div>
        </section>`;
    }
    const pending = !day.menus || day.menus.length === 0;
    return `${hint}${selector}
      <div class="section-head"><h1>${esc(day.label)}</h1><p>${esc(day.date)} · Meniul zilei</p></div>
      ${pending ? `<section class="menu-card pending-card" aria-label="Meniu în pregătire"><div class="pending-inner"><div class="pending-eyebrow">Meniul zilei</div><h3>În pregătire</h3><p>${esc(day.pending || 'Revenim cu detaliile în curând.')}</p></div></section>` : day.menus.map((m,j)=>`<section class="menu-card" aria-label="${esc(m.label)}">
        <div class="menu-card-head"><div class="left"><h3>${esc(m.label)}</h3>${m.fast?'<span class="fast-note">(de post)</span>':m.vegetarian?'<span class="pill">Vegetarian</span>':''}</div>${price(m.price)}</div>
        ${m.dishes.map((d,k)=>dish(d,`dish-${day.key}-${j}-${k}`)).join('')}
        ${m.alternative ? `<div class="menu-alternative"><span>sau</span></div>${dish(m.alternative,`dish-${day.key}-${j}-alternative`)}` : ''}
      </section>`).join('')}
      ${pending ? '' : `<section class="dessert-card" aria-label="Desertul zilei"><div class="dessert-label"><h3>Desertul zilei</h3><span class="inclusive ${day.dessert.included===null?'uncertain':''}">${day.dessert.included===true?(day.dessertAlternative?'Un desert inclus, la alegere':'Inclus în meniu'):day.dessert.included===null?'Includere de confirmat':''}</span></div>
        ${dish(day.dessert,`dessert-${day.key}`)}
        ${day.dessertAlternative ? `<div class="menu-alternative"><span>sau</span></div>${dish(day.dessertAlternative,`dessert-${day.key}-alternative`)}` : ''}</section>`}
      ${pending ? '' : `<p class="hint">Apasă pe un preparat pentru ingrediente</p>`}
      <div class="notice">Alergenii afișați sunt identificați din ingredientele comunicate. Lista poate necesita completări după verificarea produselor utilizate. Posibilele urme declarate de furnizori apar la detaliile preparatului. Pentru întrebări despre alergeni, consultă personalul.</div>`;
  }
  function productsList(items) {
    const filtered=items.filter(i=>normalize(i.name+' '+(i.note||'')).includes(normalize(search)));
    return filtered.map((p,i)=>{
      const details = !!p.check || !!p.ingredients || !!p.traces || !!p.allergens?.length;
      const meta = [p.note || '', p.allergens?.length ? allergens(p):''].filter(Boolean).map(esc).join(' · ');
      if (!details) return `<div class="product-btn" style="cursor:default"><span><span class="product-name">${esc(p.name)}</span>${meta?`<div class="product-sub">${meta}</div>`:''}</span><span class="product-price">${p.price} <small>RON</small></span></div>`;
      const id=`item-${tab}-${i}-${Math.abs(p.name.split('').reduce((a,c)=>a+c.charCodeAt(0),0))}`;
      return `<div class="dish"><button class="product-btn" aria-controls="${id}" aria-expanded="false" data-expand type="button"><span><span class="product-name">${esc(p.name)}</span>${meta?`<div class="product-sub">${meta}</div>`:''}<div class="product-sub">Apasă pentru detalii</div></span><span class="product-price">${p.price} <small>RON</small> <span aria-hidden="true">⌄</span></span></button><div id="${id}" class="dish-detail" hidden>${p.ingredients?`<p><strong>Ingrediente:</strong> ${esc(p.ingredients)}</p>`:''}${p.traces?`<div class="traces"><strong>Posibile urme:</strong> ${esc(p.traces)}</div>`:''}</div></div>`;
    }).join('');
  }
  function renderProducts() {
    const drinkTab=tab==='drinks';
    const groups = drinkTab?data.drinks:[{category:'Produse de patiserie',items:data.pastry.filter(p=>p.category!=='Sandwich-uri')},{category:'Sandwich-uri',items:data.pastry.filter(p=>p.category==='Sandwich-uri')}];
    const total=groups.reduce((n,g)=>n+g.items.filter(i=>normalize(i.name+' '+(i.note||'')).includes(normalize(search))).length,0);
    return `<div class="section-head"><h1>${drinkTab?'Cafea & băuturi':'Sandwich-uri și patiserie'}</h1><p>${drinkTab?'Un moment de răsfăț':'Gustări proaspete'}</p></div>
      <label class="search"><span aria-hidden="true">⌕</span><input type="search" data-search placeholder="Caută un produs..." aria-label="Caută un produs" value="${esc(search)}"></label>
      ${groups.map(g=>{const html=productsList(g.items);return html?`<section><h2 class="listing-header">${esc(g.category)}</h2>${html}</section>`:''}).join('')}
      ${total ? '' : '<p class="empty">Nu am găsit produse pentru această căutare.</p>'}
      <div class="notice">Pentru detalii despre ingrediente, alergeni sau posibile urme, consultă personalul înainte de a comanda.</div>`;
  }
  function renderLegend(){return `<div class="section-head"><h1>Ghidul alergenilor</h1><p>14 categorii</p></div><div class="legend-grid">${data.allergenLegend.map((a,i)=>`<div class="legend-item"><span class="legend-n">${i+1}</span><span>${esc(a)}</span></div>`).join('')}</div><p class="legend-note">Alergenii sunt identificați pe baza rețetelor și a compozițiilor comunicate pentru ingredientele folosite. Posibilele urme și alergenii suplimentari depind de etichetele furnizorilor și de prepararea efectivă. Pentru clarificări, întreabă personalul.</p>`}
  function setTab(next){tab=next;search='';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===next)));render();}
  function render(){root.innerHTML=tab==='food'?renderFood():tab==='legend'?renderLegend():renderProducts();}
  document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));
  document.getElementById('allergen-link').addEventListener('click',()=>{setTab('legend');window.scrollTo({top:0,behavior:'smooth'});});
  root.addEventListener('click',ev=>{
    const day=ev.target.closest('[data-day]'); if(day){dayIndex=Number(day.dataset.day);render();return;}
    const btn=ev.target.closest('[data-expand]');if(!btn)return;
    const target=document.getElementById(btn.getAttribute('aria-controls'));if(!target)return;
    const expanding=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',String(expanding));target.hidden=!expanding;
  });
  root.addEventListener('input',ev=>{if(!ev.target.matches('[data-search]'))return;search=ev.target.value;const cursor=ev.target.selectionStart;const active=true;render();const input=root.querySelector('[data-search]');if(active&&input){input.focus();input.setSelectionRange(cursor,cursor);}});
  render();
})();
