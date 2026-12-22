// "Follow one ad" as one film, played in stops. One scroll, swipe or arrow key plays the film
// to the next stop, however hard you scroll. The chapter box jumps straight to any stop.
// With reduced motion (or no GSAP) it is a normal, still page.
const { hero, results: R, ui: U } = C
const other = C.lang === 'bg' ? 'en' : 'bg'
document.documentElement.lang = C.lang
if (C.lang === 'bg') document.title = 'IX Media | Маркетинг за бизнеси с услуги'
const navIds = ['results', 'services', 'industries', 'free-report', 'faq', 'contact']
const logo = 'logos/ixmedia-wordmark.svg'
const kick = (t) => `<p class="kicker">${H.x('var(--x1)', 'var(--x2)', 6)}<span>${t}</span></p>`
const count = (v) => {
  const m = v.match(/^([^\d]*)([\d,.]+)(.*)$/)
  const num = m[2].replace(/,/g, '')
  return `<b class="count" data-to="${num}" data-pre="${m[1]}" data-suf="${m[3]}" data-dec="${(num.split('.')[1] || '').length}">${v}</b>`
}
const beats = [[0, 1], [1, 4], [2, 2], [3, 5]].map(([i, s]) => ({ word: C.funnel[i], p: C.principles[i], s: C.stats[s] }))
const CALENDLY = 'https://calendly.com/ixmedia-agency/15-minute-ads-call-with-ixmedia'
const caret = '<svg class="caret" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15c3-3 5-5 7-7 2 2 4 4 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'

document.getElementById('app').innerHTML = `
<nav class="nav"><div class="wrap">
  <a href="#top" aria-label="${U.home}"><img src="${logo}" alt="IX Media"></a>
  <ul>${C.nav.map((n, i) => `<li><a href="#${navIds[i]}">${n}</a></li>`).join('')}</ul>
  <div class="nav-end"><a class="lang-btn" href="?lang=${other}" lang="${other}" aria-label="${U.langName}">${other.toUpperCase()}</a><a class="btn btn-main" href="#book" data-book>${C.cta}</a></div>
</div>
<ol class="journey" aria-hidden="true">${[...C.funnel, C.book.eyebrow].map((f) => `<li>${f}</li>`).join('')}</ol>
</nav>

<main class="deck">
<section class="scene film-stage" id="results">
  <div class="layer hero-l"><div class="wrap">
    ${kick(hero.eyebrow)}
    <h1><span class="line">${hero.h1[0]}</span><span class="line">${hero.h1[1]}</span><span class="line"><span class="mark">${hero.h1[2]}${H.under}</span></span></h1>
    <p class="lead">${hero.lead}</p>
    <div class="ctas"><a class="btn btn-main" href="#book" data-book>${C.cta}</a><a class="btn btn-alt" href="#free-report">${C.cta2}</a></div>
    <div class="hero-logos"><p>${C.logosTitle}</p><ul>${C.logos.map(([n, r]) => `<li><img src="logos/${n}-mono.png" alt="${n}" style="--r:${Math.sqrt(r).toFixed(2)}"></li>`).join('')}</ul></div>
  </div></div>

  <div class="layer say-l"><div class="wrap"><div class="say">
    ${kick(C.band.eyebrow)}
    <h2>${C.band.h2}</h2>
    <ol class="beats">${beats.map((b, i) => `
      <li class="beat">
        <p class="beat-word"><span class="hand">0${i + 1}</span> ${b.word}</p>
        <h3>${b.p[0]}</h3>
        <p class="beat-text">${b.p[1]}</p>
        <div class="beat-stat note">${count(b.s[0])}<span>${b.s[1]}</span></div>
      </li>`).join('')}
    </ol>
  </div></div></div>

  <div class="phone-l"><div class="phone"><div class="screen">
    <div class="feed">
      <div class="post"><i></i><i></i><i></i></div>
      <div class="post"><i></i><i></i><i></i></div>
      <article class="ad">
        <div class="ad-head"><i></i><div><b>${U.ad.who}</b><small>${U.ad.sponsored}</small></div></div>
        <p class="ad-copy">${U.ad.copy}</p>
        <div class="ad-img"><strong>${U.ad.offer}</strong><em>${U.ad.spots}</em></div>
        <div class="ad-cta"><small>yourbusiness.com</small><span>${U.ad.book}</span><i class="tap"></i></div>
      </article>
      <div class="post"><i></i><i></i><i></i></div>
    </div>
    <div class="lp">
      <p class="url">yourbusiness.com/?utm_source=meta&amp;utm_campaign=first-visit</p>
      <div class="lp-hero"><strong>${U.ad.offer}</strong><em>${U.ad.spots}</em><span>${U.ad.call}</span></div>
      <div class="lp-rows"><i></i><i></i><i></i></div>
    </div>
    <div class="call">
      <p class="call-who"><small>${U.ad.incoming}</small><b>${U.ad.client}</b><span>${U.ad.via}</span></p>
      <div class="call-btns"><i class="no"></i><i class="yes"></i></div>
    </div>
    <div class="booked"><div class="ok">${H.tick}</div><b>${U.ad.book}</b><span>${U.ad.offer}</span></div>
    <div class="screen-proof"><img src="proof/roas.png" alt=""></div>
  </div></div></div>

  <div class="layer proof-l"><div class="wrap">
    ${kick(R.eyebrow)}
    <h2>${R.h2}</h2>
    <div class="proof-board">
      <figure class="paper shot"><img src="proof/roas.png" alt="${U.shot}: ${C.proof[0][1]}"><svg class="draw" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M30 18C70 2 165 6 188 38c16 26-36 52-100 54C30 94 4 74 12 46 18 26 52 12 96 10"/></svg></figure>
      <div class="note big">${count(C.stats[0][0])}<span>${C.stats[0][1]}</span></div>
      <div class="note second">${count(C.stats[3][0])}<span>${C.stats[3][1]}</span></div>
      <p class="hand scribble">${R.proofTitle.toLowerCase()}</p>
    </div>
    <p class="foot">${R.foot}</p>
  </div></div>
</section>

<section class="scene reel" id="proof"><div class="in reel-track">
  <div class="reel-title">${kick(R.proofTitle)}<h2>${R.foot.replace('.', '')}</h2></div>
  <div class="proof-col">${C.proof.slice(1).map(([s, c]) => `<figure class="reel-item proof-item"><div class="paper"><img src="proof/${s}.png" alt="${c}"></div><figcaption class="hand">${c}</figcaption></figure>`).join('')}</div>
  <div class="case-set"><div class="reel-title">${kick(R.casesTitle)}</div>
  ${C.cases.map((c) => `<article class="reel-item paper case"><p class="who hand">${c.who}</p><h3>${c.result}</h3><p class="detail">${c.detail}</p><dl><dt>${U.problem}</dt><dd>${c.problem}</dd><dt>${U.did}</dt><dd>${c.did}</dd></dl></article>`).join('')}</div>
</div></section>

<section class="scene stack" id="services"><div class="in wrap stack-grid">
  <div>${kick(C.services.eyebrow)}<h2>${C.services.h2}</h2></div>
  <div class="stack-cards">${C.serviceList.map(([t, d], i) => `<article class="paper stack-card"><span class="num hand">${i + 1} / ${C.serviceList.length}</span><h3>${t}</h3><p>${d}</p><a href="#book">${C.services.more} →</a></article>`).join('')}</div>
</div></section>

<section class="scene" id="industries"><div class="in wrap">
  ${kick(C.industries.eyebrow)}<h2>${C.industries.h2}</h2><p class="lead">${C.industries.lead}</p>
  <div class="ind">
    <div class="ind-words">${C.industryList.map(([n], i) => `<button data-ind="${i}" aria-pressed="${i === 0}">${H.circle}${n}</button>`).join('')}</div>
    <div class="note ind-note"><h3 data-ind-name>${C.industryList[0][0]}</h3><p data-ind-pitch>${C.industryList[0][1]}</p><a class="btn btn-main" href="#book" data-book>${C.industries.cta}</a></div>
  </div>
</div></section>

<section class="scene process-film" id="process"><div class="in wrap">
  ${kick(C.process.eyebrow)}<h2>${C.process.h2}</h2>
  <ol class="route">
    <svg class="path" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M20 20C150 4 250 36 380 18S640 6 760 22 940 30 990 16"/></svg>
    ${C.steps.map(([t, d], i) => `<li class="step"><span class="stop">${H.x('var(--x1)', 'var(--x2)', 6)}</span><span class="n hand">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
  </ol>
