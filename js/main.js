const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const PHONE = '865-585-7089', EMAIL = 'knoxhomeremodeling@gmail.com';

/* ---------- content ---------- */
// id, name, text, what's included
const interior = [
  ['kitchen', 'Kitchen', 'Cabinets and countertops placed right, with the tile, sink and flooring to match.', 'Countertops, backsplashes, cabinets, sinks and faucets, disposals, hardware'],
  ['bathroom', 'Bathroom', 'From the smallest repair to a full remodel, every bathroom is treated as top priority.', 'Vanities, countertops, vents, plumbing, lights, tile, flooring'],
  ['flooring', 'Flooring', 'Premium-quality installation of laminate, tile or vinyl, stairs included.', 'Laminate, tile, vinyl'],
  ['tiling', 'Tiling', 'Years of experience with every type of tile. Ask about a walk-in shower.', 'Kitchens, baths, backsplashes, walls, grout'],
  ['carpentry', 'Carpentry', 'Built-ins, closets, shelving and trim, made to fit your house.', 'Closets, doors, shelving, fixtures, vanity installation, cabinet repairs'],
  ['drywall', 'Drywall', 'Clean walls and ceilings, whether it is one patch or a whole room.', 'Installation, repair, patching, hanging, taping'],
  ['plumbing', 'Plumbing', 'Leaks stopped and fixtures replaced, with the area left better than we found it.', 'Leaks, faucets, toilets, shut-off valves'],
  ['windows-doors', 'Windows & doors', 'A door or window has to sit perfectly in its frame. That takes an experienced hand.', 'Installation and replacement']];
const exterior = [
  ['deck', 'Decks', 'We design and build the deck you have in mind, or repair the one you have.', 'Cedar, composite, pressure treated, hardwood, pool and spa surrounds'],
  ['patio-cover', 'Patio covers', 'Shade that turns the backyard into another room.', 'Installation, removal, repairs'],
  ['painting', 'Painting & staining', 'Exceptional-quality work, inside and outside the house.', 'Interior, exterior, garage doors, doors, decks, fences'],
  ['fencing', 'Fencing', 'New fences installed, tired ones restored.', 'Wood, vinyl, sagging posts, loose boards, rot'],
  ['power-washing', 'Power washing', 'Mold, dirt and mildew off your roof, siding and driveway.', 'Concrete, buildings, roofs'],
  ['gutters', 'Gutter cleaning', 'Clogged gutters harm the house and the landscape. We find the clog and fix it.', 'Unclogging, downspouts, hangers, supports'],
  ['repairs', 'Repairs', 'Chimneys, roofs, rotted trim and the damage water leaves behind.', 'Roof patches, chimneys, door frames, siding'],
  ['odd-jobs', 'Odd jobs', 'Hand over the honey-do list. Yes, we install dog doors.', 'Blinds, appliance hook-ups, assembly, weather stripping']];
const services = [...interior, ...exterior];

const projects = [
  ['porch', 'Front porch', 'Wide new steps, boxed columns and crossed railings', 'a brick house with thin porch posts and overgrown hedges', 'the same porch with wide steps, white columns and railings'],
  ['kitchen', 'Kitchen backsplash', 'White subway tile, counter to cabinet', 'gray kitchen cabinets against bare drywall', 'the same kitchen with a white subway tile backsplash'],
  ['hearth', 'Living room paint', 'Green and yellow walls around the old fireplace', 'a beige room with the fireplace wrapped in plastic', 'the same room with green and yellow walls'],
  ['floor2', 'Living room floor', 'Worn carpet out, wood-look planks in', 'a room with worn beige carpet', 'the same room with dark wood-look flooring'],
  ['bridge', 'Garden bridge', 'Power washed back to clean wood', 'a garden bridge black with grime', 'the same bridge washed back to golden wood'],
  ['fence', 'Vinyl fence', 'A white privacy fence and gate for the side yard', 'an open side yard beside a gray house', 'the same yard with a white vinyl fence']];

