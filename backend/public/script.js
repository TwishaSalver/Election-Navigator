// ===================== ELECTION DATA =====================
const ELECTION_DATA = {
  USA: {
    name: "United States", flag: "🇺🇸",
    pollingQuery: "polling+stations+near+me",
    stages: [
      { id:'registration', title:'Voter Registration', date:'Ongoing – Deadline varies by state', description:'Register to vote in your state',
        requirements:['Be a U.S. citizen','Meet your state\'s residency requirements','Be 18 years old by Election Day','Provide valid identification'],
        steps:['Check if you\'re already registered','Gather required documents (ID, proof of residence)','Complete registration form online or in person','Submit before your state\'s deadline'] },
      { id:'primaries', title:'Primary Elections', date:'February – June (Election Year)', description:'Political parties select their candidates',
        requirements:['Be registered to vote','Check if your state has open or closed primaries','Register with a party if required'],
        steps:['Research candidates and their positions','Find your primary election date','Locate your polling place','Vote in the primary if eligible'] },
      { id:'campaign', title:'Campaign Period', date:'June – November (Election Year)', description:'Candidates campaign and debates occur',
        requirements:[], steps:['Watch presidential debates','Research candidate platforms','Attend local town halls or rallies','Review voter guides and fact-checks'] },
      { id:'early-voting', title:'Early Voting', date:'Varies by state (typically October)', description:'Vote before Election Day',
        requirements:['Be registered to vote','Check if early voting is available in your state','Bring valid photo ID (if required by your state)'],
        steps:['Find early voting locations in your area','Check early voting dates and hours','Bring required identification','Cast your ballot early to avoid Election Day lines'] },
      { id:'election-day', title:'Election Day', date:'First Tuesday after first Monday in November', description:'Cast your vote',
        requirements:['Be registered to vote','Bring valid photo ID (requirements vary by state)','Know your polling location'],
        steps:['Confirm your polling place location','Bring required ID and sample ballot','Vote during polling hours (varies by state)','Get your "I Voted" sticker!'] },
      { id:'results', title:'Results & Certification', date:'November – December', description:'Votes are counted and results certified',
        requirements:[], steps:['Watch live results on Election Night','Wait for all votes to be counted','States certify results','Electoral College votes in December'] }
    ]
  },
  INDIA: {
    name: "India", flag: "🇮🇳",
    pollingQuery: "polling+booth+near+me",
    stages: [
      { id:'enrollment', title:'Voter Enrollment', date:'Ongoing – January 1st reference date', description:'Register on the Electoral Roll',
        requirements:['Be an Indian citizen','Be 18+ years old','Ordinary resident of the constituency','Valid ID proof (Aadhar, PAN, etc.)'],
        steps:['Visit voterportal.eci.gov.in','Fill Form 6 online','Upload documents','Track application status'] },
      { id:'nomination', title:'Candidate Nomination', date:'Announced by Election Commission', description:'Candidates file their nominations',
        requirements:[], steps:['Nomination papers filed','Scrutiny of nominations','Withdrawals','Final candidate list published'] },
      { id:'campaign-india', title:'Election Campaign', date:'2 weeks before polling', description:'Parties and candidates campaign',
        requirements:[], steps:['Research parties and manifestos','Attend public rallies','Watch debates','Check for fake news / misinformation'] },
      { id:'polling', title:'Polling Day', date:'As notified by Election Commission', description:'Cast your vote at the designated booth',
        requirements:['Voter ID card (EPIC) or alternative photo ID','Name on Electoral Roll'],
        steps:['Find your polling booth at voterportal.eci.gov.in','Carry Voter ID / permitted alternate ID','Join the queue & get inked finger','Use EVM to cast vote'] },
      { id:'counting', title:'Counting & Results', date:'Usually 2–3 days after last phase', description:'Votes counted and winners declared',
        requirements:[], steps:['Results streamed live on ECI website','Winning candidates declared','Government formation begins'] }
    ]
  },
  UK: {
    name: "United Kingdom", flag: "🇬🇧",
    pollingQuery: "polling+station+near+me+UK",
    stages: [
      { id:'reg-uk', title:'Voter Registration', date:'Deadline: 12 working days before polling', description:'Register to vote online or by post',
        requirements:['UK, Irish, or qualifying Commonwealth citizen','Resident in the UK','Be 18+ on polling day'],
        steps:['Visit gov.uk/register-to-vote','Enter National Insurance number','Confirm your address','Receive confirmation'] },
      { id:'dissolution', title:'Parliament Dissolution', date:'25 working days before polling', description:'Parliament dissolves and election is called',
        requirements:[], steps:['PM requests dissolution','King approves','Writs of Election issued','Candidate nominations open'] },
      { id:'campaign-uk', title:'Campaign Period', date:'Up to 4 weeks', description:'Parties canvass, debate, and publish manifestos',
        requirements:[], steps:['Read party manifestos','Watch leaders\' debates','Attend local hustings','Use tactical voting resources if needed'] },
      { id:'polling-uk', title:'Polling Day', date:'Thursday (announced by government)', description:'Vote at your polling station 7am–10pm',
        requirements:['Photo ID required (passport, driving licence, etc.)','Polling card (not mandatory but helpful)'],
        steps:['Find your polling station on your card','Bring accepted photo ID','Receive ballot paper','Mark X next to chosen candidate'] },
      { id:'results-uk', title:'Results Night', date:'From midnight after polls close', description:'Counts declared constituency by constituency',
        requirements:[], steps:['Follow live BBC / ITV coverage','Winning candidates declared','Party with majority forms government','New PM appointed'] }
    ]
  },
  CANADA: {
    name: "Canada", flag: "🇨🇦",
    pollingQuery: "polling+station+near+me+Canada",
    stages: [
      { id:'reg-ca', title:'Voter Registration', date:'Up to 3 days before Election Day', description:'Register with Elections Canada',
        requirements:['Canadian citizen','18+ years old','Proof of identity and address'],
        steps:['Check voter registration at elections.ca','Register online or at revision office','Or register at the polling station on election day','Receive voter information card by mail'] },
      { id:'writ', title:'Election Writ Issued', date:'At least 36 days before polling', description:'Official start of the federal election campaign',
        requirements:[], steps:['Governor General dissolves Parliament on PM\'s advice','Writs of Election issued','Candidate nomination period opens','36-day minimum campaign begins'] },
      { id:'campaign-ca', title:'Campaign Period', date:'36 days minimum', description:'Leaders debate, parties campaign across ridings',
        requirements:[], steps:['Watch federal leaders\' debates','Review party platforms on elections.ca','Check your local candidates','Use Vote Compass tool'] },
      { id:'polling-ca', title:'Election Day', date:'Monday (fixed date legislation)', description:'Vote at your designated polling station',
        requirements:['Voter information card + one piece of ID, OR two pieces of ID showing name and address'],
        steps:['Find polling station on voter information card','Go between 9:30am–9:30pm local time','Show ID to election officer','Mark X next to your chosen candidate'] },
      { id:'results-ca', title:'Results', date:'Election Night', description:'Votes tallied and results announced',
        requirements:[], steps:['Polls close at 9:30pm (time zones stagger)','Live results on elections.ca and CBC','Winning party leader invited to form government','Recount triggered if margin < 0.1%'] }
    ]
  },
  AUSTRALIA: {
    name: "Australia", flag: "🇦🇺",
    pollingQuery: "polling+place+near+me+Australia",
    stages: [
      { id:'reg-au', title:'Enrolment', date:'Rolls close 7 days after writs issued', description:'Enrol or update details on the Electoral Roll',
        requirements:['Australian citizen','18+ years old','Resident at your address'],
        steps:['Visit aec.gov.au to enrol online','Or use a paper enrolment form','Check your enrolment details','Enrolment is compulsory for citizens 18+'] },
      { id:'writ-au', title:'Writs Issued', date:'After Parliament dissolution', description:'Governor-General issues writs for the election',
        requirements:[], steps:['PM advises Governor-General to dissolve Parliament','Writs issued to each state/territory','Nomination period for candidates opens','Campaign officially begins'] },
      { id:'campaign-au', title:'Campaign', date:'At least 33 days', description:'Leaders debate and parties campaign nationwide',
        requirements:[], steps:['Watch leaders\' debates on ABC','Review party policies','Understand preferential voting system','Check ABC Vote Compass'] },
      { id:'polling-au', title:'Election Day', date:'Saturday (announced by PM)', description:'Compulsory voting 8am–6pm at polling place',
        requirements:['Name on electoral roll','Attendance is compulsory (fines apply for non-attendance)'],
        steps:['Go to your polling place (or vote early/postal)','Give your name to the officer','Receive green and white ballot papers','Number all boxes in order of preference (House); mark at least 1–6 above the line (Senate)'] },
      { id:'count-au', title:'Counting & Results', date:'Election night onwards (Senate takes weeks)', description:'Votes counted using preferential system',
        requirements:[], steps:['House results mostly known election night','Senate preferences distributed over following weeks','Winning party forms government','Governor-General commissions new PM'] }
    ]
  }
};

