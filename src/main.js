import data from './data.js';

const COMMUNITY_URL = 'https://gdg.community.dev/gdg-on-campus-cambridge-institute-of-technology-bengaluru-india/';

function buildGmailComposeUrl({ subject = 'GDG on Campus CIT — General enquiry', body = '' } = {}) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: 'gdsc@cambridge.edu.in',
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

const SITE_URLS = {
  instagram: 'https://www.instagram.com/gdg.cit/',
  linkedin: 'https://www.linkedin.com/company/gdgcit',
  github: 'https://github.com/GDGSC-CITECH',
  whatsapp: 'https://whatsapp.com/channel/0029Vb6ObkrEawduwzGJ5Z2D',
  email: buildGmailComposeUrl(),
};

const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

const initials = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
const imagePath = (path = '') => path.replace(/^\//, '/');
const teamById = Object.fromEntries(data.TEAMS.map((team) => [team.id, team]));

function icon(name) {
  const paths = {
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    arrowUpRight: '<path d="M7 17 17 7M7 7h10v10"/>',
    down: '<path d="M12 5v14m-7-7 7 7 7-7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    linkedin: '<path d="M7 9v8M7 6.5v.1M11 17v-8h3.5a3 3 0 0 1 3 3v5M11 12a3 3 0 0 1 6 0"/><rect x="3" y="3" width="18" height="18" rx="4"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19 5.2 4.8 4.8 0 0 0 18.9 2S17.7 1.6 15 3.3a13.5 13.5 0 0 0-7 0C5.3 1.6 4.1 2 4.1 2A4.8 4.8 0 0 0 4 5.2a5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V22"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    map: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    spark: '<path d="m12 3 1.8 5.6L20 11l-6.2 2.4L12 19l-1.8-5.6L4 11l6.2-2.4L12 3Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-11-4 14"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.3-2 4.5-2 4.5s3.2-.5 4.5-2c.7-.8.7-2 0-2.6-.6-.7-1.8-.7-2.5.1Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.5A12.5 12.5 0 0 1 22 2c0 2.8-.8 7-6.5 11A22 22 0 0 1 12 15Z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="9" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="9" r="1"/><path d="M12 21c-1.2-1.4-.7-3 1-3.5 2.2-.7 3.7.9 5-1.5"/>',
    megaphone: '<path d="m3 11 18-5v12L3 13v-2Z"/><path d="m7 14 2 6h4l-2-7M21 10v4"/>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[name] || paths.spark}</svg>`;
}

function socialLinks(socials = {}, name = '') {
  const options = [
    ['linkedin', 'LinkedIn'],
    ['github', 'GitHub'],
    ['instagram', 'Instagram'],
    ['website', 'Website'],
  ];
  return options.filter(([key]) => socials?.[key]).map(([key, label]) => {
    const glyph = key === 'website' ? icon('arrowUpRight') : icon(key);
    return `<a class="social-link social-link--${key}" href="${escapeHTML(socials[key])}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(name)} on ${label}" title="${label}">${glyph}</a>`;
  }).join('');
}

function teamProfileCard(person, teamNames = []) {
  const teamLabel = teamNames.length ? teamNames.join(' · ') : 'Community';
  const accent = person.accent || 'blue';
  return `
    <article class="person-card" data-accent="${escapeHTML(accent)}">
      <div class="person-photo-wrap">
        <img class="person-photo" src="${imagePath(person.photoUrl || '')}" alt="${escapeHTML(person.name)}" loading="lazy" />
        <span class="person-role">${escapeHTML(person.role || person.subtitle || 'Member')}</span>
      </div>
      <div class="person-card-copy">
        <p class="person-team">${escapeHTML(teamLabel)}</p>
        <h3>${escapeHTML(person.name)}</h3>
        <div class="person-socials">${socialLinks(person.socials, person.name)}</div>
      </div>
    </article>`;
}


function gdgMarqueeLogo() {
  return `<svg class="gdg-marquee-logo" viewBox="0 0 120 78" fill="none" aria-hidden="true" focusable="false">
    <rect x="11" y="21" width="44" height="20" rx="10" transform="rotate(-36 33 31)" fill="#EA4335" stroke="#202124" stroke-width="5"></rect>
    <rect x="11" y="37" width="44" height="20" rx="10" transform="rotate(36 33 47)" fill="#4285F4" stroke="#202124" stroke-width="5"></rect>
    <rect x="65" y="37" width="44" height="20" rx="10" transform="rotate(-36 87 47)" fill="#FBBC04" stroke="#202124" stroke-width="5"></rect>
    <rect x="65" y="21" width="44" height="20" rx="10" transform="rotate(36 87 31)" fill="#34A853" stroke="#202124" stroke-width="5"></rect>
  </svg>`;
}

function gdgMarqueeSpark() {
  return `<svg class="gdg-marquee-spark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M12 1C12.5 7.5 16.5 11.5 23 12C16.5 12.5 12.5 16.5 12 23C11.5 16.5 7.5 12.5 1 12C7.5 11.5 11.5 7.5 12 1Z"></path>
  </svg>`;
}

const gdgMarqueePills = [
  ['GDGoC CIT', 'blue', 'logo'],
  ['BUILD • LEARN • CONNECT', 'red', 'spark'],
  ['AI/ML & ROBOTICS', 'green', 'logo'],
  ['WEB & DEVOPS', 'yellow', 'spark'],
  ['CYBER & BLOCKCHAIN', 'pink', 'logo'],
  ['MARKETING & CURATION', 'blue', 'spark'],
  ['SOCIAL & UX', 'red', 'logo'],
  ['CIT BENGALURU', 'green', 'spark'],
];

function gdgMarqueePillGroup(isClone = false) {
  const cloneAttrs = isClone ? ' gdg-marquee-group--clone" aria-hidden="true' : '"';
  return `<div class="gdg-marquee-group${cloneAttrs}">${gdgMarqueePills.map(([label, color, mark]) => `
    <span class="gdg-marquee-pill gdg-marquee-pill--${color}">
      ${mark === 'logo' ? gdgMarqueeLogo() : gdgMarqueeSpark()}
      <span>${label}</span>
    </span>`).join('')}
  </div>`;
}

function gdgMarqueeDecoration(type) {
  if (type === 'spin') {
    return `<span class="gdg-marquee-spin"><svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 4V28M4 16H28M7.5 7.5L24.5 24.5M24.5 7.5L7.5 24.5" stroke="#1A73E8" stroke-width="2.6" stroke-linecap="round"></path></svg></span>`;
  }
  if (type === 'arrow') {
    return `<svg width="12" height="19" viewBox="0 0 30 48" fill="none" aria-hidden="true"><path d="M24 6C11 9 5 16 5 24C5 32 11 39 24 42V33C17 31 14 28 14 24C14 20 17 17 24 15V6Z" fill="#FFA000" stroke="#1E1E1E" stroke-width="2.5" stroke-linejoin="round"></path></svg>`;
  }
  if (type === 'quote') {
    return `<svg width="19" height="19" viewBox="0 0 44 40" fill="none" aria-hidden="true"><path d="M11 26C7 26 5 23 5 18C5 11 10 6 17 5L18.5 9C14 11 12 13 12 16C15 16 18 18 18 21.5C18 24.5 15 26 11 26Z" fill="#1A73E8" stroke="#1E1E1E" stroke-width="2.4" stroke-linejoin="round"></path><path d="M30 26C26 26 24 23 24 18C24 11 29 6 36 5L37.5 9C33 11 31 13 31 16C34 16 37 18 37 21.5C37 24.5 34 26 30 26Z" fill="#1A73E8" stroke="#1E1E1E" stroke-width="2.4" stroke-linejoin="round"></path></svg>`;
  }
  return `<svg width="30" height="11" viewBox="0 0 58 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="#7ADFFF" stroke="#1E1E1E" stroke-width="2.4"></circle><circle cx="29" cy="10" r="7" fill="#7ADFFF" stroke="#1E1E1E" stroke-width="2.4"></circle><circle cx="48" cy="10" r="7" fill="#7ADFFF" stroke="#1E1E1E" stroke-width="2.4"></circle></svg>`;
}

const gdgMarqueeOutlines = [
  ['GDGoC CIT', 'spin'],
  ['BUILD • LEARN • CONNECT', 'arrow'],
  ['AI/ML & ROBOTICS', 'quote'],
  ['WEB & DEVOPS', 'dots'],
  ['CYBER & BLOCKCHAIN', 'spin'],
  ['MARKETING & CURATION', 'arrow'],
  ['SOCIAL & UX', 'quote'],
  ['CIT BENGALURU', 'dots'],
];

function gdgMarqueeOutlineGroup(isClone = false) {
  const cloneAttrs = isClone ? ' gdg-marquee-group--clone" aria-hidden="true' : '"';
  return `<div class="gdg-marquee-group${cloneAttrs}">${gdgMarqueeOutlines.map(([label, mark]) => `
    <span class="gdg-marquee-outline-item">
      <span class="gdg-marquee-outline-text">${label}</span>
      ${gdgMarqueeDecoration(mark)}
    </span>`).join('')}
  </div>`;
}

function getRosterEntries() {
  return data.TEAMS.flatMap((team) => {
    const roster = data.TEAM_ROSTERS[team.id];
    return [...roster.leaders, ...roster.teammates].map((person) => ({
      ...person,
      teamName: team.name,
      teamId: team.id,
      accent: team.accent,
    }));
  });
}

const rosterEntries = getRosterEntries();
const uniqueRoster = [...rosterEntries.reduce((map, person) => {
  const key = person.name.trim().toLowerCase();
  if (!map.has(key)) map.set(key, { ...person, teamNames: [person.teamName] });
  else {
    const found = map.get(key);
    if (!found.teamNames.includes(person.teamName)) found.teamNames.push(person.teamName);
  }
  return map;
}, new Map()).values()];

function teamPanel(team, index) {
  const roster = data.TEAM_ROSTERS[team.id];
  const totalPeople = roster.leaders.length + roster.teammates.length;
  return `
    <article class="team-panel team-panel--${escapeHTML(team.accent)} team-panel--variant-${index + 1}" data-team-panel="${escapeHTML(team.id)}" data-team-open="${escapeHTML(team.id)}" role="button" tabindex="0" aria-label="Open ${escapeHTML(team.name)} team page">
      <div class="team-panel-main">
        <div class="team-panel-copy">
          <div class="team-panel-topline"><span>DOMAIN / ${String(index + 1).padStart(2, '0')}</span><span>${String(totalPeople).padStart(2, '0')} PEOPLE</span></div>
          <h2>${escapeHTML(team.name)}</h2>
          <p class="team-tagline">${escapeHTML(team.tagline)}</p>
          <p class="team-description">${escapeHTML(team.description)}</p>
          <div class="focus-tags">${team.focusAreas.map((area) => `<span>${escapeHTML(area)}</span>`).join('')}</div>
          <span class="panel-link" aria-hidden="true">Open the team roster ${icon('arrowUpRight')}</span>
        </div>
        <div class="team-panel-art team-panel-art--${index + 1}">
          <div class="team-art-index">${String(index + 1).padStart(2, '0')}<span> / 05</span></div>
          <div class="team-art-side-note">GDG ON CAMPUS <i></i> CIT</div>
        </div>
      </div>
    </article>`;
}
function eventImage(event) {
  if (event.coverImageUrl) {
    return `<img class="event-cover-photo" src="${escapeHTML(event.coverImageUrl)}" alt="${escapeHTML(event.title)} — event photograph" loading="lazy" />`;
  }
  const accent = event.accent || 'blue';
  const variant = event.artworkVariant || 'cloud';
  return `<div class="event-art event-art--${escapeHTML(accent)} event-art--${escapeHTML(variant)}"><span class="event-art-kicker">${escapeHTML(event.category)}</span><strong>${escapeHTML(event.title)}</strong><span class="event-art-mark">${icon('spark')}</span><small>GDG ON CAMPUS · CIT</small></div>`;
}

function eventCard(event, index) {
  return `
    <article class="event-card reveal" data-event-open="${escapeHTML(event.id)}" role="button" tabindex="0" aria-label="View ${escapeHTML(event.title)} event details">
      <div class="event-visual">${eventImage(event)}<span class="event-index">0${index + 1}</span></div>
      <div class="event-copy">
        <div class="event-meta"><span>${escapeHTML(event.category)}</span><time>${escapeHTML(event.date)}</time></div>
        <h3>${escapeHTML(event.title)}</h3>
        <p>${escapeHTML(event.summary)}</p>
        <div class="event-venue">${icon('map')} ${escapeHTML(event.venue)}</div>
        <span class="event-card-action">Explore event & gallery ${icon('arrowUpRight')}</span>
      </div>
    </article>`;
}

function renderApp() {
  const app = document.querySelector('#app');
  const aboutCards = data.ABOUT_PILLARS.map((item) => `
    <article class="principle-card reveal principle-card--${escapeHTML(item.accent)}">
      <span class="principle-icon">${icon(item.iconKey)}</span>
      <span class="principle-number">${String(data.ABOUT_PILLARS.indexOf(item) + 1).padStart(2, '0')}</span>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
    </article>`).join('');
  const teamPanels = data.TEAMS.map(teamPanel).join('');
  const corePeople = data.CORE_TEAM.map((person) => teamProfileCard({ ...person, role: person.role }, ['Core chapter team'])).join('');
  const advisorCards = data.ADVISORS.map((person) => `
    <article class="advisor-card reveal">
      <div class="advisor-photo">
        ${person.photoUrl ? `<img src="${imagePath(person.photoUrl)}" alt="${escapeHTML(person.name)}" loading="lazy" />` : `<div class="advisor-placeholder">${icon('users')}<span>Awaiting confirmation</span></div>`}
        <span class="advisor-role">${escapeHTML(person.role)}</span>
      </div>
      <div class="advisor-copy"><h3>${escapeHTML(person.name)}</h3>${person.bio ? `<p>${escapeHTML(person.bio)}</p>` : ''}<div class="person-socials">${socialLinks(person.socials, person.name)}</div></div>
    </article>`).join('');
  const events = data.EVENTS.map(eventCard).join('');
  const partners = data.PARTNERS.map((partner) => `
    <a class="partner-logo reveal" href="${escapeHTML(partner.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(partner.name)} — ${escapeHTML(partner.category)}">
      <img src="${imagePath(partner.logoUrl)}" alt="${escapeHTML(partner.name)}" loading="lazy" />
      <span>${escapeHTML(partner.category)}</span>
    </a>`).join('');
  const faqs = data.FAQ_ITEMS.map((faq, index) => `
    <article class="faq-item reveal">
      <button class="faq-question" type="button" aria-expanded="false"><span>${String(index + 1).padStart(2, '0')}</span><strong>${escapeHTML(faq.question)}</strong><i>${icon('plus')}</i></button>
      <div class="faq-answer"><p>${escapeHTML(faq.answer)}</p></div>
    </article>`).join('');

  app.innerHTML = `
    <header class="site-header">
      <a class="brand brand--wordmark" href="#home" aria-label="Google Developer Group, Cambridge Institute of Technology home">
        <img src="/gdg-cit-wordmark.png" alt="Google Developer Group — Cambridge Institute of Technology" />
      </a>
      <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">${icon('menu')}</button>
      <nav class="main-nav" aria-label="Main navigation">
        <a href="#about">About</a><a href="#teams">Teams</a><a href="#people">People</a><a href="#leadership">Leadership</a><a href="#events">Highlights</a><a href="#contact">Contact</a>
        <a class="nav-community" href="${COMMUNITY_URL}" target="_blank" rel="noopener noreferrer">Meet the community ${icon('arrowUpRight')}</a>
      </nav>
    </header>

    <main>
      <section class="hero phase-dark" id="home">
        <div class="hero-backdrop-grid" aria-hidden="true"></div>
        <div class="hero-orbit hero-orbit--one" aria-hidden="true"></div><div class="hero-orbit hero-orbit--two" aria-hidden="true"></div>
        <div class="hero-content shell">
          <div class="hero-copy">
            <div class="eyebrow eyebrow--light"><span class="brand-dots"><i></i><i></i><i></i><i></i></span> GDG ON CAMPUS <b>·</b> CIT BENGALURU</div>
            <h1>Curiosity builds<br /><em>what comes next.</em></h1>
            <p class="hero-lede">A campus community for people who love technology, enjoy figuring things out, and want to build something meaningful together.</p>
            <div class="hero-actions"><a class="button button--light" href="#teams">Explore the teams ${icon('arrow')}</a><a class="text-link text-link--light" href="#about">Get to know us <span>↘</span></a></div>
            <div class="hero-location">${icon('map')} Cambridge Institute of Technology · Bengaluru, India</div>
          </div>
          <div class="hero-art" aria-label="Illustrated cube artwork representing creativity and collaboration">
            <div class="hero-cube-glow" aria-hidden="true"></div>
            <div class="hero-cube-orbit hero-cube-orbit--one" aria-hidden="true"></div>
            <div class="hero-cube-orbit hero-cube-orbit--two" aria-hidden="true"></div>
            <div class="hero-cube-frame">
              <img class="hero-cube" src="/devfest-community-cube.webp" alt="Colourful illustrated cube with scenes of learning, technology, science, design and collaboration" fetchpriority="high" />
            </div>
            <div class="hero-cube-note"><span>IDEAS</span><strong>IN EVERY DIRECTION</strong></div>
            <div class="hero-art-caption"><span>05</span> teams <i></i> one community</div>
          </div>
        </div>
        <a class="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span>${icon('down')}</a>
      </section>

      <div class="community-marquee" aria-hidden="true">
        <div class="gdg-marquee-viewport">
          <div class="gdg-marquee-track" style="--gdg-marquee-duration:45s;">
            ${gdgMarqueePillGroup()}
            ${gdgMarqueePillGroup(true)}
          </div>
        </div>
        <div class="gdg-marquee-viewport">
          <div class="gdg-marquee-track gdg-marquee-track--reverse" style="--gdg-marquee-duration:30s;">
            ${gdgMarqueeOutlineGroup()}
            ${gdgMarqueeOutlineGroup(true)}
          </div>
        </div>
      </div>

      <section class="intro-phase" id="about">
        <div class="shell intro-layout">
          <div class="intro-heading reveal"><p class="eyebrow"><span class="eyebrow-dot"></span> A LITTLE ABOUT US</p><h2>A place to learn.<br /><span>A community to grow.</span></h2></div>
          <div class="intro-copy reveal"><p>GDG on Campus at Cambridge Institute of Technology brings students together to explore developer technologies, exchange knowledge and turn ideas into practical work.</p><a class="underlined-link" href="${COMMUNITY_URL}" target="_blank" rel="noopener noreferrer">Find us on the official GDG community page ${icon('arrowUpRight')}</a></div>
          <div class="principles-grid">${aboutCards}</div>
        </div>
      </section>

      <section class="team-scroll-section" id="teams" aria-label="Explore the five GDG CIT teams">
        <div class="team-stage">
          <div class="team-stage-head shell"><div><p class="eyebrow eyebrow--light"><span class="eyebrow-dot"></span> FIND YOUR CORNER</p><h2>Five teams.<br /><span>One curious community.</span></h2></div><div class="team-stage-progress"><span class="team-current">01</span><div class="team-progress-line"><i></i></div><span>05</span></div></div>
          <div class="team-viewport"><div class="team-track">${teamPanels}</div></div>
          <div class="team-stage-foot shell"><span>SCROLL TO MOVE THROUGH THE TEAMS</span><div class="team-dots">${data.TEAMS.map((team, index) => `<button type="button" aria-label="Go to ${escapeHTML(team.name)}" data-team-dot="${index}" class="${index === 0 ? 'is-active' : ''}"></button>`).join('')}</div><span class="team-stage-foot-right">01 — 05</span></div>
        </div>
      </section>

      <section class="tower-phase">
        <div class="shell tower-layout">
          <div class="tower-copy reveal"><p class="eyebrow"><span class="eyebrow-dot"></span> MORE THAN A CLUB</p><h2>Different strengths.<br /><span>Shared momentum.</span></h2><p>Technology moves when people with different skills come together. Our chapter creates room for makers, problem-solvers, designers, communicators and curious beginners to do their best work.</p><a href="#people" class="button button--dark">Meet the people ${icon('arrow')}</a></div>
          <div class="tower-diagram reveal" aria-label="Five teams combine to form one community">
            <div class="tower-diagram-top"><span>ONE COMMUNITY</span><b>↑</b></div>
            ${data.TEAMS.map((team, index) => `<div class="tower-row tower-row--${escapeHTML(team.accent)}"><span>0${index + 1}</span><strong>${escapeHTML(team.name)}</strong><i></i></div>`).join('')}
            <div class="tower-diagram-base"><img src="/gdg-cit-logo.png" alt="GDG logo" /><span>BUILT TOGETHER / CIT</span></div>
          </div>
        </div>
      </section>

      <section class="people-phase" id="people">
        <div class="shell">
          <div class="section-heading section-heading--dark reveal"><div><p class="eyebrow eyebrow--light"><span class="eyebrow-dot"></span> THE PEOPLE BEHIND THE WORK</p><h2>Meet the <em>community.</em></h2></div><p>Leads, co-leads, SPOCs and team members who bring each domain to life. Explore the roster and open the social links on each profile.</p></div>
          <div class="directory-toolbar">
            <div class="filter-tabs" role="group" aria-label="Filter people by team"><button class="filter-tab is-active" type="button" data-filter="all">Everyone <span>${uniqueRoster.length}</span></button>${data.TEAMS.map((team) => `<button class="filter-tab" type="button" data-filter="${escapeHTML(team.id)}">${escapeHTML(team.name)}</button>`).join('')}</div>
            <label class="people-search"><span class="search-icon">⌕</span><input type="search" id="people-search" placeholder="Find someone…" aria-label="Search people" /></label>
          </div>
          <div class="directory-result-line"><span id="directory-count">${uniqueRoster.length} people</span><span>PROFILE LINKS OPEN IN A NEW TAB</span></div>
          <div class="people-grid" id="people-grid">${uniqueRoster.map((person) => teamProfileCard(person, person.teamNames)).join('')}</div>
          <p class="empty-state" id="people-empty" hidden>No matching people. Try another name or team.</p>
        </div>
      </section>

      <section class="leadership-phase" id="leadership">
        <div class="shell">
          <div class="section-heading section-heading--light reveal"><div><p class="eyebrow eyebrow--light"><span class="eyebrow-dot"></span> THE CORE CHAPTER TEAM</p><h2>People who keep<br /><em>the community moving.</em></h2></div><p>Meet the student leadership team and the people supporting the chapter.</p></div>
          <div class="core-team-grid">${corePeople}</div>
          <div class="advisor-heading reveal"><div><p class="eyebrow eyebrow--light"><span class="eyebrow-dot"></span> GUIDANCE & SUPPORT</p><h3>Advisors</h3></div><p>Guidance that helps students turn initiative into meaningful experiences.</p></div>
          <div class="advisor-grid">${advisorCards}</div>
        </div>
      </section>

      <section class="events-phase" id="events">
        <div class="shell">
          <div class="section-heading section-heading--dark reveal"><div><p class="eyebrow"><span class="eyebrow-dot"></span> MOMENTS THAT MOVE US</p><h2>Learn it. Build it.<br /><em>Share it.</em></h2></div><p>Workshops, study jams and hackathons that bring new ideas out of the notebook and into the real world.</p></div>
          <div class="events-grid">${events}</div>
        </div>
      </section>

      <section class="partners-phase" id="partners">
        <div class="shell">
          <div class="partners-heading reveal"><div><p class="eyebrow"><span class="eyebrow-dot"></span> BUILT WITH GOOD COMPANY</p><h2>Partners & collaborators</h2></div><p>Communities and organizations that support the work, learning and opportunities around our chapter.</p></div>
          <div class="partners-grid">${partners}</div>
        </div>
      </section>

      <section class="faq-phase" id="faq">
        <div class="shell faq-layout">
          <div class="faq-intro reveal"><p class="eyebrow"><span class="eyebrow-dot"></span> GOOD QUESTIONS</p><h2>Curious?<br /><em>Start here.</em></h2><p>A few things students often ask about GDG on Campus CIT.</p><a class="underlined-link" href="#contact">Ask us something else ${icon('arrowUpRight')}</a></div>
          <div class="faq-list">${faqs}</div>
        </div>
      </section>

      <section class="join-phase">
        <div class="join-backdrop" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
        <div class="shell join-content reveal"><p class="eyebrow eyebrow--light"><span class="brand-dots"><i></i><i></i><i></i><i></i></span> YOUR NEXT IDEA STARTS HERE</p><h2>Find your people.<br /><em>Build your next thing.</em></h2><p>Meet the wider GDG on Campus community, discover events and find a place to start.</p><div class="join-actions"><a class="button button--light" href="${COMMUNITY_URL}" target="_blank" rel="noopener noreferrer">Meet the community ${icon('arrowUpRight')}</a><a class="button button--outline-light" href="${SITE_URLS.email}" target="_blank" rel="noopener noreferrer">Get in touch ${icon('mail')}</a></div></div>
      </section>

      <section class="contact-phase" id="contact">
        <div class="shell">
          <div class="contact-heading reveal">
            <p class="eyebrow"><span class="eyebrow-dot"></span> CONTACT THE CHAPTER</p>
            <h2>Have something<br /><em>in mind?</em></h2>
            <p>For partnerships, event collaborations, speakers, workshops or community questions, send the team a message.</p>
          </div>
          <div class="contact-layout">
            <aside class="contact-aside reveal">
              <div class="contact-aside-mark">${icon('mail')}</div>
              <span class="contact-aside-kicker">GENERAL ENQUIRIES</span>
              <a class="contact-email-link" href="${SITE_URLS.email}" target="_blank" rel="noopener noreferrer">gdsc@cambridge.edu.in ${icon('arrowUpRight')}</a>
              <p>Prefer email? Open a pre-addressed Gmail draft and write to the GDG on Campus CIT team directly.</p>
              <div class="contact-location">${icon('map')}<span>Cambridge Institute of Technology<br />Bengaluru, Karnataka, India</span></div>
              <p class="contact-privacy-note">Your details are not stored on this website. The form prepares an email draft for you to review and send.</p>
            </aside>
            <form class="contact-form reveal" id="contact-form">
              <div class="contact-form-heading"><span>LET'S START A CONVERSATION</span><h3>Send us a message</h3><p>Fields marked with * are required.</p></div>
              <div class="contact-form-row">
                <label><span>Your name *</span><input name="name" type="text" autocomplete="name" placeholder="Enter your name" required /></label>
                <label><span>Email address *</span><input name="email" type="email" autocomplete="email" placeholder="you@example.com" required /></label>
              </div>
              <label><span>Organization / company</span><input name="organization" type="text" autocomplete="organization" placeholder="Your organization (optional)" /></label>
              <label><span>What would you like to discuss? *</span><select name="enquiryType" required><option value="Sponsorship & partnerships">Sponsorship & partnerships</option><option value="Event collaboration">Event collaboration</option><option value="Speaker or workshop proposal">Speaker or workshop proposal</option><option value="Community enquiry">Community enquiry</option><option value="Other">Other</option></select></label>
              <label><span>Your message *</span><textarea name="message" rows="5" minlength="10" placeholder="Tell us a little about your idea or enquiry…" required></textarea></label>
              <button class="button contact-submit" type="submit">Prepare email ${icon('arrowUpRight')}</button>
              <p class="contact-form-note">Gmail opens with your details filled in. Review the message and press Send in Gmail.</p>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="shell footer-main"><div class="footer-brand"><img src="/gdg-cit-wordmark-white.png" alt="Google Developer Group — Cambridge Institute of Technology" /></div><p>A student-run developer community building curiosity into real-world craft.</p><div class="footer-links"><a href="${SITE_URLS.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${icon('instagram')}</a><a href="${SITE_URLS.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icon('linkedin')}</a><a href="${SITE_URLS.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${icon('github')}</a><a href="${SITE_URLS.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">${icon('users')}</a><a href="${SITE_URLS.email}" target="_blank" rel="noopener noreferrer" aria-label="Email">${icon('mail')}</a></div></div>
      <div class="shell footer-bottom"><span>© ${new Date().getFullYear()} GDG on Campus · Cambridge Institute of Technology</span><div><a href="#contact">Contact us</a><a href="#home">Back to top ↑</a><a href="${COMMUNITY_URL}" target="_blank" rel="noopener noreferrer">Official GDG community ${icon('arrowUpRight')}</a></div></div>
    </footer>
    <div id="detail-layer" class="detail-layer" hidden></div>`;
}

renderApp();

const detailLayer = document.querySelector('#detail-layer');

function detailSocialCard(person, teamName) {
  return teamProfileCard({ ...person, accent: person.accent || 'blue' }, [teamName]);
}

function renderTeamDetail(team) {
  const roster = data.TEAM_ROSTERS[team.id];
  const peopleCount = roster.leaders.length + roster.teammates.length;
  const leaderCards = roster.leaders.map((person) => detailSocialCard(person, team.name)).join('');
  const memberCards = roster.teammates.map((person) => detailSocialCard(person, team.name)).join('');
  return `
    <div class="detail-page detail-page--team detail-page--${escapeHTML(team.accent)}">
      <div class="detail-nav">
        <a class="detail-back" href="#teams">${icon('arrow')} <span>Back to all teams</span></a>
        <a class="detail-brand" href="#home" aria-label="GDG on Campus CIT home"><img src="/gdg-cit-wordmark.png" alt="Google Developer Group — Cambridge Institute of Technology" /></a>
      </div>
      <section class="detail-hero team-detail-hero">
        <div class="detail-hero-copy">
          <span class="detail-kicker">TEAM ${escapeHTML(team.index)} · ${escapeHTML(team.name)}</span>
          <h1>${escapeHTML(team.name)}</h1>
          <p class="detail-tagline">${escapeHTML(team.tagline)}</p>
          <p class="detail-description">${escapeHTML(team.description)}</p>
          <div class="detail-tags">${team.focusAreas.map((area) => `<span>${escapeHTML(area)}</span>`).join('')}</div>
        </div>
        <div class="detail-team-stat"><strong>${String(peopleCount).padStart(2, '0')}</strong><span>TEAM MEMBERS<br />AND LEADS</span><i>${icon(team.iconKey)}</i></div>
      </section>
      <section class="detail-roster-section">
        <div class="detail-section-heading"><div><span class="detail-kicker">THE PEOPLE BEHIND THE WORK</span><h2>Meet the team.</h2></div><p>Connect with the people building, learning and creating in ${escapeHTML(team.name)}.</p></div>
        <div class="detail-roster-group">
          <div class="detail-group-heading"><h3>Team leadership</h3><span>${String(roster.leaders.length).padStart(2, '0')} PROFILES</span></div>
          <div class="people-grid detail-people-grid">${leaderCards}</div>
        </div>
        <div class="detail-roster-group">
          <div class="detail-group-heading"><h3>Team members</h3><span>${String(roster.teammates.length).padStart(2, '0')} PROFILES</span></div>
          <div class="people-grid detail-people-grid">${memberCards}</div>
        </div>
      </section>
      <div class="detail-page-footer"><img src="/gdg-cit-logo.png" alt="" /><span>GOOGLE DEVELOPER GROUPS ON CAMPUS · CAMBRIDGE INSTITUTE OF TECHNOLOGY</span><a href="#teams">Explore another team ${icon('arrowUpRight')}</a></div>
    </div>`;
}

function eventGallery(event) {
  const images = event.galleryImages || [];
  if (!images.length) {
    return `<div class="event-gallery-empty"><span>${icon('image')}</span><strong>Gallery not available in the supplied archive</strong><p>The previous website ZIP did not contain event photographs for this event. The event details are still available here.</p></div>`;
  }
  return `<div class="event-gallery-grid">${images.map((src, index) => `
    <a class="event-gallery-item" href="${escapeHTML(src)}" target="_blank" rel="noopener noreferrer">
      <img src="${escapeHTML(src)}" alt="${escapeHTML(event.title)} — event photo ${index + 1}" loading="lazy" />
      <span>${String(index + 1).padStart(2, '0')}</span>
    </a>`).join('')}</div>`;
}

function eventHighlights(event) {
  const highlights = event.highlights || [];
  if (!highlights.length) return '';
  return `<section class="event-detail-section"><span class="detail-kicker">03 / HIGHLIGHTS</span><h2>What made it special.</h2><div class="event-detail-highlights">${highlights.map((item, index) => `
    <article class="event-detail-highlight"><span>${String(index + 1).padStart(2, '0')}</span><div><h3>${escapeHTML(item.label || item.title || '')}</h3><p>${escapeHTML(item.value || item.text || '')}</p></div></article>`).join('')}</div></section>`;
}

function renderEventDetail(event) {
  const agenda = event.agenda || [];
  return `
    <div class="detail-page detail-page--event detail-page--event-${escapeHTML(event.accent || 'blue')}">
      <div class="detail-nav">
        <a class="detail-back" href="#events">${icon('arrow')} <span>Back to events</span></a>
        <a class="detail-brand" href="#home" aria-label="GDG on Campus CIT home"><img src="/gdg-cit-wordmark.png" alt="Google Developer Group — Cambridge Institute of Technology" /></a>
      </div>
      <section class="event-detail-hero">
        <div class="event-detail-cover">${eventImage(event)}</div>
        <div class="event-detail-hero-copy">
          <span class="detail-kicker">${escapeHTML(event.category)} · ${escapeHTML(event.date)}</span>
          <h1>${escapeHTML(event.title)}</h1>
          <p>${escapeHTML(event.summary)}</p>
          <div class="event-detail-meta"><span>${icon('calendar')} ${escapeHTML(event.date)}</span><span>${icon('map')} ${escapeHTML(event.venue)}</span></div>
        </div>
      </section>
      <section class="event-detail-layout">
        <div class="event-detail-main">
          <section class="event-detail-section"><span class="detail-kicker">01 / THE EVENT</span><h2>About this event.</h2><p class="event-detail-description">${escapeHTML(event.fullDescription || event.summary).replace(/\n/g, '<br /><br />')}</p></section>
          <section class="event-detail-section"><span class="detail-kicker">02 / MOMENTS</span><h2>Event gallery.</h2>${eventGallery(event)}</section>
          ${event.featuredPerson ? `<section class="event-detail-section"><span class="detail-kicker">03 / SESSION SPOTLIGHT</span><h2>Featured speaker.</h2><article class="event-speaker-card"><img src="${escapeHTML(event.featuredPerson.image)}" alt="${escapeHTML(event.featuredPerson.name)}" loading="lazy" /><div><h3>${escapeHTML(event.featuredPerson.name)}</h3><p>${escapeHTML(event.featuredPerson.role)}</p></div></article></section>` : ''}
          ${eventHighlights(event)}
          ${agenda.length ? `<section class="event-detail-section"><span class="detail-kicker">04 / RUN OF SHOW</span><h2>Event flow.</h2><ol class="event-agenda">${agenda.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}</ol></section>` : ''}
        </div>
        <aside class="event-detail-sidebar">
          <div class="event-fact-card"><span>${icon('calendar')}</span><small>DATE</small><strong>${escapeHTML(event.date)}</strong></div>
          <div class="event-fact-card"><span>${icon('map')}</span><small>VENUE</small><strong>${escapeHTML(event.venue)}</strong></div>
          <div class="event-fact-card"><span>${icon('users')}</span><small>FORMAT</small><strong>${escapeHTML(event.category)}</strong></div>
          ${event.participation ? `<div class="event-fact-card"><span>${icon('spark')}</span><small>PARTICIPATION</small><strong>${escapeHTML(event.participation)}</strong></div>` : ''}
        </aside>
      </section>
      <div class="detail-page-footer"><img src="/gdg-cit-logo.png" alt="" /><span>EVENT ARCHIVE · GDG ON CAMPUS · CAMBRIDGE INSTITUTE OF TECHNOLOGY</span><a href="#events">Back to all events ${icon('arrowUpRight')}</a></div>
    </div>`;
}

function renderDetailFromHash() {
  if (!detailLayer) return;
  const teamMatch = window.location.hash.match(/^#team\/([^/]+)$/);
  const eventMatch = window.location.hash.match(/^#event\/([^/]+)$/);
  if (teamMatch) {
    const team = data.TEAMS.find((item) => item.id === decodeURIComponent(teamMatch[1]));
    if (team) {
      detailLayer.innerHTML = renderTeamDetail(team);
      detailLayer.hidden = false;
      document.body.classList.add('detail-open');
      detailLayer.scrollTop = 0;
      attachPhotoFallbacks(detailLayer);
      return;
    }
  }
  if (eventMatch) {
    const event = data.EVENTS.find((item) => item.id === decodeURIComponent(eventMatch[1]));
    if (event) {
      detailLayer.innerHTML = renderEventDetail(event);
      detailLayer.hidden = false;
      document.body.classList.add('detail-open');
      detailLayer.scrollTop = 0;
      attachPhotoFallbacks(detailLayer);
      return;
    }
  }
  detailLayer.hidden = true;
  detailLayer.innerHTML = '';
  document.body.classList.remove('detail-open');
}

window.addEventListener('hashchange', renderDetailFromHash);
document.addEventListener('click', (event) => {
  const teamTile = event.target.closest('[data-team-open]');
  if (teamTile && !event.target.closest('a, button')) {
    window.location.hash = `team/${teamTile.dataset.teamOpen}`;
    return;
  }
  const eventTile = event.target.closest('[data-event-open]');
  if (eventTile && !event.target.closest('a, button')) {
    window.location.hash = `event/${eventTile.dataset.eventOpen}`;
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && detailLayer && !detailLayer.hidden) {
    window.location.hash = detailLayer.querySelector('.detail-page--team') ? 'teams' : 'events';
    return;
  }
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-team-open], [data-event-open]')) {
    event.preventDefault();
    const tile = event.target;
    window.location.hash = tile.dataset.teamOpen ? `team/${tile.dataset.teamOpen}` : `event/${tile.dataset.eventOpen}`;
  }
});
renderDetailFromHash();

function attachPhotoFallbacks(root = document) {
  root.querySelectorAll('img.person-photo, .team-mini-person img, .team-lead-preview img, .advisor-photo img, .person-photo-wrap img').forEach((img) => {
    img.addEventListener('error', () => {
      img.classList.add('image-unavailable');
      img.alt = 'Profile image unavailable';
    }, { once: true });
  });
}

function renderDirectory(filter = 'all', search = '') {
  const grid = document.querySelector('#people-grid');
  const count = document.querySelector('#directory-count');
  const empty = document.querySelector('#people-empty');
  if (!grid) return;
  const source = filter === 'all'
    ? uniqueRoster
    : rosterEntries.filter((person) => person.teamId === filter);
  const query = search.trim().toLowerCase();
  const people = source.filter((person) => {
    const teams = person.teamNames || [person.teamName];
    return `${person.name} ${person.role} ${teams.join(' ')}`.toLowerCase().includes(query);
  });
  grid.innerHTML = people.map((person) => teamProfileCard(person, person.teamNames || [person.teamName])).join('');
  count.textContent = `${people.length} ${people.length === 1 ? 'person' : 'people'}`;
  empty.hidden = people.length > 0;
  attachPhotoFallbacks(grid);
  observeReveals(grid);
}

let activeFilter = 'all';
const searchInput = document.querySelector('#people-search');
document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((tab) => tab.classList.toggle('is-active', tab === button));
    renderDirectory(activeFilter, searchInput?.value || '');
  });
});
searchInput?.addEventListener('input', () => renderDirectory(activeFilter, searchInput.value));
document.querySelectorAll('[data-filter-team]').forEach((link) => {
  link.addEventListener('click', () => {
    const teamId = link.dataset.filterTeam;
    const tab = document.querySelector(`[data-filter="${CSS.escape(teamId)}"]`);
    if (tab) {
      activeFilter = teamId;
      document.querySelectorAll('[data-filter]').forEach((item) => item.classList.toggle('is-active', item === tab));
      renderDirectory(activeFilter, '');
    }
  });
});