// Quotes are excerpts, in the customers' own words, from the reviews on knoxhomeremodeling.com
const reviews = [
  ['Price was exactly as quoted.', 'I’m so happy I took a chance. Alex arrived in time, worked quickly and efficiently. He completed the project perfectly. Communication with Alex was always quick and easy.', 'Elena Owen', 'Facebook'],
  ['He did it all in one day, in the rain.', 'He took out a window in our dining room and put a door in its place. EXCELLENT WORK! Looks fantastic!', 'Dane Hill', 'Facebook'],
  ['If you want it done right and the results matter, choose Knox Home Remodeling!', 'I am a Realtor in Knoxville Tennessee & I use Alex for repairs on a regular basis.', 'Mathew Peters', 'Facebook'],
  ['They showed up on time for the estimate and did not try to over sell on extra stuff.', 'They were able to start the job within a week and cleaned up ever[y] day.', 'Rusty Rolen', 'Google'],
  ['He recently transformed our den from boring, to a room we can’t wait to show off.', 'Alex has done several projects for us now and we are very happy with his work. He has great ideas, is fair and trustworthy.', 'Chris Alison', 'Google'],
  ['It’s such an improvement over what I had before.', 'I got new flooring, new tile, a new vanity, new shower door and new trim. Alex was great to work with, always polite and professional.', 'Amanda Wolfe', 'Facebook'],
  ['He let us know when he was arriving, leaving for lunch and finished for the day.', 'What a great job he did for us installing two windows and during very cold weather!', 'Arnold Beal', 'Google'],
  ['Both look AMAZING!', 'Alex and his partner did a white vinyl fence and paver patio for us. He got our fairly large projects done in just 4 days, and I couldn’t be happier.', 'Blair Eckin', 'Facebook']];

const photos = [
  ['work-dark-kitchen', 'Kitchen with arabesque tile'], ['work-shed', 'Backyard shed'], ['work-bath', 'Bathroom remodel'], ['work-fireplace', 'Two-story stone fireplace'],
  ['work-patio-cover', 'Finished porch ceiling'], ['work-ceiling', 'Wood plank ceiling'], ['work-hardwood', 'Hardwood floor'], ['ba-entry-after', 'Stone entry and front door']];

// Lightly edited from the posts on the current site
const posts = [
  { img: 'work-dark-kitchen', title: 'The kitchen: the room central to everyone’s home', date: 'March 21, 2021', min: 2,
    intro: 'It’s where the day starts, plans get made and guests end up. Is yours keeping up?',
    body: `<p>Where do you start the day after you roll out of bed? Where do you make plans together as a family? Where do people gather and talk when you have company? Where do you make dinner and hear about everyone’s day?</p><p>The answer is always the kitchen. Everything generates from there.</p><h3>Is it working for you?</h3><p>Is your kitchen efficient, functional, attractive and comfortable? Do the layout and appliances make cooking easier and more rewarding? If not, it may be time to remodel, upgrade or expand the room that feeds, entertains and organizes everyone in your home.</p><h3>Materials have moved on</h3><p>Countertops are not just Formica anymore, and cabinets are no longer painted boards with porcelain knobs. Floors have gone from linoleum squares to a myriad of materials, designs and colors that last.</p><p>What you need is someone familiar with all of it, who can create a space you can only imagine so far. We would be glad to explore the possibilities with you and design a kitchen that works and fits your budget.</p>` },
  { img: 'svc-bathroom', title: 'Four good reasons to renovate your bathroom', date: 'March 25, 2020', min: 1,
    intro: 'Better fixtures, more storage, lower bills and a home that is easier to sell.',
    body: `<p>Your bathroom should be a place you enjoy being in after a long day. A place where you can relax.</p><h3>Fix what’s faulty</h3><p>A good remodel makes sure all your fixtures and plumbing work properly and efficiently.</p><h3>Add to your home’s value</h3><p>Outdated bathrooms can stop potential buyers in their tracks. An updated one attracts them and enhances resale value.</p><h3>Gain space and storage</h3><p>Today’s cabinetry is smartly designed, so a renovation can increase your storage. Consider a wall cabinet and shelving. You can never have too much storage.</p><h3>Save on utilities</h3><p>Low-flow toilets, faucets, water-saving showers and efficient lighting all help bring down the next bill.</p>` },
  { img: 'gutter-before', title: 'An easy winter checklist for your home', date: 'October 30, 2019', min: 1,
    intro: 'Eight jobs to do before the cold arrives, starting with those gutters.',
    body: `<p>Your home is valuable, so protect it. Here is what to do before winter.</p><ul><li><b>Seal doors and windows.</b> Replace worn weather stripping and caulk any gaps. If a gap is wider than a nickel, reapply exterior caulk.</li><li><b>Test the deck.</b> Pour some water on it. If it beads up, your deck is good. If the wood absorbs it, the deck needs sealing.</li><li><b>Add storm doors and windows</b> to improve heating efficiency.</li><li><b>Check the roof.</b> Repair loose or missing shingles, and look at vents and flashing for holes or cracks.</li><li><b>Seal wood fences.</b></li><li><b>Insulate the attic,</b> and the basement too.</li><li><b>Replace damaged siding</b> and seal the gaps.</li><li><b>Clean the gutters.</b> Clogged gutters back up against the house and damage roofing, siding and trim.</li></ul>` }];

