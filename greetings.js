// Keep in step with WISHES_KK_RU.md: [kk, ru]
const wishes = [
['Бір кезде өзіңізге қанат бітірген жылы сөз есіңізде ме? Жаңа жылда Сіз де талай жастың жадында осындай із қалдырып, олардың алғашқы жеңістеріне куә болыңыз.','Помните слова, которые когда-то придали Вам уверенности? Пусть в новом году Ваши слова так же бережно хранят в памяти те, кому Вы помогли поверить в себя. Желаем Вам разделить с ними радость первых побед.'],
['Жаңа жылда дастарқаныңыздың басында бас қосатын жандар көбейсін. Ең қауырт күннің өзінде жақындарыңызбен асықпай сырласуға, баланың әңгімесін ықыласпен тыңдауға уақыт табылсын.','Пусть в новом году за Вашим столом чаще собираются дорогие Вам люди. Желаем, чтобы даже в самые хлопотные дни оставалось время для неспешного разговора с близкими и для детских историй, которые так важно дослушать до конца.'],
['Кейде бір шәкірттің «Мен мұны өзім істей алдым!» деген сөзі тұтас бір жылдың еңбегін ақтайды. Жаңа жылда Сізге де еңбегіңіздің қадірін осылай терең сезіндіретін сәттер көп болсын.','Порой одно детское «У меня получилось!» оправдывает целый год труда. Пусть в новом году у Вас будет как можно больше таких мгновений, когда особенно ясно понимаешь, ради чего стоило столько трудиться.'],
['Жаңа жылда көптен ойыңызда жүрген игі бастамаға жол ашылсын. Жаныңыздан ойыңызды ұштап, орынды жерде уәж айтып, шешуші сәтте сүйеу бола білетін серіктер табылсын.','Пусть в новом году удастся воплотить замысел, который Вы давно вынашивали. Желаем Вам встретить людей, способных развить Вашу мысль, вовремя возразить и поддержать в решающий момент.'],
['Есейген шәкірттің мектебіне қайта оралып, өзінен кейінгі буынға қол ұшын созғанын көру қандай ғанибет! Бүгінгі қамқорлығыңыз осылай жалғасын тауып, ұрпақтан ұрпаққа жетсін. Жаңа жылыңыз құтты болсын!','Как радостно видеть, когда выпускник возвращается в родную школу, чтобы помочь тем, кто идёт за ним! Пусть в новом году Ваша забота найдёт такое же продолжение и со временем станет доброй традицией для нескольких поколений.'],
['Жыл соңында өткен күндерді ой елегінен өткізгенде, ең алдымен көңіліңізге медет болған адамдар мен жүрегіңізді жылытқан кездесулер еске түссін. 2027 жыл осындай қимас сәттерге бай болсын!','Пусть в конце года, оглядываясь на прожитые месяцы, Вы прежде всего вспомните людей, в которых нашли опору, и встречи, от которых по-прежнему тепло на душе. Желаем, чтобы 2027 год щедро дарил Вам такие мгновения.'],
['Жаңа жылда өзіңіз де шәкірттің қуанышын жиі сезініңіз. Көптен қызықтырған істі меңгеріп, таныс дүниенің тосын қырын ашып, сол жаңалығыңызды бөлісер жанды қасыңыздан табыңыз.','Желаем Вам в новом году почаще испытывать ту особую радость, которая знакома каждому ученику. Пусть удастся освоить то, что давно Вас увлекало, увидеть неожиданное в привычном и разделить восторг открытия с близким человеком.'],
['Бала күнгі арманыңыздың бірін биыл өзіңізге сыйлаңыз. Жаңа жыл сол арманды жүзеге асыруға мұрша беріп, оның қуанышын бірге бөлісетін жақындарыңыз аман болсын.','Вспомните, о чём Вы мечтали в детстве, и подарите себе радость воплощения давней мечты. Пусть новый год даст Вам такую возможность, а те, с кем хочется разделить эту радость, будут здоровы и рядом.']
]
const $ = (s, r = view) => r.querySelector(s)
const root = document.querySelector('main'), status = document.getElementById('status')
let view = document.createElement('section'); root.append(view)

