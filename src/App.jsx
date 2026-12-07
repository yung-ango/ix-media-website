import { createContext, useContext, useEffect, useRef, useState } from 'react'

const CALENDLY = 'https://calendly.com/ixmedia-agency/15-minute-ads-call-with-ixmedia'
const EMAIL = 'angel@innovatex-media.com'
const PRIVACY_EMAIL = 'angel.peev18@gmail.com'
const INSTAGRAM = 'https://www.instagram.com/innovatex_media/'

// Language: 'en' or 'bg'. Texts are written as pairs, t('English', 'Български'); data uses [en, bg] arrays with t(...pair).
const Lang = createContext('en')
function useT() {
  const bg = useContext(Lang) === 'bg'
  return (en, bgText) => (bg ? bgText : en)
}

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
  { value: '70×', label: ['best return on ad spend', 'най-добра възвръщаемост на рекламния бюджет'] },
  { value: '3M+', label: ['ad impressions delivered', 'рекламни показвания'] },
  { value: '257', label: ['phone calls in a single month', 'телефонни обаждания за един месец'] },
  { value: '$10,000+', label: ['in sales from one campaign', 'продажби от една кампания'] },
  { value: '80,000+', label: ['clicks to client websites', 'клика към сайтовете на клиенти'] },
  { value: '€2.51', label: ['cost per sale on our best ad', 'цена на продажба при най-добрата ни реклама'] },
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
    title: ['Meta Ads', 'Meta Ads'], short: ['Meta Ads', 'Meta Ads'],
    text: ['Facebook and Instagram campaigns built to make the phone ring: tested offers, sharp creatives and budget moved to what works.', 'Кампании във Facebook и Instagram, създадени да карат телефона да звъни: тествани оферти, силни визии и бюджет, насочен към това, което работи.'],
    intro: ['From one offer to a campaign that brings calls and bookings.', 'От една оферта до кампания, която носи обаждания и резервации.'],
    steps: [
      [['Research', 'Your offer, your customers and the ads your competitors already run.'], ['Проучване', 'Вашата оферта, вашите клиенти и рекламите, които конкурентите ви вече пускат.']],
      [['Create', 'A few ad versions: different hooks, images and short videos.'], ['Създаване', 'Няколко версии на рекламата: различни куки, снимки и кратки видеа.']],
      [['Launch', 'Pixel checked, every link tagged, a test budget split across versions.'], ['Пускане', 'Проверен пиксел, маркиран всеки линк и тестов бюджет, разделен между версиите.']],
      [['Scale', 'Budget moves to the ads that bring calls. You get regular reports.'], ['Мащабиране', 'Бюджетът отива към рекламите, които носят обаждания. Получавате редовни отчети.']],
    ],
  },
  {
    icon: 'tiktok',
    title: ['TikTok Ads', 'TikTok Ads'], short: ['TikTok Ads', 'TikTok Ads'],
    text: ['Short-form video ads that stop the scroll and reach local customers your competitors are still ignoring.', 'Кратки видео реклами, които спират скролването и достигат до местни клиенти, които конкурентите ви още пропускат.'],
    intro: ['Short videos that feel native, with a hook in the first second.', 'Кратки видеа, които изглеждат естествено, с кука още в първата секунда.'],
    steps: [
      [['Hooks', 'We write the first lines that make people stop scrolling.'], ['Куки', 'Пишем първите изречения, които карат хората да спрат да скролват.']],
      [['Scripts', 'Short scripts and a shot list you can film on your phone.'], ['Сценарии', 'Кратки сценарии и списък с кадри, които да заснемете с телефона си.']],
      [['Edit & launch', 'Captions, cuts and sound, then a test across several hooks.'], ['Монтаж и пускане', 'Надписи, монтаж и звук, после тест с няколко различни куки.']],
      [['Scale', 'Keep the videos that bring customers, replace the rest.'], ['Мащабиране', 'Запазваме видеата, които носят клиенти, и сменяме останалите.']],
    ],
  },
  {
    icon: 'content',
    title: ['Social media & content', 'Социални мрежи и съдържание'], short: ['Social media', 'Социални мрежи'],
    text: ['Content that makes your business look like the obvious choice, so people trust you before they ever call.', 'Съдържание, което прави бизнеса ви очевидния избор, така че хората да ви имат доверие още преди да се обадят.'],
    intro: ["A feed that answers your customers' questions before they ask.", 'Профил, който отговаря на въпросите на клиентите ви, преди да ги зададат.'],
    steps: [
      [['Plan', 'Topics from the questions your customers really ask.'], ['План', 'Теми от въпросите, които клиентите ви наистина задават.']],
      [['Create', 'Posts, carousels and reels in your brand look.'], ['Създаване', 'Публикации, карусели и рийлс във визията на вашия бранд.']],
      [['Publish', 'A steady schedule, planned a month ahead.'], ['Публикуване', 'Постоянен график, планиран месец напред.']],
      [['Review', 'See which posts bring messages and do more of those.'], ['Анализ', 'Виждаме кои публикации носят съобщения и правим повече от тях.']],
    ],
  },
  {
    icon: 'email',
    title: ['Email marketing', 'Имейл маркетинг'], short: ['Email', 'Имейл'],
    text: ['Emails that bring past customers back and turn new leads into bookings, on autopilot.', 'Имейли, които връщат стари клиенти и превръщат новите запитвания в резервации, автоматично.'],
    intro: ['Emails that go out on their own, at the right moment.', 'Имейли, които тръгват сами, в точния момент.'],
    steps: [
      [['Set up', 'Your list and sign-up forms connected.'], ['Настройка', 'Свързваме списъка ви и формите за абонамент.']],
      [['Write', 'A welcome series and reminders in your voice.'], ['Текстове', 'Поредица за добре дошли и напомняния с вашия тон.']],
      [['Automate', 'Sent by what people do: sign up, book, go quiet.'], ['Автоматизация', 'Тръгват според това, което хората правят: абонират се, резервират, изчезват.']],
      [['Improve', 'Check opens and clicks, test subject lines.'], ['Подобряване', 'Следим отварянията и кликовете, тестваме заглавия.']],
    ],
  },
  {
    icon: 'web',
    title: ['Websites & sales funnels', 'Сайтове и фунии за продажби'], short: ['Websites', 'Сайтове'],
    text: ['Fast websites, landing pages and funnels optimized to turn visitors into booked appointments.', 'Бързи сайтове, лендинг страници и фунии, създадени да превръщат посетителите в записани часове.'],
    intro: ['One page, one offer, one button.', 'Една страница, една оферта, един бутон.'],
    steps: [
      [['Map', 'One goal for the page and what the visitor needs to see.'], ['Карта', 'Една цел за страницата и какво трябва да види посетителят.']],
      [['Design', 'Your brand, made for phones first.'], ['Дизайн', 'Вашият бранд, създаден първо за телефон.']],
      [['Build', 'Fast loading, with tracking on every button.'], ['Изработка', 'Бързо зареждане и проследяване на всеки бутон.']],
      [['Improve', 'Test headlines and offers to get more bookings.'], ['Подобряване', 'Тестваме заглавия и оферти за повече резервации.']],
    ],
  },
]

// Real Ads Manager crops: numbers only, no client/campaign names, dates or account info.
// Originals live in private/ (never deployed); regenerate crops from there.
const proof = [
  { src: '/proof/roas.png', caption: ['Up to 70× return on ad spend', 'До 70× възвръщаемост на рекламния бюджет'] },
  { src: '/proof/purchases.png', caption: ['Up to 13.4× ROAS on product campaigns', 'До 13.4× ROAS при продуктови кампании'] },
  { src: '/proof/traffic.png', caption: ['69,000+ link clicks at $0.17 each', '69 000+ клика по $0.17 всеки'] },
  { src: '/proof/ads.png', caption: ['136 sales from a single ad', '136 продажби от една реклама'] },
]