/* ---------- header ---------- */
const top_ = $('.top'), nav = $('#nav'), burger = $('.burger');
const stick = () => top_.classList.toggle('stuck', scrollY > 8);
addEventListener('scroll', stick, { passive: true }); stick();
const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => menu(!nav.classList.contains('open'));
nav.onclick = e => e.target.closest('a') && menu(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
const spy = new IntersectionObserver(es => es.forEach(e => $(`nav a[href="#${e.target.id}"]`)?.classList.toggle('on', e.isIntersecting)), { rootMargin: '-45% 0px -50%' });
$$('main section[id]').forEach(s => spy.observe(s));
$('#yr').textContent = new Date().getFullYear();

/* ---------- before / after ---------- */
const setBA = (el, v) => { v = Math.max(0, Math.min(100, v)); el.style.setProperty('--p', v + '%'); $('input', el).value = v; };
// slide in from "all before" to the middle, so people see that it moves
const sweep = el => {
  if (calm) return setBA(el, 50);
  const run = el._run = {}, t0 = performance.now(), D = 1500;
  setBA(el, 96);
  requestAnimationFrame(function f(t) {
    if (el._run !== run) return;
    const k = Math.min(1, Math.max(0, (t - t0) / D)), e = 1 - (1 - k) ** 4;
    setBA(el, 96 - e * 50); if (k < 1) requestAnimationFrame(f);
  });
};
$$('[data-ba]').forEach(el => {
  const at = e => { const r = el.getBoundingClientRect(); el._run = null; setBA(el, (e.clientX - r.left) / r.width * 100); };
  el.addEventListener('pointerdown', e => { if (e.button) return; el.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse') { e.preventDefault(); at(e); } });
  el.addEventListener('pointermove', e => el.hasPointerCapture(e.pointerId) && at(e));
  el.addEventListener('click', at);
  $('input', el).addEventListener('input', e => { el._run = null; setBA(el, +e.target.value); });
});
sweep($('[data-intro]'));

const baBox = $('#ba');
$('#jobs').innerHTML = projects.map(([id, n, t], i) => `<button aria-pressed="${!i}" data-i="${i}"><img src="img/ba-${id}-after.webp" alt="" loading="lazy"><span><b>${n}</b><span>${t}</span></span></button>`).join('');
const showJob = async (i, move) => {
  const [id, n, , b, a] = projects[i], srcs = ['before', 'after'].map(s => `img/ba-${id}-${s}.webp`);
  $$('#jobs button').forEach((x, j) => x.setAttribute('aria-pressed', j === i));
  baBox._want = i;
  if (move) { await Promise.all(srcs.map(s => { const im = new Image(); im.src = s; return im.decode().catch(() => {}); })); if (baBox._want !== i) return; }
  $('#ba-b').src = srcs[0]; $('#ba-a').src = srcs[1];
  $('#ba-b').alt = 'Before: ' + b; $('#ba-a').alt = 'After: ' + a;
  $('input', baBox).setAttribute('aria-label', 'Compare before and after: ' + n);
  if (move) sweep(baBox);
};
showJob(0);
$('#jobs').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  showJob(+b.dataset.i, true);
  const r = baBox.getBoundingClientRect();
  if (r.top < 60 || r.bottom > innerHeight + 40) scrollTo({ top: scrollY + r.top - 90, behavior: calm ? 'auto' : 'smooth' });
};
const once = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { sweep(baBox); o.disconnect(); } }), { threshold: .5 });
once.observe(baBox);

/* ---------- services ---------- */
const btn = s => `<button data-id="${s[0]}" aria-pressed="false">${s[1].replace('&', '&amp;')}</button>`;
$('#int').innerHTML = interior.map(btn).join(''); $('#ext').innerHTML = exterior.map(btn).join('');
$$('[data-services]').forEach(sel => services.forEach(s => sel.add(new Option(s[1], s[1]))));
let current;
const showSvc = id => {
  if (id === current) return; current = id;
  const [, n, t, inc] = services.find(s => s[0] === id), im = $('#svc-img');
  $$('.items button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
  im.classList.remove('in'); void im.offsetWidth; im.src = `img/svc-${id}.webp`; im.alt = `${n} work by Knox Home Remodeling`; im.classList.add('in');
  $('#svc-name').textContent = n; $('#svc-text').textContent = t; $('#svc-incl').textContent = inc; $('#svc-cta').dataset.service = n;
};
showSvc('kitchen');
const svcBox = $('.svc'); let hov;
svcBox.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) showSvc(b.dataset.id); });
if (matchMedia('(hover:hover) and (min-width:1081px)').matches) svcBox.addEventListener('pointerover', e => { const b = e.target.closest('[data-id]'); clearTimeout(hov); if (b) hov = setTimeout(() => showSvc(b.dataset.id), 90); });
$('#svc-cta').onclick = e => { $('#f-service').value = e.currentTarget.dataset.service; };

