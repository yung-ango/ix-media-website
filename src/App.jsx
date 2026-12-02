import { useEffect, useRef, useState } from 'react'

const CALENDLY = 'https://calendly.com/ixmedia-agency/15-minute-ads-call-with-ixmedia'
const EMAIL = 'angel@innovatex-media.com'
const INSTAGRAM = 'https://www.instagram.com/innovatex_media/'

// Logos only, no case studies. Files are one-colour transparent PNGs (originals in private/logo-originals).
// `ratio` = width / height; logos are sized so each covers the same area.
const clients = [
  { name: 'VDerm', src: '/logos/vderm-mono.png', ratio: 2.83 },
  { name: 'Detski Box', src: '/logos/detski-box-mono.png', ratio: 2.08 },
  { name: 'Nerone Studio', src: '/logos/nerone-mono.png', ratio: 8.96 },
  { name: 'iZone Refurbished', src: '/logos/izone-mono.png', ratio: 0.94 },
  { name: 'Chochko Bochko', src: '/logos/chochko-bochko-mono.png', ratio: 1.14 },
  // Sweet Boys Club: add here once the logo file arrives.
]

// Best real results across all client accounts, unattributed and shuffled. Don't inflate.
// 3M+: 2,771,948 + 276,813 impressions. 80,000+: 69,366 + 11,848 link clicks.
const stats = [
  { value: '70×', label: 'best return on ad spend' },
  { value: '3M+', label: 'ad impressions delivered' },
  { value: '257', label: 'phone calls in a single month' },
  { value: '$10,000+', label: 'in sales from one campaign' },
  { value: '80,000+', label: 'clicks to client websites' },
  { value: '€2.51', label: 'cost per sale on our best ad' },
]

// Icon paths: simple 24×24 line icons; TikTok is its brand mark (filled).
const icons = {
  meta: <path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6" />,
  tiktok: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
    />
  ),
  content: (
    <>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </>
  ),
  web: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  email: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
  // Line icons for the band cards and the free report answers
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  link: <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />,
  shield: <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2 2 4-4" />,
  chart: <path d="M3 20h18M6 16v-5M11 16V7M16 16v-3M20 16V5" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  coin: <><circle cx="12" cy="12" r="9" /><path d="M15 9.5c0-1.4-1.3-2-3-2s-3 .6-3 2 1.3 1.8 3 2.2 3 .9 3 2.3-1.3 2-3 2-3-.7-3-2M12 6v1.5M12 16.5V18" /></>,
  question: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  alert: <path d="M12 3 2 20h20zM12 10v4M12 17h.01" />,
  pen: <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />,
  clinic: <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M12 8v8M8 12h8" /></>,
  sparkle: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />,
  home: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
  bag: <path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" />,
  food: <path d="M8 3v18M5 3v5a3 3 0 0 0 6 0V3M17 21V3c-2 1-3 4-3 8h3" />,
  dumbbell: <path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12" />,
  key: <><circle cx="8" cy="15" r="4" /><path d="m10.8 12.2 8.2-8.2M16 7l2 2M14 9l2 2" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m21 21-5-5" /></>,
  none: <><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6l12.8 12.8" /></>,
  bars1: <path d="M3 20h18M6 17v-4" />,
  bars2: <path d="M3 20h18M6 17v-4M10 17v-7" />,
  bars3: <path d="M3 20h18M6 17v-4M10 17v-7M14 17V7" />,
  bars4: <path d="M3 20h18M6 17v-4M10 17v-7M14 17V7M18 17V4" />,
}

// File-style names for the window bars on cards, e.g. 'Meta Ads' -> 'meta-ads'
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function Icon({ name }) {
  return (
    <span className="icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
      </svg>
    </span>
  )
}

const services = [
  {
    icon: 'meta',
    title: 'Meta Ads', short: 'Meta Ads',
    text: 'Facebook and Instagram campaigns built to make the phone ring: tested offers, sharp creatives and budget moved to what works.',
    intro: 'From one offer to a campaign that brings calls and bookings.',
    steps: [['Research', 'Your offer, your customers and the ads your competitors already run.'], ['Create', 'A few ad versions: different hooks, images and short videos.'], ['Launch', 'Pixel checked, every link tagged, a test budget split across versions.'], ['Scale', 'Budget moves to the ads that bring calls. You get regular reports.']],
  },
  {
    icon: 'tiktok',
    title: 'TikTok Ads', short: 'TikTok Ads',
    text: 'Short-form video ads that stop the scroll and reach local customers your competitors are still ignoring.',
    intro: 'Short videos that feel native, with a hook in the first second.',
    steps: [['Hooks', 'We write the first lines that make people stop scrolling.'], ['Scripts', 'Short scripts and a shot list you can film on your phone.'], ['Edit & launch', 'Captions, cuts and sound, then a test across several hooks.'], ['Scale', 'Keep the videos that bring customers, replace the rest.']],
  },
  {
    icon: 'content',
    title: 'Social media & content', short: 'Social media',
    text: 'Content that makes your business look like the obvious choice, so people trust you before they ever call.',
    intro: "A feed that answers your customers' questions before they ask.",
    steps: [['Plan', 'Topics from the questions your customers really ask.'], ['Create', 'Posts, carousels and reels in your brand look.'], ['Publish', 'A steady schedule, planned a month ahead.'], ['Review', 'See which posts bring messages and do more of those.']],
  },
  {
    icon: 'email',
    title: 'Email marketing', short: 'Email',
    text: 'Emails that bring past customers back and turn new leads into bookings, on autopilot.',
    intro: 'Emails that go out on their own, at the right moment.',
    steps: [['Set up', 'Your list and sign-up forms connected.'], ['Write', 'A welcome series and reminders in your voice.'], ['Automate', 'Sent by what people do: sign up, book, go quiet.'], ['Improve', 'Check opens and clicks, test subject lines.']],
  },
  {
    icon: 'web',
    title: 'Websites & sales funnels', short: 'Websites',
    text: 'Fast websites, landing pages and funnels optimized to turn visitors into booked appointments.',
    intro: 'One page, one offer, one button.',
    steps: [['Map', 'One goal for the page and what the visitor needs to see.'], ['Design', 'Your brand, made for phones first.'], ['Build', 'Fast loading, with tracking on every button.'], ['Improve', 'Test headlines and offers to get more bookings.']],
  },
]

