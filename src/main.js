import data from './data.js';

const COMMUNITY_URL =
  'https://gdg.community.dev/gdg-on-campus-cambridge-institute-of-technology-bengaluru-india/';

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

const escapeHTML = (value = '') =>
  String(value).replace(/[&<>"']/g, (char) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])
  );

const GDG_MINI_LOGO = `<svg width="18" height="12" viewBox="0 0 120 78" fill="none" aria-hidden="true" style="display:block;flex-shrink:0;"><rect x="11" y="21" width="44" height="20" rx="10" transform="rotate(-36 33 31)" fill="#EA4335" stroke="#202124" stroke-width="5"/><rect x="11" y="37" width="44" height="20" rx="10" transform="rotate(36 33 47)" fill="#4285F4" stroke="#202124" stroke-width="5"/><rect x="65" y="37" width="44" height="20" rx="10" transform="rotate(-36 87 47)" fill="#FBBC04" stroke="#202124" stroke-width="5"/><rect x="65" y="21" width="44" height="20" rx="10" transform="rotate(36 87 31)" fill="#34A853" stroke="#202124" stroke-width="5"/></svg>`;

function icon(name) {
  const paths = {
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    arrowBack: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    arrowUpRight: '<path d="M7 17 17 7M7 7h10v10"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    linkedin: '<path d="M7 9v8M7 6.5v.1M11 17v-8h3.5a3 3 0 0 1 3 3v5M11 12a3 3 0 0 1 6 0"/><rect x="3" y="3" width="18" height="18" rx="4"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19 5.2 4.8 4.8 0 0 0 18.9 2S17.7 1.6 15 3.3a13.5 13.5 0 0 0-7 0C5.3 1.6 4.1 2 4.1 2A4.8 4.8 0 0 0 4 5.2a5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V22"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    map: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-11-4 14"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.3-2 4.5-2 4.5s3.2-.5 4.5-2c.7-.8.7-2 0-2.6-.6-.7-1.8-.7-2.5.1Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.5A12.5 12.5 0 0 1 22 2c0 2.8-.8 7-6.5 11A22 22 0 0 1 12 15Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>',
  };
  return `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.code}</svg>`;
}

function socialButtons(socials = {}, name = '', withLabel = false) {
  const keys = [
    ['linkedin', 'LinkedIn'],
    ['github', 'GitHub'],
    ['instagram', 'Instagram'],
  ];
  return keys
    .filter(([k]) => socials?.[k])
    .map(([k, label]) =>
      withLabel
        ? `<a href="${escapeHTML(socials[k])}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(name)} on ${label}">${icon(k)}<span>${label}</span></a>`
        : `<a class="social-link" href="${escapeHTML(socials[k])}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(name)} on ${label}" title="${label}">${icon(k)}</a>`
    )
    .join('');
}

const rosterEntries = data.TEAMS.flatMap((team) => {
  const roster = data.TEAM_ROSTERS[team.id];
  return [...roster.leaders, ...roster.teammates].map((p) => ({
    ...p,
    teamId: team.id,
    teamName: team.name,
    accent: team.accent,
  }));
});

const uniqueRoster = [
  ...rosterEntries
    .reduce((map, person) => {
      const key = person.name.trim().toLowerCase();
      if (!map.has(key)) map.set(key, { ...person, teamNames: [person.teamName] });
      else {
        const entry = map.get(key);
        if (!entry.teamNames.includes(person.teamName)) entry.teamNames.push(person.teamName);
      }
      return map;
    }, new Map())
    .values(),
];

const teamCount = (id) => {
  const r = data.TEAM_ROSTERS[id];
  return r ? r.leaders.length + r.teammates.length : 0;
};

function memberAboutCopy(person, teamNames = []) {
  const role = String(person.role || 'Member').toLowerCase();
  const teams = teamNames.filter(Boolean).join(' and ') || person.teamName || 'the GDG on Campus community';
  if (role.includes('lead')) return 'Helps guide the ' + teams + ' community, making space for shared learning, practical ideas and collaborative building.';
  if (role.includes('spoc') || role.includes('point of contact')) return 'Helps connect ' + teams + ' with the wider chapter, keeping communication, participation and collaboration moving.';
  if (role.includes('coordinator')) return 'Supports the people and planning behind ' + teams + ', helping the community stay connected and make progress together.';
  return 'A valued part of ' + teams + ', bringing a fresh perspective to shared learning, teamwork and the process of turning ideas into projects.';
}

function renderMiniPass(person, teamNames = []) {
  const accent = person.accent || 'blue';
  const name = escapeHTML(person.name || 'GDGoC Member');
  const role = escapeHTML(person.role || 'Member');
  const teams = teamNames.filter(Boolean);
  const teamLabel = escapeHTML(teams.join(' · ') || person.teamName || 'Community');
  const about = escapeHTML(memberAboutCopy(person, teams));
  return `
    <article class="pass-card id-accent--${escapeHTML(accent)} reveal" tabindex="0" role="button" aria-pressed="false" aria-label="Flip member card for ${name}">
      <div class="pass-card-inner">
        <div class="pass-card-face pass-card-front">
          <div class="pass-strip"><span>GDGoC</span><span class="pass-notch" aria-hidden="true"></span><span>CIT</span></div>
          <div class="pass-photo-wrap">
            <img class="pass-photo" src="${escapeHTML(person.photoUrl || '')}" alt="${name}" loading="lazy" decoding="async" />
            <span class="pass-role">${role}</span>
          </div>
          <div class="pass-body">
            <div><p class="pass-team">${teamLabel}</p><h3>${name}</h3><p class="pass-role-inline">${role}</p></div>
            <span class="pass-flip-hint">TAP TO MEET ↻</span>
          </div>
        </div>
        <div class="pass-card-face pass-card-back">
          <div class="pass-back-content">
            <div class="pass-back-top"><span>GDGoC CIT // MEMBER</span><span class="pass-back-star" aria-hidden="true">✳</span></div>
            <div class="pass-back-person"><span class="pass-back-role">${role}</span><h3>${name}</h3><p class="pass-back-team">${teamLabel}</p></div>
            <div class="pass-about-block"><span class="pass-about-label">A LITTLE ABOUT THEM</span><p>${about}</p></div>
            <div class="pass-back-bottom"><div class="social-row">${socialButtons(person.socials, person.name)}</div><span class="pass-flip-hint">TAP TO RETURN ↺</span></div>
          </div>
        </div>
      </div>
    </article>`;
}
function renderLeaderBadge(person, serial, accent) {
  const starColors = { blue: '#FBBC04', green: '#FF64A2', red: '#FBBC04', yellow: '#4285F4' };
  const star = starColors[accent] || '#FBBC04';
  return `
    <div class="id-card-slot id-accent--${escapeHTML(accent)}" tabindex="0" role="button" aria-label="Flip ID badge for ${escapeHTML(person.name)}">
      <div class="id-card-tilt">
        <div class="id-card-inner">
          <div class="id-face">
            <div class="id-glare" aria-hidden="true"></div>
            <div class="id-lanyard-band">
              <span>GDGoC CIT</span>
              <span class="id-punch-slot" aria-hidden="true"></span>
              <span>2026–27</span>
            </div>
            <div class="id-photo-stage">
              <svg class="id-corner-star" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <path d="M20 2L24.5 15.5L38 20L24.5 24.5L20 38L15.5 24.5L2 20L15.5 15.5L20 2Z" fill="${star}" stroke="#202124" stroke-width="2.5" stroke-linejoin="round"/>
              </svg>
              <div class="id-photo-frame">
                <img src="${escapeHTML(person.photoUrl)}" alt="${escapeHTML(person.name)}" loading="lazy" />
                <span class="id-corner-tag">PASS // ${serial}</span>
              </div>
            </div>
            <div class="id-meta">
              <div>
                <span class="id-role-pill">${escapeHTML(person.role)}</span>
                <h3 class="id-name">${escapeHTML(person.name)}</h3>
                <p class="id-sub">GDG on Campus · CIT Bengaluru</p>
              </div>
              <div class="id-barcode-row">
                <span class="id-barcode-bars" aria-hidden="true"></span>
                <span>GDG-${serial}</span>
              </div>
            </div>
          </div>

          <div class="id-face id-face--back">
            <div class="id-back-body">
              <div class="id-back-top">
                <img src="/gdg-cit-logo.png" alt="GDG logo" style="height:28px;width:auto;" />
                <span style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;font-weight:700;">CORE // ${serial}</span>
              </div>
              <div class="id-back-info">
                <h4>${escapeHTML(person.name)}</h4>
                <p>
                  ROLE: ${escapeHTML(person.role)}<br/>
                  ACCESS: ALL 05 DOMAINS<br/>
                  CHAPTER: CAMBRIDGE INST. OF TECH<br/>
                  DOMAIN: gdgcit.in
                </p>
              </div>
              <div class="id-back-socials">${socialButtons(person.socials, person.name, true)}</div>
              <div class="id-back-foot">
                <span>VERIFIED BUILDER</span>
                <span>TAP TO FLIP ↺</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function renderEventVisual(event) {
  if (event.coverImageUrl) {
    return `<img class="event-cover-photo" src="${escapeHTML(event.coverImageUrl)}" alt="${escapeHTML(event.title)}" loading="lazy" />`;
  }
  const color = event.accent || 'blue';
  return `
    <div class="event-poster event-poster--${escapeHTML(color)}">
      <small>${escapeHTML(event.category.toUpperCase())} // CIT</small>
      <strong>${escapeHTML(event.title)}</strong>
      <small>GDGoC BENGALURU · ${escapeHTML(event.date)}</small>
    </div>`;
}

function renderBanner4() {
  const row1 = `
    <span class="b4-pill" style="background:#4285F4;color:#FFFFFF;">${GDG_MINI_LOGO}<span>GDGoC CIT</span></span>
    <span class="b4-pill" style="background:#EA4335;color:#FFFFFF;"><svg width="13" height="13" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M12 1C12.5 7.5 16.5 11.5 23 12C16.5 12.5 12.5 16.5 12 23C11.5 16.5 7.5 12.5 1 12C7.5 11.5 11.5 7.5 12 1Z"/></svg><span>BUILD • LEARN • CONNECT</span></span>
    <span class="b4-pill" style="background:#34A853;color:#FFFFFF;">${GDG_MINI_LOGO}<span>AI/ML &amp; ROBOTICS</span></span>
    <span class="b4-pill" style="background:#FBBC04;color:#202124;"><svg width="13" height="13" viewBox="0 0 24 24" fill="#202124" aria-hidden="true"><path d="M12 1C12.5 7.5 16.5 11.5 23 12C16.5 12.5 12.5 16.5 12 23C11.5 16.5 7.5 12.5 1 12C7.5 11.5 11.5 7.5 12 1Z"/></svg><span>WEB &amp; DEVOPS</span></span>
    <span class="b4-pill" style="background:#FF64A2;color:#FFFFFF;">${GDG_MINI_LOGO}<span>CYBER &amp; BLOCKCHAIN</span></span>
    <span class="b4-pill" style="background:#4285F4;color:#FFFFFF;"><svg width="13" height="13" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M12 1C12.5 7.5 16.5 11.5 23 12C16.5 12.5 12.5 16.5 12 23C11.5 16.5 7.5 12.5 1 12C7.5 11.5 11.5 7.5 12 1Z"/></svg><span>MARKETING &amp; CURATION</span></span>
    <span class="b4-pill" style="background:#EA4335;color:#FFFFFF;">${GDG_MINI_LOGO}<span>SOCIAL &amp; UX</span></span>
    <span class="b4-pill" style="background:#34A853;color:#FFFFFF;"><svg width="13" height="13" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M12 1C12.5 7.5 16.5 11.5 23 12C16.5 12.5 12.5 16.5 12 23C11.5 16.5 7.5 12.5 1 12C7.5 11.5 11.5 7.5 12 1Z"/></svg><span>CIT BENGALURU</span></span>`;

  const row2 = `
    <span class="b4-outline-item"><span class="b4-outline-text">GDGoC CIT</span><span class="anim-spin inline-flex-item"><svg width="20" height="20" viewBox="0 0 32 32" fill="none"><path d="M16 4V28M4 16H28M7.5 7.5L24.5 24.5M24.5 7.5L7.5 24.5" stroke="#1A73E8" stroke-width="2.6" stroke-linecap="round"/></svg></span></span>
    <span class="b4-outline-item"><span class="b4-outline-text">BUILD • LEARN • CONNECT</span><svg width="12" height="19" viewBox="0 0 30 48" fill="none"><path d="M24 6C11 9 5 16 5 24C5 32 11 39 24 42V33C17 31 14 28 14 24C14 20 17 17 24 15V6Z" fill="#FFA000" stroke="#1E1E1E" stroke-width="2.5" stroke-linejoin="round"/></svg></span>
    <span class="b4-outline-item"><span class="b4-outline-text">AI/ML &amp; ROBOTICS</span><svg width="19" height="19" viewBox="0 0 44 40" fill="none"><path d="M11 26C7 26 5 23 5 18C5 11 10 6 17 5L18.5 9C14 11 12 13 12 16C15 16 18 18 18 21.5C18 24.5 15 26 11 26Z" fill="#1A73E8" stroke="#1E1E1E" stroke-width="2.4" stroke-linejoin="round"/><path d="M30 26C26 26 24 23 24 18C24 11 29 6 36 5L37.5 9C33 11 31 13 31 16C34 16 37 18 37 21.5C37 24.5 34 26 30 26Z" fill="#1A73E8" stroke="#1E1E1E" stroke-width="2.4" stroke-linejoin="round"/></svg></span>
    <span class="b4-outline-item"><span class="b4-outline-text">WEB &amp; DEVOPS</span><svg width="30" height="11" viewBox="0 0 58 20" fill="none"><circle cx="10" cy="10" r="7" fill="#7ADFFF" stroke="#1E1E1E" stroke-width="2.4"/><circle cx="29" cy="10" r="7" fill="#7ADFFF" stroke="#1E1E1E" stroke-width="2.4"/><circle cx="48" cy="10" r="7" fill="#7ADFFF" stroke="#1E1E1E" stroke-width="2.4"/></svg></span>
    <span class="b4-outline-item"><span class="b4-outline-text">CYBER &amp; BLOCKCHAIN</span><span class="anim-spin inline-flex-item"><svg width="20" height="20" viewBox="0 0 32 32" fill="none"><path d="M16 4V28M4 16H28M7.5 7.5L24.5 24.5M24.5 7.5L7.5 24.5" stroke="#1A73E8" stroke-width="2.6" stroke-linecap="round"/></svg></span></span>
    <span class="b4-outline-item"><span class="b4-outline-text">MARKETING &amp; CURATION</span><svg width="12" height="19" viewBox="0 0 30 48" fill="none"><path d="M24 6C11 9 5 16 5 24C5 32 11 39 24 42V33C17 31 14 28 14 24C14 20 17 17 24 15V6Z" fill="#FFA000" stroke="#1E1E1E" stroke-width="2.5" stroke-linejoin="round"/></svg></span>
    <span class="b4-outline-item"><span class="b4-outline-text">SOCIAL &amp; UX</span><svg width="30" height="11" viewBox="0 0 58 20" fill="none"><circle cx="10" cy="10" r="7" fill="#7ADFFF" stroke="#1E1E1E" stroke-width="2.4"/><circle cx="29" cy="10" r="7" fill="#7ADFFF" stroke="#1E1E1E" stroke-width="2.4"/><circle cx="48" cy="10" r="7" fill="#7ADFFF" stroke="#1E1E1E" stroke-width="2.4"/></svg></span>`;

  return `
    <div class="b4-stage" aria-hidden="true">
      <div class="marquee-viewport" style="--base-dur:28s;">
        <div class="marquee-track">${row1}</div>
        <div class="marquee-track">${row1}</div>
      </div>
      <div class="marquee-viewport" style="--base-dur:32s;">
        <div class="marquee-track opp">${row2}</div>
        <div class="marquee-track opp">${row2}</div>
      </div>
    </div>`;
}

function renderBentoGrid() {
  return `
    <div id="bentoGrid" class="bento-grid layout-classic">
      <article class="domain-card card-ai" tabindex="0" role="button" data-domain="ai-ml-robotics">
        <div class="card-top">
          <span class="card-index">01</span>
          <span class="card-affordance"><span class="pin-dot"></span><span>${teamCount('ai-ml-robotics')} builders</span><span class="card-plus">+</span></span>
        </div>
        <div class="card-body">
          <h3 class="card-title">AI/ML &amp; Robotics</h3>
          <p class="card-sub">Models, vision &amp; autonomous bots</p>
        </div>
        <div class="card-sticker" style="--s-rot:-6deg;--s-rot-hover:3deg;" aria-hidden="true">
          <svg width="164" height="150" viewBox="0 0 116 106" fill="none">
            <path d="M40 12H30C21 12 17 18 17 27V40L6 53L17 66V79C17 88 21 94 30 94H40V77H33V64L24 53L33 42V29H40V12Z" fill="#D3F8D6" stroke="#202124" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="M76 12H86C95 12 99 18 99 27V40L110 53L99 66V79C99 88 95 94 86 94H76V77H83V64L92 53L83 42V29H76V12Z" fill="#D3F8D6" stroke="#202124" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="card-drawer"><div class="card-drawer-inner"><div class="drawer-content">
          <div class="tags-list">
            <span class="focus-tag"><span class="tag-dot"></span>LLMs &amp; Agents</span>
            <span class="focus-tag"><span class="tag-dot"></span>Computer Vision</span>
            <span class="focus-tag"><span class="tag-dot"></span>ROS 2 &amp; Drones</span>
            <span class="focus-tag"><span class="tag-dot"></span>Edge ML</span>
          </div>
        </div></div></div>
      </article>

      <article class="domain-card card-web" tabindex="0" role="button" data-domain="web-dev-devops">
        <div class="card-top">
          <span class="card-index">02</span>
          <span class="card-affordance"><span class="pin-dot"></span><span>${teamCount('web-dev-devops')} builders</span><span class="card-plus">+</span></span>
        </div>
        <div class="card-body">
          <h3 class="card-title">Web &amp; DevOps</h3>
          <p class="card-sub">Full-stack apps to live cloud</p>
        </div>
        <div class="card-sticker" style="--s-rot:-4deg;--s-rot-hover:5deg;" aria-hidden="true">
          <svg class="web-sticker-arrow" width="152" height="108" viewBox="0 0 112 80" fill="none">
            <path d="M12 28H60V10L100 40L60 70V52H12V28Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round"/>
            <path d="M12 28H60V10L100 40L60 70V52H12V28Z" fill="#EA4335" stroke="#202124" stroke-width="5.5" stroke-linejoin="round"/>
          </svg>
          <svg class="web-sticker-asterisk" width="132" height="132" viewBox="0 0 100 100" fill="none">
            <g class="asterisk-spin">
              <path d="M50 10V90M10 50H90M21.7 21.7L78.3 78.3M78.3 21.7L21.7 78.3" stroke="#FFFFFF" stroke-width="22" stroke-linecap="round"/>
              <path d="M50 10V90M10 50H90M21.7 21.7L78.3 78.3M78.3 21.7L21.7 78.3" stroke="#1A73E8" stroke-width="14" stroke-linecap="round"/>
              <circle cx="50" cy="50" r="10" fill="#FBBC04" stroke="#202124" stroke-width="4.5"/>
            </g>
          </svg>
        </div>
        <div class="card-drawer"><div class="card-drawer-inner"><div class="drawer-content">
          <div class="tags-list">
            <span class="focus-tag"><span class="tag-dot"></span>Full-Stack</span>
            <span class="focus-tag"><span class="tag-dot"></span>Cloud &amp; Docker</span>
            <span class="focus-tag"><span class="tag-dot"></span>CI/CD Pipelines</span>
            <span class="focus-tag"><span class="tag-dot"></span>APIs &amp; WebPerf</span>
          </div>
        </div></div></div>
      </article>

      <article class="domain-card card-cyber" tabindex="0" role="button" data-domain="cybersecurity-blockchain">
        <div class="card-top">
          <span class="card-index">03</span>
          <span class="card-affordance"><span class="pin-dot"></span><span>${teamCount('cybersecurity-blockchain')} builders</span><span class="card-plus">+</span></span>
        </div>
        <div class="card-body">
          <h3 class="card-title">Cyber &amp; Blockchain</h3>
          <p class="card-sub">Defense, CTFs &amp; decentralized code</p>
        </div>
        <div class="card-sticker" style="--s-rot:6deg;--s-rot-hover:-4deg;" aria-hidden="true">
          <svg width="132" height="132" viewBox="0 0 88 88" fill="none">
            <path d="M26 8H42V26H46V8H62V26H80V42H62V46H80V62H62V80H46V62H42V80H26V62H8V46H26V42H8V26H26V8ZM42 42V46H46V42H42Z" fill="#0066FF" stroke="#202124" stroke-width="5.2" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="card-drawer"><div class="card-drawer-inner"><div class="drawer-content">
          <div class="tags-list">
            <span class="focus-tag"><span class="tag-dot"></span>CTFs &amp; AppSec</span>
            <span class="focus-tag"><span class="tag-dot"></span>Smart Contracts</span>
            <span class="focus-tag"><span class="tag-dot"></span>Web3 Infra</span>
            <span class="focus-tag"><span class="tag-dot"></span>Threat Labs</span>
          </div>
        </div></div></div>
      </article>

      <article class="domain-card card-marketing" tabindex="0" role="button" data-domain="marketing-curation">
        <div class="card-top">
          <span class="card-index">04</span>
          <span class="card-affordance"><span class="pin-dot"></span><span>${teamCount('marketing-curation')} builders</span><span class="card-plus">+</span></span>
        </div>
        <div class="card-body">
          <h3 class="card-title">Marketing &amp; Curation</h3>
          <p class="card-sub">Stories, launches &amp; community voice</p>
        </div>
        <div class="card-sticker" style="--s-rot:-5deg;--s-rot-hover:5deg;" aria-hidden="true">
          <svg width="142" height="122" viewBox="0 0 110 96" fill="none">
            <path d="M28 24C39 24 46 31 46 44C46 61 34 73 16 76L12 65C23 62 28 56 28 49C20 49 13 43 13 35C13 28 19 24 28 24Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round"/>
            <path d="M76 24C87 24 94 31 94 44C94 61 82 73 64 76L60 65C71 62 76 56 76 49C68 49 61 43 61 35C61 28 67 24 76 24Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round"/>
            <path d="M28 24C39 24 46 31 46 44C46 61 34 73 16 76L12 65C23 62 28 56 28 49C20 49 13 43 13 35C13 28 19 24 28 24Z" fill="#1A73E8" stroke="#202124" stroke-width="5.2" stroke-linejoin="round"/>
            <path d="M76 24C87 24 94 31 94 44C94 61 82 73 64 76L60 65C71 62 76 56 76 49C68 49 61 43 61 35C61 28 67 24 76 24Z" fill="#1A73E8" stroke="#202124" stroke-width="5.2" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="card-drawer"><div class="card-drawer-inner"><div class="drawer-content">
          <div class="tags-list">
            <span class="focus-tag"><span class="tag-dot"></span>Campaigns</span>
            <span class="focus-tag"><span class="tag-dot"></span>Speaker Curation</span>
            <span class="focus-tag"><span class="tag-dot"></span>Content &amp; Copy</span>
            <span class="focus-tag"><span class="tag-dot"></span>Campus Reach</span>
          </div>
        </div></div></div>
      </article>

      <article class="domain-card card-social" tabindex="0" role="button" data-domain="social-ux-design">
        <div class="card-top">
          <span class="card-index">05</span>
          <span class="card-affordance"><span class="pin-dot"></span><span>${teamCount('social-ux-design')} builders</span><span class="card-plus">+</span></span>
        </div>
        <div class="card-body">
          <h3 class="card-title">Social &amp; UX</h3>
          <p class="card-sub">Interfaces, motion &amp; visual craft</p>
        </div>
        <div class="card-sticker" style="--s-rot:5deg;--s-rot-hover:-4deg;" aria-hidden="true">
          <svg width="144" height="128" viewBox="0 0 116 106" fill="none">
            <path d="M48 12C76 18 89 33 89 50C89 67 76 82 48 88V69C63 65 69 59 69 50C69 41 63 35 48 31V12Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="12" stroke-linejoin="round"/>
            <path d="M48 12C76 18 89 33 89 50C89 67 76 82 48 88V69C63 65 69 59 69 50C69 41 63 35 48 31V12Z" fill="#FF64A2" stroke="#202124" stroke-width="5" stroke-linejoin="round"/>
            <circle cx="20" cy="88" r="10.5" fill="#7ADFFF" stroke="#202124" stroke-width="4.5"/>
            <circle cx="48" cy="92" r="10.5" fill="#7ADFFF" stroke="#202124" stroke-width="4.5"/>
            <circle cx="76" cy="88" r="10.5" fill="#7ADFFF" stroke="#202124" stroke-width="4.5"/>
          </svg>
        </div>
        <div class="card-drawer"><div class="card-drawer-inner"><div class="drawer-content">
          <div class="tags-list">
            <span class="focus-tag"><span class="tag-dot"></span>Figma &amp; UI</span>
            <span class="focus-tag"><span class="tag-dot"></span>Design Systems</span>
            <span class="focus-tag"><span class="tag-dot"></span>Reels &amp; Motion</span>
            <span class="focus-tag"><span class="tag-dot"></span>Prototyping</span>
          </div>
        </div></div></div>
      </article>
    </div>`;
}

function renderApp() {
  const app = document.querySelector('#app');
  const facultyAdvisor = data.ADVISORS.find((a) => a.id === 'faculty-advisor');
  const studentCounselor = data.ADVISORS.find((a) => a.id === 'shreya-upadhyay');
  const leaderWall = data.CORE_TEAM.map((person) =>
    person.id === 'fawaz-hussain' ? { ...person, name: 'Fawaz Hussain' } : person
  );
  const leaderAccents = ['blue', 'green', 'red'];

  const momentumColors = ['#4285F4', '#34A853', '#EA4335', '#FBBC04', '#FF64A2'];
  const momentumText = ['#FFFFFF', '#FFFFFF', '#FFFFFF', '#202124', '#202124'];

  app.innerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <a class="brand-link" href="#home" aria-label="GDG on Campus CIT home">
          <img class="brand-logo-light" src="/gdg-cit-wordmark.png" alt="Google Developer Group — Cambridge Institute of Technology" />
          <img class="brand-logo-dark" src="/gdg-cit-wordmark-white.png" alt="Google Developer Group — Cambridge Institute of Technology" />
        </a>
        <nav class="main-nav" aria-label="Main navigation">
          <a class="nav-link" href="#about">About</a>
          <a class="nav-link" href="#teams">Domains</a>
          <a class="nav-link" href="#leadership">Core Badges</a>
          <a class="nav-link" href="#people">People</a>
          <a class="nav-link" href="#events">Highlights</a>
          <a class="nav-link" href="#contact">Contact</a>
        </nav>
        <div class="header-actions">
          <button id="themeToggleBtn" class="theme-toggle" type="button" aria-label="Toggle dark or light theme">
            <span id="themeIcon">${icon(document.body.classList.contains('theme-dark') ? 'sun' : 'moon')}</span>
            <span id="themeLabel">${document.body.classList.contains('theme-dark') ? 'Light' : 'Dark'}</span>
          </button>
          <a class="neo-btn neo-btn--sm" href="${COMMUNITY_URL}" target="_blank" rel="noopener noreferrer">Join ${icon('arrowUpRight')}</a>
          <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">${icon('menu')}</button>
        </div>
      </div>
    </header>

    <main>
      <section class="hero-band" id="home">
        <div class="shell hero-grid">
          <div class="hero-copy">
            <span class="eyebrow-pill"><span class="brand-dots"><i></i><i></i><i></i><i></i></span> GDG ON CAMPUS · CIT BENGALURU</span>
            <h1 class="hero-title">
              Curiosity builds<br/>
              <span class="hero-highlight">what comes next.</span>
            </h1>
            <p class="hero-lede">A student-run developer community at Cambridge Institute of Technology turning late-night ideas, code labs, and design sprints into shipped craft.</p>
            <div class="hero-cta-row">
              <a class="neo-btn" href="#teams">Explore 5 domains ${icon('arrow')}</a>
              <a class="neo-btn neo-btn--white" href="#leadership">Core ID Badges</a>
            </div>
            <div class="hero-stats">
              <span class="stat-chip" style="--chip-accent:#34A853;"><strong>05</strong> TEAMS</span>
              <span class="stat-chip" style="--chip-accent:#4285F4;"><strong>${uniqueRoster.length}+</strong> BUILDERS</span>
              <span class="stat-chip" style="--chip-accent:#EA4335;"><strong>0${data.EVENTS.length}</strong> HIGHLIGHTS</span>
            </div>
            <div class="hero-location">${icon('map')} Cambridge Institute of Technology · Bengaluru, India</div>
          </div>

          <div class="hero-stage" id="heroStage">
            <div class="hero-cube-card" id="heroCubeCard">
              <div class="hero-cube-top">
                <span class="hero-cube-dots">
                  <span style="background:#EA4335;"></span>
                  <span style="background:#FBBC04;"></span>
                  <span style="background:#34A853;"></span>
                </span>
                <span>chapter://gdgcit.in</span>
              </div>
              <img class="hero-cube-img" src="/devfest-community-cube.webp" alt="Illustrated GDGoC community cube" fetchpriority="high" />
              <div class="hero-cube-caption">
                <span>IDEAS IN EVERY DIRECTION</span>
                <span>2026–27</span>
              </div>
            </div>

            <div class="hero-sticker hs-braces" data-drag title="Drag me!">
              <svg width="86" height="78" viewBox="0 0 116 106" fill="none"><path d="M40 12H30C21 12 17 18 17 27V40L6 53L17 66V79C17 88 21 94 30 94H40V77H33V64L24 53L33 42V29H40V12Z" fill="#D3F8D6" stroke="#202124" stroke-width="5.5" stroke-linejoin="round"/><path d="M76 12H86C95 12 99 18 99 27V40L110 53L99 66V79C99 88 95 94 86 94H76V77H83V64L92 53L83 42V29H76V12Z" fill="#D3F8D6" stroke="#202124" stroke-width="5.5" stroke-linejoin="round"/></svg>
            </div>
            <div class="hero-sticker hs-arrow" data-drag title="Drag me!">
              <svg width="86" height="62" viewBox="0 0 112 80" fill="none"><path d="M12 28H60V10L100 40L60 70V52H12V28Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round"/><path d="M12 28H60V10L100 40L60 70V52H12V28Z" fill="#EA4335" stroke="#202124" stroke-width="5.5" stroke-linejoin="round"/></svg>
            </div>
            <div class="hero-sticker hs-hash" data-drag title="Drag me!">
              <svg width="68" height="68" viewBox="0 0 88 88" fill="none"><path d="M26 8H42V26H46V8H62V26H80V42H62V46H80V62H62V80H46V62H42V80H26V62H8V46H26V42H8V26H26V8ZM42 42V46H46V42H42Z" fill="#0066FF" stroke="#202124" stroke-width="5.2" stroke-linejoin="round"/></svg>
            </div>
            <div class="hero-sticker hs-quotes" data-drag title="Drag me!">
              <svg width="76" height="64" viewBox="0 0 110 96" fill="none"><path d="M28 24C39 24 46 31 46 44C46 61 34 73 16 76L12 65C23 62 28 56 28 49C20 49 13 43 13 35C13 28 19 24 28 24Z" fill="#FBBC04" stroke="#202124" stroke-width="5.2" stroke-linejoin="round"/><path d="M76 24C87 24 94 31 94 44C94 61 82 73 64 76L60 65C71 62 76 56 76 49C68 49 61 43 61 35C61 28 67 24 76 24Z" fill="#FBBC04" stroke="#202124" stroke-width="5.2" stroke-linejoin="round"/></svg>
            </div>
            <div class="hero-sticker hs-spark" data-drag title="Drag me!">
              <svg class="anim-spin" width="48" height="48" viewBox="0 0 100 100" fill="none"><path d="M50 10V90M10 50H90M21.7 21.7L78.3 78.3M78.3 21.7L21.7 78.3" stroke="#FF64A2" stroke-width="14" stroke-linecap="round"/><circle cx="50" cy="50" r="10" fill="#FBBC04" stroke="#202124" stroke-width="4.5"/></svg>
            </div>
            <div class="hero-sticker hs-dots" data-drag title="Drag me!">
              <svg width="70" height="24" viewBox="0 0 58 20" fill="none"><circle cx="10" cy="10" r="7" fill="#7ADFFF" stroke="#202124" stroke-width="2.5"/><circle cx="29" cy="10" r="7" fill="#7ADFFF" stroke="#202124" stroke-width="2.5"/><circle cx="48" cy="10" r="7" fill="#7ADFFF" stroke="#202124" stroke-width="2.5"/></svg>
            </div>
            <span class="drag-hint">✦ Drag stickers</span>
          </div>
        </div>
      </section>

      ${renderBanner4()}

      <section class="halftone-band" id="about">
        <div class="shell">
          <div class="sec-head reveal">
            <div class="sec-head-left">
              <span class="eyebrow-pill">01 // A LITTLE ABOUT US</span>
              <h2 class="sec-title">A place to learn.<br/>A community to grow.</h2>
            </div>
            <p class="sec-sub">GDG on Campus at Cambridge Institute of Technology brings students together to explore developer tools, exchange knowledge, and ship real-world work.</p>
          </div>
          <div class="pillars-grid">
            ${data.ABOUT_PILLARS.map((item, i) => `
              <article class="pillar-card pillar-card--${escapeHTML(item.accent)} reveal">
                <div class="pillar-top">
                  <span class="pillar-icon">${icon(item.iconKey)}</span>
                  <span class="pillar-num">0${i + 1}</span>
                </div>
                <h3>${escapeHTML(item.title)}</h3>
                <p>${escapeHTML(item.description)}</p>
              </article>`).join('')}
          </div>
        </div>
      </section>

      <section class="halftone-band" id="teams">
        <div class="shell">
          <div class="sec-head reveal">
            <div class="sec-head-left">
              <span class="eyebrow-pill">05 DOMAINS // PICK YOUR TRACK</span>
              <h2 class="sec-title">Where we build.</h2>
            </div>
            <div class="controls-bar">
              <div class="pill-group" role="group" aria-label="Bento layout">
                <button data-layout="classic" class="pill-btn layout-btn active" type="button">7·5 / 4·4·4</button>
                <button data-layout="tall" class="pill-btn layout-btn" type="button">Tall Left</button>
              </div>
              <div class="pill-group" role="group" aria-label="Web sticker">
                <button data-websticker="arrow" class="pill-btn web-btn active" type="button">Red →</button>
                <button data-websticker="asterisk" class="pill-btn web-btn" type="button">Spinning ✱</button>
              </div>
              <div class="pill-group" role="group" aria-label="Drawer mode">
                <button data-tags="hover" class="pill-btn tags-btn active" type="button">Hover / Tap</button>
                <button data-tags="expand" class="pill-btn tags-btn" type="button">Expand All</button>
              </div>
            </div>
          </div>

          ${renderBentoGrid()}

          <div class="momentum-wrap reveal">
            <div>
              <span class="eyebrow-pill">MORE THAN A CLUB</span>
              <h3 class="sec-title" style="margin:12px 0 10px;font-size:clamp(1.6rem,2.5vw,2.2rem);">Different strengths.<br/>Shared momentum.</h3>
              <p class="sec-sub">Five specialized tracks operate as one chapter—builders, designers, security hackers, and storytellers shipping side-by-side.</p>
              <a class="neo-btn neo-btn--dark" href="#people" style="margin-top:16px;">Meet everyone ${icon('arrow')}</a>
            </div>
            <div class="momentum-stack">
              ${data.TEAMS.map((t, i) => `
                <a class="momentum-row" href="#team/${escapeHTML(t.id)}" style="background:${momentumColors[i]};color:${momentumText[i]};">
                  <strong>0${i + 1} · ${escapeHTML(t.name)}</strong>
                  <span>${teamCount(t.id)} members →</span>
                </a>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="halftone-band" id="leadership">
        <div class="shell">
          <div class="sec-head reveal">
            <div class="sec-head-left">
              <span class="eyebrow-pill">ORGANIZER PASSES // 2026–27</span>
              <h2 class="sec-title">Meet the organizers.</h2>
              <p class="sec-sub">Move your cursor across any badge for 3D tilt &amp; holo glare. Click any pass to flip it over for socials.</p>
            </div>
            <div class="pill-group" role="group" aria-label="Badge wall layout">
              <button data-badgelayout="staggered" class="pill-btn badge-layout-btn active" type="button">Staggered Row</button>
              <button data-badgelayout="pinboard" class="pill-btn badge-layout-btn" type="button">2×2 Pinboard</button>
            </div>
          </div>

          <div id="badgesGrid" class="badges-grid layout-staggered">
            ${leaderWall.map((person, idx) => renderLeaderBadge(person, `0${idx + 1}`, leaderAccents[idx] || 'blue')).join('')}
          </div>

        </div>
      </section>

      <section class="halftone-band" id="people">
        <div class="shell">
          <div class="sec-head reveal">
            <div class="sec-head-left">
              <span class="eyebrow-pill">DIRECTORY // ALL ${uniqueRoster.length} PROFILES</span>
              <h2 class="sec-title">Meet the builders.</h2>
            </div>
            <p class="sec-sub">Every lead, co-lead, SPOC, and member powering our five campus teams. Filter by domain or search by name.</p>
          </div>

          <div class="directory-toolbar">
            <div class="filter-tabs" role="group" aria-label="Filter people by team">
              <button class="filter-tab is-active" type="button" data-filter="all">Everyone (${uniqueRoster.length})</button>
              ${data.TEAMS.map((t) => `<button class="filter-tab" type="button" data-filter="${escapeHTML(t.id)}">${escapeHTML(t.name)}</button>`).join('')}
            </div>
            <label class="people-search">
              <span aria-hidden="true">⌕</span>
              <input type="search" id="people-search" placeholder="Find someone…" aria-label="Search people" />
            </label>
          </div>

          <div class="directory-result-line">
            <span id="directory-count">${uniqueRoster.length} people</span>
            <span>LINKS OPEN IN A NEW TAB</span>
          </div>
          <div class="people-grid" id="people-grid">
            ${uniqueRoster.map((p) => renderMiniPass(p, p.teamNames)).join('')}
          </div>
          <p class="empty-state" id="people-empty" hidden>No matching builders found. Try another name or team filter.</p>
        </div>
      </section>


      <section class="halftone-band" id="faculty-advisors">
        <div class="shell">
          <div class="sec-head reveal">
            <div class="sec-head-left">
              <span class="eyebrow-pill">CHAPTER GUIDANCE // 2026–27</span>
              <h2 class="sec-title">Faculty advisor.</h2>
            </div>
          </div>
          ${facultyAdvisor ? (
            '<article class="faculty-vip reveal">' +
              '<div class="faculty-photo-well"><img src="' + escapeHTML(facultyAdvisor.photoUrl) + '" alt="' + escapeHTML(facultyAdvisor.name) + '" loading="lazy" /></div>' +
              '<div class="faculty-copy">' +
                '<span class="eyebrow-pill" style="align-self:flex-start;">FACULTY ADVISOR</span>' +
                '<h3>' + escapeHTML(facultyAdvisor.name) + '</h3>' +
                '<p>' + escapeHTML(facultyAdvisor.bio || '') + '</p>' +
                '<div class="social-row" style="border-top:0;padding-top:4px;">' + socialButtons(facultyAdvisor.socials, facultyAdvisor.name) + '</div>' +
              '</div>' +
            '</article>'
          ) : ''}
        </div>
      </section>

      <section class="halftone-band" id="student-counselor">
        <div class="shell">
          <div class="sec-head reveal">
            <div class="sec-head-left">
              <span class="eyebrow-pill">STUDENT SUPPORT // 2026–27</span>
              <h2 class="sec-title">Student counselor.</h2>
            </div>
          </div>
          ${studentCounselor ? (
            '<article class="faculty-vip reveal">' +
              '<div class="faculty-photo-well"><img src="' + escapeHTML(studentCounselor.photoUrl) + '" alt="' + escapeHTML(studentCounselor.name) + '" loading="lazy" /></div>' +
              '<div class="faculty-copy">' +
                '<span class="eyebrow-pill" style="align-self:flex-start;">STUDENT COUNSELOR</span>' +
                '<h3>' + escapeHTML(studentCounselor.name) + '</h3>' +
                (studentCounselor.bio ? '<p>' + escapeHTML(studentCounselor.bio) + '</p>' : '') +
                '<div class="social-row" style="border-top:0;padding-top:4px;">' + socialButtons(studentCounselor.socials, studentCounselor.name) + '</div>' +
              '</div>' +
            '</article>'
          ) : ''}
        </div>
      </section>

      <section class="halftone-band" id="events">
        <div class="shell">
          <div class="sec-head reveal">
            <div class="sec-head-left">
              <span class="eyebrow-pill">HIGHLIGHTS // EVENT ARCHIVE</span>
              <h2 class="sec-title">Learn it. Build it. Share it.</h2>
            </div>
            <p class="sec-sub">Hackathons, cloud study jams, and hands-on hardware workshops. Click any ticket to inspect the gallery and run-of-show.</p>
          </div>
          <div class="events-grid">
            ${data.EVENTS.map((ev, i) => `
              <article class="event-card id-accent--${escapeHTML(ev.accent || 'blue')} reveal" data-event-open="${escapeHTML(ev.id)}" role="button" tabindex="0">
                <div class="event-visual">
                  ${renderEventVisual(ev)}
                  <span class="event-index">0${i + 1}</span>
                </div>
                <div class="event-copy">
                  <div class="event-meta">
                    <span class="event-cat-pill">${escapeHTML(ev.category)}</span>
                    <time>${escapeHTML(ev.date)}</time>
                  </div>
                  <h3>${escapeHTML(ev.title)}</h3>
                  <p>${escapeHTML(ev.summary)}</p>
                  <div class="event-venue">${icon('map')} ${escapeHTML(ev.venue)}</div>
                  <span class="event-action">Open ticket &amp; gallery ${icon('arrowUpRight')}</span>
                </div>
              </article>`).join('')}
          </div>
        </div>
      </section>

      <section class="halftone-band" id="partners">
        <div class="shell">
          <div class="sec-head reveal">
            <div class="sec-head-left">
              <span class="eyebrow-pill">ECOSYSTEM // COLLABORATORS</span>
              <h2 class="sec-title">Partners &amp; sponsors.</h2>
            </div>
          </div>
          <div class="partners-marquee reveal" role="region" aria-label="Our partners and sponsors">
            <div class="partners-track">
              ${[0, 1].map((copy) => `
                <div class="partners-group" ${copy === 1 ? 'aria-hidden="true"' : ''}>
                  ${data.PARTNERS.map((p) => `
                    <a class="partner-marquee-item" href="${escapeHTML(p.url)}" target="_blank" rel="noopener noreferrer" ${copy === 1 ? 'tabindex="-1"' : ''}>
                      <img src="${escapeHTML(p.logoUrl)}" alt="" loading="lazy" />
                      <span class="partner-marquee-copy">
                        <strong>${escapeHTML(p.name)}</strong>
                        <small>${escapeHTML(p.category)}</small>
                      </span>
                    </a>`).join('')}
                </div>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="halftone-band" id="faq">
        <div class="shell faq-layout">
          <div class="reveal">
            <span class="eyebrow-pill">FAQ // QUICK ANSWERS</span>
            <h2 class="sec-title" style="margin:14px 0 10px;">Curious?<br/>Start here.</h2>
            <p class="sec-sub">Everything students usually ask before joining workshops, teams, or ZYNEX.</p>
          </div>
          <div class="faq-list">
            ${data.FAQ_ITEMS.map((faq, i) => `
              <article class="faq-item reveal">
                <button class="faq-question" type="button" aria-expanded="false">
                  <span class="faq-num">0${i + 1}</span>
                  <strong>${escapeHTML(faq.question)}</strong>
                  <span class="faq-plus">${icon('plus')}</span>
                </button>
                <div class="faq-answer"><div><p>${escapeHTML(faq.answer)}</p></div></div>
              </article>`).join('')}
          </div>
        </div>
      </section>

      <section class="join-band">
        <div class="shell">
          <div class="join-card reveal">
            <div>
              <span class="eyebrow-pill" style="background:#FFFFFF;color:#202124;">YOUR NEXT BUILD STARTS HERE</span>
              <h2>Find your crew.<br/>Ship something real.</h2>
              <p>Join GDG on Campus CIT for free labs, hackathons, and open-source sprints throughout the year.</p>
            </div>
            <div class="join-actions">
              <a class="neo-btn neo-btn--yellow" href="${COMMUNITY_URL}" target="_blank" rel="noopener noreferrer">Official GDG Page ${icon('arrowUpRight')}</a>
              <a class="neo-btn neo-btn--white" href="${SITE_URLS.email}" target="_blank" rel="noopener noreferrer">Email us ${icon('mail')}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="halftone-band" id="contact">
        <div class="shell">
          <div class="sec-head reveal">
            <div class="sec-head-left">
              <span class="eyebrow-pill">CONTACT // SAY HI</span>
              <h2 class="sec-title">Have something in mind?</h2>
            </div>
            <p class="sec-sub">Partnerships, speakers, workshop collaborations, or chapter enquiries—send us a draft.</p>
          </div>
          <div class="contact-layout">
            <aside class="contact-aside reveal">
              <span class="contact-icon-box">${icon('mail')}</span>
              <span class="eyebrow-pill" style="align-self:flex-start;">GENERAL ENQUIRIES</span>
              <a class="contact-email" href="${SITE_URLS.email}" target="_blank" rel="noopener noreferrer">gdsc@cambridge.edu.in ↗</a>
              <p style="margin:0;color:var(--muted);line-height:1.55;">Cambridge Institute of Technology, Bengaluru, Karnataka, India. Submitting the form opens a pre-filled Gmail draft directly.</p>
            </aside>
            <form class="contact-form reveal" id="contact-form">
              <div class="contact-row">
                <label><span>Your name *</span><input name="name" type="text" required placeholder="Your full name" /></label>
                <label><span>Email address *</span><input name="email" type="email" required placeholder="you@example.com" /></label>
              </div>
              <label><span>Organization / company</span><input name="organization" type="text" placeholder="Optional" /></label>
              <label><span>Topic *</span>
                <select name="enquiryType" required>
                  <option value="Sponsorship & partnerships">Sponsorship &amp; partnerships</option>
                  <option value="Event collaboration">Event collaboration</option>
                  <option value="Speaker or workshop proposal">Speaker or workshop proposal</option>
                  <option value="Community enquiry">Community enquiry</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              <label><span>Message *</span><textarea name="message" rows="4" minlength="10" required placeholder="Tell us about your idea or collaboration…"></textarea></label>
              <button class="neo-btn" type="submit" style="align-self:flex-start;">Prepare Gmail draft ${icon('arrowUpRight')}</button>
              <p class="contact-form-note">Nothing is stored on this site. Gmail opens with your draft ready to send.</p>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="shell">
        <div class="footer-top">
          <div class="footer-brand">
            <img src="/gdg-cit-wordmark-white.png" alt="Google Developer Group — Cambridge Institute of Technology" />
            <p>A student-run developer community building curiosity into real-world craft.</p>
          </div>
          <div class="footer-socials">
            <a href="${SITE_URLS.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${icon('instagram')}</a>
            <a href="${SITE_URLS.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icon('linkedin')}</a>
            <a href="${SITE_URLS.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${icon('github')}</a>
            <a href="${SITE_URLS.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">${icon('users')}</a>
            <a href="${SITE_URLS.email}" target="_blank" rel="noopener noreferrer" aria-label="Email">${icon('mail')}</a>
          </div>
        </div>
        <div class="footer-mega" aria-hidden="true">GDGoC CIT</div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} GDG on Campus · Cambridge Institute of Technology</span>
          <div class="footer-bottom-links">
            <a href="#teams">Domains</a>
            <a href="#leadership">Core Badges</a>
            <a href="#home">Back to top ↑</a>
            <a href="${COMMUNITY_URL}" target="_blank" rel="noopener noreferrer">Official GDG Page ↗</a>
          </div>
        </div>
      </div>
    </footer>

    <div id="detail-layer" class="detail-layer" hidden></div>
    <div id="toast" class="toast" role="status" aria-live="polite"></div>`;

  const ambientLayer = document.querySelector('.gdg-ambient');
  if (ambientLayer && ambientLayer.parentElement !== app) {
    app.prepend(ambientLayer);
  }
}

renderApp();

// ---------------------------------------------------------------
// SITE INTERACTIONS
// ---------------------------------------------------------------
const detailLayer = document.getElementById('detail-layer');
const toast = document.getElementById('toast');

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function updateThemeButton() {
  const dark = document.body.classList.contains('theme-dark');
  const iconNode = document.getElementById('themeIcon');
  const labelNode = document.getElementById('themeLabel');
  if (iconNode) iconNode.innerHTML = icon(dark ? 'sun' : 'moon');
  if (labelNode) labelNode.textContent = dark ? 'Light' : 'Dark';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? '#0A0D13' : '#F8F9FA');
}

try {
  if (localStorage.getItem('gdgc-theme') === 'dark') document.body.classList.add('theme-dark');
} catch {}
updateThemeButton();

document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
  document.body.classList.toggle('theme-dark');
  try {
    localStorage.setItem('gdgc-theme', document.body.classList.contains('theme-dark') ? 'dark' : 'light');
  } catch {}
  updateThemeButton();
});

const siteHeader = document.querySelector('.site-header');
const mainNav = document.querySelector('.main-nav');
const menuToggle = document.querySelector('.menu-toggle');

let lastScrollY = Math.max(window.scrollY, 0);
let scrollDirection = 0;
let directionTravel = 0;
const HEADER_DIRECTION_THRESHOLD = 6;

const updateHeader = () => {
  const currentScrollY = Math.max(window.scrollY, 0);
  const delta = currentScrollY - lastScrollY;

  siteHeader?.classList.toggle('is-scrolled', currentScrollY > 28);

  if (siteHeader) {
    if (currentScrollY <= 28) {
      // Keep the navbar visible at the top of the page.
      siteHeader.classList.remove('is-hidden');
      scrollDirection = 0;
      directionTravel = 0;
    } else if (delta !== 0) {
      const nextDirection = Math.sign(delta);

      if (nextDirection !== scrollDirection) {
        scrollDirection = nextDirection;
        directionTravel = 0;
      }

      directionTravel += Math.abs(delta);

      // Hide on downward movement; reveal as soon as the user scrolls up.
      if (directionTravel >= HEADER_DIRECTION_THRESHOLD) {
        siteHeader.classList.toggle('is-hidden', nextDirection > 0);
        directionTravel = 0;
      }
    }
  }

  lastScrollY = currentScrollY;
};

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

menuToggle?.addEventListener('click', () => {
  const open = mainNav?.classList.toggle('is-open') || false;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.innerHTML = icon(open ? 'close' : 'menu');
});
mainNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  if (menuToggle) menuToggle.innerHTML = icon('menu');
}));

// Bento controls: classic/tall, arrow/asterisk and drawer behavior.
const bentoGrid = document.getElementById('bentoGrid');
document.querySelectorAll('[data-layout]').forEach((button) => {
  button.addEventListener('click', () => {
    const tall = button.dataset.layout === 'tall';
    bentoGrid?.classList.toggle('layout-classic', !tall);
    bentoGrid?.classList.toggle('layout-tall', tall);
    document.querySelectorAll('[data-layout]').forEach((item) => item.classList.toggle('active', item === button));
  });
});
document.querySelectorAll('[data-websticker]').forEach((button) => {
  button.addEventListener('click', () => {
    bentoGrid?.classList.toggle('web-asterisk', button.dataset.websticker === 'asterisk');
    document.querySelectorAll('[data-websticker]').forEach((item) => item.classList.toggle('active', item === button));
  });
});
document.querySelectorAll('[data-tags]').forEach((button) => {
  button.addEventListener('click', () => {
    bentoGrid?.classList.toggle('expand-all', button.dataset.tags === 'expand');
    document.querySelectorAll('[data-tags]').forEach((item) => item.classList.toggle('active', item === button));
  });
});

function toggleDomainCard(card) {
  const teamId = card.dataset.domain;
  if (teamId) openTeamDetail(teamId);
}
document.querySelectorAll('.domain-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    toggleDomainCard(card);
  });
  card.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && !event.target.closest('a, button')) {
      event.preventDefault();
      toggleDomainCard(card);
    }
  });
});

// Organizer passes: flip on tap/click, tilt and holographic glare on pointer movement.
document.querySelectorAll('.id-card-slot').forEach((slot) => {
  const tilt = slot.querySelector('.id-card-tilt');
  const glare = slot.querySelector('.id-glare');
  const flip = () => {
    const flipped = slot.classList.toggle('is-flipped');
    slot.setAttribute('aria-pressed', String(flipped));
  };

  slot.setAttribute('aria-pressed', 'false');
  slot.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    flip();
  });
  slot.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      flip();
    }
  });
  slot.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = slot.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    if (tilt) {
      tilt.style.setProperty('--ry', ((x - 0.5) * 7).toFixed(2) + 'deg');
      tilt.style.setProperty('--rx', ((0.5 - y) * 6).toFixed(2) + 'deg');
    }
    if (glare) {
      glare.style.opacity = '1';
      glare.style.background = 'radial-gradient(circle at ' + (x * 100) + '% ' + (y * 100) + '%, rgba(255,255,255,.72), rgba(255,255,255,.10) 24%, transparent 58%)';
    }
  });
  slot.addEventListener('pointerleave', () => {
    if (tilt) {
      tilt.style.setProperty('--ry', '0deg');
      tilt.style.setProperty('--rx', '0deg');
    }
    if (glare) glare.style.opacity = '';
  });
});

const badgesGrid = document.getElementById('badgesGrid');
document.querySelectorAll('[data-badgelayout]').forEach((button) => {
  button.addEventListener('click', () => {
    const pinboard = button.dataset.badgelayout === 'pinboard';
    badgesGrid?.classList.toggle('layout-pinboard', pinboard);
    badgesGrid?.classList.toggle('layout-staggered', !pinboard);
    document.querySelectorAll('[data-badgelayout]').forEach((item) => item.classList.toggle('active', item === button));
  });
});

// Directory filters and search.
function renderDirectory(filter = 'all', searchText = '') {
  const grid = document.getElementById('people-grid');
  const count = document.getElementById('directory-count');
  const empty = document.getElementById('people-empty');
  if (!grid) return;

  const source = filter === 'all' ? uniqueRoster : rosterEntries.filter((person) => person.teamId === filter);
  const query = searchText.trim().toLowerCase();
  const people = source.filter((person) => {
    const teams = person.teamNames || [person.teamName || ''];
    return (person.name + ' ' + (person.role || '') + ' ' + teams.join(' ')).toLowerCase().includes(query);
  });

  grid.innerHTML = people.map((person) => renderMiniPass(person, person.teamNames || [person.teamName || 'Community'])).join('');
  if (count) count.textContent = people.length + (people.length === 1 ? ' person' : ' people');
  if (empty) empty.hidden = people.length > 0;
  observeReveals(grid);
}
let activeFilter = 'all';
const peopleSearch = document.getElementById('people-search');
document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'all';
    document.querySelectorAll('[data-filter]').forEach((item) => item.classList.toggle('is-active', item === button));
    renderDirectory(activeFilter, peopleSearch?.value || '');
  });
});
peopleSearch?.addEventListener('input', () => renderDirectory(activeFilter, peopleSearch.value));

// FAQ accordion.
document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const isOpen = item?.classList.toggle('is-open') || false;
    button.setAttribute('aria-expanded', String(isOpen));
  });
});

// Member ID cards flip on click, touch and keyboard, including dynamically opened team pages.
document.addEventListener('click', (event) => {
  const card = event.target.closest('.pass-card');
  if (!card || event.target.closest('a, button')) return;
  const flipped = card.classList.toggle('is-flipped');
  card.setAttribute('aria-pressed', String(flipped));
});
document.addEventListener('keydown', (event) => {
  const card = event.target.closest('.pass-card');
  if (!card || event.target !== card) return;
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    const flipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', String(flipped));
  }
});

// Detail overlay pages for teams and events.
function closeDetail() {
  if (!detailLayer) return;
  detailLayer.hidden = true;
  detailLayer.innerHTML = '';
  document.body.style.overflow = '';
  if (location.hash.startsWith('#team/') || location.hash.startsWith('#event/')) {
    history.replaceState(null, '', location.pathname + location.search);
  }
}
function openDetail(markup, hash) {
  if (!detailLayer) return;
  detailLayer.innerHTML = markup;
  detailLayer.hidden = false;
  document.body.style.overflow = 'hidden';
  if (hash) history.pushState({ detail: hash }, '', hash);
  detailLayer.querySelector('[data-detail-close]')?.addEventListener('click', closeDetail);
  observeReveals(detailLayer);
  detailLayer.scrollTop = 0;
}
function detailHeader(kicker) {
  return '<div class="detail-nav"><a href="#home" aria-label="GDG on Campus CIT"><img src="/gdg-cit-wordmark.png" alt="GDG on Campus CIT" /></a><span class="eyebrow-pill">' + escapeHTML(kicker) + '</span><button type="button" class="neo-btn neo-btn--white" data-detail-close>' + icon('arrowBack') + ' Back to website</button></div>';
}
function openTeamDetail(teamId) {
  const team = data.TEAMS.find((item) => item.id === teamId);
  const roster = data.TEAM_ROSTERS[teamId];
  if (!team || !roster) return;

  const leaders = roster.leaders.map((person) => renderMiniPass(person, [team.name])).join('');
  const members = roster.teammates.map((person) => renderMiniPass(person, [team.name])).join('');
  const total = roster.leaders.length + roster.teammates.length;
  const markup = '<div class="detail-page">' +
    detailHeader('DOMAIN // ' + team.index) +
    '<section class="detail-hero" style="--id-accent:var(--gdg-' + (team.accent || 'blue') + ');">' +
      '<div><span class="eyebrow-pill">GDGoC CIT // TEAM ROSTER</span><h1>' + escapeHTML(team.name) + '</h1><p>' + escapeHTML(team.description || team.tagline || '') + '</p>' +
      '<div class="tags-list">' + (team.focusAreas || []).map((tag) => '<span class="focus-tag">' + escapeHTML(tag) + '</span>').join('') + '</div></div>' +
      '<div class="detail-stat-box"><strong>' + total + '</strong><span>BUILDERS</span></div>' +
    '</section>' +
    '<div class="detail-roster-heading"><span class="eyebrow-pill">TEAM LEADERS</span><h2>Guiding the work.</h2></div>' +
    '<div class="people-grid detail-roster-grid">' + leaders + '</div>' +
    '<div class="detail-roster-heading"><span class="eyebrow-pill">TEAM MEMBERS</span><h2>Building together.</h2></div>' +
    '<div class="people-grid detail-roster-grid">' + members + '</div>' +
  '</div>';
  openDetail(markup, '#team/' + teamId);
}

function openEventDetail(eventId) {
  const event = data.EVENTS.find((item) => item.id === eventId);
  if (!event) return;
  const description = event.fullDescription || event.summary || 'A GDG on Campus CIT community event focused on learning, building and sharing ideas.';
  const galleryRaw = event.galleryImages || event.gallery || event.galleryItems || [];
  let gallery = (Array.isArray(galleryRaw) ? galleryRaw : []).map((item) => {
    const src = typeof item === 'string' ? item : (item.url || item.src || item.image || '');
    const caption = typeof item === 'string' ? '' : (item.caption || item.alt || '');
    return { src, caption };
  }).filter((item) => item.src);
  if (event.coverImageUrl) gallery = gallery.filter((item) => item.src !== event.coverImageUrl);
  const galleryMarkup = gallery.length
    ? '<section class="event-detail-section event-gallery-section"><div class="event-detail-section-head"><div><span class="eyebrow-pill">PHOTO RECAP</span><h2>Moments from the event.</h2></div><span class="event-photo-count">' + gallery.length + ' PHOTOS</span></div><div class="event-detail-gallery">' +
      gallery.map((item, index) => {
        const caption = item.caption || (event.galleryCaptions || [])[index] || '';
        return '<figure class="event-gallery-item"><img src="' + escapeHTML(item.src) + '" alt="' + escapeHTML(caption || (event.title + ' event photo ' + (index + 1))) + '" loading="lazy" decoding="async" /><figcaption>' + escapeHTML(caption || ('Photo ' + String(index + 1).padStart(2, '0'))) + '</figcaption></figure>';
      }).join('') + '</div></section>'
    : '';
  const cover = event.coverImageUrl || (gallery[0] && gallery[0].src) || '';
  const coverMarkup = cover
    ? '<div class="event-detail-cover"><img src="' + escapeHTML(cover) + '" alt="' + escapeHTML(event.title) + ' event highlight" decoding="async" /><span class="event-cover-label">' + escapeHTML(event.category || 'EVENT') + ' // GDGoC CIT</span></div>'
    : '<div class="event-detail-cover event-detail-cover--fallback"><span>' + escapeHTML(event.category || 'GDGoC CIT EVENT') + '</span><strong>' + escapeHTML(event.title) + '</strong></div>';
  const highlights = Array.isArray(event.highlights) ? event.highlights : [];
  const highlightsMarkup = highlights.length
    ? '<div class="event-highlights-grid">' + highlights.map((fact) => '<div class="event-highlight-card"><small>' + escapeHTML(fact.label || 'Highlight') + '</small><strong>' + escapeHTML(fact.value || '') + '</strong></div>').join('') + '</div>'
    : '';
  const agenda = Array.isArray(event.agenda) ? event.agenda : [];
  const agendaMarkup = agenda.length
    ? '<section class="event-detail-card"><div class="event-detail-section-head"><div><span class="eyebrow-pill">RUN OF SHOW</span><h2>How it unfolded.</h2></div></div><ol class="event-agenda">' + agenda.map((item) => '<li>' + escapeHTML(item) + '</li>').join('') + '</ol></section>'
    : '';
  const markup = '<div class="detail-page event-detail-page">' +
    detailHeader('EVENT ARCHIVE // ' + escapeHTML(event.category || 'HIGHLIGHT')) +
    '<section class="event-detail-intro">' + coverMarkup +
      '<div class="event-detail-title-row"><div><span class="eyebrow-pill">' + escapeHTML(event.date || '') + '</span><h1>' + escapeHTML(event.title) + '</h1><p class="event-detail-description">' + escapeHTML(event.summary || description) + '</p><p class="event-detail-venue">' + icon('map') + ' ' + escapeHTML(event.venue || 'Cambridge Institute of Technology, Bengaluru') + '</p></div><div class="detail-stat-box"><strong>' + escapeHTML(event.index || '★') + '</strong><span>' + escapeHTML(event.category || 'EVENT') + '</span></div></div>' +
    '</section>' +
    '<section class="event-detail-section"><div class="event-detail-section-head"><div><span class="eyebrow-pill">EVENT SNAPSHOT</span><h2>What it was about.</h2></div></div><div class="event-detail-card event-detail-about"><p>' + escapeHTML(description) + '</p></div>' + highlightsMarkup + '</section>' +
    agendaMarkup + galleryMarkup + '</div>';
  openDetail(markup, '#event/' + eventId);
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#team/"]');
  if (!link) return;
  const match = (link.getAttribute('href') || '').match(/^#team\/(.+)$/);
  if (!match) return;
  event.preventDefault();
  openTeamDetail(decodeURIComponent(match[1]));
});
document.querySelectorAll('[data-event-open]').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    openEventDetail(card.dataset.eventOpen);
  });
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openEventDetail(card.dataset.eventOpen);
    }
  });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && detailLayer && !detailLayer.hidden) closeDetail();
});
window.addEventListener('popstate', () => {
  if (detailLayer && !detailLayer.hidden) closeDetail();
});

// Contact form opens a pre-filled Gmail draft; no data is stored by the website.
document.getElementById('contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const subject = 'GDG on Campus CIT — ' + String(values.get('enquiryType') || 'General enquiry');
  const body = [
    'Name: ' + values.get('name'),
    'Email: ' + values.get('email'),
    'Organization: ' + (values.get('organization') || 'Not provided'),
    '',
    'Message:',
    values.get('message'),
  ].join('\n');
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: 'gdsc@cambridge.edu.in', su: subject, body });
  window.open('https://mail.google.com/mail/?' + params.toString(), '_blank', 'noopener,noreferrer');
});

// Drag stickers and subtle hero tilt.
document.querySelectorAll('[data-drag]').forEach((sticker) => {
  let startX = 0, startY = 0, originX = 0, originY = 0, dragging = false;
  sticker.style.touchAction = 'none';
  sticker.addEventListener('pointerdown', (event) => {
    dragging = true;
    startX = event.clientX;
    startY = event.clientY;
    originX = sticker.offsetLeft;
    originY = sticker.offsetTop;
    sticker.setPointerCapture(event.pointerId);
  });
  sticker.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    sticker.style.left = (originX + event.clientX - startX) + 'px';
    sticker.style.top = (originY + event.clientY - startY) + 'px';
    sticker.style.right = 'auto';
    sticker.style.bottom = 'auto';
  });
  sticker.addEventListener('pointerup', () => { dragging = false; });
  sticker.addEventListener('pointercancel', () => { dragging = false; });
});

const heroStage = document.getElementById('heroStage');
const heroCube = document.getElementById('heroCubeCard');
heroStage?.addEventListener('pointermove', (event) => {
  const rect = heroStage.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  if (heroCube) heroCube.style.transform = 'perspective(1000px) rotateY(' + (x * 7) + 'deg) rotateX(' + (y * -7) + 'deg)';
});
heroStage?.addEventListener('pointerleave', () => {
  if (heroCube) heroCube.style.transform = '';
});

// Reveal-on-scroll.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let revealObserver;
if ('IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
}
function observeReveals(root = document) {
  const nodes = root.querySelectorAll('.reveal:not(.is-visible)');
  if (reducedMotion || !revealObserver) nodes.forEach((node) => node.classList.add('is-visible'));
  else nodes.forEach((node) => revealObserver.observe(node));
}
observeReveals();

window.addEventListener('load', () => {
  document.body.classList.add('page-ready');
  observeReveals();
});