// ===================== STATE =====================
let selectedCountry = 'USA';
let currentStageId = null;
let completedStages = new Set();
let isChatOpen = true;
let isSending = false;
let mapsApiKey = null;

// ===================== HELPERS =====================
function escapeHtml(t) {
  return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function renderMarkdown(text) {
  if (typeof marked !== 'undefined' && typeof DOMPurify !== 'undefined') {
    return DOMPurify.sanitize(marked.parse(text));
  }
  return escapeHtml(text).replace(/\n/g,'<br>');
}

// ===================== TOAST =====================
function showToast(msg, type = 'success') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.setAttribute('role','status');
  t.textContent = (type === 'success' ? '✓ ' : 'ℹ️ ') + msg;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// ===================== PROGRESS =====================
function updateProgress() {
  const data = ELECTION_DATA[selectedCountry];
  const total = data.stages.length;
  const done = [...completedStages].filter(id => data.stages.some(s => s.id === id)).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const fill = document.getElementById('headerProgressFill');
  const pctEl = document.getElementById('headerProgressPct');
  const bar = document.getElementById('headerProgressBar');
  if (fill) fill.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (bar) bar.setAttribute('aria-valuenow', pct);
  const ce = document.getElementById('statCompletedText');
  const re = document.getElementById('statRemainingText');
  if (ce) ce.textContent = `${done} Completed`;
  if (re) re.textContent = `${total - done} Remaining`;
}

// ===================== PARTICLES =====================
function spawnParticles() {
  const c = document.getElementById('particles');
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;--dur:${3+Math.random()*4}s;--delay:${Math.random()*4}s;opacity:${.3+Math.random()*.5};width:${3+Math.random()*4}px;height:${3+Math.random()*4}px;`;
    c.appendChild(p);
  }
}

// ===================== TIMELINE =====================
function renderTimeline() {
  const wrapper = document.getElementById('timelineWrapper');
  const data = ELECTION_DATA[selectedCountry];
  wrapper.innerHTML = '<div class="timeline-line" aria-hidden="true"></div>';

  data.stages.forEach(stage => {
    const isDone = completedStages.has(stage.id);
    const isSel = currentStageId === stage.id;
    const div = document.createElement('div');
    div.className = `stage${isDone?' is-completed':''}${isSel?' is-selected':''}`;
    div.dataset.id = stage.id;
    div.setAttribute('role','listitem');
    div.setAttribute('tabindex','0');
    div.setAttribute('aria-expanded', isSel);
    div.innerHTML = `
      <div class="stage-marker" aria-hidden="true">
        ${isDone ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
          : isSel ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="6"/></svg>'
          : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>'}
      </div>
      <div class="stage-content">
        <div class="stage-title">${stage.title}</div>
        <div class="stage-date">📅 ${stage.date}</div>
        <div class="stage-desc">${stage.description}</div>
        <div class="stage-actions">
          <button class="mark-btn${isDone?' completed':''}" data-id="${stage.id}" aria-pressed="${isDone}">${isDone?'✓ Completed':'Mark Complete'}</button>
          <button class="ask-stage-btn" data-stage="${stage.title}" data-country="${data.name}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Ask AI
          </button>
        </div>
      </div>`;
    wrapper.appendChild(div);
  });

  wrapper.querySelectorAll('.stage').forEach(el => {
    const handle = e => {
      if (e.target.closest('.mark-btn') || e.target.closest('.ask-stage-btn')) return;
      const id = el.dataset.id;
      currentStageId = (currentStageId === id) ? null : id;
      renderTimeline(); renderDetailPanel();
    };
    el.addEventListener('click', handle);
    el.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') { e.preventDefault(); handle(e); } });
  });

  wrapper.querySelectorAll('.mark-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = btn.dataset.id;
      if (completedStages.has(id)) { completedStages.delete(id); }
      else {
        completedStages.add(id);
        const s = ELECTION_DATA[selectedCountry].stages.find(x=>x.id===id);
        showToast(`"${s.title}" marked complete!`);
      }
      updateProgress(); renderTimeline();
    });
  });

  wrapper.querySelectorAll('.ask-stage-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      askViaButton(`Tell me more about "${btn.dataset.stage}" in the ${btn.dataset.country} election process. What are the key things I need to know?`);
    });
  });

  updateProgress();
}

// ===================== DETAIL PANEL =====================
function renderDetailPanel() {
  const panel = document.getElementById('detailPanel');
  if (!currentStageId) { panel.style.display = 'none'; return; }
  const stage = ELECTION_DATA[selectedCountry].stages.find(s => s.id === currentStageId);
  if (!stage) { panel.style.display = 'none'; return; }

  document.getElementById('detailTitle').innerHTML = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
    ${stage.title} Details`;

  document.getElementById('detailRequirements').innerHTML = stage.requirements.length
    ? `<div class="detail-section-title">Requirements:</div><ul class="detail-list">${stage.requirements.map(r=>`<li>${r}</li>`).join('')}</ul>` : '';
  document.getElementById('detailSteps').innerHTML = stage.steps.length
    ? `<div class="detail-section-title">Steps to Complete:</div><ol class="detail-list">${stage.steps.map(s=>`<li>${s}</li>`).join('')}</ol>` : '';

  panel.style.display = 'block';
  panel.classList.remove('animate-in');
  void panel.offsetWidth;
  panel.classList.add('animate-in');
}

// ===================== GOOGLE MAPS =====================
function fetchMapsConfig() {
  fetch('/api/config').then(r=>r.json()).then(cfg => {
    mapsApiKey = cfg.mapsApiKey || null;
  }).catch(() => {});
}

const POLLING_KEYWORDS = {
  USA: 'polling+place',
  INDIA: 'polling+booth',
  UK: 'polling+station',
  CANADA: 'polling+station',
  AUSTRALIA: 'polling+place'
};

function searchPollingStations(locationText) {
  const keyword = POLLING_KEYWORDS[selectedCountry] || 'polling+station';
  const cleanKeyword = keyword.replace(/\+/g, ' ');
  
  // The full query for the external Maps link
  const fullQuery = `${cleanKeyword} near ${locationText}`;

  // Show loading
  document.getElementById('mapLoading').style.display = 'flex';
  document.getElementById('mapPlaceholder').style.display = 'none';

  // Google Maps Embed API — place mode
  // This guarantees the map zooms into the specific city/address entered 
  // instead of defaulting to a world map if the "polling station" search is too broad.
  const iframe = document.getElementById('mapsIframe');
  const embedKey = mapsApiKey || '';
  const src = `https://www.google.com/maps/embed/v1/place?key=${embedKey}&q=${encodeURIComponent(locationText)}&zoom=13`;

  iframe.src = src;
  iframe.style.display = 'block';
  iframe.onload = () => {
    document.getElementById('mapLoading').style.display = 'none';
  };

  // Deep link to full Google Maps
  const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(fullQuery)}`;
  const link = document.getElementById('openGoogleMaps');
  link.href = mapsUrl;

  document.getElementById('mapsActions').style.display = 'flex';
  showToast('Searching Google Maps for polling stations…', 'info');
}

function initMaps() {
  const searchBtn = document.getElementById('mapsSearchBtn');
  const locateBtn = document.getElementById('locateMeBtn');
  const locInput = document.getElementById('locationInput');

  searchBtn.addEventListener('click', () => {
    const val = locInput.value.trim();
    if (!val) { showToast('Please enter an address or city', 'info'); return; }
    searchPollingStations(val);
  });

  locInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); searchBtn.click(); }
  });

  locateBtn.addEventListener('click', () => {
    if (!navigator.geolocation) { showToast('Geolocation not supported', 'info'); return; }
    locateBtn.classList.add('loading');
    locateBtn.textContent = 'Locating…';

    navigator.geolocation.getCurrentPosition(
      pos => {
        locateBtn.classList.remove('loading');
        locateBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg> My Location';
        const { latitude, longitude } = pos.coords;
        locInput.value = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
        searchPollingStations(`${latitude},${longitude}`);
      },
      err => {
        locateBtn.classList.remove('loading');
        locateBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg> My Location';
        showToast('Could not detect location. Please enter it manually.', 'info');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

// ===================== CHAT =====================
const API_URL = '/api/ask';

function appendMessage(role, html) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `msg msg-${role}`;
  div.setAttribute('role','listitem');
  div.innerHTML = `<div class="msg-bubble">${html}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

function appendAIMessageWithSources(text, sources) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg msg-ai';
  div.setAttribute('role','listitem');

  let html = `<div class="msg-bubble">${renderMarkdown(text)}`;

  // Show Google Search grounding sources as citations
  if (sources && sources.length > 0) {
    html += `<div class="sources-block">
      <div class="sources-label">🔍 Sources (Google Search)</div>
      <div class="sources-list">
        ${sources.map(s => `<a class="source-link" href="${escapeHtml(s.uri)}" target="_blank" rel="noopener noreferrer"><span class="source-dot"></span>${escapeHtml(s.title)}</a>`).join('')}
      </div>
    </div>`;
  }

  html += '</div>';
  div.innerHTML = html;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

function showTyping() {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg msg-ai'; div.id = 'typingIndicator';
  div.setAttribute('role','status');
  div.innerHTML = '<div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>';
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}
function removeTyping() { const t = document.getElementById('typingIndicator'); if (t) t.remove(); }

async function sendMessage(overrideQuestion) {
  if (isSending) return;
  const input = document.getElementById('chatInput');
  const question = overrideQuestion || input.value.trim();
  if (!question) return;

  if (!overrideQuestion) input.value = '';
  updateCharCounter();
  document.getElementById('sendBtn').disabled = true;
  isSending = true;

  const chips = document.getElementById('quickChips');
  if (chips) chips.remove();

  appendMessage('user', escapeHtml(question));
  showTyping();

  const countryName = ELECTION_DATA[selectedCountry].name;
  const contextualQ = `[Context: Country=${countryName}] ${question}`;

  try {
    const resp = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: contextualQ })
    });
    const data = await resp.json();
    removeTyping();

    if (data.reply) {
      appendAIMessageWithSources(data.reply, data.sources || []);
    } else {
      appendMessage('ai', `<em>⚠️ ${escapeHtml(data.error || 'No response received.')}</em>`);
    }
  } catch (err) {
    removeTyping();
    appendMessage('ai', '<em>⚠️ Connection error. Please check your network and try again.</em>');
  } finally {
    isSending = false;
    document.getElementById('sendBtn').disabled = !document.getElementById('chatInput').value.trim();
  }
}

