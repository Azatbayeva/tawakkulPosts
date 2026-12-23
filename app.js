const CATS = ['Mening hayotim','O‘qiyotgan kitoblarim','Maqsadlarim','Ajoyib hikoyalar','Hayot darslari','Kino xulosalari'];
const $ = id => document.getElementById(id);
let posts = [], filter = '';

function el(tag, text, cls) {
  const e = document.createElement(tag);
  e.textContent = text || '';
  e.className = cls || '';
  return e;
}

function open(p) {
  $('meta').textContent = p.bolim + ', ' + p.sana;
  $('title').textContent = p.sarlavha;
  $('text').textContent = p.matn;
  $('img').hidden = !p.rasm;
  if (p.rasm) $('img').src = p.rasm;
  $('read').showModal();
}

function render() {
  $('nav').replaceChildren(...['', ...CATS].map(c => {
    const b = el('button', c || 'Hammasi', 'rounded-full border border-teal/30 px-4 py-1.5 text-sm ' + (c === filter ? 'bg-gold' : 'bg-white'));
    b.onclick = () => { filter = c; render(); };
    return b;
  }));
  const list = posts.filter(p => !filter || p.bolim === filter)
    .sort((a, b) => b.sana.localeCompare(a.sana));
  $('grid').replaceChildren(...list.map(p => {
    const card = el('button', '', 'text-left');
    const pic = el('div', p.rasm ? '' : p.sarlavha.charAt(0), 'aspect-[4/5] rounded-t-full rounded-b-lg overflow-hidden bg-teal text-gold text-7xl font-head grid place-items-center');
    if (p.rasm) {
      const img = el('img', '', 'w-full h-full object-cover');
      img.src = p.rasm;
      pic.append(img);
    }
    card.append(pic, el('h3', p.sarlavha, 'font-head text-2xl mt-3'), el('small', p.bolim + ', ' + p.sana));
    card.onclick = () => open(p);
    return card;
  }));
  $('empty').textContent = list.length ? '' : 'Bu yerda hali post yo‘q.';
}

fetch('posts.json', { cache: 'no-store' })
  .then(r => { if (!r.ok) throw new Error(); return r.json(); })
  .then(data => { posts = data; render(); })
  .catch(() => $('empty').textContent = 'posts.json o‘qilmadi. Fayldagi vergul va qo‘shtirnoqlarni tekshiring.');
