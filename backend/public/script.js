// ===================== ELECTION DATA =====================
const ELECTION_DATA = {
  USA: {
    name: "United States",
    stages: [
      {
        id: 'registration', title: 'Voter Registration',
        date: 'Ongoing – Deadline varies by state',
        description: 'Register to vote in your state',
        requirements: ['Be a U.S. citizen', 'Meet your state\'s residency requirements', 'Be 18 years old by Election Day', 'Provide valid identification'],
        steps: ['Check if you\'re already registered', 'Gather required documents (ID, proof of residence)', 'Complete registration form online or in person', 'Submit before your state\'s deadline']
      },
      {
        id: 'primaries', title: 'Primary Elections',
        date: 'February – June (Election Year)',
        description: 'Political parties select their candidates',
        requirements: ['Be registered to vote', 'Check if your state has open or closed primaries', 'Register with a party if required'],
        steps: ['Research candidates and their positions', 'Find your primary election date', 'Locate your polling place', 'Vote in the primary if eligible']
      },
      {
        id: 'campaign', title: 'Campaign Period',
        date: 'June – November (Election Year)',
        description: 'Candidates campaign and debates occur',
        requirements: [],
        steps: ['Watch presidential debates', 'Research candidate platforms', 'Attend local town halls or rallies', 'Review voter guides and fact-checks']
      },
      {
        id: 'early-voting', title: 'Early Voting',
        date: 'Varies by state (typically October)',
        description: 'Vote before Election Day',
        requirements: ['Be registered to vote', 'Check if early voting is available in your state', 'Bring valid photo ID (if required by your state)'],
        steps: ['Find early voting locations in your area', 'Check early voting dates and hours', 'Bring required identification', 'Cast your ballot early to avoid Election Day lines']
      },
      {
        id: 'election-day', title: 'Election Day',
        date: 'First Tuesday after first Monday in November',
        description: 'Cast your vote',
        requirements: ['Be registered to vote', 'Bring valid photo ID (requirements vary by state)', 'Know your polling location'],
        steps: ['Confirm your polling place location', 'Bring required ID and sample ballot', 'Vote during polling hours (varies by state)', 'Get your "I Voted" sticker!']
      },
      {
        id: 'results', title: 'Results & Certification',
        date: 'November – December',
        description: 'Votes are counted and results certified',
        requirements: [],
        steps: ['Watch live results on Election Night', 'Wait for all votes to be counted', 'States certify results', 'Electoral College votes in December']
      }
    ]
  },
  INDIA: {
    name: "India",
    stages: [
      {
        id: 'enrollment', title: 'Voter Enrollment',
        date: 'Ongoing – January 1st reference date',
        description: 'Register on the Electoral Roll',
        requirements: ['Be an Indian citizen', 'Be 18+ years old', 'Ordinary resident of the constituency', 'Valid ID proof (Aadhar, PAN, etc.)'],
        steps: ['Visit voterportal.eci.gov.in', 'Fill Form 6 online', 'Upload documents', 'Track application status']
      },
      {
        id: 'nomination', title: 'Candidate Nomination',
        date: 'Announced by Election Commission',
        description: 'Candidates file their nominations',
        requirements: [], steps: ['Nomination papers filed', 'Scrutiny of nominations', 'Withdrawals', 'Final candidate list published']
      },
      {
        id: 'campaign-india', title: 'Election Campaign',
        date: '2 weeks before polling',
        description: 'Parties and candidates campaign',
        requirements: [],
        steps: ['Research parties and manifestos', 'Attend public rallies', 'Watch debates', 'Check for fake news / misinformation']
      },
      {
        id: 'polling', title: 'Polling Day',
        date: 'As notified by Election Commission',
        description: 'Cast your vote at the designated booth',
        requirements: ['Voter ID card (EPIC) or alternative photo ID', 'Name on Electoral Roll'],
        steps: ['Find your polling booth at voterportal.eci.gov.in', 'Carry Voter ID / permitted alternate ID', 'Join the queue & get inked finger', 'Use EVM to cast vote']
      },
      {
        id: 'counting', title: 'Counting & Results',
        date: 'Usually 2–3 days after last phase',
        description: 'Votes counted and winners declared',
        requirements: [],
        steps: ['Results streamed live on ECI website', 'Winning candidates declared', 'Government formation begins']
      }
    ]
  },
  UK: {
    name: "United Kingdom",
    stages: [
      {
        id: 'reg-uk', title: 'Voter Registration',
        date: 'Deadline: 12 working days before polling',
        description: 'Register to vote online or by post',
        requirements: ['UK, Irish, or qualifying Commonwealth citizen', 'Resident in the UK', 'Be 18+ on polling day'],
        steps: ['Visit gov.uk/register-to-vote', 'Enter National Insurance number', 'Confirm your address', 'Receive confirmation']
      },
      {
        id: 'dissolution', title: 'Parliament Dissolution',
        date: '25 working days before polling',
        description: 'Parliament dissolves and election is called',
        requirements: [], steps: ['PM requests dissolution', 'King approves', 'Writs of Election issued', 'Candidate nominations open']
      },
      {
        id: 'campaign-uk', title: 'Campaign Period',
        date: 'Up to 4 weeks',
        description: 'Parties canvass, debate, and publish manifestos',
        requirements: [],
        steps: ['Read party manifestos', 'Watch leaders\' debates', 'Attend local hustings', 'Use tactical voting resources if needed']
      },
      {
        id: 'polling-uk', title: 'Polling Day',
        date: 'Thursday (announced by government)',
        description: 'Vote at your polling station 7am–10pm',
        requirements: ['Photo ID required (passport, driving licence, etc.)', 'Polling card (not mandatory but helpful)'],
        steps: ['Find your polling station on your card', 'Bring accepted photo ID', 'Receive ballot paper', 'Mark X next to chosen candidate']
      },
      {
        id: 'results-uk', title: 'Results Night',
        date: 'From midnight after polls close',
        description: 'Counts declared constituency by constituency',
        requirements: [],
        steps: ['Follow live BBC / ITV coverage', 'Winning candidates declared', 'Party with majority forms government', 'New PM appointed']
      }
    ]
  },
  CANADA: {
    name: "Canada",
    stages: [
      {
        id: 'reg-ca', title: 'Voter Registration',
        date: 'Up to 3 days before Election Day',
        description: 'Register with Elections Canada',
        requirements: ['Canadian citizen', '18+ years old', 'Proof of identity and address'],
        steps: ['Check voter registration at elections.ca', 'Register online or at revision office', 'Or register at the polling station on election day', 'Receive voter information card by mail']
      },
      {
        id: 'writ', title: 'Election Writ Issued',
        date: 'At least 36 days before polling',
        description: 'Official start of the federal election campaign',
        requirements: [],
        steps: ['Governor General dissolves Parliament on PM\'s advice', 'Writs of Election issued', 'Candidate nomination period opens', '36-day minimum campaign begins']
      },
      {
        id: 'campaign-ca', title: 'Campaign Period',
        date: '36 days minimum',
        description: 'Leaders debate, parties campaign across ridings',
        requirements: [],
        steps: ['Watch federal leaders\' debates', 'Review party platforms on elections.ca', 'Check your local candidates', 'Use Vote Compass tool']
      },
      {
        id: 'polling-ca', title: 'Election Day',
        date: 'Monday (fixed date legislation)',
        description: 'Vote at your designated polling station',
        requirements: ['Voter information card + one piece of ID, OR two pieces of ID showing name and address'],
        steps: ['Find polling station on voter information card', 'Go between 9:30am–9:30pm local time', 'Show ID to election officer', 'Mark X next to your chosen candidate']
      },
      {
        id: 'results-ca', title: 'Results',
        date: 'Election Night',
        description: 'Votes tallied and results announced',
        requirements: [],
        steps: ['Polls close at 9:30pm (time zones stagger)', 'Live results on elections.ca and CBC', 'Winning party leader invited to form government', 'Recount triggered if margin < 0.1%']
      }
    ]
  },
  AUSTRALIA: {
    name: "Australia",
    stages: [
      {
        id: 'reg-au', title: 'Enrolment',
        date: 'Rolls close 7 days after writs issued',
        description: 'Enrol or update details on the Electoral Roll',
        requirements: ['Australian citizen', '18+ years old', 'Resident at your address'],
        steps: ['Visit aec.gov.au to enrol online', 'Or use a paper enrolment form', 'Check your enrolment details', 'Enrolment is compulsory for citizens 18+']
      },
      {
        id: 'writ-au', title: 'Writs Issued',
        date: 'After Parliament dissolution',
        description: 'Governor-General issues writs for the election',
        requirements: [],
        steps: ['PM advises Governor-General to dissolve Parliament', 'Writs issued to each state/territory', 'Nomination period for candidates opens', 'Campaign officially begins']
      },
      {
        id: 'campaign-au', title: 'Campaign',
        date: 'At least 33 days',
        description: 'Leaders debate and parties campaign nationwide',
        requirements: [],
        steps: ['Watch leaders\' debates on ABC', 'Review party policies', 'Understand preferential voting system', 'Check ABC Vote Compass']
      },
      {
        id: 'polling-au', title: 'Election Day',
        date: 'Saturday (announced by PM)',
        description: 'Compulsory voting 8am–6pm at polling place',
        requirements: ['Name on electoral roll', 'Attendance is compulsory (fines apply for non-attendance)'],
        steps: ['Go to your polling place (or vote early/postal)', 'Give your name to the officer', 'Receive green and white ballot papers', 'Number all boxes in order of preference (House); mark at least 1–6 above the line (Senate)']
      },
      {
        id: 'count-au', title: 'Counting & Results',
        date: 'Election night onwards (Senate takes weeks)',
        description: 'Votes counted using preferential system',
        requirements: [],
        steps: ['House results mostly known election night', 'Senate preferences distributed over following weeks', 'Winning party forms government', 'Governor-General commissions new PM']
      }
    ]
  }
};