// What we'd do for each industry. Plans, not claimed results.
const industries = [
  { name: ['Clinics', 'Клиники'], pitch: ['Promote your most profitable procedures with offers that make people pick up the phone and book.', 'Рекламирайте най-печелившите си процедури с оферти, които карат хората да вдигнат телефона и да си запишат час.'] },
  { name: ['Dental', 'Дентални кабинети'], pitch: ['Fill your chairs with new patients: check-up, whitening and implant campaigns that land straight in your calendar.', 'Запълнете графика си с нови пациенти: кампании за прегледи, избелване и импланти, които водят директно до записани часове.'] },
  { name: ['Med Spa', 'Естетични центрове'], pitch: ['Turn scrollers into clients with before-and-after content and limited-time treatment offers.', 'Превърнете скролващите в клиенти със съдържание „преди и след“ и оферти за процедури с ограничен срок.'] },
  { name: ['Real Estate', 'Недвижими имоти'], pitch: ['Reach buyers and sellers in your area and get qualified viewing requests, not random clicks.', 'Достигнете до купувачи и продавачи във вашия район и получавайте реални запитвания за огледи, а не случайни кликове.'] },
  { name: ['HVAC', 'Климатици и отопление'], pitch: ['Be the first call when the heating breaks or the summer heat hits, with seasonal campaigns ready to go.', 'Бъдете първото обаждане, когато парното се развали или дойдат летните жеги, със сезонни кампании, готови предварително.'] },
  { name: ['Plumbing', 'ВиК услуги'], pitch: ['Show up for urgent jobs nearby and make calling you the easiest thing to do.', 'Появявайте се при спешни поръчки наблизо и направете обаждането до вас най-лесното решение.'] },
  { name: ['Electrical', 'Електро услуги'], pitch: ['Win more installs and repairs with local ads that build trust before the first call.', 'Печелете повече монтажи и ремонти с местни реклами, които изграждат доверие още преди първото обаждане.'] },
  { name: ['Roofing', 'Покриви'], pitch: ['Generate inspection and quote requests from homeowners in your service area.', 'Получавайте запитвания за оглед и оферта от собственици на имоти във вашия район.'] },
  { name: ['Landscaping', 'Озеленяване'], pitch: ['Fill your season early with garden makeover offers and recurring maintenance clients.', 'Запълнете сезона си рано с оферти за обновяване на градини и клиенти за редовна поддръжка.'] },
  { name: ['Cleaning', 'Почистване'], pitch: ['Get steady home and office cleaning bookings and turn one-off jobs into regulars.', 'Получавайте постоянни поръчки за почистване на домове и офиси и превръщайте еднократните клиенти в редовни.'] },
  { name: ['Auto Repair', 'Автосервизи'], pitch: ['Bring cars into your workshop with service offers and reminders that drivers act on.', 'Докарайте повече коли в сервиза с оферти и напомняния, на които шофьорите реагират.'] },
  { name: ['Fitness', 'Фитнес'], pitch: ['Sell memberships and trial sessions with challenges and offers that get people through the door.', 'Продавайте карти и пробни тренировки с предизвикателства и оферти, които водят хората до залата.'] },
  { name: ['Restaurants', 'Ресторанти'], pitch: ['Fill tables on quiet nights with local ads, content people share and offers that bring guests back.', 'Пълнете масите в тихите вечери с местни реклами, съдържание, което хората споделят, и оферти, които връщат гостите.'] },
  { more: true, name: ['And more', 'И още'], pitch: ["Don't see your industry? Book a call, we can most likely help.", 'Не виждате своя бранш? Запишете консултация, най-вероятно можем да помогнем.'] },
]

const steps = [
  { title: ['Discovery call', 'Опознавателен разговор'], text: ['15 minutes. We learn your business, goals and numbers, and tell you honestly if we can help.', '15 минути. Научаваме за бизнеса, целите и числата ви и ви казваме честно дали можем да помогнем.'] },
  { title: ['Strategy & plan', 'Стратегия и план'], text: ['A clear plan: channels, offers, budget and the results we aim for.', 'Ясен план: канали, оферти, бюджет и резултатите, към които се стремим.'] },
  { title: ['Build & launch', 'Изработка и пускане'], text: ['We create the ads, content and pages, set up tracking and go live.', 'Създаваме рекламите, съдържанието и страниците, настройваме проследяването и стартираме.'] },
  { title: ['Optimize & report', 'Оптимизация и отчети'], text: ['Weekly improvements and a monthly report showing exactly what your money brought in.', 'Подобрения всяка седмица и месечен отчет, който показва точно какво ви донесоха парите.'] },
]

// Only promise what is actually set up for clients today (UTMs, pixel check, reports).
// Add "live dashboard" / Conversions API here once they are really offered.
const principles = [
  { icon: 'target', title: ['One goal per campaign', 'Една цел на кампания'], text: ['Calls, bookings or sales. Never likes or followers for their own sake.', 'Обаждания, резервации или продажби. Никога харесвания или последователи сами по себе си.'] },
  { icon: 'link', title: ['Every ad link tagged', 'Всеки линк е маркиран'], text: ['UTM tracking on every ad, so we know exactly which one brought each visitor.', 'UTM проследяване на всяка реклама, за да знаем точно коя е довела всеки посетител.'] },
  { icon: 'shield', title: ['Tracking checked first', 'Първо проверяваме проследяването'], text: ["Before we spend a cent, we make sure your pixel records leads and sales correctly, and fix it if it doesn't.", 'Преди да похарчим и цент, проверяваме дали пикселът ви записва правилно запитванията и продажбите, и го оправяме, ако не е.'] },
  { icon: 'chart', title: ['Reports in plain language', 'Отчети на разбираем език'], text: ['Spend, leads, cost per lead and what we change next. No jargon, no hiding.', 'Разход, запитвания, цена на запитване и какво променяме след това. Без жаргон, без криене.'] },
]

const funnel = [['Ad', 'Реклама'], ['Click', 'Клик'], ['Call or booking', 'Обаждане или резервация'], ['Sale', 'Продажба']]

const without = [
  ['Boosting posts and hoping something sticks', 'Бустване на публикации с надеждата нещо да проработи'],
  ['Ad budget gone, with no idea what it brought in', 'Похарчен бюджет без идея какво е донесъл'],
  ['A quiet phone in the slow months', 'Тих телефон в слабите месеци'],
  ['Content that gets likes, not customers', 'Съдържание, което носи харесвания, а не клиенти'],
  ['Website visitors leaving without booking', 'Посетители, които напускат сайта, без да си запишат час'],
]

const withUs = [
  ['A clear strategy built around your most profitable services', 'Ясна стратегия около най-печелившите ви услуги'],
  ['Every euro tracked to calls, bookings and sales', 'Всяко евро, проследено до обаждания, резервации и продажби'],
  ['A plan to keep new leads coming, even off-season', 'План за постоянен поток от запитвания, дори извън сезона'],
  ['Content that builds trust before the first call', 'Съдържание, което изгражда доверие още преди първото обаждане'],
  ['A funnel that turns visitors into booked clients', 'Фуния, която превръща посетителите в записани клиенти'],
]