function askViaButton(question) {
  if (!isChatOpen) {
    isChatOpen = true;
    document.getElementById('chatPanel').style.display = 'flex';
    document.getElementById('fab').style.display = 'none';
    document.getElementById('mainGrid').classList.remove('chat-closed');
  }
  sendMessage(question);
}

// ===================== CHAR COUNTER =====================
function updateCharCounter() {
  const input = document.getElementById('chatInput');
  const counter = document.getElementById('charCounter');
  const len = input.value.length;
  counter.textContent = `${len}/500`;
  counter.classList.remove('warn','danger');
  if (len > 450) counter.classList.add('danger');
  else if (len > 375) counter.classList.add('warn');
}

function autoResizeTextarea(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
  spawnParticles();
  renderTimeline();
  updateProgress();
  fetchMapsConfig();
  initMaps();

  // Country select
  document.getElementById('countrySelect').addEventListener('change', e => {
    selectedCountry = e.target.value;
    currentStageId = null;
    completedStages = new Set();
    renderTimeline();
    renderDetailPanel();
    updateProgress();
    const data = ELECTION_DATA[selectedCountry];
    appendMessage('ai', `<p>🌍 Switched to <strong>${data.flag} ${data.name}</strong>. Ask me anything about elections in ${data.name}!</p>`);
  });

  // Chat textarea
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  input.addEventListener('input', () => {
    sendBtn.disabled = !input.value.trim() || isSending;
    updateCharCounter();
    autoResizeTextarea(input);
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!sendBtn.disabled) sendMessage(); }
  });
  sendBtn.addEventListener('click', () => sendMessage());

  // Quick chip clicks
  document.addEventListener('click', e => {
    const chip = e.target.closest('.quick-chip');
    if (chip && chip.dataset.q) sendMessage(chip.dataset.q);
  });

  // Close / reopen chat
  document.getElementById('chatCloseBtn').addEventListener('click', () => {
    isChatOpen = false;
    document.getElementById('chatPanel').style.display = 'none';
    document.getElementById('fab').style.display = 'flex';
    document.getElementById('mainGrid').classList.add('chat-closed');
  });
  document.getElementById('fab').addEventListener('click', () => {
    isChatOpen = true;
    document.getElementById('chatPanel').style.display = 'flex';
    document.getElementById('fab').style.display = 'none';
    document.getElementById('mainGrid').classList.remove('chat-closed');
  });

  updateCharCounter();
});