// ---------- storage: language and wish rotation only ----------
const read = k => { try { return localStorage.getItem(k) } catch { return null } }
const save = (k, v) => { try { localStorage.setItem(k, v) } catch { } }
function readQueue() {
  try { const q = JSON.parse(read('jasQueue8')); return Array.isArray(q) ? [...new Set(q)].filter(i => Number.isInteger(i) && wishes[i]) : [] } catch { return [] }
}
let ru = read('jasLang') === 'ru', stage = -1, name = '', org = -1, wish = -1, queue = readQueue(), lastWish = Number(read('jasLast') ?? -1), timer = 0
function pick() {
  if (!queue.length) {
    queue = wishes.map((_, i) => i)
    for (let i = queue.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[queue[i], queue[j]] = [queue[j], queue[i]] }
    if (queue[0] === lastWish) queue.push(queue.shift())
  }
  wish = lastWish = queue.shift(); save('jasLast', wish); save('jasQueue8', JSON.stringify(queue))
}

// ---------- copy: every string is [kk, ru] ----------
const hello = [['Құрметті SMG ұжымы!', 'Дорогая команда SMG!'], ['Құрметті KIT қауымдастығы!', 'Дорогие друзья из KIT!'], ['Құрметті кәсіпкер!', 'Уважаемый предприниматель!'], ['Құрметті меценат!', 'Уважаемый меценат!']]
const thanks = [
  ['Мектебіміздің негізін қалаған SMG ұжымына шын жүректен алғыс айтамыз!', 'От всей души благодарим команду SMG, основавшую нашу школу!'],
  ['KIT кәсіпкерлер қауымдастығына білімге қосқан үлесі үшін алғыс айтамыз!', 'Благодарим сообщество предпринимателей KIT за вклад в образование!'],
  ['Кәсібіңіз өркендеп, әр бастамаңыз берекелі болсын!', 'Пусть Ваше дело процветает, а каждое начинание приносит добрые плоды!'],
  ['Оқушыларымыздың арманына қанат бітіргеніңіз үшін рақмет!', 'Спасибо, что помогаете нашим ученикам воплощать мечты!']]
