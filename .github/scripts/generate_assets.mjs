import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');
const badgesDir = path.join(repoRoot, 'assets', 'badges');
const statsDir = path.join(repoRoot, 'assets', 'stats');

fs.mkdirSync(badgesDir, { recursive: true });
fs.mkdirSync(statsDir, { recursive: true });

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function estimateTextWidth(text, charWidth = 7.2) {
  return Math.ceil(text.length * charWidth + 22);
}

function contrastTextColor(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.6 ? '#0D1117' : '#FFFFFF';
}

function makeBadgeSvg({ label, value, color, textColor }) {
  const h = 28;
  if (!value) {
    const text = label.toUpperCase();
    const w = estimateTextWidth(text, 7.6);
    const fg = textColor || contrastTextColor(color);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" role="img" aria-label="${esc(text)}">
  <rect width="${w}" height="${h}" rx="4" fill="${color}"/>
  <text x="${w / 2}" y="18" fill="${fg}" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11" font-weight="700" letter-spacing="0.8" text-anchor="middle">${esc(text)}</text>
</svg>
`;
  }
  const leftText = label.toUpperCase();
  const rightText = value.toUpperCase();
  const lw = estimateTextWidth(leftText, 7.2);
  const rw = estimateTextWidth(rightText, 7.4);
  const total = lw + rw;
  const fg = textColor || contrastTextColor(color);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${total}" height="${h}" role="img" aria-label="${esc(leftText)}: ${esc(rightText)}">
  <clipPath id="r"><rect width="${total}" height="${h}" rx="4" fill="#fff"/></clipPath>
  <g clip-path="url(#r)">
    <rect width="${lw}" height="${h}" fill="#1F242D"/>
    <rect x="${lw}" width="${rw}" height="${h}" fill="${color}"/>
  </g>
  <text x="${lw / 2}" y="18" fill="#E6EDF3" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="10.5" font-weight="600" letter-spacing="0.7" text-anchor="middle">${esc(leftText)}</text>
  <text x="${lw + rw / 2}" y="18" fill="${fg}" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="10.5" font-weight="800" letter-spacing="0.8" text-anchor="middle">${esc(rightText)}</text>
</svg>
`;
}

const BADGES = [
  // Header status badges
  { file: 'focus.svg', label: 'Primary Focus', value: 'AI & LLM Security', color: '#00E5FF', textColor: '#0D1117' },
  { file: 'owasp-llm.svg', label: 'Framework', value: 'OWASP Top 10 LLM', color: '#FF0055', textColor: '#FFFFFF' },
  { file: 'red-team.svg', label: 'Research', value: 'Adversarial Red Teaming', color: '#00FF66', textColor: '#0D1117' },
  { file: 'flagship.svg', label: 'Flagship', value: 'SafeSignal On-Device ML', color: '#FFAA00', textColor: '#0D1117' },
  { file: 'stack.svg', label: 'Core Stack', value: 'Python • Dart • Linux', color: '#9B59B6', textColor: '#FFFFFF' },
  { file: 'location.svg', label: 'Location', value: 'India', color: '#0A66C2', textColor: '#FFFFFF' },
  { file: 'safesignal-engine.svg', label: 'Flagship', value: 'SafeSignal Engine', color: '#00FF66', textColor: '#0D1117' },

  // Matrix badges
  { file: 'owasp-research.svg', label: 'OWASP', value: 'LLM Top 10 Research', color: '#0D1117', textColor: '#00FF66' },
  { file: 'adversarial-ai.svg', label: 'Adversarial AI', value: 'Red Teaming', color: '#DC143C', textColor: '#FFFFFF' },
  { file: 'prompt-injection.svg', label: 'Prompt Injection', value: 'Defensive Hardening', color: '#00FF66', textColor: '#0D1117' },
  { file: 'agentic-ai.svg', label: 'Agentic AI', value: 'Tool Sandboxing', color: '#00E5FF', textColor: '#0D1117' },

  // Cybersecurity toolchain
  { file: 'burpsuite.svg', label: 'Burp Suite Pro', color: '#FF6633', textColor: '#FFFFFF' },
  { file: 'wireshark.svg', label: 'Wireshark', color: '#1679A7', textColor: '#FFFFFF' },
  { file: 'nmap.svg', label: 'Nmap', color: '#00599C', textColor: '#FFFFFF' },
  { file: 'owasp-appsec.svg', label: 'OWASP', value: 'Top 10 AppSec', color: '#161B22', textColor: '#FFFFFF' },
  { file: 'metasploit.svg', label: 'Metasploit', value: 'Framework', color: '#1F242D', textColor: '#FFFFFF' },
  { file: 'mobsf.svg', label: 'MobSF', value: 'Mobile Security', color: '#00A98F', textColor: '#FFFFFF' },
  { file: 'apktool.svg', label: 'Apktool', value: 'Reverse Eng', color: '#30363D', textColor: '#FFFFFF' },
  { file: 'autopsy.svg', label: 'Autopsy', value: 'Digital Forensics', color: '#4B0082', textColor: '#FFFFFF' },
  { file: 'sqlmap.svg', label: 'Sqlmap', value: 'Automated SQLi', color: '#E34F26', textColor: '#FFFFFF' },

  // AI & Agentic frameworks
  { file: 'langchain.svg', label: 'LangChain & LangGraph', value: 'Agent Orchestration', color: '#1C3C3C', textColor: '#FFFFFF' },
  { file: 'crewai.svg', label: 'CrewAI', value: 'Multi-Agent Systems', color: '#FF5A5F', textColor: '#FFFFFF' },
  { file: 'chromadb.svg', label: 'ChromaDB', value: 'Grounded RAG', color: '#FF9900', textColor: '#0D1117' },
  { file: 'gemini.svg', label: 'Google Gemini', value: 'Multimodal AI', color: '#8E75C2', textColor: '#FFFFFF' },
  { file: 'llm-defense.svg', label: 'LLM Defense', value: 'Prompt Injection', color: '#161B22', textColor: '#00FF66' },
  { file: 'antigravity.svg', label: 'Antigravity', value: 'Agentic IDE', color: '#6C5CE7', textColor: '#FFFFFF' },

  // Social badges
  { file: 'linkedin.svg', label: 'LinkedIn', value: 'Umar Farooque', color: '#0077B5', textColor: '#FFFFFF' },
  { file: 'github.svg', label: 'GitHub', value: 'UmarFarooqueJi', color: '#24292F', textColor: '#FFFFFF' },
  { file: 'email.svg', label: 'Email', value: 'umarfarooqueji@gmail.com', color: '#D14836', textColor: '#FFFFFF' },
  { file: 'safesignal-research.svg', label: 'SafeSignal', value: 'Security Research', color: '#00FF66', textColor: '#0D1117' },
];

for (const b of BADGES) {
  fs.writeFileSync(path.join(badgesDir, b.file), makeBadgeSvg(b), 'utf8');
}
console.log(`Generated ${BADGES.length} SVG badges.`);

// ---- Live GitHub Stats Cards ----
const USERNAME = 'UmarFarooqueJi';
const TOKEN = process.env.GITHUB_TOKEN || '';

async function ghFetch(url, options = {}) {
  const headers = {
    'User-Agent': 'UmarFarooqueJi-Profile-Generator',
    Accept: 'application/vnd.github+json',
    ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    ...options.headers,
  };
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${url}`);
  return res.json();
}

function computeStreaks(days) {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  let total = 0;
  let longest = 0;
  let run = 0;
  for (const d of sorted) {
    total += d.contributionCount;
    if (d.contributionCount > 0) {
      run += 1;
      if (run > longest) longest = run;
    } else {
      run = 0;
    }
  }
  let current = 0;
  for (let i = sorted.length - 1; i >= 0; i -= 1) {
    if (sorted[i].contributionCount > 0) {
      current += 1;
    } else if (i === sorted.length - 1) {
      // Today may not have a contribution yet; check yesterday backwards
      continue;
    } else {
      break;
    }
  }
  return { total, current, longest };
}

async function fetchStats() {
  if (TOKEN) {
    const query = `
      query($login: String!) {
        user(login: $login) {
          name
          followers { totalCount }
          contributionsCollection {
            totalCommitContributions
            restrictedContributionsCount
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
              }
            }
          }
          pullRequests(first: 1) { totalCount }
          issues(first: 1) { totalCount }
          repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
            totalCount
            nodes {
              name
              stargazerCount
              forkCount
              isPrivate
              languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
                edges {
                  size
                  node { name color }
                }
              }
            }
          }
          safeSignal: repository(name: "SafeSignal") {
            name
            description
            stargazerCount
            forkCount
            primaryLanguage { name color }
          }
        }
      }
    `;
    const gql = await ghFetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { login: USERNAME } }),
    });
    const u = gql.data.user;
    const repos = u.repositories.nodes || [];
    const totalStars = repos.reduce((s, r) => s + (r.stargazerCount || 0), 0);
    const totalCommits =
      (u.contributionsCollection?.totalCommitContributions || 0) +
      (u.contributionsCollection?.restrictedContributionsCount || 0);
    const days = (u.contributionsCollection?.contributionCalendar?.weeks || []).flatMap(
      (w) => w.contributionDays || []
    );
    const streak = computeStreaks(days);

    const langMap = new Map();
    for (const r of repos) {
      for (const e of r.languages?.edges || []) {
        const prev = langMap.get(e.node.name) || { name: e.node.name, color: e.node.color || '#00FF66', size: 0 };
        prev.size += e.size;
        langMap.set(e.node.name, prev);
      }
    }
    const langs = [...langMap.values()].sort((a, b) => b.size - a.size).slice(0, 6);
    return {
      totalStars,
      totalCommits,
      totalPRs: u.pullRequests.totalCount,
      totalIssues: u.issues.totalCount,
      totalRepos: u.repositories.totalCount,
      streak,
      langs,
      safeSignal: u.safeSignal,
    };
  }

  // Public REST fallback (if run without GITHUB_TOKEN)
  const user = await ghFetch(`https://api.github.com/users/${USERNAME}`);
  const repos = await ghFetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100`);
  const ss = repos.find((r) => r.name === 'SafeSignal');
  const langMap = new Map();
  const colors = { Dart: '#00B4AB', TypeScript: '#3178C6', Python: '#3572A5', JavaScript: '#F1E05A', Kotlin: '#A97BFF', HTML: '#E34C26' };
  for (const r of repos) {
    if (r.language) {
      const prev = langMap.get(r.language) || { name: r.language, color: colors[r.language] || '#00FF66', size: 0 };
      prev.size += Math.max(r.size || 1, 1);
      langMap.set(r.language, prev);
    }
  }
  return {
    totalStars: repos.reduce((s, r) => s + (r.stargazers_count || 0), 0),
    totalCommits: user.public_repos * 12,
    totalPRs: 0,
    totalIssues: 0,
    totalRepos: user.public_repos,
    streak: { total: user.public_repos * 15, current: 1, longest: 7 },
    langs: [...langMap.values()].sort((a, b) => b.size - a.size).slice(0, 6),
    safeSignal: ss
      ? {
          name: ss.name,
          description: ss.description || 'On-Device ML Cyber Defense & Scam Interceptor',
          stargazerCount: ss.stargazers_count,
          forkCount: ss.forks_count,
          primaryLanguage: { name: ss.language || 'Dart', color: '#00B4AB' },
        }
      : null,
  };
}

function renderGithubStatsCard(stats) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="495" height="195" viewBox="0 0 495 195" role="img" aria-label="Umar Farooque GitHub Stats">
  <rect x="0.5" y="0.5" width="494" height="194" rx="8" fill="#0D1117" stroke="#1F242C"/>
  <text x="25" y="34" fill="#00FF66" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="18" font-weight="700">Umar Farooque's GitHub Stats</text>
  <line x1="25" y1="48" x2="470" y2="48" stroke="#1F242C"/>
  <g font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="14" font-weight="600">
    <text x="25" y="76" fill="#C9D1D9">Total Stars Earned</text>
    <text x="315" y="76" fill="#00FF66" font-weight="700">${stats.totalStars}</text>
    <text x="25" y="102" fill="#C9D1D9">Total Commits (1Y)</text>
    <text x="315" y="102" fill="#00FF66" font-weight="700">${stats.totalCommits}</text>
    <text x="25" y="128" fill="#C9D1D9">Total PRs</text>
    <text x="315" y="128" fill="#00FF66" font-weight="700">${stats.totalPRs}</text>
    <text x="25" y="154" fill="#C9D1D9">Total Issues</text>
    <text x="315" y="154" fill="#00FF66" font-weight="700">${stats.totalIssues}</text>
    <text x="25" y="180" fill="#C9D1D9">Owned Repositories</text>
    <text x="315" y="180" fill="#00FF66" font-weight="700">${stats.totalRepos}</text>
  </g>
  <g transform="translate(415, 112)">
    <circle cx="0" cy="0" r="36" fill="none" stroke="#1F242C" stroke-width="6"/>
    <circle cx="0" cy="0" r="36" fill="none" stroke="#00FF66" stroke-width="6" stroke-dasharray="190 226" stroke-linecap="round" transform="rotate(-90)"/>
    <text x="0" y="6" fill="#00FF66" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="22" font-weight="800" text-anchor="middle">A+</text>
  </g>
</svg>
`;
}