</div></section>

<section class="scene fit-film" id="fit"><div class="in wrap">
  ${kick(C.fit.eyebrow)}<h2>${C.fit.h2}</h2><p class="lead">${C.fit.lead}</p>
  <div class="fit">
    <div class="paper without"><h3 class="hand">${C.fit.without}</h3><ul>${C.without.map((w) => `<li><span>${w}<i class="strike"></i></span></li>`).join('')}</ul></div>
    <div class="paper with"><h3 class="hand">${C.fit.with}</h3><ul>${C.withUs.map((w) => `<li>${H.tick}${w}</li>`).join('')}</ul><a class="btn btn-cyan fit-cta" href="#free-report">${C.cta2} →</a></div>
  </div>
</div></section>
<div class="wipe" aria-hidden="true"></div>

<section class="scene after-wipe" id="free-report"><div class="in wrap report">
  <div class="report-intro">${kick(C.report.eyebrow)}<h2>${C.report.h2}</h2><p class="lead">${C.report.lead}</p></div>
  <form class="paper clip quiz" action="https://formsubmit.co/${C.contact.email}" method="POST" enctype="multipart/form-data">
    <div class="q-bar" aria-hidden="true"><i></i></div>
    <p class="step q-count"></p>
    <div class="q-body"></div>
    <button type="button" class="q-back">${U.q.back}</button>
    <input type="file" id="q-file" name="attachment" accept="image/png,image/jpeg,image/webp,.csv,text/csv" hidden>
    <input type="hidden" name="_subject" value="Free ad report request">
    <input type="hidden" name="_next">
    <input type="hidden" name="_captcha" value="false">
    <input type="hidden" name="_template" value="table">
    <input type="hidden" name="Language" value="${C.lang === 'bg' ? 'Bulgarian' : 'English'}">
    <input type="hidden" name="Past results">
    ${C.quizEn.filter((x) => !x.upload).map((x) => `<input type="hidden" name="${x.title}" data-answer="${x.id}">`).join('')}
    <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  </form>
  <div class="doc" aria-live="polite">
    <h3>${U.doc.title}</h3>
    <p class="doc-sub">${U.doc.sub}</p>
    <dl class="doc-rows">${['business', 'problem', 'ads', 'budget'].map((id, i) => `<div><dt>${U.doc.rows[i]}</dt><dd data-doc="${id}">${U.doc.waiting}</dd></div>`).join('')}</dl>
    <ul class="doc-checks"></ul>
    <div class="doc-tip" hidden><strong>${U.doc.tip}</strong><p></p></div>
    <p class="doc-eta"><span>${U.doc.ready}</span><span class="doc-pct">0%</span></p>
    <div class="doc-meter" aria-hidden="true"><i></i></div>
  </div>