const siteHeader = document.querySelector('.site-header');
const updateHeaderOnScroll = () => {
  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 36);
};
window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuToggle.innerHTML = icon(open ? 'close' : 'menu');
  nav.classList.toggle('is-open', open);
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  if (menuToggle) { menuToggle.innerHTML = icon('menu'); menuToggle.setAttribute('aria-label', 'Open navigation'); }
}));

document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const wasOpen = item.classList.contains('is-open');
    document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
      openItem.classList.remove('is-open');
      openItem.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
    });
    if (!wasOpen) {
      item.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});


const contactForm = document.querySelector('#contact-form');
contactForm?.addEventListener('submit', (submitEvent) => {
  submitEvent.preventDefault();
  if (!contactForm.reportValidity()) return;
  const values = new FormData(contactForm);
  const enquiryType = String(values.get('enquiryType') || 'General enquiry');
  const subject = `GDG on Campus CIT — ${enquiryType}`;
  const body = [
    `Name: ${values.get('name') || ''}`,
    `Email: ${values.get('email') || ''}`,
    `Organization: ${values.get('organization') || 'Not provided'}`,
    `Enquiry type: ${enquiryType}`,
    '',
    'Message:',
    String(values.get('message') || ''),
  ].join('\n');
  const composeUrl = buildGmailComposeUrl({ subject, body });
  const composeWindow = window.open(composeUrl, '_blank');
  if (composeWindow) composeWindow.opener = null;
  else window.location.assign(composeUrl);
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function observeReveals(root = document) {
  root.querySelectorAll('.reveal:not(.is-visible)').forEach((element) => revealObserver.observe(element));
}

if (!reducedMotion) observeReveals();
else document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));