// Free ad report questions. One per screen; tapping an answer moves on.
// `other: true` opens a text box so they can type their own answer.
// The email we receive always uses the English labels (index 0).
const other = { icon: 'pen', label: ['Something else', 'Друго'], other: true }
const reportQuestions = [
  {
    id: 'business', title: ["What's your business?", 'С какво се занимавате?'],
    options: [
      { icon: 'clinic', label: ['Clinic or dental', 'Клиника или дентален кабинет'] }, { icon: 'sparkle', label: ['Beauty or med spa', 'Козметика или естетичен център'] },
      { icon: 'home', label: ['Home services', 'Услуги за дома'] }, { icon: 'bag', label: ['Online shop', 'Онлайн магазин'] },
      { icon: 'food', label: ['Restaurant or café', 'Ресторант или кафене'] }, { icon: 'dumbbell', label: ['Fitness', 'Фитнес'] },
      { icon: 'key', label: ['Real estate', 'Недвижими имоти'] }, other,
    ],
  },
  {
    id: 'problem', title: ["What's your biggest problem right now?", 'Кой е най-големият ви проблем в момента?'],
    options: [
      { icon: 'phone', label: ['Not enough calls or bookings', 'Малко обаждания или резервации'], tip: ['Send ad clicks to one page with one offer and a big "Call now" or "Book" button, not to your homepage. Fewer choices usually means more calls from the same budget.', 'Пращайте кликовете от рекламите към една страница с една оферта и голям бутон „Обадете се“ или „Запишете се“, а не към началната страница. По-малко избор обикновено означава повече обаждания от същия бюджет.'] },
      { icon: 'coin', label: ['Ads cost too much', 'Рекламите струват твърде много'], tip: ['Check your ad frequency in Ads Manager. Above about 3, the same people keep seeing the same ad. Fresh creatives and a wider audience usually bring the cost down.', 'Проверете честотата (frequency) в Ads Manager. Над около 3 едни и същи хора виждат една и съща реклама отново и отново. Нови визии и по-широка аудитория обикновено свалят цената.'] },
      { icon: 'question', label: ["I don't know what's working", 'Не знам кое работи'], tip: ['Put UTM tags on every ad link and make sure your pixel records leads and sales. Without both, every budget decision is a guess.', 'Сложете UTM тагове на всеки линк в рекламите и проверете дали пикселът ви записва запитванията и продажбите. Без двете всяко решение за бюджета е налучкване.'] },
      { icon: 'clock', label: ['No time for social media', 'Нямам време за социални мрежи'], tip: ['Two or three posts a week that answer real customer questions build more trust than daily filler. Batch them in one afternoon a month.', 'Две-три публикации седмично, които отговарят на реални въпроси на клиенти, изграждат повече доверие от ежедневни празни постове. Подгответе ги наведнъж в един следобед на месец.'] },
      { icon: 'alert', label: ['An agency let me down', 'Агенция ме разочарова'], tip: ["Ask any agency for your cost per lead or cost per sale, not reach or likes. If they can't give you that number, that's the problem.", 'Питайте всяка агенция за цената на запитване или на продажба, а не за обхват или харесвания. Ако не могат да ви дадат това число, проблемът е там.'] },
      other,
    ],
  },
  {
    id: 'ads', title: ['Are you running ads right now?', 'Пускате ли реклами в момента?'],
    options: [
      { icon: 'meta', label: ['Yes, Meta (Facebook/Instagram)', 'Да, Meta (Facebook/Instagram)'], running: true }, { icon: 'tiktok', label: ['Yes, TikTok', 'Да, TikTok'], running: true },
      { icon: 'search', label: ['Yes, Google', 'Да, Google'], running: true }, { icon: 'none', label: ['Not yet', 'Все още не'] },
      other,
    ],
  },
  // Only shown to people who run ads. The file is emailed to us with the form, never stored.
  { id: 'proof', title: ['Show us your numbers', 'Покажете ни числата си'], upload: true },
  {
    id: 'budget', title: ["What's your monthly ad budget?", 'Какъв е месечният ви рекламен бюджет?'],
    options: [
      { icon: 'bars1', label: ['Under €300', 'Под €300'] }, { icon: 'bars2', label: ['€300 – €1,000', '€300 – €1000'] },
      { icon: 'bars3', label: ['€1,000 – €3,000', '€1000 – €3000'] }, { icon: 'bars4', label: ['€3,000+', '€3000+'] }, { icon: 'question', label: ['Not sure yet', 'Още не знам'] },
      other,
    ],
  },
]

// Anonymous client stories. Real numbers only; keep client names out.
const cases = [
  {
    who: ["Kids' products online shop", 'Онлайн магазин за детски стоки'],
    problem: ['A new online shop that needed sales, not just visitors.', 'Нов онлайн магазин, който имаше нужда от продажби, а не просто от посетители.'],
    did: ['A first sales campaign to find the products and audiences that sell, then a Black Friday campaign with the budget moved to the winners.', 'Първа кампания за продажби, за да открием продуктите и аудиториите, които продават, а после кампания за Black Friday с бюджет, насочен към най-успешните.'],
    result: ['249 sales in 30 days', '249 продажби за 30 дни'], detail: ['€790 in ads → €4,912 in sales (6.2× ROAS)', '€790 за реклама → €4912 продажби (6.2× ROAS)'],
  },
  {
    who: ['Local service business', 'Местен бизнес за услуги'],
    problem: ['Quiet phone, and ads that brought clicks instead of calls.', 'Тих телефон и реклами, които носеха кликове вместо обаждания.'],
    did: ['One goal per campaign (phone calls), a clear offer and every link tracked, so budget went only to the ads that made the phone ring.', 'Една цел на кампания (телефонни обаждания), ясна оферта и проследен всеки линк, така че бюджетът отиваше само към рекламите, които караха телефона да звъни.'],
    result: ['257 calls in one month', '257 обаждания за един месец'], detail: ['Tracked from ad to call', 'Проследени от рекламата до обаждането'],
  },
  {
    who: ['E-commerce brand', 'Онлайн бранд'],
    problem: ['Spending on ads without knowing which ones paid off.', 'Пари за реклами без да се знае кои се изплащат.'],
    did: ['Fixed the pixel first, then tested offers and creatives and scaled only the ads that brought sales.', 'Първо оправихме пиксела, после тествахме оферти и визии и мащабирахме само рекламите, които носеха продажби.'],
    result: ['$10,000+ in sales', '$10 000+ продажби'], detail: ['From a single campaign', 'От една кампания'],
  },
]

const faqs = [
  { q: ['How much does it cost?', 'Колко струва?'], a: ['It depends on which channels we run and how much we manage. After the free call you get a fixed monthly price, with no hidden fees. Your ad budget is separate and paid straight to Meta, TikTok or Google.', 'Зависи от каналите, които управляваме, и от обема работа. След безплатната консултация получавате фиксирана месечна цена без скрити такси. Рекламният бюджет е отделно и се плаща директно на Meta, TikTok или Google.'] },
  { q: ['Who owns the ad account?', 'Чий е рекламният акаунт?'], a: ['You do. Ads run from your own account and you pay the platforms directly, so you always see every euro and keep everything if we stop working together.', 'Ваш. Рекламите вървят от вашия акаунт и плащате директно на платформите, така че винаги виждате всяко евро и запазвате всичко, ако спрем да работим заедно.'] },
  { q: ['How fast will I see results?', 'Кога ще видя резултати?'], a: ['You see the first numbers in the first week or two. Most campaigns need 30 to 60 days of testing to find what works best, and then we scale what works.', 'Първите числа виждате през първите една-две седмици. Повечето кампании имат нужда от 30 до 60 дни тестове, за да открием кое работи най-добре, и след това мащабираме него.'] },
  { q: ["What's in the free ad report?", 'Какво включва безплатният анализ?'], a: ["If you already run ads, we look inside your ad account (view access only) and show what's wasting money and what to fix first. If you don't, we review your website, your social profiles and what your competitors are running, and give you 3 quick wins.", 'Ако вече пускате реклами, разглеждаме рекламния ви акаунт (само с достъп за преглед) и ви показваме какво хаби пари и какво да оправите първо. Ако не пускате, преглеждаме сайта ви, профилите ви в социалните мрежи и рекламите на конкурентите ви и ви даваме 3 бързи подобрения.'] },
  { q: ['Do you only work with businesses in Bulgaria?', 'Работите ли само с бизнеси в България?'], a: ['No. We work with service businesses and online shops wherever their customers are.', 'Не. Работим с бизнеси за услуги и онлайн магазини, където и да са клиентите им.'] },
  { q: ['What do you need from me?', 'Какво ви трябва от мен?'], a: ['A 15-minute call, access to your ad account and a few photos or videos of your work. We handle the rest and keep you updated in plain language.', '15-минутен разговор, достъп до рекламния ви акаунт и няколко снимки или видеа на работата ви. За останалото се грижим ние и ви държим в течение на разбираем език.'] },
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

function BookButton({ children }) {
  const t = useT()
  // Clicking any booking button counts as asking for the calendar, so it loads straight away.
  return (
    <a className="btn btn-primary" href="#book" onClick={() => window.dispatchEvent(new Event('open-calendar'))}>
      {children ?? t('Book a free call', 'Безплатна консултация')}
    </a>
  )
}

// Calendly sets its own cookies, so its calendar loads only after the visitor asks for it.
function BookingCalendar() {
  const t = useT()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('open-calendar', onOpen)
    return () => window.removeEventListener('open-calendar', onOpen)
  }, [])
  // Calendly's script scans for inline widgets when it loads, so load it after the div is rendered.
  useEffect(() => {
    if (!open) return
    const s = document.createElement('script')
    s.src = 'https://assets.calendly.com/assets/external/widget.js'
    s.async = true
    document.body.appendChild(s)
    return () => s.remove()
  }, [open])
  if (open) return <div className="calendly-inline-widget" data-url={`${CALENDLY}?primary_color=2f46ad`} />
  return (
    <div className="calendar-gate">
      <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>{t('Show available times', 'Покажи свободните часове')}</button>
    </div>
  )
}