</div></section>

<section class="scene" id="faq"><div class="in wrap">
  ${kick(C.faq.eyebrow)}<h2>${C.faq.h2}</h2>
  <div class="faq">${C.faqs.map(([q, a]) => `<details><summary>${q}${H.plus}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>

<section class="scene book" id="book"><div class="in wrap">
  ${kick(C.book.eyebrow)}<h2>${C.book.h2}</h2><p class="lead">${C.book.lead}</p>
  <button type="button" class="btn btn-main" data-cal>${C.book.btn}</button>
  <p class="book-fallback">${U.calFail} <a href="${CALENDLY}" target="_blank" rel="noreferrer">${U.calOpen}</a>.</p>
</div></section>

<section class="scene" id="contact"><div class="in">
  <div class="wrap contact">
    <div>${kick(C.contact.eyebrow)}<h2>${C.contact.h2}</h2><p class="lead">${C.contact.lead}</p></div>
    <div><a class="big" href="mailto:${C.contact.email}">${C.contact.email}</a><a class="big" href="https://www.instagram.com/innovatex_media/" target="_blank" rel="noreferrer">${C.contact.ig}</a></div>
  </div>
  <footer><div class="wrap"><img src="${logo}" alt="IX Media"><span>${C.footer}</span></div></footer>
</div></section>
</main>

<nav class="chapters" aria-label="${U.chapters.label}">
  <ol class="ch-list" id="ch-list" hidden></ol>
  <div class="ch-box">
    <button type="button" class="ch-now" aria-expanded="false" aria-controls="ch-list"><span class="ch-n hand"></span><span class="ch-name"></span>${caret}</button>
    <span class="ch-steps"><button type="button" data-dir="-1" aria-label="${U.chapters.prev}">${caret}</button><button type="button" data-dir="1" aria-label="${U.chapters.next}">${caret}</button></span>
    <i class="ch-prog"><i></i></i>
  </div>
</nav>
<a class="float-cta btn btn-main" href="#book" data-book><span class="cta-long">${C.cta}</span><span class="cta-short">${C.ctaShort}</span></a>`

wire()
// remember a language picked with the BG/EN button, as the live site does
document.querySelector('.lang-btn').addEventListener('click', () => { try { localStorage.setItem('lang', other) } catch { /* still switches */ } })

// Calendly sets its own cookies, so it loads only when someone asks to book. It opens as a popup
// over the film, so the calendar never fights with the swipes.
let calLoad
function calendar() {
  calLoad ??= new Promise((ok, no) => {
    const l = document.createElement('link')
    l.rel = 'stylesheet'; l.href = 'https://assets.calendly.com/assets/external/widget.css'
    const s = document.createElement('script')
    s.src = 'https://assets.calendly.com/assets/external/widget.js'; s.onload = ok; s.onerror = no
    document.head.append(l, s)
  })
  calLoad.then(() => Calendly.initPopupWidget({ url: CALENDLY + '?primary_color=2f46ad' }))
    .catch(() => { calLoad = null }) // the "Open it on Calendly" link stays as a way in
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-cal]')) calendar() })

// ---------------- the film ----------------
const q = (s, r = document) => r.querySelector(s)
const qa = (s, r = document) => [...r.querySelectorAll(s)]
const scenes = qa('.scene')
scenes.forEach((s, i) => (s.style.zIndex = (i + 1) * 2))
q('.wipe').style.zIndex = +q('#fit').style.zIndex + 1
// section headings rise in word by word
qa('.scene:not(.film-stage) h2').forEach((h) => { h.innerHTML = h.textContent.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ') })

const fmt = (el, v) => {
  const dec = +el.dataset.dec
  el.textContent = el.dataset.pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en')) + el.dataset.suf
}
const journey = qa('.journey li')
const mobile = () => matchMedia('(max-width: 900px)').matches

let tl, ctx, move, stops = [], cur = 0, busy = false
let want = new URLSearchParams(location.search).has('report') ? 'report' : null

quiz()
if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap) {
  document.documentElement.classList.add('still')
} else {
  build()
  chapters()
  input()
  // fonts and images change sizes, so measure again once they are in
  document.fonts?.ready.then(build)
  addEventListener('load', build)
  let w = innerWidth, h = innerHeight, t
  addEventListener('resize', () => {
    clearTimeout(t)
    t = setTimeout(() => {
      if (innerWidth === w && Math.abs(innerHeight - h) < 150) return measure()
      if (document.activeElement?.matches('input, textarea')) return // phone keyboard opened
      w = innerWidth; h = innerHeight
      build()
    }, 200)
  })
}

// Builds the whole film as one paused timeline with a stop list.
function build() {
  const keep = want || stops[cur]?.name
  want = null
  move?.kill(); busy = false
  ctx?.revert()
  stops = []
  ctx = gsap.context(() => {
    tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } })
    gsap.set(scenes.slice(1), { autoAlpha: 0 })
    gsap.set('.wipe', { autoAlpha: 0 })
    film(); reel(); services(); industries(); process(); fit(); report()
    let from = q('#free-report')
    ;[['faq', U.chapters.faq], ['book', U.chapters.book], ['contact', U.chapters.contact]].forEach(([id, name]) => {
      const sc = q('#' + id)
      stop(id, scene(from, sc, tl.duration()), sc, name, id)
      from = sc
    })
  })
  cur = Math.max(0, stops.findIndex((s) => s.name === keep))
  tl.seek(stops[cur].time)
  measure()
  show()
}