const copy = {
  greet: () => name ? [`Құрметті ${name}!`, `С Новым годом, ${name}!`] : hello[org] || ['Құрметті қонақ!', 'Дорогой гость!'],
  note: () => thanks[org] || ['Бұл хат Сізге арналған.', 'Это письмо адресовано Вам.'],
  step: () => [`5 қадамның ${stage + 1}-қадамы`, `Шаг ${stage + 1} из 5`],
  wish: () => wishes[wish],
  title: ['Жаңа жылыңызбен!', 'С Новым годом!'],
  school: ['Қысқы кештегі Жас Абай мектебі', 'Школа Jas Abay зимним вечером'],
  invite: ['Жас Абай мектебінен Сізге арнайы бейнежолдау келді.', 'Школа Jas Abay подготовила для Вас особое видеопоздравление.'],
  start: ['Құттықтауды ашу', 'Открыть поздравление'],
  welcome: ['Қош келдіңіз!', 'Добро пожаловать!'],
  name: ['Есіміңіз', 'Ваше имя'], optional: ['Міндетті емес', 'Необязательно'],
  choose: ['Өзіңізге сай нұсқаны таңдаңыз', 'Выберите подходящий вариант'],
  owner: ['Жеке кәсіпкер', 'Предприниматель'], patron: ['Меценат', 'Меценат'],
  next: ['Жалғастыру', 'Продолжить'], skip: ['Өткізіп жіберу', 'Пропустить'], back: ['← Артқа', '← Назад'],
  open: ['Хатты ашу', 'Открыть письмо'],
  video: ['Директордың бейнежолдауы', 'Видеообращение директора'], play: ['Бейнежолдауды көру', 'Смотреть видеообращение'],
  speech: ['Бейнежолдау қазақ тілінде', 'Видеообращение на казахском языке'],
  missing: ['Бейнежолдау әзірге қолжетімсіз. Ашықхатты көре аласыз.', 'Видео пока недоступно. Вы можете открыть открытку.'],
  toCard: ['Ашықхатты көру', 'Посмотреть открытку'],
  sign: ['Ізгі тілекпен, Жас Абай ұжымы', 'С теплом, коллектив школы Jas Abay'],
  another: ['Тағы бір тілек', 'Ещё одно пожелание'], keep: ['Сақтау', 'Сохранить'], share: ['Бөлісу', 'Поделиться'], again: ['Басынан бастау', 'Начать сначала'],
  saved: ['Ашықхат суреті дайын.', 'Изображение открытки готово.'],
  hold: ['Ашықхат дайын. Сурет өздігінен жүктелмесе, үстінен ұстап тұрып сақтаңыз.', 'Открытка готова. Если она не загрузилась сама, нажмите на изображение и удерживайте, чтобы сохранить.'], close: ['Жабу', 'Закрыть'],
  failed: ['Суретті сақтау мүмкін болмады. Қайталап көріңіз.', 'Не удалось сохранить изображение. Попробуйте ещё раз.'],
  lang: ['Тілді таңдау', 'Выбор языка']
}
const say = k => { const v = copy[k]; return (typeof v === 'function' ? v() : v)[+ru] }
// Text lives in data-t, attributes in data-a="attr:key …". Switching language never rebuilds a screen,
// so the envelope keeps opening, the video keeps playing and typed text stays.
function translate(r = document) {
  document.documentElement.lang = ru ? 'ru' : 'kk'
  r.querySelectorAll('[data-t]').forEach(e => { e.textContent = say(e.dataset.t) })
  r.querySelectorAll('[data-a]').forEach(e => e.dataset.a.split(' ').forEach(p => { const [a, k] = p.split(':'); e.setAttribute(a, say(k)) }))
  langs.forEach((b, i) => b.setAttribute('aria-pressed', i === +ru))
}
function language(v) {
  if (v === ru) return
  ru = v; save('jasLang', ru ? 'ru' : 'kk'); status.textContent = ''; translate(); fitWish(); calmAt = -1; if (quiet.matches) still()
}

// ---------- drawn ornaments ----------
const spiral = (x, y, r, from, turns) => Array.from({ length: 25 }, (_, i) => { const q = i / 24, a = from + turns * tau * q, k = r * (1 - q * .82); return `${i ? 'L' : 'M'}${(x + k * cos(a)).toFixed(2)} ${(y + k * sin(a)).toFixed(2)}` }).join('')
const half = ['M4 118V13Q4 4 13 4', 'M9 96V20Q9 9 20 9', 'M9 96Q11 84 20 80' + spiral(24, 71, 9.8, 1.98, -1.25).replace('M', 'L'), 'M9 66Q12 50 26 46' + spiral(32, 36.5, 11.2, 2.13, -1.3).replace('M', 'L'), 'M9 40Q24 38 25 25', 'M4 118Q8 108 4 100Q0 108 4 118']
const cornerPaths = half.map((d, i) => `<path pathLength="1" style="--i:${i}" d="${d}"/>`).join('')
const corner = `<g>${cornerPaths}</g><g transform="matrix(0 1 1 0 0 0)">${cornerPaths}</g>`                      // exact mirror about the diagonal
const ruleHalf = ['M88 11Q60 6 6 11', spiral(97, 9, 6.2, 2.6, 1.2), 'M100 20Q92 17 88 11'].map(d => `<path pathLength="1" d="${d}"/>`).join('')
const rule = `<svg class="rule" viewBox="0 0 200 22" aria-hidden="true"><g>${ruleHalf}</g><g transform="matrix(-1 0 0 1 200 0)">${ruleHalf}</g></svg>`
document.body.insertAdjacentHTML('afterbegin', `<nav data-a="aria-label:lang"><button type="button" lang="kk" aria-label="Қазақша">ҚАЗ</button><button type="button" lang="ru" aria-label="Русский">РУС</button></nav>` +
  ['l', 'r'].map(s => `<svg class="corner ${s}" viewBox="0 0 122 122" aria-hidden="true">${corner}</svg><img class="fir ${s}" src="assets/fir.webp" alt="">`).join(''))
