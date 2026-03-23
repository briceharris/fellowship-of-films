// ============================================================
//  THE FELLOWSHIP OF THE FILMS — Data & App Logic
// ============================================================

const CORE_MEMBERS = ["Jacob Noble", "Reece Harris", "Brice Harris", "Duncan Lambert"];

const MEMBER_PHOTOS = {
  "Jacob Noble":    "images/jacob.jpg",
  "Reece Harris":   "images/reece.jpg",
  "Brice Harris":   "images/brice.jpg",
  "Duncan Lambert": "images/duncan.jpg"
};

const MEMBER_BIOS = {
  "Jacob Noble":    { loves: "Nostalgia",                  hates: "Unsettling films" },
  "Reece Harris":   { loves: "Strong plot with message",   hates: "Predictable endings" },
  "Brice Harris":   { loves: "Good acting",                hates: "One-dimensional films" },
  "Duncan Lambert": { loves: "Wholesome films",            hates: "Sad endings" },
};

const MEMBER_COLORS = {
  "Jacob Noble":    "#4a8fd4",  // Blue
  "Reece Harris":   "#3daa62",  // Green
  "Brice Harris":   "#9b59b6",  // Purple
  "Duncan Lambert": "#e05454"   // Red
};

// Films 21 & 22 will be added when data is provided.
const FILMS = [
  {
    id: 1,
    title: "Rear Window",
    director: "Alfred Hitchcock",
    year: 1954,
    screeningDate: "November 2, 2024",
    selector: "Reece Harris",
    notes: [],
    ratings: {
      "Jacob Noble":    4,
      "Reece Harris":   4,
      "Brice Harris":   2.2,
      "Duncan Lambert": 4
    }
  },
  {
    id: 2,
    title: "The Count of Monte Cristo (2002)",
    director: "Kevin Reynolds",
    year: 2002,
    screeningDate: "November 4, 2024",
    selector: "Duncan Lambert",
    notes: [],
    ratings: {
      "Jacob Noble":    3.5,
      "Reece Harris":   4,
      "Brice Harris":   3.5,
      "Duncan Lambert": 3.5
    }
  },
  {
    id: 3,
    title: "I Saw the TV Glow",
    director: "Jane Schoenbrun",
    year: 2024,
    screeningDate: "November 26, 2024",
    selector: "Brice Harris",
    notes: ["IN-PERSON"],
    ratings: {
      "Jacob Noble":      2,
      "Reece Harris":     0.5,
      "Brice Harris":     2.3,
      "Duncan Lambert":   2,
      "Reilly Lambert":   1
    },
    guests: ["Reilly Lambert"]
  },
  {
    id: 4,
    title: "Hot Fuzz",
    director: "Edgar Wright",
    year: 2007,
    screeningDate: "December 4, 2024",
    selector: "Jacob Noble",
    notes: [],
    ratings: {
      "Jacob Noble":    4,
      "Reece Harris":   2.5,
      "Brice Harris":   1.3,
      "Duncan Lambert": 4.5
    }
  },
  {
    id: 5,
    title: "Coherence",
    director: "James Ward Byrkit",
    year: 2014,
    screeningDate: "December 16, 2024",
    selector: "Reece Harris",
    notes: [],
    ratings: {
      "Jacob Noble":    3,
      "Reece Harris":   2.5,
      "Brice Harris":   1.8,
      "Duncan Lambert": 2.5
    }
  },
  {
    id: 6,
    title: "It's a Wonderful Life",
    director: "Frank Capra",
    year: 1946,
    screeningDate: "December 23, 2024",
    selector: "Jacob Noble",
    notes: ["IN-PERSON", "CHRISTMAS SPECIAL"],
    ratings: {
      "Jacob Noble":    5,
      "Reece Harris":   5,
      "Brice Harris":   4.6,
      "Duncan Lambert": 5
    }
  },
  {
    id: 7,
    title: "Bones and All",
    director: "Luca Guadagnino",
    year: 2022,
    screeningDate: "January 2, 2025",
    selector: "Brice Harris",
    notes: [],
    ratings: {
      "Jacob Noble":    1,
      "Reece Harris":   0.5,
      "Brice Harris":   3.9,
      "Duncan Lambert": 0.5
    }
  },
  {
    id: 8,
    title: "The Prestige",
    director: "Christopher Nolan",
    year: 2006,
    screeningDate: "January 15, 2025",
    selector: "Duncan Lambert",
    notes: [],
    ratings: {
      "Jacob Noble":    4,
      "Reece Harris":   3,
      "Brice Harris":   4.4,
      "Duncan Lambert": 4
    }
  },
  {
    id: 9,
    title: "Shoplifters",
    director: "Hirokazu Koreeda",
    year: 2018,
    screeningDate: "January 29, 2025",
    selector: "Reece Harris",
    notes: [],
    ratings: {
      "Jacob Noble":    4,
      "Reece Harris":   4,
      "Brice Harris":   1.4,
      "Duncan Lambert": 4
    }
  },
  {
    id: 10,
    title: "The Princess Bride",
    director: "Rob Reiner",
    year: 1987,
    screeningDate: "February 3, 2025",
    selector: "Duncan Lambert",
    notes: [],
    ratings: {
      "Jacob Noble":    4.5,
      "Reece Harris":   4.5,
      "Brice Harris":   3.2,
      "Duncan Lambert": 5
    }
  },
  {
    id: 11,
    title: "Stand by Me",
    director: "Rob Reiner",
    year: 1986,
    screeningDate: "February 4, 2025",
    selector: "Jacob Noble",
    notes: [],
    ratings: {
      "Jacob Noble":    5,
      "Reece Harris":   1.5,
      "Brice Harris":   2.6,
      "Duncan Lambert": 4.5
    }
  },
  {
    id: 12,
    title: "Bleed for This",
    director: "Ben Younger",
    year: 2016,
    screeningDate: "February 5, 2025",
    selector: "Brice Harris",
    notes: [],
    ratings: {
      "Jacob Noble":    3.5,
      "Reece Harris":   3.5,
      "Brice Harris":   4.2,
      "Duncan Lambert": 3.5
    }
  },
  {
    id: 13,
    title: "When Harry Met Sally",
    director: "Rob Reiner",
    year: 1989,
    screeningDate: "February 12, 2025",
    selector: "Duncan Lambert",
    notes: [],
    ratings: {
      "Jacob Noble":    4.5,
      "Reece Harris":   4,
      "Brice Harris":   3,
      "Duncan Lambert": 4.5
    }
  },
  {
    id: 14,
    title: "Remember Me",
    director: "Allen Coulter",
    year: 2010,
    screeningDate: "February 26, 2025",
    selector: "Brice Harris",
    notes: [],
    ratings: {
      "Jacob Noble":    3.5,
      "Reece Harris":   3.5,
      "Brice Harris":   4.1,
      "Duncan Lambert": 3.5
    }
  },
  {
    id: 15,
    title: "Dungeons & Dragons: Honor Among Thieves",
    director: "John Francis Daley",
    year: 2023,
    screeningDate: "August 13, 2025",
    selector: "Jacob Noble",
    notes: [],
    ratings: {
      "Jacob Noble":    4,
      "Reece Harris":   3,
      "Brice Harris":   2.4,
      "Duncan Lambert": 3.5
    }
  },
  {
    id: 16,
    title: "Logan Lucky",
    director: "Steven Soderbergh",
    year: 2017,
    screeningDate: "August 20, 2025",
    selector: "Reece Harris",
    notes: [],
    ratings: {
      "Jacob Noble":    4,
      "Reece Harris":   3.5,
      "Brice Harris":   3.2,
      "Duncan Lambert": 4
    }
  },
  {
    id: 17,
    title: "Grave of the Fireflies",
    director: "Isao Takahata",
    year: 1989,
    screeningDate: "August 25, 2025",
    selector: "Reece Harris",
    notes: [],
    ratings: {
      "Jacob Noble":    3.5,
      "Reece Harris":   2.5,
      "Brice Harris":   2.2,
      "Duncan Lambert": 3
    }
  },
  {
    id: 18,
    title: "Sisu",
    director: "Jalmari Helander",
    year: 2022,
    screeningDate: "August 15, 2025",
    selector: "Duncan Lambert",
    notes: [],
    ratings: {
      "Jacob Noble":    3.5,
      "Reece Harris":   3.5,
      "Brice Harris":   1.8,
      "Duncan Lambert": 4
    }
  },
  {
    id: 19,
    title: "End of Watch",
    director: "David Ayer",
    year: 2012,
    screeningDate: "October 1, 2025",
    selector: "Brice Harris",
    notes: [],
    ratings: {
      "Jacob Noble":    4,
      "Reece Harris":   3,
      "Brice Harris":   4.6,
      "Duncan Lambert": 4
    }
  },
  {
    id: 20,
    title: "Friendship",
    director: "Andrew DeYoung",
    year: 2025,
    screeningDate: "October 14, 2025",
    selector: "Jacob Noble",
    notes: [],
    ratings: {
      "Jacob Noble":    4,
      "Reece Harris":   3.5,
      "Brice Harris":   1.7,
      "Duncan Lambert": 2.5
    }
  },
  {
    id: 21,
    title: "Marty Supreme",
    director: "Josh Safdie",
    year: 2025,
    screeningDate: "December 27, 2025",
    selector: "Brice Harris",
    notes: ["IN-PERSON"],
    ratings: {
      "Jacob Noble":    5,
      "Reece Harris":   4.5,
      "Brice Harris":   4.9,
      "Duncan Lambert": 4.5
    }
  },
  {
    id: 22,
    title: "Project Hail Mary",
    director: "Phil Lord, Chris Miller",
    year: 2026,
    screeningDate: "March 22, 2026",
    selector: "Jacob Noble",
    notes: ["IN-PERSON"],
    ratings: {
      "Jacob Noble":    5,
      "Reece Harris":   5,
      "Brice Harris":   4.8,
      "Duncan Lambert": 5
    }
  }
];