// Real Ads Manager crops: numbers only, no client/campaign names, dates or account info.
// Originals live in private/ (never deployed); regenerate crops from there.
const proof = [
  { src: '/proof/roas.png', caption: 'Up to 70× return on ad spend' },
  { src: '/proof/purchases.png', caption: 'Up to 13.4× ROAS on product campaigns' },
  { src: '/proof/traffic.png', caption: '69,000+ link clicks at $0.17 each' },
  { src: '/proof/ads.png', caption: '136 sales from a single ad' },
]

// What we'd do for each industry. Plans, not claimed results.
const industries = [
  { name: 'Clinics', pitch: 'Promote your most profitable procedures with offers that make people pick up the phone and book.' },
  { name: 'Dental', pitch: 'Fill your chairs with new patients: check-up, whitening and implant campaigns that land straight in your calendar.' },
  { name: 'Med Spa', pitch: 'Turn scrollers into clients with before-and-after content and limited-time treatment offers.' },
  { name: 'Real Estate', pitch: 'Reach buyers and sellers in your area and get qualified viewing requests, not random clicks.' },
  { name: 'HVAC', pitch: 'Be the first call when the heating breaks or the summer heat hits, with seasonal campaigns ready to go.' },
  { name: 'Plumbing', pitch: 'Show up for urgent jobs nearby and make calling you the easiest thing to do.' },
  { name: 'Electrical', pitch: 'Win more installs and repairs with local ads that build trust before the first call.' },
  { name: 'Roofing', pitch: 'Generate inspection and quote requests from homeowners in your service area.' },
  { name: 'Landscaping', pitch: 'Fill your season early with garden makeover offers and recurring maintenance clients.' },
  { name: 'Cleaning', pitch: 'Get steady home and office cleaning bookings and turn one-off jobs into regulars.' },
  { name: 'Auto Repair', pitch: 'Bring cars into your workshop with service offers and reminders that drivers act on.' },
  { name: 'Fitness', pitch: 'Sell memberships and trial sessions with challenges and offers that get people through the door.' },
  { name: 'Restaurants', pitch: 'Fill tables on quiet nights with local ads, content people share and offers that bring guests back.' },
  { name: 'And more', pitch: "Don't see your industry? Book a call, we can most likely help." },
]

const steps = [
  { title: 'Discovery call', text: '15 minutes. We learn your business, goals and numbers, and tell you honestly if we can help.' },
  { title: 'Strategy & plan', text: 'A clear plan: channels, offers, budget and the results we aim for.' },
  { title: 'Build & launch', text: 'We create the ads, content and pages, set up tracking and go live.' },
  { title: 'Optimize & report', text: 'Weekly improvements and a monthly report showing exactly what your money brought in.' },
]

// Only promise what is actually set up for clients today (UTMs, pixel check, reports).
// Add "live dashboard" / Conversions API here once they are really offered.
const principles = [
  { icon: 'target', title: 'One goal per campaign', text: 'Calls, bookings or sales. Never likes or followers for their own sake.' },
  { icon: 'link', title: 'Every ad link tagged', text: 'UTM tracking on every ad, so we know exactly which one brought each visitor.' },
  { icon: 'shield', title: 'Tracking checked first', text: "Before we spend a cent, we make sure your pixel records leads and sales correctly, and fix it if it doesn't." },
  { icon: 'chart', title: 'Reports in plain language', text: 'Spend, leads, cost per lead and what we change next. No jargon, no hiding.' },
]

const funnel = [
  { label: 'Ad' },
  { label: 'Click' },
  { label: 'Call or booking' },
  { label: 'Sale' },
]

const without = [
  'Boosting posts and hoping something sticks',
  'Ad budget gone, with no idea what it brought in',
  'A quiet phone in the slow months',
  'Content that gets likes, not customers',
  'Website visitors leaving without booking',
]

const withUs = [
  'A clear strategy built around your most profitable services',
  'Every euro tracked to calls, bookings and sales',
  'A plan to keep new leads coming, even off-season',
  'Content that builds trust before the first call',
  'A funnel that turns visitors into booked clients',
]