// Service previews: a mock that builds itself piece by piece (--i = build order) next to the launch steps.
// Mock-ups only: "Your business", no client names, no results.
const bit = (i) => ({ 'data-b': '', style: { '--i': i } })
const Chips = ({ at, items, from }) => (
  <div className="svc-chips" style={at}>{items.map((x, i) => <span className="svc-chip" key={x} {...bit(from + i)}>{x}</span>)}</div>
)
const mocks = (t) => ({
  meta: (
    <>
      <div className="svc-phone" {...bit(0)}>
        <div className="svc-ad-head" {...bit(1)}><i /><div><b>{t('Your business', 'Вашият бизнес')}</b><small>{t('Sponsored', 'Спонсорирано')}</small></div></div>
        <p className="svc-ad-copy" {...bit(2)}>{t('Booked out next week? Grab one of 10 spots for a free first visit.', 'Графикът се пълни? Вземете едно от 10 места за безплатно първо посещение.')}</p>
        <div className="svc-ad-img" {...bit(3)}><div><strong>{t('Your first visit is on us', 'Първото посещение е от нас')}</strong><em>{t('Only 10 spots this month', 'Само 10 места този месец')}</em></div></div>
        <div className="svc-ad-cta" {...bit(4)}><small>yourbusiness.com</small><span>{t('Book now', 'Запиши се')}</span></div>
      </div>
      <Chips at={{ left: '4%', top: '68%' }} items={[t('Hook: free first visit', 'Кука: безплатно първо посещение'), t('Audience: 5 km radius', 'Аудитория: 5 км радиус')]} from={5} />
      <Chips at={{ right: '4%', top: '10%' }} items={[t('3 versions in test', '3 версии в тест'), t('Goal: phone calls', 'Цел: обаждания')]} from={7} />
    </>
  ),
  tiktok: (
    <>
      <div className="svc-tt" {...bit(0)}>
        <p className="svc-tt-hook" {...bit(1)}>{t(<>3 things your <mark>dentist</mark> won't tell you</>, <>3 неща, които <mark>зъболекарят</mark> няма да ви каже</>)}</p>
        <div className="svc-tt-rail" {...bit(2)}><i /><i /><i /></div>
        <p className="svc-tt-cap" {...bit(3)}>@yourbusiness · {t('Free check-up this month', 'Безплатен преглед този месец')}</p>
        <div className="svc-tt-btn" {...bit(4)}>{t('Book now', 'Запиши се')}</div>
        <i className="svc-tt-bar" />
      </div>
      <Chips at={{ left: '4%', top: '52%' }} items={[t('Hook in 1 second', 'Кука за 1 секунда'), t('Captions on', 'С надписи')]} from={5} />
      <Chips at={{ right: '4%', bottom: '18%' }} items={[t('4 hooks tested', '4 тествани куки')]} from={7} />
    </>
  ),
  content: (
    <div className="svc-ig" {...bit(0)}>
      <div className="svc-ig-top" {...bit(1)}><i /><div><b>yourbusiness</b><small>{t('Your city · Book via link', 'Вашият град · Записване от линка')}</small></div></div>
      <div className="svc-ig-grid">
        {t(
          ['How it works', 'Before / after', 'FAQ', 'Meet the team', 'Prices explained', 'Reviews', 'Offer', 'Tips', 'Behind the scenes'],
          ['Как работи', 'Преди / след', 'Въпроси', 'Екипът', 'Цените', 'Отзиви', 'Оферта', 'Съвети', 'Зад кадър'],
        ).map((x, i) => (
          <span key={x} className={`c${(i % 4) + 1}`} {...bit(i + 2)}>{x}</span>
        ))}
      </div>
    </div>
  ),
  email: (
    <div className="svc-mail" {...bit(0)}>
      {t(
        [
          ["Welcome! Here's your 10% off", "Thanks for joining, here's how to book…", 'Day 0'],
          ['3 things to know before your visit', 'Most people ask us about…', 'Day 2'],
          ['Your spot is still free', 'Book in 30 seconds…', 'Day 5'],
          ['We miss you', "It's been 3 months, time for…", 'Day 90'],
        ],
        [
          ['Добре дошли! Ето 10% отстъпка', 'Благодарим, че се абонирахте, ето как да резервирате…', 'Ден 0'],
          ['3 неща преди посещението ви', 'Повечето хора ни питат за…', 'Ден 2'],
          ['Мястото ви още е свободно', 'Запишете се за 30 секунди…', 'Ден 5'],
          ['Липсвате ни', 'Минаха 3 месеца, време е за…', 'Ден 90'],
        ],
      ).map(([title, d, day], i) => (
        <div className="svc-mail-row" key={title} {...bit(i + 1)}><i /><div><b>{title}</b><small>{d}</small></div><em>{day}</em></div>
      ))}
      <div className="svc-flow" {...bit(5)}>
        <span>{t('sign up', 'абонамент')}</span>→<span>{t('welcome', 'добре дошли')}</span>→<span>{t('booked?', 'записан?')}</span>→<span>{t('reminder', 'напомняне')}</span>
      </div>
    </div>
  ),
  web: (
    <>
      <div className="svc-lp" {...bit(0)}>
        <div className="svc-lp-bar" {...bit(1)}><i /><i /><i /></div>
        <div className="svc-lp-hero" {...bit(2)}>
          <strong>{t('Get your free first visit', 'Безплатно първо посещение')}</strong>
          <small>{t('Your city · Open 7 days', 'Вашият град · Отворено 7 дни')}</small>
          <span {...bit(3)}>{t('Call now', 'Обадете се')}</span>
        </div>
        <div className="svc-lp-rows" {...bit(4)}><i /><i /><i /></div>
        <div className="svc-lp-tags" {...bit(5)}><span>{t('Phone first', 'Първо за телефон')}</span><span>{t('Fast', 'Бърз')}</span><span>{t('Tracked', 'Проследен')}</span></div>
      </div>
      <Chips at={{ right: '4%', bottom: '12%' }} items={[t('1 offer', '1 оферта'), t('1 button', '1 бутон')]} from={6} />
    </>
  ),
})

function ServicePreview({ s }) {
  const t = useT()
  return (
    <div className="win svc-preview" data-file={`preview_${slug(s.title[0])}`}>
      <div>
        <div className="svc-stage" aria-hidden="true"><span className="svc-label">{t('building preview…', 'изграждаме прегледа…')}</span>{mocks(t)[s.icon]}</div>
        <p className="svc-note">{t('Example mock-up, not a real client', 'Примерен макет, не е реален клиент')}</p>
      </div>
      <div>
        <h3>{t(`How we launch ${s.title[0]}`, `Как пускаме ${s.title[1]}`)}</h3>
        <p className="svc-intro">{t(...s.intro)}</p>
        <ol className="svc-steps">{s.steps.map((pair) => { const [step, d] = t(...pair); return <li key={pair[0][0]}><b>{step}</b><span>{d}</span></li> })}</ol>
        <div className="svc-cta"><BookButton /><a className="btn btn-ghost" href="#free-report">{t('Free ad report', 'Безплатен анализ')}</a></div>
      </div>
    </div>
  )
}

function Services() {
  const t = useT()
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
          data-file={`0${i + 1}_${slug(s.title[0])}`}
          style={{ order: i * 2 }}
          key={s.icon}
        >
          <Icon name={s.icon} />
          <h3>{t(...s.title)}</h3>
          <p>{t(...s.text)}</p>
          <button type="button" className="service-more" aria-expanded={open === i} aria-controls="service-preview" onClick={() => toggle(i)}>
            {t('See how we launch it', 'Вижте как го пускаме')}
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
  const t = useT()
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
      <p className="eyebrow">{t('Who we work with', 'С кого работим')}</p>
      <h2>{t('Built for businesses that live from calls and bookings', 'За бизнеси, които живеят от обаждания и резервации')}</h2>
      <p className="lead">{t('Choose your industry to see how we would approach it.', 'Изберете своя бранш, за да видите как бихме подходили.')}</p>
      <div className="industries">
        <div className="industry-grid" role="group" aria-label={t('Industries', 'Браншове')}>
          {industries.map((i) => (
            <button
              type="button"
              key={i.name[0]}
              className={i.more ? 'industry industry-more' : 'industry'}
              aria-pressed={active === i}
              onClick={() => { picked.current = true; setActive(i) }}
            >
              {t(...i.name)}
            </button>
          ))}
        </div>
        {/* key remounts the panel so the fade-in replays on every pick */}
        <div className="industry-panel win" data-file={`industry_${active.more ? 'your-industry' : slug(active.name[0])}`} key={active.name[0]} ref={panel} aria-live="polite">
          <h3>{active.more ? t('Your industry', 'Вашият бранш') : t(...active.name)}</h3>
          <p>{t(...active.pitch)}</p>
          <BookButton />
        </div>
      </div>
    </section>
  )
}

// Preview only: first rows of a CSV, quoted cells, comma / semicolon / tab separated.
const readCsv = (lines) => lines.slice(0, 4).map((l) => l.split(/[,;\t](?=(?:[^"]*"[^"]*")*[^"]*$)/).slice(0, 5).map((c) => c.replace(/^"|"$/g, '').trim()))
const csvColumns = [[['Spend', 'Разход'], /spent|spend|cost(?! per)/i], [['Results', 'Резултати'], /result|conversion|purchase|lead/i], [['Cost per result', 'Цена на резултат'], /cost per|cpa|cpl/i], [['ROAS', 'ROAS'], /roas|return on ad/i]]

function FreeReport() {
  const t = useT()
  const lang = useContext(Lang)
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
    if (!/\.(png|jpe?g|webp|csv)$/i.test(f.name)) return setFileError(t('Please add a PNG or JPG screenshot, or a CSV file.', 'Моля, добавете PNG или JPG снимка или CSV файл.'))
    if (f.size > 10e6) return setFileError(t('That file is over 10 MB. Try a smaller screenshot.', 'Файлът е над 10 MB. Опитайте с по-малка снимка.'))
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
    ? t(['Your ad account (view access only)', 'Where budget is wasted', 'Creatives and audiences', 'Tracking: pixel and links'], ['Рекламният ви акаунт (само преглед)', 'Къде се хаби бюджет', 'Визии и аудитории', 'Проследяване: пиксел и линкове'])
    : t(['Your website and booking path', 'Your social profiles', "What your competitors' ads say", '3 quick wins to start with'], ['Сайтът ви и пътят до резервация', 'Профилите ви в социалните мрежи', 'Какво казват рекламите на конкурентите ви', '3 бързи подобрения за начало'])
  const docRows = [['business', t('business', 'бизнес')], ['problem', t('main problem', 'основен проблем')], ['ads', t('running ads', 'реклами')], ['budget', t('budget', 'бюджет')]]
  const answerText = (a) => a.text ?? t(...a.label)
  return (
    <section id="free-report" className="section">
      <div className="container report">
        <div className="report-intro">
          <p className="eyebrow">{t('Free ad report', 'Безплатен анализ')}</p>
          <h2>{t("Find out what's holding your ads back", 'Разберете какво спира рекламите ви')}</h2>
          <p className="lead">{t('Answer a few quick questions. Within 48 hours you get a free report with what to fix first, from real ad experts.', 'Отговорете на няколко бързи въпроса. До 48 часа получавате безплатен анализ какво да оправите първо, от реални специалисти по реклама.')}</p>
        </div>

        <div className="report-doc win win-dark" data-file="your_ad_report.pdf">
          <h3>{t('Your ad report', 'Вашият анализ')}</h3>
          <p className="report-doc-sub">{t('Prepared by IX Media · free, no obligation', 'Изготвен от IX Media · безплатно, без ангажимент')}</p>
          {docRows.map(([id, label]) => {
            const v = answers[id] && answerText(answers[id])
            return (
              <div className="report-doc-row" key={id}>
                <span>{label}</span>
                <b className={v ? 'fill' : 'empty'} key={v ?? ''}>{v ?? t('waiting…', 'очаква се…')}</b>
              </div>
            )
          })}
          <ul className="report-doc-checks">
            {checks ? checks.map((c) => <li key={c}>{c}</li>) : <li>{t("We'll list what we check once you answer.", 'Ще изброим какво проверяваме, след като отговорите.')}</li>}
          </ul>
          {answers.problem?.tip && (
            <div className="report-doc-tip">
              <strong>{t('Quick win you can do today', 'Бързо подобрение, което можете да направите днес')}</strong>
              <p>{t(...answers.problem.tip)}</p>
            </div>
          )}
          <div className="report-doc-eta"><span>{status === 'done' ? t('report on its way', 'анализът е на път') : t('report ready', 'готовност')}</span><span>{pct}%</span></div>
          <div className="report-doc-meter" aria-hidden="true"><i style={{ width: `${pct}%` }} /></div>
        </div>

        <div className="report-card win" data-file="free-ad-report">
          {status === 'done' ? (
            <div className="report-done">
              <h3 ref={heading} tabIndex={-1}>{t('Thanks! Your report is on its way', 'Благодарим! Анализът ви е на път')}</h3>
              <p>
                {t("We'll send it within 48 hours.", 'Ще го изпратим до 48 часа.')}{' '}
                {running
                  ? t("We'll ask for view-only access to your ad account so we can look inside.", 'Ще поискаме достъп само за преглед до рекламния ви акаунт, за да погледнем вътре.')
                  : t("We'll start with your website, social profiles and competitors' ads.", 'Ще започнем със сайта ви, профилите в социалните мрежи и рекламите на конкурентите.')}
              </p>
              <BookButton>{t("Can't wait? Book a free call", 'Не искате да чакате? Запишете безплатна консултация')}</BookButton>
            </div>
          ) : (
            <>
              <div className="report-progress" aria-hidden="true"><i style={{ width: `${(step / total) * 100}%` }} /></div>
              <p className="report-step">{t(`Question ${step + 1} of ${total}`, `Въпрос ${step + 1} от ${total}`)}</p>
              {q?.upload ? (
                <fieldset className="report-q" key={q.id}>
                  <legend><h3 ref={heading} tabIndex={-1}>{t(...q.title)}</h3></legend>
                  <p className="report-sub">{t('A screenshot from Ads Manager works best. A CSV export works too.', 'Най-добре е екранна снимка от Ads Manager. CSV експорт също става.')}</p>
                  <label
                    className="report-drop"
                    onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('over') }}
                    onDragLeave={(e) => e.currentTarget.classList.remove('over')}
                    onDrop={(e) => { e.preventDefault(); e.currentTarget.classList.remove('over'); pickFile(e.dataTransfer.files[0]) }}
                  >
                    <b>{file ? t('Choose a different file', 'Изберете друг файл') : t('Add a screenshot or CSV', 'Добавете снимка или CSV')}</b>
                    <span>{t('PNG, JPG or CSV, up to 10 MB', 'PNG, JPG или CSV, до 10 MB')}</span>
                    <input type="file" accept="image/png,image/jpeg,image/webp,.csv,text/csv" onChange={(e) => { pickFile(e.target.files[0]); e.target.value = '' }} />
                  </label>
                  {fileError && <p className="report-error" role="alert">{fileError}</p>}
                  {peek && (
                    <div className="report-peek">
                      <div className="report-peek-bar">
                        <span>{file.name}</span>
                        <small>{peek.rows ? t(`${peek.count} rows`, `${peek.count} реда`) : `${Math.ceil(file.size / 1e3)} KB`}</small>
                        <button type="button" onClick={removeFile} aria-label={t('Remove file', 'Премахни файла')}>×</button>
                      </div>
                      {peek.img ? (
                        <img src={peek.img} alt={t('Your uploaded screenshot', 'Качената от вас снимка')} />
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
                            {csvColumns.map(([k, re]) => re.test(header) ? <em key={k[0]}>✓ {t(...k)}</em> : <em key={k[0]} className="miss">{t(`No ${k[0]} column`, `Няма колона „${k[1]}“`)}</em>)}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  <div className="report-actions">
                    <button type="button" className="btn btn-primary" disabled={!file} onClick={() => setStep(step + 1)}>{t('Next →', 'Напред →')}</button>
                    <button type="button" className="report-skip" onClick={() => { removeFile(); setStep(step + 1) }}>{t("Skip, I'll show you on the call", 'Пропусни, ще ви покажа на разговора')}</button>
                  </div>
                </fieldset>
              ) : q ? (
                <fieldset className="report-q" key={q.id}>
                  <legend><h3 ref={heading} tabIndex={-1}>{t(...q.title)}</h3></legend>
                  <div className="report-options">
                    {q.options.map((o) => (
                      <button
                        type="button"
                        key={o.label[0]}
                        className="report-option"
                        aria-pressed={typing === q.id ? !!o.other : answers[q.id]?.label === o.label}
                        aria-expanded={o.other ? typing === q.id : undefined}
                        onClick={() => pick(q, o)}
                      >
                        <Icon name={o.icon} />{t(...o.label)}
                      </button>
                    ))}
                  </div>
                  {typing === q.id && (
                    <form className="report-other" onSubmit={(e) => saveOther(e, q, q.options.find((o) => o.other))}>
                      <label htmlFor={`other-${q.id}`}>{t('Tell us in your own words', 'Опишете със свои думи')}</label>
                      <div>
                        <input
                          id={`other-${q.id}`}
                          value={otherText}
                          onChange={(e) => setOtherText(e.target.value)}
                          maxLength={200}
                          autoFocus
                          placeholder={t('Type your answer…', 'Напишете отговора си…')}
                        />
                        <button className="btn btn-primary" type="submit" disabled={!otherText.trim()}>{t('Next →', 'Напред →')}</button>
                      </div>
                    </form>
                  )}
                </fieldset>
              ) : (
                <form className="report-q report-form" action={`https://formsubmit.co/${EMAIL}`} method="POST" encType="multipart/form-data" onSubmit={submit}>
                  <h3 ref={heading} tabIndex={-1}>{t('Where should we send your report?', 'Къде да изпратим анализа?')}</h3>
                  <label>{t('Your name', 'Вашето име')}<input name="name" required autoComplete="name" /></label>
                  <label>{t('Email or phone', 'Имейл или телефон')}<input name="contact" required autoComplete="email" /></label>
                  <label>{t('Website or Instagram', 'Сайт или Instagram')} <span>{t('(optional)', '(по желание)')}</span><input name="link" placeholder={t('e.g. instagram.com/yourbusiness', 'напр. instagram.com/yourbusiness')} /></label>
                  <input type="hidden" name="_subject" value="Free ad report request" />
                  <input type="hidden" name="_next" value={nextUrl} />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />
                  {/* So we know which language to reply in */}
                  <input type="hidden" name="Language" value={lang === 'bg' ? 'Bulgarian' : 'English'} />
                  {reportQuestions.filter((x) => !x.upload).map((x) => (
                    <input type="hidden" key={x.id} name={x.title[0]} value={answers[x.id] ? answers[x.id].text ?? answers[x.id].label[0] : '-'} />
                  ))}
                  <input type="hidden" name="Past results" value={file ? `attached: ${file.name}` : running ? 'skipped' : '-'} />
                  <input type="file" name="attachment" ref={fileInput} hidden />
                  {/* Spam trap: hidden from people, bots fill it in */}
                  <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <p className="form-note">
                    {t('We use these details only to prepare and send your report. ', 'Използваме тези данни само за да изготвим и изпратим анализа ви. ')}
                    <a href="#privacy">{t('Privacy policy', 'Политика за поверителност')}</a>
                  </p>
                  <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? t('Sending…', 'Изпращане…') : t('Get my free report', 'Вземете безплатния анализ')}
                  </button>
                </form>
              )}
              {step > 0 && (
                <button type="button" className="report-back" onClick={() => { setTyping(null); setStep(step - 1) }}>{t('← Back', '← Назад')}</button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function Cases() {
  const t = useT()
  return (
    <>
      <h3 className="proof-title">{t('How we got there', 'Как го постигнахме')}</h3>
      <div className="cases">
        {cases.map((c, i) => (
          <article className="case win" data-file={`case_0${i + 1}`} key={c.who[0]}>
            <p className="case-who">{t(...c.who)}</p>
            <p className="case-result">{t(...c.result)}</p>
            <p className="case-detail">{t(...c.detail)}</p>
            <dl>
              <dt>{t('The problem', 'Проблемът')}</dt><dd>{t(...c.problem)}</dd>
              <dt>{t('What we did', 'Какво направихме')}</dt><dd>{t(...c.did)}</dd>
            </dl>
          </article>
        ))}
      </div>
    </>
  )
}

function Faq() {
  const t = useT()
  return (
    <section id="faq" className="section container grid-bg">
      <p className="eyebrow">{t('FAQ', 'Въпроси')}</p>
      <h2>{t('Questions we often get', 'Често задавани въпроси')}</h2>
      <div className="faq win" data-file="questions.faq">
        {faqs.map((f) => (
          <details key={f.q[0]}>
            <summary>{t(...f.q)}</summary>
            <p>{t(...f.a)}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

// Privacy policy as a dialog, opened by any link to #privacy (footer, report form).
function PrivacyPolicy() {
  const t = useT()
  const lang = useContext(Lang)
  const ref = useRef(null)
  useEffect(() => {
    const sync = () => {
      const d = ref.current
      if (window.location.hash === '#privacy' && !d.open) d.showModal()
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const onClose = () => {
    if (window.location.hash === '#privacy') window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }
  return (
    <dialog ref={ref} className="policy" onClose={onClose} aria-labelledby="policy-title">
      <button type="button" className="policy-close" onClick={() => ref.current.close()} aria-label={t('Close', 'Затвори')}>×</button>
      {lang === 'bg' ? (
        <div className="policy-body">
          <h2 id="policy-title">Политика за поверителност</h2>
          <p className="policy-date">Последна актуализация: 7 декември 2026 г.</p>
          <h3>Кои сме ние</h3>
          <p>IX Media е търговското име на „Иновейтекс Мидия“ ЕООД, ЕИК 207922207. Ние сме администратор на личните данни, описани тук.</p>
          <p>Въпроси за личните ви данни: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a></p>
          <h3>Какви данни събираме и защо</h3>
          <ul>
            <li><b>Формата за безплатен анализ:</b> име, имейл или телефон, сайт или Instagram (по желание), отговорите ви и файл, ако качите такъв. Използваме ги само за да изготвим и изпратим анализа и да се свържем с вас за него. Основание: стъпки по ваше искане преди евентуален договор (чл. 6, ал. 1, б. „б“ от GDPR).</li>
            <li><b>Имейли и съобщения:</b> за да ви отговорим (чл. 6, ал. 1, б. „б“ или законен интерес, б. „е“).</li>
            <li><b>Записване на консултация:</b> календарът се зарежда от Calendly едва когато го отворите. Calendly обработва данните, които въведете, и използва свои бисквитки според своята политика за поверителност.</li>
          </ul>
          <h3>Кой още обработва данните</h3>
          <ul>
            <li>FormSubmit (formsubmit.co), който препраща формата към нашия имейл.</li>
            <li>Calendly, LLC, който поддържа календара за консултации.</li>
            <li>Нашите доставчици на имейл и хостинг.</li>
          </ul>
          <p>Някои от тях са извън ЕС. При такъв трансфер се прилагат гаранциите, изисквани от GDPR, например стандартни договорни клаузи. Никога не продаваме личните ви данни.</p>
          <h3>Колко дълго пазим данните</h3>
          <p>Заявки за анализ и съобщения пазим до 12 месеца след последния ни контакт. Ако станете клиент, пазим данните, докато трае договорът и колкото изисква счетоводното законодателство.</p>
          <h3>Бисквитки</h3>
          <p>Сайтът ни не поставя бисквитки и не използва инструменти за анализ или рекламно проследяване. Шрифтовете се зареждат от нашия сайт. Ако смените езика, запазваме избора ви в браузъра (local storage). Calendly поставя свои бисквитки само след като отворите календара.</p>
          <h3>Вашите права</h3>
          <p>Имате право на достъп, корекция, изтриване, ограничаване на обработването, възражение и преносимост на данните си. Пишете ни на <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. Имате право и да подадете жалба до Комисията за защита на личните данни (<a href="https://www.cpdp.bg" target="_blank" rel="noreferrer">cpdp.bg</a>).</p>
        </div>
      ) : (
        <div className="policy-body">
          <h2 id="policy-title">Privacy policy</h2>
          <p className="policy-date">Last updated: 7 December 2026</p>
          <h3>Who we are</h3>
          <p>IX Media is the trading name of Innovatex Media Ltd („Иновейтекс Мидия“ ЕООД), company number (EIK) 207922207. We are the controller of the personal data described here.</p>
          <p>Questions about your data: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a></p>
          <h3>What we collect and why</h3>
          <ul>
            <li><b>The free ad report form:</b> your name, email or phone, website or Instagram (optional), your answers, and a file if you upload one. We use them only to prepare and send your report and to follow up about it. Legal basis: steps you asked for before a possible contract (GDPR Art. 6(1)(b)).</li>
            <li><b>Emails and messages:</b> to reply to you (Art. 6(1)(b), or our legitimate interest, Art. 6(1)(f)).</li>
            <li><b>Booking a call:</b> the calendar loads from Calendly only when you open it. Calendly processes the details you enter and uses its own cookies under its own privacy policy.</li>
          </ul>
          <h3>Who else handles your data</h3>
          <ul>
            <li>FormSubmit (formsubmit.co), which forwards the form to our email.</li>
            <li>Calendly, LLC, which runs our booking calendar.</li>
            <li>Our email and hosting providers.</li>
          </ul>
          <p>Some of them are outside the EU. Any such transfer uses the safeguards GDPR requires, such as standard contractual clauses. We never sell your personal data.</p>
          <h3>How long we keep it</h3>
          <p>Report requests and messages: up to 12 months after our last contact. If you become a client, for as long as the contract lasts and accounting law requires.</p>
          <h3>Cookies</h3>
          <p>Our site sets no cookies and uses no analytics or advertising trackers. Fonts load from our own site. If you switch language, we remember your choice in your browser (local storage). Calendly sets its own cookies only after you open the calendar.</p>
          <h3>Your rights</h3>
          <p>You can ask to access, correct or delete your data, restrict or object to its use, and get a copy to take elsewhere. Email <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. You can also complain to Bulgaria's Commission for Personal Data Protection (<a href="https://www.cpdp.bg/en" target="_blank" rel="noreferrer">cpdp.bg</a>).</p>
        </div>
      )}
    </dialog>
  )
}

// First visit: ?lang=bg|en in the link wins, then a language the visitor picked before, then their phone/browser language.
function startLang() {
  const asked = new URLSearchParams(window.location.search).get('lang')
  if (asked === 'en' || asked === 'bg') return asked
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'bg') return saved
  } catch { /* storage blocked: fall through */ }
  return (navigator.languages ?? [navigator.language]).some((l) => l?.toLowerCase().startsWith('bg')) ? 'bg' : 'en'
}

const meta = {
  en: ['IX Media | Marketing for Service Businesses', 'IX Media runs paid ads, social content and websites that bring service businesses more calls and bookings.'],
  bg: ['IX Media | Маркетинг за бизнеси с услуги', 'IX Media управлява реклами, съдържание и сайтове, които носят на бизнесите с услуги повече обаждания и резервации.'],
}

export default function App() {
  const [lang, setLang] = useState(startLang)
  const [menuOpen, setMenuOpen] = useState(false)
  useScrollReveal()
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = meta[lang][0]
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta[lang][1])
  }, [lang])
  const switchLang = () => {
    const next = lang === 'bg' ? 'en' : 'bg'
    setLang(next)
    try { localStorage.setItem('lang', next) } catch { /* not saved, still switches */ }
  }
  const t = (en, bg) => (lang === 'bg' ? bg : en)

  return (
    <Lang.Provider value={lang}>
      <header className={`nav${menuOpen ? ' nav-open' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" aria-label={t('IX Media home', 'IX Media начало')}>
            <img src="/logos/ixmedia-wordmark.svg" alt="IX Media" className="nav-logo" />
          </a>
          {/* Phones: links open as a dropdown; any tap on a link closes it */}
          <nav id="main-nav" className="nav-links" aria-label={t('Main', 'Основно меню')} onClick={() => setMenuOpen(false)}>
            <a href="#results">{t('Results', 'Резултати')}</a>
            <a href="#services">{t('Services', 'Услуги')}</a>
            <a href="#industries">{t('Industries', 'Браншове')}</a>
            <a href="#free-report">{t('Free report', 'Безплатен анализ')}</a>
            <a href="#faq">{t('FAQ', 'Въпроси')}</a>
            <a href="#contact">{t('Contact', 'Контакт')}</a>
          </nav>
          <div className="nav-actions">
            <button type="button" className="lang-btn" onClick={switchLang} lang={lang === 'bg' ? 'en' : 'bg'} aria-label={t('Български', 'English')}>
              {lang === 'bg' ? 'EN' : 'BG'}
            </button>
            {/* Phones get a shorter label so the logo keeps its room */}
            <BookButton>
              <span className="cta-long">{t('Book a free call', 'Безплатна консултация')}</span>
              <span className="cta-short">{t('Book a call', 'Консултация')}</span>
            </BookButton>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              aria-label={menuOpen ? t('Close menu', 'Затвори менюто') : t('Open menu', 'Отвори менюто')}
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
            <p className="eyebrow">{t('Ads, content & websites for service businesses', 'Реклами, съдържание и сайтове за бизнеси с услуги')}</p>
            <h1>{t('More calls. More bookings.', 'Повече обаждания. Повече резервации.')} <span className="accent">{t('Real results.', 'Реални резултати.')}</span></h1>
            <p className="lead">
              {t(
                <>We run your <strong>Meta and TikTok ads</strong>, create your <strong>content</strong> and build the <strong>pages</strong> that turn clicks into calls, with every euro tracked.</>,
                <>Управляваме <strong>рекламите ви в Meta и TikTok</strong>, създаваме <strong>съдържанието</strong> ви и изграждаме <strong>страниците</strong>, които превръщат кликовете в обаждания, с проследено всяко евро.</>,
              )}
            </p>
            <nav className="hero-services" aria-label={t('Our services', 'Нашите услуги')}>
              {services.map((s, i) => (
                <a key={s.icon} href="#services" onClick={() => window.dispatchEvent(new CustomEvent('open-service', { detail: i }))}>
                  {t(...s.short)}
                </a>
              ))}
            </nav>
            <div className="hero-ctas">
              <BookButton />
              <a className="btn btn-ghost" href="#free-report">{t('Free ad report', 'Безплатен анализ')}</a>
            </div>
          </div>
          <div className="hero-card win win-dark" data-file="highlight.roas" aria-hidden="true">
            <p className="hero-card-label">{t('Client campaign highlight', 'Акцент от клиентска кампания')}</p>
            <p className="hero-card-value"><CountUp value="70×" /></p>
            <p className="hero-card-sub">{t('return on ad spend', 'възвръщаемост на рекламния бюджет')}</p>
            <div className="hero-card-row">
              <div><strong>257</strong><span>{t('calls in one month', 'обаждания за един месец')}</span></div>
              <div><strong>$10K+</strong><span>{t('sales from one campaign', 'продажби от една кампания')}</span></div>
            </div>
          </div>
        </section>
        <a className="hero-scroll" href="#results">{t('See our results', 'Вижте резултатите')}</a>
        </div>

        <section className="logos" aria-label={t('Clients we work with', 'Клиенти, с които работим')}>
          <p className="logos-title">{t('Trusted by growing brands', 'Доверяват ни се растящи брандове')}</p>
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

        <section id="results" className="section container">
          <p className="eyebrow">{t('Results', 'Резултати')}</p>
          <h2>{t('Numbers from real client campaigns', 'Числа от реални клиентски кампании')}</h2>
          <div className="stats">
            {stats.map((s, i) => (
              <div className="stat win" data-file={`result_0${i + 1}`} key={s.value}>
                <p className="stat-value"><CountUp value={s.value} /></p>
                <p className="stat-label">{t(...s.label)}</p>
              </div>
            ))}
          </div>
          <p className="footnote">{t('Real results from client campaigns.', 'Реални резултати от клиентски кампании.')}</p>

          <h3 className="proof-title">{t('Straight from the ad dashboards', 'Директно от рекламните табла')}</h3>
          <div className="proof">
            {proof.map((p) => (
              <figure className="proof-item" key={p.src}>
                <div className="proof-frame">
                  <div className="proof-bar" aria-hidden="true"><i /><i /><i /></div>
                  <img src={p.src} alt={`${t('Ads Manager screenshot', 'Екранна снимка от Ads Manager')}: ${t(...p.caption)}`} loading="lazy" />
                </div>
                <figcaption>{t(...p.caption)}</figcaption>
              </figure>
            ))}
          </div>

          <Cases />
        </section>

        <section id="services" className="section grid-bg">
          <div className="container">
            <p className="eyebrow">{t('Services', 'Услуги')}</p>
            <h2>{t('Everything you need to get found and get booked', 'Всичко, което ви трябва, за да ви намират и да си записват час')}</h2>
            <Services />
          </div>
        </section>

        <Industries />

        <section id="process" className="section container grid-bg">
          <p className="eyebrow">{t('Process', 'Процес')}</p>
          <h2>{t('How we work', 'Как работим')}</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li className="step" key={s.title[0]}>
                <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t(...s.title)}</h3>
                <p>{t(...s.text)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section band">
          <div className="container">
            <p className="eyebrow eyebrow-light">{t('Performance-driven marketing', 'Маркетинг, воден от резултати')}</p>
            <h2>{t("We don't post for the sake of posting", 'Не публикуваме само за да публикуваме')}</h2>
            <p className="lead lead-light">
              {t(
                'Every campaign is built around results you can see in numbers. We track each step, from the first ad to the call, booking or sale, so you know what your money brought in.',
                'Всяка кампания е изградена около резултати, които виждате в числа. Проследяваме всяка стъпка, от първата реклама до обаждането, резервацията или продажбата, за да знаете какво ви донесоха парите.',
              )}
            </p>
            <ol className="funnel" aria-label={t('How we track a lead', 'Как проследяваме едно запитване')}>
              {funnel.map((f, i) => (
                <li key={f[0]}>
                  <span className="funnel-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  {t(...f)}
                </li>
              ))}
            </ol>
            <div className="cards cards-4">
              {principles.map((p) => (
                <article className="card card-dark win win-dark" data-file={slug(p.title[0])} key={p.icon}>
                  <Icon name={p.icon} />
                  <h3>{t(...p.title)}</h3>
                  <p>{t(...p.text)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="fit" className="section container grid-bg">
          <p className="eyebrow">{t('Are we a fit?', 'Подходящи ли сме?')}</p>
          <h2>{t("We're not for everyone", 'Не сме за всеки')}</h2>
          <p className="lead">
            {t(
              "If you're happy where you are, we're not a fit. If you want to grow and see marketing as a smart investment, not a cost, we're built for you.",
              'Ако сте доволни от това, което имате, не сме за вас. Ако искате да растете и виждате маркетинга като умна инвестиция, а не като разход, ние сме точно за вас.',
            )}
          </p>
          <div className="compare">
            <div className="compare-col compare-without win" data-file="without_ix-media">
              <h3>{t('Without IX Media', 'Без IX Media')}</h3>
              <ul>
                {without.map((x) => <li key={x[0]}>{t(...x)}</li>)}
              </ul>
            </div>
            <div className="compare-col compare-with win win-dark" data-file="with_ix-media">
              <h3>{t('With IX Media', 'С IX Media')}</h3>
              <ul>
                {withUs.map((x) => <li key={x[0]}>{t(...x)}</li>)}
              </ul>
              <BookButton />
            </div>
          </div>
        </section>

        <FreeReport />

        <Faq />

        <section id="book" className="section container book">
          <p className="eyebrow">{t('Book a call', 'Консултация')}</p>
          <h2>{t("Let's see if we're a fit", 'Да видим дали си пасваме')}</h2>
          <p className="lead">{t('A free 15-minute call. No pitch deck, just an honest look at what ads could do for your business.', 'Безплатен 15-минутен разговор. Без презентации, просто честен поглед какво могат да направят рекламите за бизнеса ви.')}</p>
          <BookingCalendar />
          <p className="book-fallback">
            {t('Calendar not loading? ', 'Календарът не се зарежда? ')}
            <a href={CALENDLY} target="_blank" rel="noreferrer">{t('Open it on Calendly', 'Отворете го в Calendly')}</a>.
          </p>
        </section>

        <section id="contact" className="section section-tint">
          <div className="container contact">
            <div>
              <p className="eyebrow">{t('Contact', 'Контакт')}</p>
              <h2>{t('Prefer to write?', 'Предпочитате да пишете?')}</h2>
              <p className="lead">{t("Send us a message and we'll get back to you.", 'Изпратете ни съобщение и ще ви отговорим.')}</p>
            </div>
            <div className="contact-links">
              <a className="contact-link" href={`mailto:${EMAIL}`}>
                <span>{t('Email', 'Имейл')}</span>{EMAIL}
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
          <p>© {new Date().getFullYear()} IX Media.</p>
          <div className="footer-links">
            <a href={`mailto:${EMAIL}`}>{t('Email', 'Имейл')}</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a>
            <a href="#privacy">{t('Privacy', 'Поверителност')}</a>
          </div>
        </div>
      </footer>

      <PrivacyPolicy />
    </Lang.Provider>
  )
}