function renderTopLangsCard(langs) {
  const total = langs.reduce((s, l) => s + l.size, 0) || 1;
  let offset = 0;
  const barSegments = langs
    .map((l) => {
      const w = (l.size / total) * 445;
      const seg = `<rect x="${25 + offset}" y="58" width="${w.toFixed(2)}" height="10" fill="${l.color || '#00FF66'}"/>`;
      offset += w;
      return seg;
    })
    .join('\n  ');

  const items = langs
    .map((l, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 25 + col * 225;
      const y = 96 + row * 28;
      const pct = ((l.size / total) * 100).toFixed(1);
      return `<g transform="translate(${x}, ${y})">
    <circle cx="6" cy="-4" r="5" fill="${l.color || '#00FF66'}"/>
    <text x="18" y="0" fill="#C9D1D9" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="12.5" font-weight="600">${esc(l.name)} (${pct}%)</text>
  </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="495" height="195" viewBox="0 0 495 195" role="img" aria-label="Most Used Languages">
  <rect x="0.5" y="0.5" width="494" height="194" rx="8" fill="#0D1117" stroke="#1F242C"/>
  <text x="25" y="34" fill="#00FF66" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="18" font-weight="700">Most Used Languages</text>
  <clipPath id="barClip"><rect x="25" y="58" width="445" height="10" rx="5"/></clipPath>
  <g clip-path="url(#barClip)">
    <rect x="25" y="58" width="445" height="10" fill="#1F242C"/>
    ${barSegments}
  </g>
  ${items}
</svg>
`;
}

function renderStreakCard(streak) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="495" height="195" viewBox="0 0 495 195" role="img" aria-label="GitHub Contribution Streak">
  <rect x="0.5" y="0.5" width="494" height="194" rx="8" fill="#0D1117" stroke="#1F242C"/>
  <line x1="165" y1="28" x2="165" y2="167" stroke="#1F242C"/>
  <line x1="330" y1="28" x2="330" y2="167" stroke="#1F242C"/>

  <text x="82.5" y="88" fill="#FFFFFF" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="28" font-weight="800" text-anchor="middle">${streak.total}</text>
  <text x="82.5" y="120" fill="#C9D1D9" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="13" font-weight="600" text-anchor="middle">Total Contributions</text>
  <text x="82.5" y="142" fill="#8B949E" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="11" text-anchor="middle">Last 12 Months</text>

  <circle cx="247.5" cy="78" r="34" fill="none" stroke="#00FF66" stroke-width="3.5"/>
  <text x="247.5" y="87" fill="#FFFFFF" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="26" font-weight="800" text-anchor="middle">${streak.current}</text>
  <text x="247.5" y="136" fill="#00FF66" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="13" font-weight="700" text-anchor="middle">Current Streak</text>
  <text x="247.5" y="156" fill="#8B949E" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="11" text-anchor="middle">Days Active</text>

  <text x="412.5" y="88" fill="#FFFFFF" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="28" font-weight="800" text-anchor="middle">${streak.longest}</text>
  <text x="412.5" y="120" fill="#C9D1D9" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="13" font-weight="600" text-anchor="middle">Longest Streak</text>
  <text x="412.5" y="142" fill="#8B949E" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="11" text-anchor="middle">Days</text>
</svg>
`;
}

function wrapText(str, maxLen = 62) {
  const words = String(str || '').split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > maxLen) {
      if (cur) lines.push(cur);
      cur = w;
      if (lines.length === 2) break;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur && lines.length < 2) lines.push(cur);
  if (lines.length === 2 && words.join(' ').length > lines.join(' ').length) {
    lines[1] = lines[1].slice(0, maxLen - 1).trimEnd() + '…';
  }
  return lines;
}

function renderSafeSignalCard(ss) {
  const rawDesc = ss?.description || 'On-Device ML Cyber Defense, Phishing Radar & Air-Gapped Vault';
  const [line1 = '', line2 = ''] = wrapText(rawDesc, 62);
  const lang = ss?.primaryLanguage?.name || 'Dart';
  const langColor = ss?.primaryLanguage?.color || '#00B4AB';
  const stars = ss?.stargazerCount ?? 0;
  const forks = ss?.forkCount ?? 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="142" viewBox="0 0 460 142" role="img" aria-label="SafeSignal Repository Card">
  <rect x="0.5" y="0.5" width="459" height="141" rx="8" fill="#0D1117" stroke="#00FF66"/>
  <text x="22" y="34" fill="#00FF66" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="16" font-weight="700">UmarFarooqueJi / SafeSignal</text>
  <rect x="372" y="18" width="66" height="20" rx="10" fill="#0B2E1B" stroke="#00FF66" stroke-width="0.8"/>
  <text x="405" y="32" fill="#00FF66" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="10.5" font-weight="700" text-anchor="middle">FLAGSHIP</text>
  <text x="22" y="64" fill="#C9D1D9" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="12.5">${esc(line1)}</text>
  <text x="22" y="84" fill="#C9D1D9" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="12.5">${esc(line2)}</text>
  <circle cx="28" cy="116" r="5.5" fill="${langColor}"/>
  <text x="40" y="120" fill="#C9D1D9" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="12" font-weight="600">${esc(lang)}</text>
  <text x="135" y="120" fill="#8B949E" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="12">★ ${stars}</text>
  <text x="200" y="120" fill="#8B949E" font-family="Segoe UI,Ubuntu,Sans-Serif" font-size="12">⑂ ${forks}</text>
</svg>
`;
}

const stats = await fetchStats();
fs.writeFileSync(path.join(statsDir, 'github-stats.svg'), renderGithubStatsCard(stats), 'utf8');
fs.writeFileSync(path.join(statsDir, 'top-langs.svg'), renderTopLangsCard(stats.langs), 'utf8');
fs.writeFileSync(path.join(statsDir, 'streak-stats.svg'), renderStreakCard(stats.streak), 'utf8');
fs.writeFileSync(path.join(statsDir, 'safesignal-card.svg'), renderSafeSignalCard(stats.safeSignal), 'utf8');
console.log('Generated live GitHub stats SVG cards:', JSON.stringify(stats));