const teamSection = document.querySelector('.team-scroll-section');
const teamStage = document.querySelector('.team-stage');
const teamTrack = document.querySelector('.team-track');
const teamProgress = document.querySelector('.team-progress-line i');
const teamCurrent = document.querySelector('.team-current');
const teamFoot = document.querySelector('.team-stage-foot-right');
const teamDots = [...document.querySelectorAll('[data-team-dot]')];
let scrollFrame = 0;
let activeTeamIndex = -1;
let teamScrollMetrics = { top: 0, distance: 1, maxTranslate: 0 };

function refreshTeamScrollMetrics() {
  if (!teamSection || !teamStage || !teamTrack) return;
  teamScrollMetrics = {
    top: teamSection.getBoundingClientRect().top + window.scrollY,
    distance: Math.max(1, teamSection.offsetHeight - window.innerHeight),
    maxTranslate: Math.max(0, teamTrack.scrollWidth - teamStage.clientWidth),
  };
}

function setTeamIndex(index) {
  const safe = Math.min(data.TEAMS.length - 1, Math.max(0, index));
  if (safe === activeTeamIndex) return;
  activeTeamIndex = safe;
  teamDots.forEach((dot, i) => dot.classList.toggle('is-active', i === safe));
  teamTrack?.querySelectorAll('[data-team-panel]').forEach((panel, i) => {
    panel.classList.toggle('is-active', i === safe);
    panel.setAttribute('aria-current', i === safe ? 'true' : 'false');
  });
  if (teamCurrent) teamCurrent.textContent = String(safe + 1).padStart(2, '0');
  if (teamFoot) teamFoot.textContent = `${String(safe + 1).padStart(2, '0')} — 05`;
  if (teamProgress) teamProgress.style.transform = `scaleX(${(safe + 1) / data.TEAMS.length})`;
}