// Free ad report questions. One per screen; tapping an answer moves on.
// `other: true` opens a text box so they can type their own answer.
const reportQuestions = [
  {
    id: 'business', title: "What's your business?",
    options: [
      { icon: 'clinic', label: 'Clinic or dental' }, { icon: 'sparkle', label: 'Beauty or med spa' },
      { icon: 'home', label: 'Home services' }, { icon: 'bag', label: 'Online shop' },
      { icon: 'food', label: 'Restaurant or café' }, { icon: 'dumbbell', label: 'Fitness' },
      { icon: 'key', label: 'Real estate' }, { icon: 'pen', label: 'Something else', other: true },
    ],
  },
  {
    id: 'problem', title: "What's your biggest problem right now?",
    options: [
      { icon: 'phone', label: 'Not enough calls or bookings', tip: 'Send ad clicks to one page with one offer and a big "Call now" or "Book" button, not to your homepage. Fewer choices usually means more calls from the same budget.' },
      { icon: 'coin', label: 'Ads cost too much', tip: 'Check your ad frequency in Ads Manager. Above about 3, the same people keep seeing the same ad. Fresh creatives and a wider audience usually bring the cost down.' },
      { icon: 'question', label: "I don't know what's working", tip: 'Put UTM tags on every ad link and make sure your pixel records leads and sales. Without both, every budget decision is a guess.' },
      { icon: 'clock', label: 'No time for social media', tip: 'Two or three posts a week that answer real customer questions build more trust than daily filler. Batch them in one afternoon a month.' },
      { icon: 'alert', label: 'An agency let me down', tip: 'Ask any agency for your cost per lead or cost per sale, not reach or likes. If they can\'t give you that number, that\'s the problem.' },
      { icon: 'pen', label: 'Something else', other: true },
    ],
  },
  {
    id: 'ads', title: 'Are you running ads right now?',
    options: [
      { icon: 'meta', label: 'Yes, Meta (Facebook/Instagram)', running: true }, { icon: 'tiktok', label: 'Yes, TikTok', running: true },
      { icon: 'search', label: 'Yes, Google', running: true }, { icon: 'none', label: 'Not yet' },
      { icon: 'pen', label: 'Something else', other: true },
    ],
  },
  // Only shown to people who run ads. The file is emailed to us with the form, never stored.
  { id: 'proof', title: 'Show us your numbers', upload: true },
  {
    id: 'budget', title: "What's your monthly ad budget?",
    options: [
      { icon: 'bars1', label: 'Under €300' }, { icon: 'bars2', label: '€300 – €1,000' },
      { icon: 'bars3', label: '€1,000 – €3,000' }, { icon: 'bars4', label: '€3,000+' }, { icon: 'question', label: 'Not sure yet' },
      { icon: 'pen', label: 'Something else', other: true },
    ],
  },
]

// Anonymous client stories. Real numbers only; keep client names out.
const cases = [
  {
    who: "Kids' products online shop",
    problem: 'A new online shop that needed sales, not just visitors.',
    did: 'A first sales campaign to find the products and audiences that sell, then a Black Friday campaign with the budget moved to the winners.',
    result: '249 sales in 30 days', detail: '€790 in ads → €4,912 in sales (6.2× ROAS)',
  },
  {
    who: 'Local service business',
    problem: 'Quiet phone, and ads that brought clicks instead of calls.',
    did: 'One goal per campaign (phone calls), a clear offer and every link tracked, so budget went only to the ads that made the phone ring.',
    result: '257 calls in one month', detail: 'Tracked from ad to call',
  },
  {
    who: 'E-commerce brand',
    problem: 'Spending on ads without knowing which ones paid off.',
    did: 'Fixed the pixel first, then tested offers and creatives and scaled only the ads that brought sales.',
    result: '$10,000+ in sales', detail: 'From a single campaign',
  },
]

const faqs = [
  { q: 'How much does it cost?', a: 'It depends on which channels we run and how much we manage. After the free call you get a fixed monthly price, with no hidden fees. Your ad budget is separate and paid straight to Meta, TikTok or Google.' },
  { q: 'Who owns the ad account?', a: 'You do. Ads run from your own account and you pay the platforms directly, so you always see every euro and keep everything if we stop working together.' },
  { q: 'How fast will I see results?', a: 'You see the first numbers in the first week or two. Most campaigns need 30 to 60 days of testing to find what works best, and then we scale what works.' },
  { q: "What's in the free ad report?", a: "If you already run ads, we look inside your ad account (view access only) and show what's wasting money and what to fix first. If you don't, we review your website, your social profiles and what your competitors are running, and give you 3 quick wins." },
  { q: 'Do you only work with businesses in Bulgaria?', a: 'No. We work with service businesses and online shops wherever their customers are.' },
  { q: 'What do you need from me?', a: 'A 15-minute call, access to your ad account and a few photos or videos of your work. We handle the rest and keep you updated in plain language.' },
]