// ===================== STATE =====================
let selectedCountry = 'USA';
let currentStageId = null;
let completedStages = new Set();
let isChatOpen = true;

// ===================== PARTICLE BACKGROUND =====================
function spawnParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      --dur: ${3 + Math.random() * 4}s;
      --delay: ${Math.random() * 4}s;
      opacity: ${0.3 + Math.random() * 0.5};
      width: ${3 + Math.random() * 4}px;
      height: ${3 + Math.random() * 4}px;
    `;
    container.appendChild(p);
  }
}

// ===================== RENDER TIMELINE =====================
function renderTimeline() {
  const wrapper = document.getElementById('timelineWrapper');
  const data = ELECTION_DATA[selectedCountry];

  wrapper.innerHTML = `<div class="timeline-line"></div>`;

  data.stages.forEach((stage) => {
    const isCompleted = completedStages.has(stage.id);
    const isSelected  = currentStageId === stage.id;

    const div = document.createElement('div');
    div.className = `stage${isCompleted ? ' is-completed' : ''}${isSelected ? ' is-selected' : ''}`;
    div.dataset.id = stage.id;

    div.innerHTML = `
      <div class="stage-marker">
        ${isCompleted
          ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
          : isSelected
          ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="6"/></svg>`
          : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>`
        }
      </div>
      <div class="stage-content">
        <div class="stage-title">${stage.title}</div>
        <div class="stage-date">${stage.date}</div>
        <div class="stage-desc">${stage.description}</div>
        <button class="mark-btn${isCompleted ? ' completed' : ''}" data-id="${stage.id}">
          ${isCompleted ? '✓ Completed' : 'Mark Complete'}
        </button>
      </div>
    `;
    wrapper.appendChild(div);
  });

  // Click: select stage
  wrapper.querySelectorAll('.stage').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.classList.contains('mark-btn')) return;
      const id = el.dataset.id;
      currentStageId = (currentStageId === id) ? null : id;
      renderTimeline();
      renderDetailPanel();
    });
  });

  // Click: mark complete
  wrapper.querySelectorAll('.mark-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      if (completedStages.has(id)) completedStages.delete(id);
      else completedStages.add(id);
      renderTimeline();
    });
  });
}

// ===================== DETAIL PANEL =====================
function renderDetailPanel() {
  const panel = document.getElementById('detailPanel');
  if (!currentStageId) { panel.style.display = 'none'; return; }

  const stage = ELECTION_DATA[selectedCountry].stages.find(s => s.id === currentStageId);
  if (!stage) { panel.style.display = 'none'; return; }

  document.getElementById('detailTitle').innerHTML = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
    ${stage.title} Details
  `;

  const reqEl = document.getElementById('detailRequirements');
  reqEl.innerHTML = stage.requirements.length
    ? `<div class="detail-section-title">Requirements:</div>
       <ul class="detail-list">${stage.requirements.map(r => `<li>${r}</li>`).join('')}</ul>`
    : '';

  const stepsEl = document.getElementById('detailSteps');
  stepsEl.innerHTML = stage.steps.length
    ? `<div class="detail-section-title">Steps to Complete:</div>
       <ol class="detail-list">${stage.steps.map(s => `<li>${s}</li>`).join('')}</ol>`
    : '';

  panel.style.display = 'block';
  panel.classList.remove('animate-in');
  void panel.offsetWidth;
  panel.classList.add('animate-in');
}