const langs = [...document.querySelectorAll('nav button')]; langs.forEach((b, i) => b.addEventListener('click', () => language(i === 1)))

// ---------- school: lamp and bulb positions are pixels in the 1672×941 artwork ----------
const at = (x, y) => `left:${(x / 16.72).toFixed(3)}%;top:${(y / 9.41).toFixed(3)}%`
const lamps = [[520, 745, 6.4], [1181, 745, 6.4], [626, 699, 4], [1054, 699, 4], [672, 685, 2.9], [1002, 685, 2.9]]
const bulbs = [[1529, 590], [1540, 519], [142, 544], [148, 413], [1529, 461], [74, 189], [149, 627], [1530, 654], [1528, 405], [139, 470], [1631, 644], [42, 310], [59, 688], [75, 475]]
const scene = `<div class="scene"><div class="art"><img src="assets/school.webp" width="1672" height="941" data-a="alt:school">` +
  lamps.map(([x, y, w], i) => `<i class="lamp" style="${at(x, y)};width:${w}%;--d:${2.7 + i * .43}s;--o:-${i * 1.31}s"></i>`).join('') +
  bulbs.map(([x, y], i) => `<i class="bulb" style="${at(x, y)};--d:${1.9 + i * 37 % 11 * .21}s;--o:-${i * .83}s"></i>`).join('') + '</div></div>'
const year = `<div class="year" data-calm=".3"><canvas aria-hidden="true"></canvas><img src="assets/year.webp" width="1180" height="460" alt="2027"><div class="gleam" aria-hidden="true"></div></div>`