// ============================================================
//  EXTERNAL RATINGS
//  IMDb is /10, Letterboxd is /5.
//  NOTE: Ratings change over time — verify at imdb.com and letterboxd.com.
// ============================================================
const EXTERNAL_RATINGS = {
  1:  { imdb: 8.5,  letterboxd: 4.4  }, // Rear Window
  2:  { imdb: 7.7,  letterboxd: 3.8  }, // The Count of Monte Cristo
  3:  { imdb: 5.8,  letterboxd: 3.5  }, // I Saw the TV Glow
  4:  { imdb: 7.8,  letterboxd: 4.1  }, // Hot Fuzz
  5:  { imdb: 7.2,  letterboxd: 3.7  }, // Coherence
  6:  { imdb: 8.6,  letterboxd: 4.4  }, // It's a Wonderful Life
  7:  { imdb: 6.8,  letterboxd: 3.7  }, // Bones and All
  8:  { imdb: 8.5,  letterboxd: 4.3  }, // The Prestige
  9:  { imdb: 7.9,  letterboxd: 4.3  }, // Shoplifters
  10: { imdb: 8.0,  letterboxd: 4.1  }, // The Princess Bride
  11: { imdb: 8.1,  letterboxd: 4.2  }, // Stand by Me
  12: { imdb: 6.8,  letterboxd: 3.4  }, // Bleed for This
  13: { imdb: 7.7,  letterboxd: 4.1  }, // When Harry Met Sally
  14: { imdb: 7.1,  letterboxd: 3.2  }, // Remember Me
  15: { imdb: 7.2,  letterboxd: 3.5  }, // Dungeons & Dragons
  16: { imdb: 7.0,  letterboxd: 3.6  }, // Logan Lucky
  17: { imdb: 8.5,  letterboxd: 4.5  }, // Grave of the Fireflies
  18: { imdb: 6.9,  letterboxd: 3.2  }, // Sisu
  19: { imdb: 7.6,  letterboxd: 3.8  }, // End of Watch
  20: { imdb: 6.6,  letterboxd: 3.4  }, // Friendship
  21: { imdb: 7.8,  letterboxd: 4.1  }, // Marty Supreme
  22: { imdb: 8.5,  letterboxd: 4.4  }, // Project Hail Mary
};