function stop(name, at, sc, chapter, id) {
  tl.set({}, {}, at) // the timeline is at least this long
  stops.push({ name, time: at, scene: sc, chapter, id })
}

// count a number up inside the timeline, so going back counts it down again
function countUp(el, at, dur = .5) {
  const o = { v: 0 }
  fmt(el, 0)
  tl.to(o, { v: +el.dataset.to, duration: dur, ease: 'power1.out', onUpdate: () => fmt(el, o.v) }, at)
}

// the next scene slides up over the last one, then its heading rises in word by word
function scene(from, to, at, extra = '') {
  tl.set(to, { autoAlpha: 1, yPercent: 100 }, at)
    .to(to, { yPercent: 0, duration: 1, ease: 'power3.inOut' }, at)
    .to(from, { yPercent: -16, scale: .96, autoAlpha: 0, duration: 1, ease: 'power3.inOut' }, at)
  const els = qa('.kicker, h2 .w, .lead' + extra, to)
  tl.from(els, { y: 40, autoAlpha: 0, stagger: Math.min(.04, .5 / els.length), duration: .55, ease: 'power3.out' }, at + .4)
  return at + 1.2
}

function film() {
  const sc = q('#results')
  gsap.set('.say-l, .proof-l', { autoAlpha: 0 })
  // desktop: the phone already sits beside the hero, so the first screen isn't half empty
  gsap.set('.phone-l', mobile() ? { yPercent: 120, rotate: -8, scale: .85 } : { rotate: 4, scale: .94 })
  gsap.set('.beat', { autoAlpha: 0, y: 30 })
  gsap.set('.lp, .call, .booked', { yPercent: 100 })
  gsap.set('.screen-proof', { autoAlpha: 0 })
  gsap.set('.proof-board .shot', { autoAlpha: 0, scale: 1.35 })
  gsap.set('.proof-board .note', { autoAlpha: 0, scale: 1.6, rotate: 14 })
  gsap.set('.proof-l .kicker, .proof-l h2, .scribble, .proof-l .foot', { autoAlpha: 0, y: 40 })
  gsap.set('.draw path', { strokeDashoffset: 1 })
  stop('hero', 0, sc, U.chapters.start, 'top')

  // the hero slides away as the phone flies in and the ad scrolls into view
  const ad = q('.ad')
  tl.to('.hero-l .line', { yPercent: -120, autoAlpha: 0, stagger: .1, duration: .7 }, 0)
    .to('.hero-l .kicker, .hero-l .lead, .hero-l .ctas, .hero-logos', { y: -80, autoAlpha: 0, stagger: .05, duration: .6 }, .05)
    .to('.phone-l', { yPercent: 0, rotate: 0, scale: 1, duration: 1.1, ease: 'power3.out' }, .25)
    .set('.say-l', { autoAlpha: 1 }, .6)
    .from('.say-l .kicker, .say-l h2', { x: -60, autoAlpha: 0, stagger: .1, duration: .6, ease: 'power3.out' }, .6)
    .to('.feed', { y: () => -(ad.offsetTop - 12), duration: .9, ease: 'power1.inOut' }, .5)

  // one stop per step of the ad's journey: ad -> click -> call -> sale
  const names = ['ad', 'click', 'call', 'sale'], beatEls = qa('.beat')
  let at = .9
  beatEls.forEach((b, i) => {
    if (i) tl.to(beatEls[i - 1], { autoAlpha: 0, y: -30, duration: .3 }, at)
    const t = i ? at + .2 : at
    tl.to(b, { autoAlpha: 1, y: 0, duration: .45, ease: 'power3.out' }, t)
    countUp(b.querySelector('.count'), t + .05)
    if (i === 1) tl.fromTo('.tap', { scale: 0, autoAlpha: 1 }, { scale: 1.8, autoAlpha: 0, duration: .4, ease: 'power1.out', immediateRender: false }, at).to('.lp', { yPercent: 0, duration: .6, ease: 'power3.out' }, at + .25)
    if (i === 2) tl.to('.call', { yPercent: 0, duration: .6, ease: 'power3.out' }, at + .1).fromTo('.phone', { x: 0 }, { keyframes: { x: [0, -8, 8, -6, 6, -3, 0] }, duration: .5, ease: 'none', immediateRender: false }, at + .5)
    if (i === 3) tl.to('.booked', { yPercent: 0, duration: .6, ease: 'power3.out' }, at + .1)
    at = i ? at + 1.1 : 1.5
    stop(names[i], at, sc, i ? null : U.chapters.follow)
  })

  // zoom through the phone into the real dashboard
  const ph = q('.phone-l')
  tl.to('.say-l', { autoAlpha: 0, x: -100, duration: .5 }, at)
    .to('.screen-proof', { autoAlpha: 1, duration: .4 }, at + .1)
    .to(ph, {
      x: () => innerWidth / 2 - (ph.offsetLeft + ph.offsetWidth / 2),
      y: () => innerHeight / 2 - (ph.offsetTop + ph.offsetHeight / 2),
      scale: () => innerHeight * 1.8 / ph.offsetHeight,
      duration: 1.1, ease: 'power2.in',
    }, at + .1)
    .to(ph, { autoAlpha: 0, duration: .3 }, at + .9)
    .set('.proof-l', { autoAlpha: 1 }, at + .85)
    .to('.proof-board .shot', { autoAlpha: 1, scale: 1, duration: .7, ease: 'power3.out' }, at + .9)
    .to('.proof-l .kicker, .proof-l h2', { autoAlpha: 1, y: 0, stagger: .1, duration: .5, ease: 'power3.out' }, at + 1.05)
  at += 1.8
  stop('proof', at, sc, U.chapters.proof, 'results')

  // the proof gets circled and stamped
  tl.to('.draw path', { strokeDashoffset: 0, duration: .6, ease: 'none' }, at)
    .to('.proof-board .big', { autoAlpha: 1, scale: 1, rotate: 4, duration: .35, ease: 'back.out(2.2)' }, at + .5)
    .to('.proof-board .second', { autoAlpha: 1, scale: 1, rotate: -3, duration: .35, ease: 'back.out(2.2)' }, at + .75)
    .to('.scribble, .proof-l .foot', { autoAlpha: 1, y: 0, stagger: .1, duration: .4 }, at + .9)
  countUp(q('.proof-board .big .count'), at + .5)
  countUp(q('.proof-board .second .count'), at + .75)
  stop('marked', at + 1.4, sc)
}