// ---------- envelope: 330×200 units, folds meet at x = 165 ----------
const sheet = 'M12 1H318Q329 1 329 12V188Q329 199 318 199H12Q1 199 1 188V12Q1 1 12 1Z'
const flap = 'M9 1H321Q331 3 324 9L172 121Q165 126 158 121L6 9Q-1 3 9 1Z', flapIn = 'M18 6H312L169 112Q165 115 161 112Z'
const pocket = 'M1 10L158 100Q165 104 172 100L329 10V188Q329 199 318 199H12Q1 199 1 188Z'
const leaf = `<path d="M20 186Q20 160 40 158${spiral(43, 165, 7, -1.9, 1.2).replace('M', 'L')}M20 186Q46 186 48 178M20 186Q30 172 34 168M20 158Q20 146 28 142${spiral(30, 147, 5, -1.9, 1.1).replace('M', 'L')}M52 186Q64 186 68 180"/>`
const svg = b => `<svg viewBox="0 0 330 200" aria-hidden="true">${b}</svg>`, grain = d => `<path class="paper" d="${d}" fill="url(#grain)"/>`
const mail = `<div class="post"><button type="button" class="mail" data-calm=".25" data-do="reveal" data-a="aria-label:open">
<span class="back">${svg(`<defs><linearGradient id="gilt" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff0c0"/><stop offset=".35" stop-color="#d9a24a"/><stop offset=".6" stop-color="#ffe6a6"/><stop offset="1" stop-color="#b9822f"/></linearGradient>
<linearGradient id="navy" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#214389"/><stop offset="1" stop-color="#0b1d4e"/></linearGradient><linearGradient id="side" x1="0" x2="1"><stop offset="0" stop-color="#183774"/><stop offset=".5" stop-color="#091a49"/><stop offset="1" stop-color="#15316c"/></linearGradient>
<linearGradient id="lining" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9cd92"/><stop offset="1" stop-color="#b98c43"/></linearGradient>
<pattern id="grain" width="96" height="96" patternUnits="userSpaceOnUse"><image href="assets/paper.webp" width="96" height="96"/></pattern></defs>
<path d="${sheet}" fill="#071640"/><path class="rim" d="${sheet}" stroke-width="2"/>`)}</span>
<span class="card"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0Q10 10 20 10Q10 10 10 20Q10 10 0 10Q10 10 10 0Z"/></svg><b data-t="title"></b><small>JAS ABAY · 2027</small></span>
<span class="pocket">${svg(`<path d="${pocket}" fill="url(#side)"/><path d="M4 196L158 112Q165 108 172 112L326 196Q322 199 318 199H12Q8 199 4 196Z" fill="url(#navy)"/>${grain(pocket)}
<path class="rim" d="M4 196L158 112Q165 108 172 112L326 196" stroke-width="1.2" opacity=".75"/><path class="rim" d="${pocket}" stroke-width="2.4"/><path class="rim" d="M6 20V186Q6 194 14 194H316Q324 194 324 186V20" stroke-width=".8" opacity=".8"/>
<g class="rim" stroke-width="1.1" opacity=".75">${leaf}<g transform="matrix(-1 0 0 1 330 0)">${leaf}</g></g>`)}</span>
<span class="lid"><span class="out">${svg(`<path d="${flap}" fill="url(#navy)"/>${grain(flap)}<path class="shade" d="${flap}"/><path class="rim" d="${flap}" stroke-width="2.4"/><path class="rim" d="${flapIn}" stroke-width=".8" opacity=".85"/>`)}</span>
<span class="in">${svg(`<g transform="matrix(1 0 0 -1 0 0)"><path d="${flap}" fill="url(#side)"/><path d="${flapIn}" fill="url(#lining)"/>${grain(flap)}<path class="shade" d="${flap}"/><path class="rim" d="${flap}" stroke-width="2.4"/></g>`)}</span></span>
<span class="seal"><img src="assets/seal.webp" width="320" height="320" alt=""></span></button></div>`

// ---------- screens ----------
const cta = (k, act) => `<button type="button" class="cta" data-do="${act}" data-t="${k}" data-calm="0"></button>`
const link = (k, act) => `<button type="button" class="link" data-do="${act}" data-t="${k}"></button>`
const links = (...l) => `<div class="links" data-calm="0">${l.join('')}</div>`
const h1 = k => `<h1 tabindex="-1" data-t="${k}" data-calm=".1"></h1>`, text = (k, c = '') => `<p class="${c}" data-t="${k}" data-calm=".1"></p>`
const tick_ = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>'
const tile = (i, c, body) => `<button type="button" class="tile ${c}" data-do="org" data-i="${i}">${body}${tick_}</button>`
const screens = [
  () => `<p class="brand">JAS ABAY</p>${year}${rule}${h1('title')}${scene}${text('invite')}${cta('start', 'next')}`,
  () => `${h1('welcome')}${rule}<form novalidate><div class="field" data-calm="0"><label for="who" data-t="name"></label><input id="who" type="text" maxlength="40" autocomplete="name" autocapitalize="words" enterkeyhint="next" data-a="placeholder:optional"></div>
<fieldset data-calm="0"><legend class="ask" data-t="choose"></legend><div class="grid">
${tile(0, 'smg', '<img src="assets/smg.webp" width="500" height="540" alt="SMG · Status Management Group">')}${tile(1, 'kit', '<img src="assets/kit.webp" width="320" height="166" alt="KIT Ecosystem">')}
${tile(2, '', '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="9" width="26" height="18" rx="3"/><path d="M11 9V6.500Q11 4 13.500 4H18.500Q21 4 21 6.500V9M3 16Q16 22 29 16M14 17.500H18V21H14Z"/></svg><span data-t="owner"></span>')}
${tile(3, '', '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27C6 19.500 3 15.500 3 11A6.600 6.600 0 0 1 16 8.500A6.600 6.600 0 0 1 29 11C29 15.500 26 19.500 16 27Z"/></svg><span data-t="patron"></span>')}
</div></fieldset><button class="cta" data-t="next" data-calm="0"></button></form>${links(link('skip', 'skip'), link('back', 'back'))}`,
  () => `${h1('greet')}${rule}${text('note')}${mail}${cta('open', 'reveal')}${links(link('back', 'back'))}`,
  () => `${h1('video')}${rule}<div class="screen" data-calm="0"></div>${text('speech', 'hint')}${cta('toCard', 'next')}${links(link('back', 'back'))}`,
  () => `${year}${h1('greet')}<div class="wish" aria-live="polite" data-calm="0"><p data-t="wish"></p></div>${scene}${text('sign', 'sign')}${cta('another', 'another')}
<div class="row" data-calm="0"><button type="button" class="ghost" data-do="keep" data-t="keep"></button><button type="button" class="ghost" data-do="share" data-t="share" hidden></button></div>${links(link('back', 'back'), link('again', 'restart'))}`]