// ============================================================
//  UTILITIES
// ============================================================

function getAverage(ratings) {
  const vals = Object.values(ratings);
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

function renderStars(rating, size = 'sm') {
  let html = `<span class="stars-display">`;
  for (let i = 1; i <= 5; i++) {
    if (rating >= i)        html += `<span class="star-full">&#9733;</span>`;
    else if (rating >= i - 0.5) html += `<span class="star-half">&#9733;</span>`;
    else                    html += `<span class="star-empty">&#9733;</span>`;
  }
  html += `</span>`;
  return html;
}

function getMedalClass(rank) {
  if (rank === 1) return 'gold';
  if (rank === 2) return 'silver';
  if (rank === 3) return 'bronze';
  return '';
}

function getMedalSymbol(rank) {
  if (rank === 1) return '&#129351;'; // gold medal
  if (rank === 2) return '&#129352;'; // silver medal
  if (rank === 3) return '&#129353;'; // bronze medal
  return rank;
}

function memberColor(name) {
  return MEMBER_COLORS[name] || '#888';
}

function memberInitials(name) {
  return name.split(' ').map(p => p[0]).join('');
}

// ============================================================
//  RANKINGS RENDERER
// ============================================================

function renderRankings(sortKey = 'avg-desc') {
  const list = document.getElementById('rankings-list');

  let sorted = [...FILMS];
  let memberSort = null;

  if (sortKey.startsWith('member-')) {
    memberSort = sortKey.slice('member-'.length);
    sorted = sorted
      .filter(f => memberSort in f.ratings)
      .sort((a, b) => b.ratings[memberSort] - a.ratings[memberSort]);
  } else {
    switch (sortKey) {
      case 'avg-desc': sorted.sort((a, b) => getAverage(b.ratings) - getAverage(a.ratings)); break;
      case 'avg-asc':  sorted.sort((a, b) => getAverage(a.ratings) - getAverage(b.ratings)); break;
      case 'date-asc': sorted.sort((a, b) => a.id - b.id); break;
      case 'title':    sorted.sort((a, b) => a.title.localeCompare(b.title)); break;
    }
  }

  list.innerHTML = sorted.map((film, idx) => {
    const rank = (sortKey === 'avg-desc' || memberSort) ? idx + 1 : null;
    return buildFilmCard(film, rank, false, memberSort);
  }).join('');
}

// ============================================================
//  CHRONICLE RENDERER
// ============================================================

function renderChronicle() {
  const list = document.getElementById('chronicle-list');
  const sorted = [...FILMS].sort((a, b) => a.id - b.id);
  list.innerHTML = sorted.map(film => buildFilmCard(film, null, true)).join('');
}

// ============================================================
//  FILM CARD BUILDER (shared)
// ============================================================

function buildFilmCard(film, rank, showFilmNum, highlightMember = null) {
  const avg = getAverage(film.ratings);
  const avgDisplay = Number.isInteger(avg) ? avg.toFixed(1) : avg.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
  const medalClass = rank ? getMedalClass(rank) : '';

  // Badge: rank or film number
  let badgeHtml = '';
  if (rank !== null) {
    const medalSym = getMedalClass(rank) ? getMedalSymbol(rank) : rank;
    badgeHtml = `<div class="rank-badge ${medalClass}">${medalSym}</div>`;
  }

  // Film # chip (shown in chronicle or in rankings as secondary info)
  const filmNumHtml = `<span class="film-num-badge">Film #${film.id}</span>`;

  // Notes chips
  const notesHtml = film.notes.map(n => `<span class="info-chip special">${n}</span>`).join('');

  // Selector chip
  const selectorHtml = `<span class="info-chip selector">Selected by ${film.selector}</span>`;

  // Ratings rows
  const ratingsHtml = Object.entries(film.ratings).map(([name, score]) => {
    const color = memberColor(name);
    const isGuest = film.guests && film.guests.includes(name);
    const guestLabel = isGuest ? `<span class="rater-guest-label">(guest)</span>` : '';
    const isHighlighted = highlightMember === name;
    return `
      <div class="rating-row${isHighlighted ? ' rating-row-highlight' : ''}">
        <span class="rater-dot" style="background:${color}"></span>
        <span class="rater-name">${name}${guestLabel}</span>
        <span class="rater-stars">${renderStars(score)}</span>
        <span class="rater-num">${score % 1 === 0 ? score.toFixed(1) : score}</span>
      </div>`;
  }).join('');

  return `
    <div class="film-card">
      <div class="card-top">
        <div class="card-left">
          ${badgeHtml}
          <div class="card-poster">
            <img src="images/posters/${film.id}.png" alt="${film.title} poster" onerror="this.style.display='none'">
            <span class="poster-placeholder">${film.id}</span>
          </div>
          <div class="card-title-group">
            <div class="card-title">${film.title}</div>
            <div class="card-meta">
              <span class="director">${film.director}</span>
              &middot; ${film.year}
            </div>
          </div>
        </div>
        <div class="card-avg">
          <div class="avg-number">${avg.toFixed(3).replace(/\.?0+$/, '') || avg}</div>
          <div class="avg-label">avg / 5</div>
          <div class="avg-stars">${renderStars(avg)}</div>
        </div>
      </div>
      <div class="card-info-row">
        ${showFilmNum ? filmNumHtml : (rank !== null ? filmNumHtml : '')}
        <span class="info-chip">${film.screeningDate}</span>
        ${selectorHtml}
        ${notesHtml}
      </div>
      <div class="ratings-grid">
        ${ratingsHtml}
      </div>
    </div>`;
}

// ============================================================
//  MEMBERS RENDERER
// ============================================================

function renderMembers() {
  const grid = document.getElementById('members-grid');

  grid.innerHTML = CORE_MEMBERS.map(member => {
    // Films this member rated
    const ratedFilms = FILMS.filter(f => member in f.ratings);
    const ratingsGiven = ratedFilms.map(f => f.ratings[member]);
    const avgGiven = ratingsGiven.reduce((a, b) => a + b, 0) / ratingsGiven.length;

    // Films this member selected
    const selectedFilms = FILMS.filter(f => f.selector === member);
    const avgForPicks = selectedFilms.length > 0
      ? selectedFilms.map(f => getAverage(f.ratings)).reduce((a, b) => a + b, 0) / selectedFilms.length
      : null;

    // Best and worst rated
    const sorted = [...ratedFilms].sort((a, b) => a.ratings[member] - b.ratings[member]);
    const worst = sorted[0];
    const best  = sorted[sorted.length - 1];

    // Picks list
    const picksHtml = selectedFilms.length > 0
      ? selectedFilms.map(f => `
          <div class="pick-film">
            <span>${f.title} (${f.year})</span>
            <span class="pick-avg">${getAverage(f.ratings).toFixed(2)}</span>
          </div>`).join('')
      : `<div class="pick-film" style="color:var(--text-muted)">None yet</div>`;

    return `
      <div class="member-card">
        <div class="member-card-header">
          ${memberAvatarHtml(member, 44)}
          <div>
            <div class="member-name">${member}</div>
            ${MEMBER_BIOS[member] ? `<div class="member-bio"><span class="bio-loves">&#9829; ${MEMBER_BIOS[member].loves}</span> &nbsp;|&nbsp; <span class="bio-hates">&#10005; ${MEMBER_BIOS[member].hates}</span></div>` : ''}
          </div>
        </div>
        <div class="member-card-body">
          <div class="member-stat-row">
            <span class="stat-label">Avg rating given</span>
            <span class="stat-value accent">${avgGiven.toFixed(2)} / 5</span>
          </div>
          <div class="member-stat-row">
            <span class="stat-label">Films rated</span>
            <span class="stat-value">${ratedFilms.length}</span>
          </div>
          <div class="member-stat-row">
            <span class="stat-label">Films selected</span>
            <span class="stat-value">${selectedFilms.length}</span>
          </div>
          ${avgForPicks !== null ? `
          <div class="member-stat-row">
            <span class="stat-label">Avg for their picks</span>
            <span class="stat-value">${avgForPicks.toFixed(2)}</span>
          </div>` : ''}

          <div class="member-extremes">
            <div class="extreme-box best">
              <div class="extreme-label">Highest rated</div>
              <div class="extreme-title">${best.title}</div>
              <div class="extreme-score">${best.ratings[member]} / 5</div>
            </div>
            <div class="extreme-box worst">
              <div class="extreme-label">Lowest rated</div>
              <div class="extreme-title">${worst.title}</div>
              <div class="extreme-score">${worst.ratings[member]} / 5</div>
            </div>
          </div>

          <div class="member-picks-section">
            <div class="picks-label">Films they selected</div>
            ${picksHtml}
          </div>
        </div>
      </div>`;
  }).join('');
}

// ============================================================
//  HOME STATS BAR
// ============================================================

function renderHomeStats() {
  const el = document.getElementById('home-stats');
  if (!el) return;

  const totalFilms = FILMS.length;
  const allAvgs = FILMS.map(f => getAverage(f.ratings));
  const overallAvg = (allAvgs.reduce((a, b) => a + b, 0) / allAvgs.length).toFixed(2);
  const sortedByAvg = [...FILMS].sort((a, b) => getAverage(b.ratings) - getAverage(a.ratings));
  const topFilm    = sortedByAvg[0];
  const bottomFilm = sortedByAvg[sortedByAvg.length - 1];

  el.innerHTML = `
    <div class="stat-pill">
      <div class="stat-pill-value">${totalFilms}</div>
      <div class="stat-pill-label">Films Watched</div>
    </div>
    <div class="stat-pill">
      <div class="stat-pill-value">${overallAvg}</div>
      <div class="stat-pill-label">Overall Avg</div>
    </div>
    <div class="stat-pill">
      <div class="stat-pill-value">${topFilm.title.split(':')[0].trim()}</div>
      <div class="stat-pill-label">Top Rated</div>
    </div>
    <div class="stat-pill">
      <div class="stat-pill-value">${bottomFilm.title.split(':')[0].trim()}</div>
      <div class="stat-pill-label">Lowest Rated</div>
    </div>`;
}

// ============================================================
//  HOME TAB — FOUNDING MEMBERS
// ============================================================

function memberAvatarHtml(name, size = 72) {
  const photo = MEMBER_PHOTOS[name];
  const color = memberColor(name);
  const initials = memberInitials(name);
  if (photo) {
    return `<div class="member-avatar" style="width:${size}px;height:${size}px;border-radius:50%;border:2px solid var(--border-light);overflow:hidden;flex-shrink:0">
      <img src="${photo}" alt="${name}" style="width:100%;height:100%;object-fit:cover" onerror="this.parentElement.innerHTML='<span style=\\'display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:${color};color:#fff;font-weight:700\\'>${initials}</span>'">
    </div>`;
  }
  return `<div class="member-avatar" style="width:${size}px;height:${size}px;border-radius:50%;background:${color};color:#fff;font-weight:700;font-size:${size * 0.33}px;display:flex;align-items:center;justify-content:center;flex-shrink:0;border:2px solid var(--border-light)">${initials}</div>`;
}

function renderFoundingMembers() {
  const grid = document.getElementById('founding-grid');
  if (!grid) return;
  grid.innerHTML = CORE_MEMBERS.map(name => `
    <div class="founding-card">
      <div class="founding-avatar" style="background:${memberColor(name)}">
        ${MEMBER_PHOTOS[name]
          ? `<img src="${MEMBER_PHOTOS[name]}" alt="${name}" class="member-photo" onerror="this.parentElement.innerHTML='${memberInitials(name)}'">`
          : memberInitials(name)}
      </div>
      <div class="founding-name">${name}</div>
    </div>`).join('');
}

// ============================================================
//  TAB SWITCHING
// ============================================================

// ============================================================
//  VS. WORLD — COMPARISON RENDERER
// ============================================================

function renderComparisons(sortKey = 'disc-abs') {
  const container = document.getElementById('scores-list');
  if (!container) return;

  const enriched = FILMS.map(film => {
    const ext = EXTERNAL_RATINGS[film.id];
    const ourAvg = getAverage(film.ratings);
    const imdbNorm = ext ? ext.imdb / 2 : null;
    const lb       = ext ? ext.letterboxd : null;
    const externals = [imdbNorm, lb].filter(v => v !== null);
    const externalAvg = externals.length ? externals.reduce((a, b) => a + b, 0) / externals.length : null;
    const discrepancy = externalAvg !== null ? ourAvg - externalAvg : null;
    return { ...film, ourAvg, imdbNorm, lb, externalAvg, discrepancy };
  }).filter(f => f.discrepancy !== null);

  const sorted = [...enriched];
  switch (sortKey) {
    case 'disc-abs':   sorted.sort((a, b) => Math.abs(b.discrepancy) - Math.abs(a.discrepancy)); break;
    case 'disc-pos':   sorted.sort((a, b) => b.discrepancy - a.discrepancy); break;
    case 'disc-neg':   sorted.sort((a, b) => a.discrepancy - b.discrepancy); break;
    case 'film-order': sorted.sort((a, b) => a.id - b.id); break;
  }

  const discValues  = enriched.map(f => f.discrepancy);
  const avgDisc     = discValues.reduce((a, b) => a + b, 0) / discValues.length;
  const higherCount = discValues.filter(d => d > 0.1).length;
  const lowerCount  = discValues.filter(d => d < -0.1).length;
  const avgClass    = avgDisc > 0.1 ? 'positive' : avgDisc < -0.1 ? 'negative' : 'neutral';
  const avgSign     = avgDisc > 0 ? '+' : '';

  container.innerHTML = `
    <div class="scores-summary">
      <div class="scores-summary-item">
        <span class="scores-summary-val ${avgClass}">${avgSign}${avgDisc.toFixed(2)}</span>
        <span class="scores-summary-label">Avg vs World</span>
      </div>
      <div class="scores-summary-item">
        <span class="scores-summary-val positive">&#8593; ${higherCount}</span>
        <span class="scores-summary-label">We Rated Higher</span>
      </div>
      <div class="scores-summary-item">
        <span class="scores-summary-val negative">&#8595; ${lowerCount}</span>
        <span class="scores-summary-label">World Rated Higher</span>
      </div>
      <div class="scores-summary-item">
        <span class="scores-summary-val neutral">${enriched.length - higherCount - lowerCount}</span>
        <span class="scores-summary-label">Close Call</span>
      </div>
    </div>
    ${sorted.map(film => buildCompCard(film)).join('')}`;
}

function buildCompCard(film) {
  const pct = val => ((val / 5) * 100).toFixed(1) + '%';
  const sign = film.discrepancy >= 0 ? '+' : '';
  const discClass = film.discrepancy > 0.3 ? 'over' : film.discrepancy < -0.3 ? 'under' : 'close';
  const discLabel = film.discrepancy > 0.3 ? 'We loved it more'
                  : film.discrepancy < -0.3 ? 'World loved it more'
                  : 'Close call';
  const ext = EXTERNAL_RATINGS[film.id];

  return `
    <div class="comp-card">
      <div class="comp-card-top">
        <div class="comp-card-info">
          <span class="film-num-badge">Film #${film.id}</span>
          <span class="comp-title">${film.title}</span>
          <span class="comp-meta">${film.director} &middot; ${film.year}</span>
        </div>
        <div class="disc-badge ${discClass}">
          <span class="disc-val">${sign}${film.discrepancy.toFixed(2)}</span>
          <span class="disc-label">${discLabel}</span>
        </div>
      </div>
      <div class="comp-bars">
        <div class="comp-row">
          <span class="comp-source fotf">FOTF</span>
          <div class="comp-bar-track"><div class="comp-bar fotf-bar" style="width:${pct(film.ourAvg)}"></div></div>
          <span class="comp-val">${film.ourAvg.toFixed(2)} / 5</span>
        </div>
        ${film.imdbNorm !== null ? `
        <div class="comp-row">
          <span class="comp-source imdb">IMDb</span>
          <div class="comp-bar-track"><div class="comp-bar imdb-bar" style="width:${pct(film.imdbNorm)}"></div></div>
          <span class="comp-val">${ext.imdb} / 10</span>
        </div>` : ''}
        ${film.lb !== null ? `
        <div class="comp-row">
          <span class="comp-source lb">LB</span>
          <div class="comp-bar-track"><div class="comp-bar lb-bar" style="width:${pct(film.lb)}"></div></div>
          <span class="comp-val">${film.lb} / 5</span>
        </div>` : ''}
      </div>
    </div>`;
}

function switchTab(name) {
  document.querySelectorAll('.tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === name);
  });
  document.querySelectorAll('.tab-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === name);
  });
}

// ============================================================
//  INIT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  renderRankings();
  renderChronicle();
  renderMembers();
  renderFoundingMembers();
  renderHomeStats();
  renderComparisons();

  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('sort-select').addEventListener('change', e => {
    renderRankings(e.target.value);
  });

  document.getElementById('scores-sort').addEventListener('change', e => {
    renderComparisons(e.target.value);
  });
});