// the rest of the proof moves past like a film reel, one card per stop
function reel() {
  // desktop: the three dashboard shots are pinned together as one board; phones: one card per stop
  const sc = q('#proof'), track = q('.reel-track'), items = mobile() ? qa('.reel-title, .reel-item', track) : [...track.children]
  let at = scene(q('#results'), sc, tl.duration())
  tl.from(items.slice(0, 3), { y: 120, rotate: (i) => (i % 2 ? -8 : 8), autoAlpha: 0, stagger: .1, duration: .7, ease: 'power3.out' }, at - .7)
  stop('reel', at, sc, U.chapters.clients, 'proof')
  const max = track.scrollWidth - innerWidth
  let last = 0
  items.forEach((el, i) => {
    const x = Math.min(max, Math.max(0, el.offsetLeft + el.offsetWidth / 2 - innerWidth / 2))
    const end = i === items.length - 1 && max - last > 40
    if (x - last < innerWidth * .5 && !end) return
    tl.to(track, { x: -x, duration: 1, ease: 'power3.inOut' }, at)
    at += 1; last = x
    stop('reel' + i, at, sc)
  })
}

// service cards land on top of each other, one per stop
function services() {
  const sc = q('#services'), cards = qa('.stack-card')
  gsap.set(cards.slice(1), { yPercent: 140, rotate: (i) => (i % 2 ? 6 : -6), autoAlpha: 0 })
  let at = scene(q('#proof'), sc, tl.duration())
  tl.from(cards[0], { yPercent: 50, rotate: -5, autoAlpha: 0, duration: .7, ease: 'power3.out' }, at - .6)
  stop('services', at, sc, U.chapters.services, 'services')
  cards.slice(1).forEach((c, i) => {
    tl.to(c, { yPercent: 0, rotate: i % 2 ? 1.5 : -1.5, autoAlpha: 1, duration: .9, ease: 'power3.out' }, at)
      .to(cards[i], { scale: .94, yPercent: -5, duration: .9 }, at)
    at += .9
    stop('svc' + (i + 1), at, sc)
  })
}

function industries() {
  const sc = q('#industries')
  stop('industries', scene(q('#services'), sc, tl.duration(), ', .ind-words button, .ind-note') + .3, sc, U.chapters.industries, 'industries')
}

// the route draws itself, stop by stop
function process() {
  const sc = q('#process'), steps = qa('.step', sc)
  gsap.set('.route .path path', { strokeDashoffset: 1 })
  gsap.set(steps, { autoAlpha: 0, y: 40 })
  gsap.set('.route .stop', { scale: 0, rotate: -90 })
  const at = scene(q('#industries'), sc, tl.duration()) - .5
  tl.to('.route .path path', { strokeDashoffset: 0, duration: 1.2, ease: 'none' }, at)
  steps.forEach((s, i) => tl
    .to(s, { autoAlpha: 1, y: 0, duration: .5, ease: 'power3.out' }, at + i * .25)
    .to(s.querySelector('.stop'), { scale: 1, rotate: 0, duration: .45, ease: 'back.out(2)' }, at + i * .25))
  stop('process', at + 1.3, sc, U.chapters.process, 'process')
}