let celebrated = false
function show(n, through = false) {
  const first = stage < 0, old = view
  clearTimeout(timer); stage = n; status.textContent = ''; aura = null
  if (n === 4 && wish < 0) pick()
  view = document.createElement('section'); view.className = n === 4 ? 'final' : ''
  view.innerHTML = screens[n]() + `<div class="dots" role="img" data-a="aria-label:step">${[0, 1, 2, 3, 4].map(i => `<i${i === n ? ' class="on"' : ''}></i>`).join('')}</div>`
  ;[...view.children].forEach((e, i) => e.style.setProperty('--i', i))
  if (first) old.remove()
  else {
    old.querySelectorAll('video').forEach(v => v.pause()); old.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'))
    old.inert = true; old.className += through ? ' leave through' : ' leave'; view.style.setProperty('--wait', through ? '260ms' : '120ms')
    const gone = () => old.remove(); quiet.matches ? gone() : setTimeout(gone, through ? 480 : 330)
  }
  root.append(view); translate(view)
  if (n === 1) { $('input').value = name; mark(); $('form').addEventListener('submit', e => { e.preventDefault(); proceed() }) }
  if (n === 2) aura = $('.mail')
  if (n === 3) mountVideo()
  if (n === 4) { fitWish(); if (canShare()) $('[data-do=share]').hidden = false; if (!celebrated) { celebrated = true; celebrate($('.year canvas')) } }
  if (!first) { scrollTo(0, 0); $('h1').focus({ preventScroll: true }) }
  calmAt = -1; if (quiet.matches) still()
}
function mark() { view.querySelectorAll('.tile').forEach((b, i) => b.setAttribute('aria-pressed', i === org)) }
function proceed() { name = $('input').value.trim(); show(2) }

function reveal() {
  const m = $('.mail'); if (!m || m.classList.contains('open')) return
  sparkle($('.seal')); m.classList.add('open'); $('.cta').setAttribute('aria-disabled', 'true')
  $('.post').scrollIntoView({ block: 'nearest', behavior: quiet.matches ? 'auto' : 'smooth' })
  timer = setTimeout(() => {
    const b = document.querySelector('.bloom'); b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); show(3, true)
  }, quiet.matches ? 1100 : 3400)
}