// ===================== CHAT =====================
const API_URL = '/api/ask';

function appendMessage(role, html) {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `msg msg-${role}`;
  div.innerHTML = `<div class="msg-bubble">${html}</div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  return div;
}

function showTyping() {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg msg-ai';
  div.id = 'typingIndicator';
  div.innerHTML = `<div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typingIndicator');
  if (t) t.remove();
}

// Simple markdown → HTML (bold, headers, lists, paragraphs)
function simpleMarkdown(text) {
  let html = text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/#{3} (.+)/g, '<h3>$1</h3>')
    .replace(/#{2} (.+)/g, '<h2>$1</h2>')
    .replace(/# (.+)/g, '<h1>$1</h1>');

  // Lists
  html = html.replace(/(?:^|\n)((?:\* .+\n?)+)/gm, (match, block) => {
    const items = block.trim().split('\n').map(l => `<li>${l.replace(/^\* /, '')}</li>`).join('');
    return `<ul>${items}</ul>`;
  });
  html = html.replace(/(?:^|\n)((?:\d+\. .+\n?)+)/gm, (match, block) => {
    const items = block.trim().split('\n').map(l => `<li>${l.replace(/^\d+\. /, '')}</li>`).join('');
    return `<ol>${items}</ol>`;
  });

  // Paragraphs (double newline → <p>)
  html = html.split(/\n{2,}/).map(p => {
    if (p.startsWith('<h') || p.startsWith('<ul') || p.startsWith('<ol')) return p;
    return `<p>${p.replace(/\n/g, '<br>')}</p>`;
  }).join('');
  return html;
}

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const question = input.value.trim();
  if (!question) return;

  input.value = '';
  document.getElementById('sendBtn').disabled = true;

  appendMessage('user', question);
  showTyping();

  try {
    const resp = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question })
    });
    const data = await resp.json();
    removeTyping();

    if (data.reply) {
      appendMessage('ai', simpleMarkdown(data.reply));
    } else {
      appendMessage('ai', `<em>Error: ${data.error || 'No response received.'}</em>`);
    }
  } catch (err) {
    removeTyping();
    appendMessage('ai', `<em>Connection error. Please try again.</em>`);
  }
}

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
  spawnParticles();
  renderTimeline();

  // Country select
  document.getElementById('countrySelect').addEventListener('change', (e) => {
    selectedCountry = e.target.value;
    currentStageId = null;
    completedStages = new Set();
    renderTimeline();
    renderDetailPanel();
  });

  // Chat input
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');

  input.addEventListener('input', () => {
    sendBtn.disabled = !input.value.trim();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  });
  sendBtn.addEventListener('click', sendMessage);

  // Close chat
  document.getElementById('chatCloseBtn').addEventListener('click', () => {
    isChatOpen = false;
    document.getElementById('chatPanel').style.display = 'none';
    document.getElementById('fab').style.display = 'flex';
    document.getElementById('mainGrid').classList.add('chat-closed');
  });

  // Reopen chat
  document.getElementById('fab').addEventListener('click', () => {
    isChatOpen = true;
    document.getElementById('chatPanel').style.display = 'flex';
    document.getElementById('fab').style.display = 'none';
    document.getElementById('mainGrid').classList.remove('chat-closed');
  });
});