/* ---------- reviews ---------- */
const rail = $('#rail'), prev = $('#r-prev'), next = $('#r-next');
rail.innerHTML = reviews.map(([h, t, n, s]) => `<figure><h3>“${h}”</h3><p>${t}</p><figcaption>${n}<span>${s} review</span></figcaption></figure>`).join('');
const slide = d => rail.scrollBy({ left: d * (rail.firstElementChild.offsetWidth + 20), behavior: calm ? 'auto' : 'smooth' });
prev.onclick = () => slide(-1); next.onclick = () => slide(1);
const ends = () => { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8; };
rail.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();

/* ---------- gallery ---------- */
$('#grid').innerHTML = photos.map(([f, c], i) => `<button data-i="${i}"><img src="img/${f}.webp" alt="" loading="lazy"><span>${c}</span></button>`).join('');
const light = $('#light'); let pic = 0;
const showPic = i => { pic = (i + photos.length) % photos.length; $('#lt-img').src = `img/${photos[pic][0]}.webp`; $('#lt-img').alt = $('#lt-cap').textContent = photos[pic][1]; };
$('#grid').onclick = e => { const b = e.target.closest('button'); if (b) { showPic(+b.dataset.i); light.showModal(); } };
$('.pv').onclick = () => showPic(pic - 1); $('.nx').onclick = () => showPic(pic + 1);
light.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showPic(pic - 1); if (e.key === 'ArrowRight') showPic(pic + 1); });

/* ---------- blog ---------- */
$('#posts').innerHTML = posts.map((p, i) => `<button data-i="${i}" class="${i ? '' : 'big'}"><span class="pic"><img src="img/${p.img}.webp" alt="" loading="lazy"></span><span class="txt"><span class="meta">${p.date}</span><h3>${p.title}</h3><p>${p.intro}</p><span class="read">Read, ${p.min} min</span></span></button>`).join('');
const reader = $('#reader');
$('#posts').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const p = posts[b.dataset.i];
  $('#rd-img').src = `img/${p.img}.webp`; $('#rd-meta').textContent = `${p.date}, ${p.min} min read`; $('#rd-title').textContent = p.title; $('#rd-body').innerHTML = p.body;
  reader.showModal(); reader.scrollTop = 0;
};
[reader, light].forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));

/* ---------- forms ---------- */
$('#quick').onsubmit = e => {
  e.preventDefault();
  [['name', 'name'], ['phone', 'phone'], ['service', 'service']].forEach(([a]) => { const v = $('#q-' + a).value; if (v) $('#f-' + a).value = v; });
  $('#estimate').scrollIntoView();
  (['#f-name', '#f-phone'].map(s => $(s)).find(f => !f.value) || $('#f-msg')).focus({ preventScroll: true });
};
const rules = {
  name: v => v.trim() ? '' : 'Add your name so Alex knows who to ask for.',
  phone: v => v.replace(/\D/g, '').length >= 10 ? '' : 'Enter a 10-digit phone number.',
  email: v => !v || /^\S+@\S+\.\S+$/.test(v) ? '' : 'This email looks incomplete. Check for an @ and a domain.' };
const check = k => { const f = $('#f-' + k), m = rules[k](f.value); $('#e-' + k).textContent = m; m ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'); return !m; };
Object.keys(rules).forEach(k => $('#f-' + k).addEventListener('input', () => $('#f-' + k).hasAttribute('aria-invalid') && check(k)));
// No server on this preview: the request opens as a ready-to-send email
$('#form').onsubmit = e => {
  e.preventDefault();
  const bad = Object.keys(rules).filter(k => !check(k)); if (bad.length) return $('#f-' + bad[0]).focus();
  const d = Object.fromEntries(new FormData(e.target));
  const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email || '-'}\nService: ${d.service || 'Not sure yet'}\n\n${d.message}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Estimate request: ' + (d.service || 'home project'))}&body=${encodeURIComponent(body)}`;
  $('#status').textContent = `Your email app should open with the request filled in. Press send there. If nothing opened, call ${PHONE}.`;
};

/* ---------- reveal ---------- */
if (!calm) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8%' });
  $$('.head,.svc .col,.panel,.stage>*,.about-text>*,.rail figure,.grid button,.posts button,.est>*').forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('rv'); io.observe(el); }
  });
}