function mountVideo() {
  const box = $('.screen'), v = document.createElement('video'), here = view
  Object.assign(v, { playsInline: true, preload: 'metadata', poster: 'assets/school.webp' }); v.dataset.a = 'aria-label:video'
  const play = document.createElement('button'); play.type = 'button'; play.className = 'play'; play.dataset.a = 'aria-label:play'
  play.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2.500V21.500L21 12Z"/></svg>'
  const cover = document.createElement('div'); cover.className = 'cover'; cover.innerHTML = '<img src="assets/year.webp" alt="">'; box.classList.add('tall')
  const native = () => { v.controls = true; play.remove(); cover.remove() }                       // from here on the browser's own controls: pause, seek, sound, fullscreen
  play.addEventListener('click', () => { native(); v.focus(); v.play().catch(() => { }) })
  v.addEventListener('loadedmetadata', () => { const r = v.videoWidth / v.videoHeight; if (r) { box.style.setProperty('--ar', r); box.classList.toggle('tall', r < .8) } })
  v.addEventListener('ended', () => { if (view === here) { if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); v.webkitExitFullscreen?.(); show(4) } })
  v.addEventListener('error', () => {
    if (view !== here) return
    box.outerHTML = scene; $('.hint').dataset.t = 'missing'; $('.hint').className = ''; translate(view)
  })
  box.append(v, cover, play); translate(box); v.src = 'media/director.mp4'
}

// The block is as tall as the longest wish, so nothing below moves when the text changes.
function fitWish() {
  const box = view.querySelector('.wish'); if (!box) return
  const probe = document.createElement('p'); probe.style.cssText = 'visibility:hidden;animation:none'; probe.setAttribute('aria-hidden', 'true'); box.append(probe); box.style.minHeight = 0
  box.style.minHeight = Math.ceil(Math.max(...wishes.map(w => { probe.textContent = w[+ru]; return probe.offsetHeight }))) + 'px'; probe.remove()
}
function another() {
  pick(); const box = $('.wish'), p = document.createElement('p')
  box.querySelectorAll('.out').forEach(e => e.remove()); const old = box.querySelector('p')
  delete old.dataset.t; old.className = 'out'; old.setAttribute('aria-hidden', 'true'); p.className = 'in'; p.dataset.t = 'wish'; box.append(p); translate(box)
  quiet.matches ? old.remove() : setTimeout(() => old.remove(), 460)
}

