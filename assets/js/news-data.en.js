/* English news data for the en/ pages. Keep entries in sync with news-data.js (same id, date, image).
   After editing, run `node tools/build-news.js` from the repo root to regenerate the post pages and sitemap.xml.
   cat is one of 'Grants' | 'IP' | 'Partnerships' | 'Exhibitions' | 'Certification' | 'Products' | 'Press'.
   image paths are relative to the en/ pages (../assets/img/...); leave it out to show the post without an image; link adds a source link under the body. */
/* images (an array) replaces image when a post has several photos; they are shown uncropped, one after another.
   A nested array inside images puts those photos side by side at equal height (stacked on narrow screens). */
window.HC_NEWS = [
  {
    id: 6, cat: 'Exhibitions', date: '2026.11',
    title: 'Gangwon AX Festa 2026: AI skin, scalp and nailfold capillary analysis on show',
    images: [['../assets/img/ax-festa-2026-booth.jpg', '../assets/img/ax-festa-2026-demo.jpg'], '../assets/img/ax-festa-2026-talk.jpg'],
    body: [
      'At Gangwon AX Festa 2026, held on 26–27 November, we presented our AI-based DERMA READER skin and scalp analysis and nailfold capillary analysis services. At the booth we gave live demos of the whole process, from capture to AI analysis and results, with our measurement devices connected to mobile and desktop applications.',
      'In a talk at the festival, CEO Taeho Lim presented our product development and verification process and shared a case that tracked wellness changes through regular measurements.'
    ]
  },
  {
    id: 5, cat: 'Partnerships', date: '2026.11',
    title: 'MOU signed with PSPLUS: aesthetic and digital healthcare systems partnership',
    images: ['../assets/img/mou-psplus.jpg', '../assets/img/mou-psplus-signing.jpg'],
    body: [
      'On 13 November 2026 we signed a memorandum of understanding with PSPLUS Co., Ltd. to link aesthetic and digital healthcare systems with AI and software services and build on each other’s strengths.',
      'The partnership puts Health Cloud’s optical skin and capillary devices and its analysis AI and software into PSPLUS’s kiosks, and the two companies also plan to work together on certification, new business, and the R&D and commercialization of combined solutions.'
    ]
  },
  {
    id: 4, cat: 'Partnerships', date: '2026.10',
    title: 'MOU signed with Ziodia: skin and scalp diagnostic device partnership',
    image: '../assets/img/mou-geodia.jpg',
    link: 'https://www.mt.co.kr/industry/2026/10/14/2026101414173034485',
    body: [
      'On 14 October 2026 we signed a memorandum of understanding with ZIODIA Co., Ltd., an in-vitro diagnostics device company, to link aesthetic optical devices with AI and software services and build on each other’s strengths.',
      'The two companies will connect aesthetic optical devices with an AI-based software platform, cooperate on linking other healthcare devices with AI and software, and pursue new business and joint R&D. Combining Ziodia’s optical measurement hardware with Health Cloud’s data and platform capabilities, the partners plan an integrated solution that turns measurements into personalized care services.'
    ]
  },
  {
    id: 3, cat: 'Exhibitions', date: '2026.09',
    title: 'GMES 2026: Bellus skin and scalp analysis and nailfold capillary analysis demonstrated',
    image: '../assets/img/gmes_2026.jpg',
    body: [
      'We took part in the 22nd Gangwon Medical Equipment Show (GMES 2026) on 3–4 September 2026, demonstrating the Bellus skin, scalp and hair analysis service and the nailfold capillary (NFC) condition analysis service on site.',
      'During the show we met 13 parties, including overseas buyers from Bangladesh, South Africa, India, Indonesia, Sri Lanka, Nigeria, the United States, Hong Kong and Australia as well as Korean companies and universities, and follow-up discussions are under way on sample and documentation requests.'
    ]
  },
  {
    id: 2, cat: 'Partnerships', date: '2026.07',
    title: 'MOU signed with GenieTech: healthcare optical device partnership',
    image: '../assets/img/mou-genitech.jpg',
    body: [
      'On 3 July 2026 we signed a memorandum of understanding with GenieTech to link healthcare optical devices with AI and software services and build on each other’s strengths, and began a hardware, AI and software collaboration that includes G-Scope integration.',
      'The two companies will run demonstrations and joint business within the agreed scope, and details will be shared as the collaboration progresses.'
    ]
  },
  {
    id: 1, cat: 'Exhibitions', date: '2025.09',
    title: 'GMES 2025: senior healthcare signage and Bellus skin and scalp analysis demonstrated',
    image: '../assets/img/gmes_2025.jpg',
    body: [
      'At the 21st Gangwon Medical Equipment Show (GMES 2025) we demonstrated the senior digital healthcare signage service and the Bellus skin and scalp analysis service on site.',
      'Throughout the show we met buyers and institutional visitors from Korea and abroad to discuss adoption and partnership.'
    ]
  }
];