// Counts a stat like "€2.51", "80,000+" or "3M+" up from zero the first time it scrolls into view.
// Screen readers get the final value straight away.
function CountUp({ value }) {
  const m = value.match(/^([^\d]*)([\d,.]+)(.*)$/)
  const target = m ? Number(m[2].replace(/,/g, '')) : 0
  const decimals = m && m[2].includes('.') ? m[2].split('.')[1].length : 0
  const fmt = (n) => `${m[1]}${n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: m[2].includes(',') })}${m[3]}`
  const ref = useRef(null)
  const [shown, setShown] = useState(value)
  useEffect(() => {
    if (!m || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setShown(fmt(0))
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1400)
        setShown(fmt(target * (1 - Math.pow(1 - k, 3))))
        if (k < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value])
  return <span ref={ref}><span aria-hidden="true">{shown}</span><span className="sr-only">{value}</span></span>
}

// Fade-and-rise for blocks as they scroll into view; siblings are staggered a little.
function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return
      const el = e.target
      el.classList.add('in')
      io.unobserve(el)
      // Once revealed (0.8s + stagger delay), hand the element back to its own hover transitions.
      // A timer, not transitionend: that event doesn't fire reliably in every browser.
      setTimeout(() => el.classList.remove('reveal', 'in'), 900 + (parseInt(el.style.getPropertyValue('--d')) || 0))
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll('main h2, .hero-card, .stat, .case, .proof-item, .service, .step, .card-dark, .compare-col, .report, .faq details').forEach((el) => {
      el.style.setProperty('--d', `${Math.min([...el.parentElement.children].indexOf(el), 5) * 80}ms`)
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
}

function BookButton({ children = 'Book a free call' }) {
  return <a className="btn btn-primary" href="#book">{children}</a>
}

// Service previews: a mock that builds itself piece by piece (--i = build order) next to the launch steps.
// Mock-ups only: "Your business", no client names, no results.
const bit = (i) => ({ 'data-b': '', style: { '--i': i } })
const Chips = ({ at, items, from }) => (
  <div className="svc-chips" style={at}>{items.map((t, i) => <span className="svc-chip" key={t} {...bit(from + i)}>{t}</span>)}</div>
)
const mocks = {
  meta: (
    <>
      <div className="svc-phone" {...bit(0)}>
        <div className="svc-ad-head" {...bit(1)}><i /><div><b>Your business</b><small>Sponsored</small></div></div>
        <p className="svc-ad-copy" {...bit(2)}>Booked out next week? Grab one of 10 spots for a free first visit.</p>
        <div className="svc-ad-img" {...bit(3)}><div><strong>Your first visit is on us</strong><em>Only 10 spots this month</em></div></div>
        <div className="svc-ad-cta" {...bit(4)}><small>yourbusiness.com</small><span>Book now</span></div>
      </div>
      <Chips at={{ left: '4%', top: '68%' }} items={['Hook: free first visit', 'Audience: 5 km radius']} from={5} />
      <Chips at={{ right: '4%', top: '10%' }} items={['3 versions in test', 'Goal: phone calls']} from={7} />
    </>
  ),
  tiktok: (
    <>
      <div className="svc-tt" {...bit(0)}>
        <p className="svc-tt-hook" {...bit(1)}>3 things your <mark>dentist</mark> won't tell you</p>
        <div className="svc-tt-rail" {...bit(2)}><i /><i /><i /></div>
        <p className="svc-tt-cap" {...bit(3)}>@yourbusiness · Free check-up this month</p>
        <div className="svc-tt-btn" {...bit(4)}>Book now</div>
        <i className="svc-tt-bar" />
      </div>
      <Chips at={{ left: '4%', top: '52%' }} items={['Hook in 1 second', 'Captions on']} from={5} />
      <Chips at={{ right: '4%', bottom: '18%' }} items={['4 hooks tested']} from={7} />
    </>
  ),
  content: (
    <div className="svc-ig" {...bit(0)}>
      <div className="svc-ig-top" {...bit(1)}><i /><div><b>yourbusiness</b><small>Your city · Book via link</small></div></div>
      <div className="svc-ig-grid">
        {['How it works', 'Before / after', 'FAQ', 'Meet the team', 'Prices explained', 'Reviews', 'Offer', 'Tips', 'Behind the scenes'].map((t, i) => (
          <span key={t} className={`c${(i % 4) + 1}`} {...bit(i + 2)}>{t}</span>
        ))}
      </div>
    </div>
  ),
  email: (
    <div className="svc-mail" {...bit(0)}>
      {[
        ["Welcome! Here's your 10% off", "Thanks for joining, here's how to book…", 'Day 0'],
        ['3 things to know before your visit', 'Most people ask us about…', 'Day 2'],
        ['Your spot is still free', 'Book in 30 seconds…', 'Day 5'],
        ['We miss you', "It's been 3 months, time for…", 'Day 90'],
      ].map(([t, d, day], i) => (
        <div className="svc-mail-row" key={t} {...bit(i + 1)}><i /><div><b>{t}</b><small>{d}</small></div><em>{day}</em></div>
      ))}
      <div className="svc-flow" {...bit(5)}><span>sign up</span>→<span>welcome</span>→<span>booked?</span>→<span>reminder</span></div>
    </div>
  ),
  web: (
    <>
      <div className="svc-lp" {...bit(0)}>
        <div className="svc-lp-bar" {...bit(1)}><i /><i /><i /></div>
        <div className="svc-lp-hero" {...bit(2)}><strong>Get your free first visit</strong><small>Your city · Open 7 days</small><span {...bit(3)}>Call now</span></div>
        <div className="svc-lp-rows" {...bit(4)}><i /><i /><i /></div>
        <div className="svc-lp-tags" {...bit(5)}><span>Phone first</span><span>Fast</span><span>Tracked</span></div>
      </div>
      <Chips at={{ right: '4%', bottom: '12%' }} items={['1 offer', '1 button']} from={6} />
    </>
  ),
}

function ServicePreview({ s }) {
  return (
    <div className="win svc-preview" data-file={`preview_${slug(s.title)}`}>
      <div>
        <div className="svc-stage" aria-hidden="true"><span className="svc-label">building preview…</span>{mocks[s.icon]}</div>
        <p className="svc-note">Example mock-up, not a real client</p>
      </div>
      <div>
        <h3>How we launch {s.title}</h3>
        <p className="svc-intro">{s.intro}</p>
        <ol className="svc-steps">{s.steps.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
        <div className="svc-cta"><BookButton /><a className="btn btn-ghost" href="#free-report">Get a free ad report</a></div>
      </div>
    </div>
  )
}

function Services() {
  const [open, setOpen] = useState(null) // index of the open service
  const [shown, setShown] = useState(null) // stays set while the panel closes, so it can animate shut
  const [order, setOrder] = useState(0)
  const cards = useRef([])
  const timer = useRef()
  // The panel goes after the last card in the clicked card's row: cards use even flex orders, the panel an odd one.
  const place = (i) => {
    const top = cards.current[i].offsetTop
    let last = i
    cards.current.forEach((c, j) => { if (Math.abs(c.offsetTop - top) < 5) last = Math.max(last, j) })
    setOrder(last * 2 + 1)
  }
  const toggle = (i) => {
    clearTimeout(timer.current)
    if (open === i) {
      setOpen(null)
      timer.current = setTimeout(() => setShown(null), 600)
      return
    }
    place(i)
    setShown(i)
    // Opening from closed: mount first, open on the next frame so the slide plays.
    if (open === null) requestAnimationFrame(() => requestAnimationFrame(() => setOpen(i)))
    else setOpen(i)
  }
  useEffect(() => {
    if (open === null) return
    const onResize = () => place(open)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clearTimeout(timer.current), [])
  // Hero service buttons jump here and open that preview (never close it).
  useEffect(() => {
    const onOpen = (e) => { if (open !== e.detail) toggle(e.detail) }
    window.addEventListener('open-service', onOpen)
    return () => window.removeEventListener('open-service', onOpen)
  }) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="services">
      {services.map((s, i) => (
        <article
          ref={(el) => { cards.current[i] = el }}
          className={`card service win${open === i ? ' is-open' : ''}`}
          data-file={`0${i + 1}_${slug(s.title)}`}
          style={{ order: i * 2 }}
          key={s.title}
        >
          <Icon name={s.icon} />
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <button type="button" className="service-more" aria-expanded={open === i} aria-controls="service-preview" onClick={() => toggle(i)}>
            See how we launch it
          </button>
        </article>
      ))}
      {shown !== null && (
        <div id="service-preview" className={`svc-panel${open !== null ? ' open' : ''}`} style={{ order }}>
          <div><ServicePreview s={services[shown]} key={shown} /></div>
        </div>
      )}
    </div>
  )
}

function Industries() {
  const [active, setActive] = useState(industries[0])
  const panel = useRef(null)
  const picked = useRef(false)
  // On phones the panel sits above the tiles; bring it into view after a tap (not on first load).
  useEffect(() => {
    if (picked.current && window.matchMedia('(max-width: 900px)').matches) {
      panel.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [active])
  return (
    <section id="industries" className="section container grid-bg">
      <p className="eyebrow">Who we work with</p>
      <h2>Built for businesses that live from calls and bookings</h2>
      <p className="lead">Choose your industry to see how we would approach it.</p>
      <div className="industries">
        <div className="industry-grid" role="group" aria-label="Industries">
          {industries.map((i) => (
            <button
              type="button"
              key={i.name}
              className={i.name === 'And more' ? 'industry industry-more' : 'industry'}
              aria-pressed={active === i}
              onClick={() => { picked.current = true; setActive(i) }}
            >
              {i.name}
            </button>
          ))}
        </div>
        {/* key remounts the panel so the fade-in replays on every pick */}
        <div className="industry-panel win" data-file={`industry_${active.name === 'And more' ? 'your-industry' : slug(active.name)}`} key={active.name} ref={panel} aria-live="polite">
          <h3>{active.name === 'And more' ? 'Your industry' : active.name}</h3>
          <p>{active.pitch}</p>
          <BookButton>Book a free call</BookButton>
        </div>
      </div>
    </section>
  )
}

// Preview only: first rows of a CSV, quoted cells, comma / semicolon / tab separated.
const readCsv = (lines) => lines.slice(0, 4).map((l) => l.split(/[,;\t](?=(?:[^"]*"[^"]*")*[^"]*$)/).slice(0, 5).map((c) => c.replace(/^"|"$/g, '').trim()))
const csvColumns = [['Spend', /spent|spend|cost(?! per)/i], ['Results', /result|conversion|purchase|lead/i], ['Cost per result', /cost per|cpa|cpl/i], ['ROAS', /roas|return on ad/i]]

function FreeReport() {
  // FormSubmit sends the visitor back here with ?report=sent&business=0&problem=1… (index of each picked option).
  const back = new URLSearchParams(window.location.search)
  const picked = (q) => q.options[back.get(q.id)]
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(() => back.has('report') ? Object.fromEntries(reportQuestions.filter((q) => !q.upload && picked(q)).map((q) => [q.id, picked(q)])) : {})
  const [status, setStatus] = useState(back.has('report') ? 'done' : 'idle') // idle | sending | done
  const heading = useRef(null)
  const started = useRef(false)
  const fileInput = useRef(null)
  // People who don't run ads have no past results, so they skip that step.
  const steps = reportQuestions.filter((q) => !q.upload || answers.ads?.running)
  const total = steps.length + 1
  // Move focus to the new question so keyboard and screen reader users follow along (not on first load).
  useEffect(() => { if (started.current) heading.current?.focus({ preventScroll: true }) }, [step, status])
  useEffect(() => {
    if (!back.has('report')) return
    window.history.replaceState(null, '', window.location.pathname + '#free-report')
    document.getElementById('free-report')?.scrollIntoView()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const [typing, setTyping] = useState(null) // id of the question whose "Something else" box is open
  const [otherText, setOtherText] = useState('')
  const [file, setFile] = useState(null)
  const [peek, setPeek] = useState(null) // { img } or { rows, count }
  const [fileError, setFileError] = useState('')
  useEffect(() => () => { if (peek?.img) URL.revokeObjectURL(peek.img) }, [peek])

  const pick = (q, o) => {
    started.current = true
    if (o.other) {
      setTyping(q.id)
      setOtherText(answers[q.id]?.text ?? '')
      return
    }
    setAnswers({ ...answers, [q.id]: o })
    setTyping(null)
    setStep(step + 1)
  }

  const saveOther = (e, q, o) => {
    e.preventDefault()
    const text = otherText.trim()
    if (!text) return
    setAnswers({ ...answers, [q.id]: { ...o, text } })
    setTyping(null)
    setStep(step + 1)
  }

  const pickFile = async (f) => {
    setFileError('')
    if (!f) return
    if (!/\.(png|jpe?g|webp|csv)$/i.test(f.name)) return setFileError('Please add a PNG or JPG screenshot, or a CSV file.')
    if (f.size > 10e6) return setFileError('That file is over 10 MB. Try a smaller screenshot.')
    setFile(f)
    if (/\.csv$/i.test(f.name)) {
      const lines = (await f.text()).trim().split(/\r?\n/)
      setPeek({ rows: readCsv(lines), count: lines.length - 1 })
    } else setPeek({ img: URL.createObjectURL(f) })
  }
  const removeFile = () => { setFile(null); setPeek(null) }

  // Native POST to FormSubmit (free, emails the file, doesn't store it). Put the chosen file in the form first.
  const submit = (e) => {
    if (file) {
      const dt = new DataTransfer()
      dt.items.add(file)
      fileInput.current.files = dt.files
    }
    if (e.currentTarget.elements._honey.value) { e.preventDefault(); return }
    setStatus('sending')
  }
  const picks = reportQuestions.filter((x) => answers[x.id]).map((x) => `&${x.id}=${x.options.findIndex((o) => o.label === answers[x.id].label)}`).join('')
  const nextUrl = `${window.location.origin}${window.location.pathname}?report=sent${picks}#free-report`

  const q = steps[step]
  const running = answers.ads?.running
  const header = peek?.rows?.[0]?.join(' ') ?? ''
  // The live "your report" window: fills in with every answer.
  const pct = status === 'done' ? 100 : Math.round((step / total) * 100)
  const checks = !answers.ads ? null : running
    ? ['Your ad account (view access only)', 'Where budget is wasted', 'Creatives and audiences', 'Tracking: pixel and links']
    : ['Your website and booking path', 'Your social profiles', "What your competitors' ads say", '3 quick wins to start with']
  const docRows = [['business', 'business'], ['problem', 'main problem'], ['ads', 'running ads'], ['budget', 'budget']]
  return (
    <section id="free-report" className="section">
      <div className="container report">
        <div className="report-intro">
          <p className="eyebrow">Free ad report</p>
          <h2>Find out what's holding your ads back</h2>
          <p className="lead">Answer a few quick questions. Within 48 hours you get a free report with what to fix first, from real ad experts.</p>
        </div>

        <div className="report-doc win win-dark" data-file="your_ad_report.pdf">
          <h3>Your ad report</h3>
          <p className="report-doc-sub">Prepared by IX Media · free, no obligation</p>
          {docRows.map(([id, label]) => {
            const v = answers[id]?.text ?? answers[id]?.label
            return (
              <div className="report-doc-row" key={id}>
                <span>{label}</span>
                <b className={v ? 'fill' : 'empty'} key={v ?? ''}>{v ?? 'waiting…'}</b>
              </div>
            )
          })}
          <ul className="report-doc-checks">
            {checks ? checks.map((c) => <li key={c}>{c}</li>) : <li>We'll list what we check once you answer.</li>}
          </ul>
          {answers.problem?.tip && (
            <div className="report-doc-tip">
              <strong>Quick win you can do today</strong>
              <p>{answers.problem.tip}</p>
            </div>
          )}
          <div className="report-doc-eta"><span>{status === 'done' ? 'report on its way' : 'report ready'}</span><span>{pct}%</span></div>
          <div className="report-doc-meter" aria-hidden="true"><i style={{ width: `${pct}%` }} /></div>
        </div>

        <div className="report-card win" data-file="free-ad-report">
          {status === 'done' ? (
            <div className="report-done">
              <h3 ref={heading} tabIndex={-1}>Thanks! Your report is on its way</h3>
              <p>
                We'll send it within 48 hours.{' '}
                {running ? "We'll ask for view-only access to your ad account so we can look inside." : "We'll start with your website, social profiles and competitors' ads."}
              </p>
              <BookButton>Can't wait? Book a free call</BookButton>
            </div>
          ) : (
            <>
              <div className="report-progress" aria-hidden="true"><i style={{ width: `${(step / total) * 100}%` }} /></div>
              <p className="report-step">Question {step + 1} of {total}</p>
              {q?.upload ? (
                <fieldset className="report-q" key={q.id}>
                  <legend><h3 ref={heading} tabIndex={-1}>{q.title}</h3></legend>
                  <p className="report-sub">A screenshot from Ads Manager works best. A CSV export works too.</p>
                  <label
                    className="report-drop"
                    onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('over') }}
                    onDragLeave={(e) => e.currentTarget.classList.remove('over')}
                    onDrop={(e) => { e.preventDefault(); e.currentTarget.classList.remove('over'); pickFile(e.dataTransfer.files[0]) }}
                  >
                    <b>{file ? 'Choose a different file' : 'Add a screenshot or CSV'}</b>
                    <span>PNG, JPG or CSV, up to 10 MB</span>
                    <input type="file" accept="image/png,image/jpeg,image/webp,.csv,text/csv" onChange={(e) => { pickFile(e.target.files[0]); e.target.value = '' }} />
                  </label>
                  {fileError && <p className="report-error" role="alert">{fileError}</p>}
                  {peek && (
                    <div className="report-peek">
                      <div className="report-peek-bar">
                        <span>{file.name}</span>
                        <small>{peek.rows ? `${peek.count} rows` : `${Math.ceil(file.size / 1e3)} KB`}</small>
                        <button type="button" onClick={removeFile} aria-label="Remove file">×</button>
                      </div>
                      {peek.img ? (
                        <img src={peek.img} alt="Your uploaded screenshot" />
                      ) : (
                        <>
                          <div className="report-peek-table">
                            <table>
                              <tbody>
                                {peek.rows.map((r, i) => (
                                  <tr key={i}>{peek.rows[0].map((_, j) => i ? <td key={j}>{r[j]}</td> : <th key={j}>{r[j]}</th>)}</tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <div className="report-found">
                            {csvColumns.map(([k, re]) => re.test(header) ? <em key={k}>✓ {k}</em> : <em key={k} className="miss">No {k} column</em>)}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  <div className="report-actions">
                    <button type="button" className="btn btn-primary" disabled={!file} onClick={() => setStep(step + 1)}>Next →</button>
                    <button type="button" className="report-skip" onClick={() => { removeFile(); setStep(step + 1) }}>Skip, I'll show you on the call</button>
                  </div>
                </fieldset>
              ) : q ? (
                <fieldset className="report-q" key={q.id}>
                  <legend><h3 ref={heading} tabIndex={-1}>{q.title}</h3></legend>
                  <div className="report-options">
                    {q.options.map((o) => (
                      <button
                        type="button"
                        key={o.label}
                        className="report-option"
                        aria-pressed={typing === q.id ? !!o.other : answers[q.id]?.label === o.label}
                        aria-expanded={o.other ? typing === q.id : undefined}
                        onClick={() => pick(q, o)}
                      >
                        <Icon name={o.icon} />{o.label}
                      </button>
                    ))}
                  </div>
                  {typing === q.id && (
                    <form className="report-other" onSubmit={(e) => saveOther(e, q, q.options.find((o) => o.other))}>
                      <label htmlFor={`other-${q.id}`}>Tell us in your own words</label>
                      <div>
                        <input
                          id={`other-${q.id}`}
                          value={otherText}
                          onChange={(e) => setOtherText(e.target.value)}
                          maxLength={200}
                          autoFocus
                          placeholder="Type your answer…"
                        />
                        <button className="btn btn-primary" type="submit" disabled={!otherText.trim()}>Next →</button>
                      </div>
                    </form>
                  )}
                </fieldset>
              ) : (
                <form className="report-q report-form" action={`https://formsubmit.co/${EMAIL}`} method="POST" encType="multipart/form-data" onSubmit={submit}>
                  <h3 ref={heading} tabIndex={-1}>Where should we send your report?</h3>
                  <label>Your name<input name="name" required autoComplete="name" /></label>
                  <label>Email or phone<input name="contact" required autoComplete="email" /></label>
                  <label>Website or Instagram <span>(optional)</span><input name="link" placeholder="e.g. instagram.com/yourbusiness" /></label>
                  <input type="hidden" name="_subject" value="Free ad report request" />
                  <input type="hidden" name="_next" value={nextUrl} />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />
                  {reportQuestions.filter((x) => !x.upload).map((x) => (
                    <input type="hidden" key={x.id} name={x.title} value={answers[x.id] ? answers[x.id].text ?? answers[x.id].label : '-'} />
                  ))}
                  <input type="hidden" name="Past results" value={file ? `attached: ${file.name}` : running ? 'skipped' : '-'} />
                  <input type="file" name="attachment" ref={fileInput} hidden />
                  {/* Spam trap: hidden from people, bots fill it in */}
                  <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Get my free report'}
                  </button>
                </form>
              )}
              {step > 0 && (
                <button type="button" className="report-back" onClick={() => { setTyping(null); setStep(step - 1) }}>← Back</button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function Cases() {
  return (
    <>
      <h3 className="proof-title">How we got there</h3>
      <div className="cases">
        {cases.map((c, i) => (
          <article className="case win" data-file={`case_0${i + 1}`} key={c.who}>
            <p className="case-who">{c.who}</p>
            <p className="case-result">{c.result}</p>
            <p className="case-detail">{c.detail}</p>
            <dl>
              <dt>The problem</dt><dd>{c.problem}</dd>
              <dt>What we did</dt><dd>{c.did}</dd>
            </dl>
          </article>
        ))}
      </div>
    </>
  )
}

function Faq() {
  return (
    <section id="faq" className="section container grid-bg">
      <p className="eyebrow">FAQ</p>
      <h2>Questions we often get</h2>
      <div className="faq win" data-file="questions.faq">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  // Calendly's script scans for inline widgets when it loads, so load it after React has rendered the div.
  useEffect(() => {
    const s = document.createElement('script')
    s.src = 'https://assets.calendly.com/assets/external/widget.js'
    s.async = true
    document.body.appendChild(s)
    return () => s.remove()
  }, [])

  const [menuOpen, setMenuOpen] = useState(false)
  useScrollReveal()

  return (
    <>
      <header className={`nav${menuOpen ? ' nav-open' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" aria-label="IX Media home">
            <img src="/logos/ixmedia-wordmark.svg" alt="IX Media" className="nav-logo" />
          </a>
          {/* Phones: links open as a dropdown; any tap on a link closes it */}
          <nav id="main-nav" className="nav-links" aria-label="Main" onClick={() => setMenuOpen(false)}>
            <a href="#services">Services</a>
            <a href="#industries">Industries</a>
            <a href="#results">Results</a>
            <a href="#faq">FAQ</a>
            <a href="#free-report">Free report</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="nav-actions">
            <BookButton />
            <button
              type="button"
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <div className="hero-wrap">
        <section className="hero container">
          <div>
            <p className="eyebrow">Ads, content &amp; websites for service businesses</p>
            <h1>More calls. More bookings. <span className="accent">Real results.</span></h1>
            <p className="lead">
              We run your <strong>Meta and TikTok ads</strong>, create your <strong>content</strong> and build
              the <strong>pages</strong> that turn clicks into calls, with every euro tracked.
            </p>
            <nav className="hero-services" aria-label="Our services">
              {services.map((s, i) => (
                <a key={s.title} href="#services" onClick={() => window.dispatchEvent(new CustomEvent('open-service', { detail: i }))}>
                  {s.short}
                </a>
              ))}
            </nav>
            <div className="hero-ctas">
              <BookButton />
              <a className="btn btn-ghost" href="#free-report">Free ad report</a>
            </div>
          </div>
          <div className="hero-card win win-dark" data-file="highlight.roas" aria-hidden="true">
            <p className="hero-card-label">Client campaign highlight</p>
            <p className="hero-card-value"><CountUp value="70×" /></p>
            <p className="hero-card-sub">return on ad spend</p>
            <div className="hero-card-row">
              <div><strong>257</strong><span>calls in one month</span></div>
              <div><strong>$10K+</strong><span>sales from one campaign</span></div>
            </div>
          </div>
        </section>
        <a className="hero-scroll" href="#services">See what we do</a>
        </div>

        <section className="logos" aria-label="Clients we work with">
          <p className="logos-title">Trusted by growing brands</p>
          <div className="logos-viewport">
            <ul className="logos-row">
              {clients.map((c) => (
                <li key={c.name}>
                  <img src={c.src} alt={c.name} className="client-logo" style={{ '--s': (1 / Math.sqrt(c.ratio)).toFixed(3) }} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" className="section grid-bg">
          <div className="container">
            <p className="eyebrow">Services</p>
            <h2>Everything you need to get found and get booked</h2>
            <Services />
          </div>
        </section>

        <Industries />

        <section id="results" className="section container">
          <p className="eyebrow">Results</p>
          <h2>Numbers from real client campaigns</h2>
          <div className="stats">
            {stats.map((s, i) => (
              <div className="stat win" data-file={`result_0${i + 1}`} key={s.label}>
                <p className="stat-value"><CountUp value={s.value} /></p>
                <p className="stat-label">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="footnote">Real results from client campaigns.</p>

          <h3 className="proof-title">Straight from the ad dashboards</h3>
          <div className="proof">
            {proof.map((p) => (
              <figure className="proof-item" key={p.caption}>
                <div className="proof-frame">
                  <div className="proof-bar" aria-hidden="true"><i /><i /><i /></div>
                  <img src={p.src} alt={`Ads Manager screenshot: ${p.caption}`} loading="lazy" />
                </div>
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>

          <Cases />
        </section>

        <section id="process" className="section container grid-bg">
          <p className="eyebrow">Process</p>
          <h2>How we work</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li className="step" key={s.title}>
                <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section band">
          <div className="container">
            <p className="eyebrow eyebrow-light">Performance-driven marketing</p>
            <h2>We don't post for the sake of posting</h2>
            <p className="lead lead-light">
              Every campaign is built around results you can see in numbers. We track each step,
              from the first ad to the call, booking or sale, so you know what your money brought in.
            </p>
            <ol className="funnel" aria-label="How we track a lead">
              {funnel.map((f, i) => (
                <li key={f.label}>
                  <span className="funnel-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  {f.label}
                </li>
              ))}
            </ol>
            <div className="cards cards-4">
              {principles.map((p) => (
                <article className="card card-dark win win-dark" data-file={slug(p.title)} key={p.title}>
                  <Icon name={p.icon} />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="fit" className="section container grid-bg">
          <p className="eyebrow">Are we a fit?</p>
          <h2>We're not for everyone</h2>
          <p className="lead">
            If you're happy where you are, we're not a fit. If you want to grow and see marketing
            as a smart investment, not a cost, we're built for you.
          </p>
          <div className="compare">
            <div className="compare-col compare-without win" data-file="without_ix-media">
              <h3>Without IX Media</h3>
              <ul>
                {without.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <div className="compare-col compare-with win win-dark" data-file="with_ix-media">
              <h3>With IX Media</h3>
              <ul>
                {withUs.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <BookButton>I'm ready to grow</BookButton>
            </div>
          </div>
        </section>

        <FreeReport />

        <Faq />

        <section id="book" className="section container book">
          <p className="eyebrow">Book a call</p>
          <h2>Let's see if we're a fit</h2>
          <p className="lead">A free 15-minute call. No pitch deck, just an honest look at what ads could do for your business.</p>
          <div className="calendly-inline-widget" data-url={`${CALENDLY}?primary_color=2f46ad`} />
          <p className="book-fallback">
            Calendar not loading? <a href={CALENDLY} target="_blank" rel="noreferrer">Open it on Calendly</a>.
          </p>
        </section>

        <section id="contact" className="section section-tint">
          <div className="container contact">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Prefer to write?</h2>
              <p className="lead">Send us a message and we'll get back to you.</p>
            </div>
            <div className="contact-links">
              <a className="contact-link" href={`mailto:${EMAIL}`}>
                <span>Email</span>{EMAIL}
              </a>
              <a className="contact-link" href={INSTAGRAM} target="_blank" rel="noreferrer">
                <span>Instagram</span>@innovatex_media
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <img src="/logos/ixmedia-blue.svg" alt="IX Media" className="footer-logo" />
          <p>© {new Date().getFullYear()} IX Media. Marketing agency, est. 2025.</p>
          <div className="footer-links">
            <a href={`mailto:${EMAIL}`}>Email</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
      </footer>
    </>
  )
}