function updateTeamScroll() {
  scrollFrame = 0;
  if (!teamSection || !teamStage || !teamTrack || window.innerWidth <= 900) return;
  const progress = Math.max(0, Math.min(1,
    (window.scrollY - teamScrollMetrics.top) / teamScrollMetrics.distance
  ));
  teamTrack.style.transform = `translate3d(${-teamScrollMetrics.maxTranslate * progress}px, 0, 0)`;
  setTeamIndex(Math.min(data.TEAMS.length - 1, Math.floor(progress * data.TEAMS.length)));
}

function requestTeamScrollUpdate() {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateTeamScroll);
}

function handleTeamResize() {
  refreshTeamScrollMetrics();
  requestTeamScrollUpdate();
}

window.addEventListener('scroll', requestTeamScrollUpdate, { passive: true });
window.addEventListener('resize', handleTeamResize, { passive: true });
refreshTeamScrollMetrics();
teamDots.forEach((dot) => dot.addEventListener('click', () => {
  if (window.innerWidth <= 900) {
    document.querySelector(`[data-team-panel="${CSS.escape(data.TEAMS[Number(dot.dataset.teamDot)].id)}"]`)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', inline: 'start', block: 'nearest' });
  } else if (teamSection) {
    const index = Number(dot.dataset.teamDot);
    const destination = teamScrollMetrics.top + (teamScrollMetrics.distance * index / (data.TEAMS.length - 1));
    window.scrollTo({ top: destination, behavior: reducedMotion ? 'auto' : 'smooth' });
  }
}));

if (window.innerWidth <= 900 && teamTrack) {
  const panelObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    const index = data.TEAMS.findIndex((team) => team.id === visible.target.dataset.teamPanel);
    if (index >= 0) setTeamIndex(index);
  }, { root: teamTrack, threshold: [0.3, 0.55, 0.75] });
  teamTrack.querySelectorAll('[data-team-panel]').forEach((panel) => panelObserver.observe(panel));
}

attachPhotoFallbacks();
requestTeamScrollUpdate();