// "without" gets crossed out, "with" gets ticked. On phones the two cards are a stack: two stops.
function fit() {
  const sc = q('#fit'), strikes = qa('.strike'), withs = qa('.with li'), m = mobile()
  gsap.set(strikes, { scaleX: 0 })
  gsap.set(withs, { autoAlpha: .15, x: -24 })
  let at = scene(q('#process'), sc, tl.duration(), ', .fit .without' + (m ? '' : ', .fit .with')) - .4
  strikes.forEach((s, i) => tl.to(s, { scaleX: 1, duration: .35, ease: 'power2.out' }, at + i * .2))
  if (m) {
    gsap.set('.fit .with', { yPercent: 40, rotate: 5, autoAlpha: 0 })
    at += 1.3
    stop('fit', at, sc, U.chapters.fit, 'fit')
    tl.to('.fit .with', { yPercent: 0, rotate: 1, autoAlpha: 1, duration: .8, ease: 'power3.out' }, at)
      .to('.fit .without', { scale: .94, autoAlpha: .4, duration: .8 }, at)
    at += .5
  }
  withs.forEach((w, i) => tl.to(w, { autoAlpha: 1, x: 0, duration: .4, ease: 'power3.out' }, at + .2 + i * .2))
  at += 1.4
  if (m) stop('fit2', at, sc)
  else stop('fit', at, sc, U.chapters.fit, 'fit')
}

// the button floods the screen and the free report is underneath
function report() {
  const sc = q('#free-report'), from = q('#fit'), btn = q('.fit-cta')
  const at = tl.duration()
  const c = () => { const r = btn.getBoundingClientRect(); return `${r.left + r.width / 2}px ${r.top + r.height / 2}px` }
  tl.to(btn, { scale: 1.1, duration: .25, ease: 'power2.out' }, at)
    .set('.wipe', { autoAlpha: 1 }, at + .1)
    .fromTo('.wipe', { clipPath: () => `circle(0px at ${c()})` }, { clipPath: () => `circle(150vmax at ${c()})`, duration: .9, ease: 'power2.in', immediateRender: false }, at + .1)
    .set(sc, { autoAlpha: 1 }, at + 1)
    .set(from, { autoAlpha: 0 }, at + 1)
    .set('.wipe', { autoAlpha: 0 }, at + 1.05)
  tl.from(qa('.kicker, h2 .w, .lead, .quiz, .doc', sc), { y: 40, autoAlpha: 0, stagger: .04, duration: .55, ease: 'power3.out' }, at + 1)
  stop('report', at + 1.9, sc, U.chapters.report, 'free-report')
}

// scenes taller than the screen scroll inside; the film moves on at their ends
function measure() {
  scenes.forEach((s) => {
    if (s.matches('.film-stage, .reel, .stack')) return
    const cs = getComputedStyle(s)
    s.classList.toggle('tall', s.firstElementChild.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) > s.clientHeight + 1)
  })
}

function show() {
  const book = stops.findIndex((x) => x.name === 'book')
  const lit = cur === 0 ? -1 : cur >= book ? 4 : Math.min(cur - 1, 3) // journey bar: ad, click, call, sale, book
  journey.forEach((li, i) => li.classList.toggle('on', i <= lit))
  document.body.classList.toggle('past-hero', cur > 0)
  const chs = stops.filter((x) => x.chapter)
  const ci = stops.slice(0, cur + 1).filter((x) => x.chapter).length - 1
  q('.ch-n').innerHTML = `${String(ci + 1).padStart(2, '0')}<span class="ch-of">/${chs.length}</span>`
  q('.ch-name').textContent = chs[ci].chapter
  q('.ch-prog i').style.width = `${(cur / (stops.length - 1)) * 100}%`
  qa('.ch-list button').forEach((b, i) => (i === ci ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')))
  q('.ch-steps [data-dir="-1"]').disabled = cur === 0
  q('.ch-steps [data-dir="1"]').disabled = cur === stops.length - 1
}

// plays the film to stop i. Next door: at its own pace. Further away: one quick fast-forward.
function go(i, force, then) {
  i = Math.max(0, Math.min(stops.length - 1, i))
  if (i === cur || (busy && !force)) return
  move?.kill()
  const far = Math.abs(i - cur) > 1, dir = Math.sign(i - cur), d = Math.abs(stops[i].time - tl.time())
  cur = i; busy = true
  const sc = stops[i].scene
  if (sc.classList.contains('tall')) sc.scrollTop = dir > 0 ? 0 : sc.scrollHeight
  show()
  move = tl.tweenTo(stops[i].time, {
    duration: far ? Math.min(2, .8 + d * .05) : d / 1.15,
    ease: far ? 'power2.inOut' : 'none',
    onComplete: () => { busy = false; then?.() },
  })
}

function chapters() {
  const list = q('.ch-list'), now = q('.ch-now')
  list.innerHTML = stops.filter((s) => s.chapter).map((s, i) => `<li><button type="button" data-stop="${s.name}"><span class="hand">${String(i + 1).padStart(2, '0')}</span>${s.chapter}</button></li>`).join('')
  const open = (o) => { list.hidden = !o; now.setAttribute('aria-expanded', o) }
  now.addEventListener('click', () => open(list.hidden))
  list.addEventListener('click', (e) => {
    const b = e.target.closest('[data-stop]')
    if (!b) return
    open(false)
    go(stops.findIndex((s) => s.name === b.dataset.stop), true)
  })
  qa('.ch-steps button').forEach((b) => b.addEventListener('click', () => go(cur + +b.dataset.dir, true)))
  document.addEventListener('click', (e) => { if (!e.target.closest('.chapters')) open(false) })
  addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false) })
  show()
}