// ---------- 1080×1920 PNG, drawn on the device ----------
const picture = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })
function wrap(c, t, w) {
  const out = ['']
  for (const word of t.replace(/-/g, '-\u200b').split(/[\s\u200b]+/).filter(Boolean)) {                                // break at spaces, then after hyphens
    const line = out[out.length - 1], next = !line || line.endsWith('-') ? line + word : line + ' ' + word
    if (c.measureText(next).width <= w) { out[out.length - 1] = next; continue }
    if (line) out.push('')
    for (const ch of word) { if (c.measureText(out[out.length - 1] + ch).width > w) out.push(''); out[out.length - 1] += ch }   // a single endless word still fits
  }
  return out
}
async function render() {
  const greet = say('greet'), body = say('wish'), sign = say('sign')
  const [num, school, fir] = await Promise.all([...['year', 'school', 'fir'].map(n => picture(`assets/${n}.webp`)), document.fonts.load('700 60px Playfair', greet), document.fonts.load('500 44px Playfair', body)])
  const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const c = a.getContext('2d')
  const bg = c.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, '#020B35'); bg.addColorStop(.46, '#07184a'); bg.addColorStop(1, '#10265C'); c.fillStyle = bg; c.fillRect(0, 0, 1080, 1920)
  for (let i = 0; i < 260; i++) { c.globalAlpha = between(.15, .7); c.fillStyle = '#e4efff'; c.beginPath(); c.arc(rand() * 1080, rand() * 1500, between(.8, 2.4), 0, tau); c.fill() }
  c.globalAlpha = 1; c.drawImage(school, -60, 1105, 1200, 1200 * 941 / 1672)
  c.globalAlpha = .8; for (let i = 0; i < 16; i++) { const s = between(30, 64), x = i % 2 ? between(0, 70) : between(960, 1040); c.drawImage(shapes[i % 6].big, x - s / 4, 300 + i * 54, s, s) } c.globalAlpha = 1
  for (const s of [1, -1]) {
    c.save(); if (s < 0) { c.translate(1080, 0); c.scale(-1, 1) }
    c.drawImage(fir, 0, 1920 - 186, 220, 186); c.translate(26, 26); c.scale(2, 2); c.strokeStyle = '#E8C785'; c.lineWidth = 1.15; c.lineCap = 'round'
    for (let k = 0; k < 2; k++) { half.forEach(d => c.stroke(new Path2D(d))); c.transform(0, 1, 1, 0, 0, 0) }
    c.restore()
  }
  c.drawImage(num, 190, 110, 700, 700 * 460 / 1180); c.textAlign = 'center'; c.textBaseline = 'alphabetic'
  const top = 420, bottom = 1220; let hs = 74, bs = 47, H1, B
  const measure = () => { c.font = `700 ${hs}px Playfair, serif`; H1 = wrap(c, greet, 860); c.font = `500 ${bs}px Playfair, serif`; B = wrap(c, body, 840); return H1.length * hs * 1.16 + 46 + B.length * bs * 1.46 }
  let h = measure(); while (h > bottom - top && bs > 30) { hs -= 2; bs -= 1; h = measure() }
  let y = top + (bottom - top - h) / 2; c.fillStyle = '#F8FAFF'
  c.font = `700 ${hs}px Playfair, serif`; for (const l of H1) { y += hs * 1.16; c.fillText(l, 540, y - hs * .26) } y += 46
  c.font = `500 ${bs}px Playfair, serif`; for (const l of B) { y += bs * 1.46; c.fillText(l, 540, y - bs * .44) }
  c.fillStyle = '#FFD98A'; c.font = '600 40px Playfair, serif'; c.shadowColor = '#020B35'; c.shadowBlur = 18; c.fillText(sign, 540, 1838, 620)
  return new Promise((ok, no) => a.toBlob(b => b ? ok(new File([b], 'jas-abay-2027.png', { type: 'image/png' })) : no(new Error('png')), 'image/png'))
}
function canShare() { try { return !!navigator.canShare?.({ files: [new File(['.'], 'a.png', { type: 'image/png' })] }) } catch { return false } }
let busy = false
async function keep(share) {
  if (busy) return; busy = true; status.textContent = ''
  try {
    const file = await render()
    let sent = false
    if (share) try { await navigator.share({ files: [file], title: 'Jas Abay · 2027' }); sent = true } catch (e) { sent = e.name === 'AbortError' }
    if (!sent) { const u = URL.createObjectURL(file), a = document.createElement('a'); a.href = u; a.download = file.name; document.body.append(a); a.click(); a.remove(); preview(u) }
  } catch { toast('failed') } finally { busy = false }
}
// In-app browsers often ignore downloads, so the picture itself is shown: a long press saves it anywhere.
function preview(u) {
  const d = document.createElement('dialog'); d.className = 'shot'
  d.innerHTML = '<img data-a="alt:saved"><p data-t="hold"></p><button class="cta" data-t="close"></button>'
  d.querySelector('img').src = u; translate(d); document.body.append(d)
  d.querySelector('button').onclick = () => d.close(); d.onclose = () => { d.remove(); URL.revokeObjectURL(u) }
  d.showModal()
}
function toast(k) { status.textContent = say(k); const row = $('.row'); if (!row) return; $('.told')?.remove(); row.insertAdjacentHTML('afterend', `<p class="hint told" aria-hidden="true" data-t="${k}"></p>`); translate(view) }

const act = {
  next: () => show(stage + 1), back: () => { if (stage === 1) name = $('input').value; show(stage - 1) }, reveal, another,
  org: b => { org = org === +b.dataset.i ? -1 : +b.dataset.i; mark() },
  skip: () => { name = ''; org = -1; show(2) }, keep: () => keep(false), share: () => keep(true),
  restart: () => { wish = org = -1; name = ''; celebrated = false; show(0) }
}
root.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && view.contains(b)) act[b.dataset.do](b) })
addEventListener('resize', fitWish); document.fonts?.ready.then(fitWish)
show(0); translate(); run()