function input() {
  const tall = () => { const s = stops[cur].scene; return s.classList.contains('tall') ? s : null }
  const atEdge = (s, dir) => !s || (dir > 0 ? s.scrollTop + s.clientHeight >= s.scrollHeight - 2 : s.scrollTop <= 1)
  const skip = (t) => t.closest?.('.chapters') || q('.calendly-overlay')

  // wheel and trackpad: one stop per gesture. Events under 200ms apart are the same gesture (or its momentum).
  let last = 0
  addEventListener('wheel', (e) => {
    const fresh = e.timeStamp - last > 200
    last = e.timeStamp
    if (e.ctrlKey || skip(e.target)) return
    const dir = Math.sign(Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX), s = tall()
    if (!dir || (s && !atEdge(s, dir))) return
    e.preventDefault()
    if (fresh && !busy) go(cur + dir)
  }, { passive: false })

  // touch: one stop per swipe; inside a tall scene a swipe scrolls it until its end
  let t0 = null
  addEventListener('touchstart', (e) => {
    if (e.touches.length > 1 || skip(e.target)) { t0 = null; return }
    const p = e.touches[0], s = tall()
    t0 = { x: p.clientX, y: p.clientY, s, top: atEdge(s, -1), bottom: atEdge(s, 1) }
  }, { passive: true })
  addEventListener('touchmove', (e) => { if (t0 && !t0.s) e.preventDefault() }, { passive: false })
  addEventListener('touchend', (e) => {
    if (!t0) return
    const p = e.changedTouches[0], s = t0
    t0 = null
    const dx = s.x - p.clientX, dy = s.y - p.clientY
    const side = Math.abs(dx) > Math.abs(dy)
    const d = side ? (stops[cur].scene.id === 'proof' ? dx : 0) : dy
    if (Math.abs(d) < 40 || busy) return
    const dir = Math.sign(d)
    if (side || (dir > 0 ? s.bottom : s.top)) go(cur + dir)
  })

  addEventListener('keydown', (e) => {
    if (skip(e.target) || e.target.closest('input, textarea, select') || e.altKey || e.metaKey || e.ctrlKey) return
    const k = e.key
    if (k === 'Home' || k === 'End') { e.preventDefault(); return go(k === 'Home' ? 0 : stops.length - 1, true) }
    if (k === ' ' && e.target.closest('button, summary, a')) return
    const dir = ['ArrowDown', 'PageDown'].includes(k) || (k === ' ' && !e.shiftKey) ? 1 : ['ArrowUp', 'PageUp'].includes(k) || k === ' ' ? -1 : 0
    const s = tall()
    if (!dir) return
    e.preventDefault()
    // the page itself never scrolls, so a scene taller than the screen is scrolled here
    if (s && !atEdge(s, dir)) return s.scrollBy({ top: dir * s.clientHeight * .8, behavior: 'smooth' })
    if (!busy && !e.repeat) go(cur + dir)
  })

  // every #link plays the film to that chapter
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    const i = a ? stops.findIndex((s) => s.id === a.getAttribute('href').slice(1)) : -1
    if (i < 0) return
    e.preventDefault()
    const book = a.hasAttribute('data-book') ? calendar : null
    if (i === cur) book?.()
    else go(i, true, book)
  })
  document.addEventListener('toggle', measure, true) // FAQ answers change the height
}

// ---------------- free ad report ----------------
// The live site's quiz: one question per screen, a report preview that fills in as you answer,
// then a native POST to FormSubmit, which emails the answers (and the file) and sends them back here.
function quiz() {
  const form = q('.quiz'), body = q('.q-body'), file = q('#q-file'), doc = q('.doc')
  const Q = C.quiz, back = new URLSearchParams(location.search)
  const ans = {}
  let step = 0, typing = false, error = ''
  const done = back.has('report')
  if (done) Q.forEach((x) => { const o = x.options?.[back.get(x.id)]; if (o) ans[x.id] = o })
  const steps = () => Q.filter((x) => !x.upload || ans.ads?.running)
  const text = (a) => a.text ?? a.l
  // the English label of the same answer, for the email we receive
  const english = (id, a) => { const x = Q.find((y) => y.id === id); return C.quizEn.find((y) => y.id === id).options[x.options.indexOf(a)].l }
  const esc = (s) => s.replace(/[&<>"]/g, (c) => `&${{ '&': 'amp', '<': 'lt', '>': 'gt', '"': 'quot' }[c]};`)

  function render(dir = 0) {
    const s = steps(), total = s.length + 1, x = s[step]
    q('.q-bar i').style.width = `${done ? 100 : (step / total) * 100}%`
    q('.q-count').textContent = done ? '' : U.q.of(step + 1, total)
    q('.q-back').hidden = done || step === 0
    if (done) {
      body.innerHTML = `<h3 tabindex="-1">${U.q.thanks}</h3><p class="q-sub">${U.q.within} ${ans.ads?.running ? U.q.access : U.q.start}</p><a class="btn btn-main" href="#book" data-book>${U.q.wait}</a>`
    } else if (x?.upload) {
      const f = file.files[0]
      body.innerHTML = `<h3 tabindex="-1">${x.title}</h3>
        <p class="q-sub">${U.q.upSub}</p>
        <label class="q-drop" for="q-file"><b>${f ? U.q.upAgain : U.q.upAdd}</b><span>${f ? esc(f.name) + ` · ${Math.ceil(f.size / 1e3)} KB` : U.q.upKinds}</span></label>
        ${f && f.type.startsWith('image/') ? `<img class="q-peek" src="${URL.createObjectURL(f)}" alt="${U.q.upAlt}">` : ''}
        ${error ? `<p class="q-error" role="alert">${error}</p>` : ''}
        <div class="q-actions"><button type="button" class="btn btn-main" data-next ${f ? '' : 'disabled'}>${U.q.next}</button><button type="button" class="q-skip" data-skip>${U.q.skip}</button></div>`
    } else if (x) {
      body.innerHTML = `<h3 tabindex="-1">${x.title}</h3>
        <div class="opts">${x.options.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${typing ? !!o.other : ans[x.id]?.l === o.l}"><span class="box">${H.tick}</span>${o.l}</button>`).join('')}</div>
        ${typing ? `<div class="q-other"><label for="q-other">${U.q.own}</label><div><input id="q-other" maxlength="200" placeholder="${U.q.ownPh}" value="${esc(ans[x.id]?.text ?? '')}"><button type="button" class="btn btn-main" data-other>${U.q.next}</button></div></div>` : ''}`
    } else {
      body.innerHTML = `<h3 tabindex="-1">${U.q.where}</h3>
        <label class="q-field">${U.q.name}<input name="name" required autocomplete="name"></label>
        <label class="q-field">${U.q.contact}<input name="contact" required autocomplete="email"></label>
        <label class="q-field">${U.q.link} <span>${U.q.optional}</span><input name="link" placeholder="${U.q.linkPh}"></label>
        <p class="q-note">${U.q.note}</p>
        <button class="btn btn-main" type="submit">${U.q.send}</button>`
    }
    if (typing) body.querySelector('#q-other').focus({ preventScroll: true })
    else if (dir) body.querySelector('h3').focus({ preventScroll: true })
    if (dir && window.gsap) gsap.from(body, { x: 40 * dir, autoAlpha: 0, duration: .4, ease: 'power3.out' })

    // the report preview fills in with every answer
    doc.querySelectorAll('[data-doc]').forEach((dd) => {
      const a = ans[dd.dataset.doc]
      dd.textContent = a ? text(a) : U.doc.waiting
      dd.classList.toggle('empty', !a)
    })
    const checks = !ans.ads ? [U.doc.none] : ans.ads.running ? U.doc.running : U.doc.fresh
    doc.querySelector('.doc-checks').innerHTML = checks.map((c) => `<li>${c}</li>`).join('')
    const tip = doc.querySelector('.doc-tip')
    tip.hidden = !ans.problem?.tip
    tip.querySelector('p').textContent = ans.problem?.tip ?? ''
    const pct = done ? 100 : Math.round((step / total) * 100)
    doc.querySelector('.doc-eta span').textContent = done ? U.doc.sent : U.doc.ready
    doc.querySelector('.doc-pct').textContent = `${pct}%`
    doc.querySelector('.doc-meter i').style.width = `${pct}%`
    if (stops.length) measure()
  }

  const next = () => { typing = false; error = ''; step++; render(1) }
  body.addEventListener('click', (e) => {
    const x = steps()[step], b = e.target.closest('button')
    if (!b) return
    if (b.dataset.i != null) {
      const o = x.options[+b.dataset.i]
      if (o.other) { typing = true; return render() }
      ans[x.id] = o
      next()
    } else if (b.matches('[data-other]')) {
      const v = body.querySelector('#q-other').value.trim()
      if (!v) return body.querySelector('#q-other').focus()
      ans[x.id] = { ...x.options.find((o) => o.other), text: v }
      next()
    } else if (b.matches('[data-next]')) next()
    else if (b.matches('[data-skip]')) { file.value = ''; next() }
  })
  body.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'q-other') { e.preventDefault(); body.querySelector('[data-other]').click() } })
  q('.q-back').addEventListener('click', () => { typing = false; error = ''; step--; render(-1) })
  file.addEventListener('change', () => {
    const f = file.files[0]
    error = !f ? '' : !/\.(png|jpe?g|webp|csv)$/i.test(f.name) ? U.q.badType : f.size > 10e6 ? U.q.tooBig : ''
    if (error) file.value = ''
    render()
  })
  form.addEventListener('submit', (e) => {
    if (form.elements._honey.value) return e.preventDefault()
    form.querySelectorAll('[data-answer]').forEach((i) => { const a = ans[i.dataset.answer]; i.value = a ? (a.text ?? english(i.dataset.answer, a)) : '-' })
    form.elements['Past results'].value = file.files[0] ? `attached: ${file.files[0].name}` : ans.ads?.running ? 'skipped' : '-'
    const picks = Q.filter((x) => ans[x.id]).map((x) => `&${x.id}=${x.options.findIndex((o) => o.l === ans[x.id].l)}`).join('')
    form.elements._next.value = `${location.origin}${location.pathname}?report=sent&lang=${C.lang}${picks}#free-report`
    form.querySelector('[type=submit]').textContent = U.q.sending
  })
  render()
}
