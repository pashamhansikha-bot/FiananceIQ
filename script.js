/* ════════════════════════════════════════
   USER STORE (simulated)
════════════════════════════════════════ */
let users = [
  { name: 'Demo User', email: 'demo@financeiq.com', password: 'demo123' }
];

/* ════════════════════════════════════════
   APP STATE
════════════════════════════════════════ */
let currentUser = null;
let state = {
  income:   [],
  expenses: [],
  budget:   0,
  goals:    [],
  reviews:  [],
  rating:   0
};

/* ════════════════════════════════════════
   CONSTANTS
════════════════════════════════════════ */
const ICONS = {
  Food:'🍔', Travel:'✈️', Shopping:'🛍️', Bills:'📄',
  Entertainment:'🎬', Health:'🏥', Education:'📚', Other:'📦',
  Salary:'💼', Freelance:'🖥️', Business:'🏢',
  Investment:'📈', Gift:'🎁', Rental:'🏠'
};

const COLORS = {
  Food:'#ff6b6b', Travel:'#ffd166', Shopping:'#6c63ff',
  Bills:'#00d4aa', Entertainment:'#f72585', Health:'#4cc9f0',
  Education:'#7bf1a8', Other:'#adb5bd'
};

const SUGG = {
  iphone: {
    alt: 'Consider OnePlus or Samsung Galaxy A-series (₹25k–50k) — 90% of iPhone features at half the price.',
    tips: [
      'Check Apple certified refurbished store for 20–30% off.',
      'Wait for Diwali / Great Indian Festival sale.',
      'Trade-in your old device for extra discount.'
    ]
  },
  samsung: {
    alt: 'Pixel A-series or OnePlus offers flagship cameras at ₹20k–40k.',
    tips: [
      'Check EMI options — many cards offer zero-cost EMI.',
      'Compare specs on 91Mobiles or Smartprix.',
      'Consider last-year flagship for 40% savings.'
    ]
  },
  laptop: {
    alt: 'Acer Swift, HP Pavilion or Lenovo IdeaPad give excellent performance under ₹60k.',
    tips: [
      'Buy during Back-to-School or Flipkart sales.',
      'Consider certified refurbished ThinkPads.',
      'Check Cashify for grade-A refurbished laptops.'
    ]
  },
  trip: {
    alt: 'Domestic gems like Coorg, Pondicherry, or Himachal offer stunning beauty at 1/5th the cost.',
    tips: [
      'Book flights 6–8 weeks early for 30–40% off.',
      'Travel mid-week — hotels cost 20% less.',
      'Use IRCTC for budget train travel between cities.'
    ]
  },
  europe: {
    alt: 'Southeast Asia — Thailand, Vietnam, Bali — offers equally stunning scenery at 60% lower cost.',
    tips: [
      'Apply for Schengen visa well in advance.',
      'Use Skyscanner or Google Flights for cheapest routes.',
      'Stay in hostels or Airbnb instead of hotels.'
    ]
  },
  gaming: {
    alt: 'A mid-range PC build (₹50k–70k) or PS5 disc edition gives better long-term value.',
    tips: [
      'Buy games only on sale — Steam/Epic discounts hit 80%+.',
      'GamePass/PS Plus give access to 100+ games cheaply.',
      'Buy used consoles from OLX or Facebook Marketplace.'
    ]
  },
  bike: {
    alt: 'Honda Activa or TVS Jupiter (₹80k–1.1L) cover 90% of commuting needs efficiently.',
    tips: [
      'Electric scooters like Ola S1 save ₹2–3k/month on fuel.',
      'Compare total ownership cost, not just sticker price.',
      'Zero down-payment schemes available with good CIBIL score.'
    ]
  },
  car: {
    alt: 'Maruti Suzuki Swift or Tata Punch deliver reliability and mileage from ₹6–10L.',
    tips: [
      'Buy at financial year-end (March) for max dealer discounts.',
      'CNG variants save ₹3k+ per month vs petrol.',
      'Pre-owned certified cars save 30–40% with warranty.'
    ]
  },
  watch: {
    alt: 'boAt Cosmos Ultra or Noise Smartwatch offer AMOLED displays with health tracking under ₹5k.',
    tips: [
      'Apple Watch SE costs 40% less than Pro, with 85% of features.',
      'Wait for Amazon sale events for 30–50% off.',
      "Check the ecosystem — only buy Apple Watch if you're on iPhone."
    ]
  },
  tv: {
    alt: 'Hisense or TCL 55" 4K QLED gives near-Sony picture quality at ₹35k–50k.',
    tips: [
      'Panel quality matters more than brand — check review sites.',
      'Buy post-Diwali when prices drop 15–25%.',
      'Check warranty terms — some budget brands have poor service.'
    ]
  }
};

/* ════════════════════════════════════════
   HELPERS
════════════════════════════════════════ */
const fmt     = n => '₹' + Number(n).toLocaleString('en-IN');
const today   = () => new Date().toISOString().split('T')[0];
const totalInc = () => state.income.reduce((s, i) => s + i.amt, 0);
const totalExp = () => state.expenses.reduce((s, e) => s + e.amt, 0);
const bal      = () => totalInc() - totalExp();

function shake(id) {
  const el = document.getElementById(id);
  el.style.borderColor = 'var(--accent3)';
  el.style.animation   = 'shake .4s ease';
  setTimeout(() => { el.style.borderColor = ''; el.style.animation = ''; }, 600);
}

/* ════════════════════════════════════════
   AUTH — show / hide messages
════════════════════════════════════════ */
function showError(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 4000);
}

function showSuccessMsg(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.classList.add('show');
}

/* ════════════════════════════════════════
   AUTH — tab switch
════════════════════════════════════════ */
function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((t, i) => {
    t.classList.toggle('active', (i === 0 && tab === 'login') || (i === 1 && tab === 'register'));
  });
  document.getElementById('loginForm').classList.toggle('active',    tab === 'login');
  document.getElementById('registerForm').classList.toggle('active', tab === 'register');
}

/* ════════════════════════════════════════
   AUTH — login
════════════════════════════════════════ */
function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass  = document.getElementById('loginPassword').value;
  if (!email || !pass) return showError('loginError', 'Please fill in all fields.');
  const user = users.find(u => u.email === email && u.password === pass);
  if (!user) return showError('loginError', 'Invalid email or password. Try the demo account!');
  loginSuccess(user);
}

/* ════════════════════════════════════════
   AUTH — register
════════════════════════════════════════ */
function handleRegister() {
  const name  = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const pass  = document.getElementById('regPassword').value;
  const conf  = document.getElementById('regConfirm').value;

  if (!name || !email || !pass) return showError('regError', 'Please fill in all fields.');
  if (pass.length < 6)          return showError('regError', 'Password must be at least 6 characters.');
  if (pass !== conf)            return showError('regError', 'Passwords do not match.');
  if (users.find(u => u.email === email))
    return showError('regError', 'An account with this email already exists.');

  users.push({ name, email, password: pass });
  showSuccessMsg('regSuccess', '✅ Account created! Signing you in...');
  setTimeout(() => loginSuccess({ name, email, password: pass }), 1200);
}

/* ════════════════════════════════════════
   AUTH — demo & forgot
════════════════════════════════════════ */
function demoLogin() { loginSuccess(users[0]); }

function forgotPassword() {
  alert('Password reset:\n\nFor this demo, use the "Try Demo Account" button.\nIn a real app, a reset link would be sent to your email.');
}

/* ════════════════════════════════════════
   AUTH — success → launch app
════════════════════════════════════════ */
function loginSuccess(user) {
  currentUser = user;
  document.getElementById('authScreen').style.display = 'none';
  document.getElementById('appScreen').style.display  = 'block';

  document.getElementById('navUsername').textContent = user.name.split(' ')[0];
  document.getElementById('navAvatar').textContent   = user.name.charAt(0).toUpperCase();
  document.getElementById('welcomeName').textContent = user.name.split(' ')[0];

  loadDemoData();
  updateClock();
  setInterval(updateClock, 1000);

  renderHome();
  renderIncome();
  renderExpense();
  renderGoals();
  renderGeneralTips();
  renderReviews();
}

/* ════════════════════════════════════════
   AUTH — logout
════════════════════════════════════════ */
function logout() {
  if (!confirm('Sign out of FinanceIQ?')) return;
  currentUser = null;
  state = { income: [], expenses: [], budget: 0, goals: [], reviews: [], rating: 0 };

  document.getElementById('appScreen').style.display  = 'none';
  document.getElementById('authScreen').style.display = 'flex';
  document.getElementById('loginEmail').value    = '';
  document.getElementById('loginPassword').value = '';
  switchAuthTab('login');
}

/* ════════════════════════════════════════
   DEMO DATA
════════════════════════════════════════ */
function loadDemoData() {
  state.income = [
    { id: 1, amt: 75000, src: 'Salary',     desc: 'Monthly Salary — TCS Ltd',     date: '2026-03-01' },
    { id: 2, amt: 18000, src: 'Freelance',  desc: 'UI/UX Project — Startup XYZ',  date: '2026-03-12' },
    { id: 3, amt: 5000,  src: 'Investment', desc: 'SIP Dividend',                 date: '2026-03-05' }
  ];
  state.expenses = [
    { id: 4, amt: 9500,  cat: 'Food',          desc: 'Groceries & Dining Out',    date: '2026-03-04' },
    { id: 5, amt: 4200,  cat: 'Travel',         desc: 'Ola, Metro & Fuel',         date: '2026-03-06' },
    { id: 6, amt: 14500, cat: 'Shopping',       desc: 'Clothes & Electronics',     date: '2026-03-10' },
    { id: 7, amt: 5200,  cat: 'Bills',          desc: 'Electricity, Internet, OTT',date: '2026-03-02' },
    { id: 8, amt: 2800,  cat: 'Entertainment',  desc: 'Movies & Gaming',           date: '2026-03-08' },
    { id: 9, amt: 3100,  cat: 'Health',         desc: 'Gym & Medicines',           date: '2026-03-07' }
  ];
  state.budget = 55000;
  state.goals = [
    { id: 10, name: '🏠 Home Down Payment', target: 500000, saved: 185000 },
    { id: 11, name: '🚗 New Car Fund',       target: 200000, saved: 72000  },
    { id: 12, name: '✈️ Japan Trip',         target: 150000, saved: 48000  },
    { id: 13, name: '💊 Emergency Fund',     target: 100000, saved: 95000  }
  ];
  state.reviews = [
    { id: 14, name: 'Priya Sharma',  text: 'FinanceIQ completely changed how I manage money. I saved ₹20,000 last month just by following the budget alerts!', rating: 5, date: '15/03/2026' },
    { id: 15, name: 'Aditya Kumar',  text: 'The smart suggestions are brilliant. Talked me out of an impulse laptop purchase and I found a better deal.',       rating: 5, date: '13/03/2026' },
    { id: 16, name: 'Sneha Reddy',   text: 'Clean, beautiful design and super easy to use. My entire family now tracks expenses here.',                         rating: 4, date: '10/03/2026' },
    { id: 17, name: 'Rohit Jaiswal', text: 'Love the savings tracker. Seeing my progress toward my home down-payment goal is so motivating!',                   rating: 5, date: '08/03/2026' }
  ];
}

/* ════════════════════════════════════════
   CLOCK & GREETING
════════════════════════════════════════ */
function updateClock() {
  const now  = new Date();
  const h    = String(now.getHours()).padStart(2, '0');
  const m    = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('liveClock').textContent = h + ':' + m;

  const hr    = now.getHours();
  const greet = hr < 12 ? 'morning' : hr < 17 ? 'afternoon' : hr < 21 ? 'evening' : 'night';
  document.getElementById('timeGreet').textContent = greet;
  document.getElementById('welcomeDate').textContent =
    now.toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
}

/* ════════════════════════════════════════
   NAVIGATION
════════════════════════════════════════ */
function goTo(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));

  document.getElementById('sec-' + id).classList.add('active');

  if (btn) {
    btn.classList.add('active');
  } else {
    const map = { home:0, income:1, expense:2, budget:3, savings:4, suggestions:5, reports:6, reviews:7 };
    const btns = document.querySelectorAll('.nav-links button');
    if (map[id] !== undefined) btns[map[id]].classList.add('active');
  }

  document.getElementById('navLinks').classList.remove('open');

  if (id === 'home')        renderHome();
  if (id === 'budget')      renderBudget();
  if (id === 'savings')     renderGoals();
  if (id === 'reports')     renderReports();
  if (id === 'suggestions') renderGeneralTips();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* ════════════════════════════════════════
   BUDGET ALERT
════════════════════════════════════════ */
function checkAlert() {
  if (state.budget > 0 && totalExp() > state.budget) {
    const ov = totalExp() - state.budget;
    document.getElementById('alertMsg').textContent =
      'Overspent by ' + fmt(ov) + '. Review your expenses now.';
    document.getElementById('budgetAlert').classList.add('show');
    setTimeout(closeAlert, 8000);
  }
}
function closeAlert() {
  document.getElementById('budgetAlert').classList.remove('show');
}

/* ════════════════════════════════════════
   HOME
════════════════════════════════════════ */
function renderHome() {
  document.getElementById('s-balance').textContent  = fmt(bal());
  document.getElementById('s-income').textContent   = fmt(totalInc());
  document.getElementById('s-expense').textContent  = fmt(totalExp());
  document.getElementById('s-savings').textContent  = fmt(Math.max(0, bal()));

  // Recent transactions
  const all = [
    ...state.income.map(i   => ({ ...i, type: 'inc' })),
    ...state.expenses.map(e => ({ ...e, type: 'exp' }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

  const txEl = document.getElementById('homeTxList');
  txEl.innerHTML = all.length
    ? all.map(txRowHTML).join('')
    : '<div class="empty"><div class="empty-icon">📂</div>No transactions yet.</div>';

  // Budget card
  const bc = document.getElementById('homeBudgetCard');
  if (state.budget > 0) {
    const spent = totalExp();
    const rem   = state.budget - spent;
    const pct   = Math.min(100, (spent / state.budget) * 100);
    const col   = pct > 90 ? 'var(--accent3)' : pct > 70 ? 'var(--accent4)' : 'var(--accent)';
    const bCls  = pct > 100 ? 'badge-r' : pct > 70 ? 'badge-y' : 'badge-g';
    const bTxt  = pct > 100 ? 'Over Budget' : pct > 70 ? 'Warning' : 'On Track';

    bc.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
        '<span style="font-family:\'Syne\',sans-serif;font-weight:600;font-size:.95rem;">Monthly Budget</span>' +
        '<span class="badge ' + bCls + '">' + bTxt + '</span>' +
      '</div>' +
      '<div style="font-family:\'Syne\',sans-serif;font-size:1.5rem;font-weight:700;color:' + col + ';margin-bottom:10px;">' +
        fmt(rem > 0 ? rem : 0) +
        '<span style="font-size:.8rem;color:var(--text-muted);font-weight:400;font-family:\'DM Sans\',sans-serif;"> remaining</span>' +
      '</div>' +
      '<div class="prog-wrap"><div class="prog-bar" style="width:' + pct + '%;background:' + col + '"></div></div>' +
      '<div style="display:flex;justify-content:space-between;font-size:.72rem;color:var(--text-muted);margin-top:5px;">' +
        '<span>Spent: ' + fmt(spent) + '</span>' +
        '<span>Limit: ' + fmt(state.budget) + '</span>' +
      '</div>';
  } else {
    bc.innerHTML = '<div class="muted-note">Set a monthly budget in the Budget section to see your overview.</div>';
  }
}

function txRowHTML(t) {
  const isInc = t.type === 'inc';
  const icon  = ICONS[t.src || t.cat] || '💳';
  const bg    = isInc ? 'rgba(0,212,170,.12)' : 'rgba(255,107,107,.12)';
  const lbl   = t.src  || t.cat;
  const sign  = isInc  ? '+' : '-';
  const cls   = isInc  ? 'inc' : 'exp';

  return '<div class="tx-item">' +
    '<div class="tx-icon" style="background:' + bg + '">' + icon + '</div>' +
    '<div class="tx-info">' +
      '<div class="tx-name">' + (t.desc || lbl) + '</div>' +
      '<div class="tx-meta">' + lbl + ' · ' + t.date + '</div>' +
    '</div>' +
    '<div class="tx-amount ' + cls + '">' + sign + fmt(t.amt) + '</div>' +
  '</div>';
}

/* ════════════════════════════════════════
   INCOME
════════════════════════════════════════ */
function addIncome() {
  const amt  = parseFloat(document.getElementById('iAmt').value);
  const src  = document.getElementById('iSrc').value;
  const desc = document.getElementById('iDesc').value.trim();
  const date = document.getElementById('iDate').value || today();

  if (!amt || amt <= 0) return shake('iAmt');

  state.income.push({ id: Date.now(), amt, src, desc, date });
  document.getElementById('iAmt').value  = '';
  document.getElementById('iDesc').value = '';
  renderIncome();
  renderHome();
  checkAlert();
}

function renderIncome() {
  const el = document.getElementById('incomeList');
  if (!state.income.length) {
    el.innerHTML = '<div class="empty"><div class="empty-icon">💰</div>No income recorded yet.</div>';
    return;
  }
  el.innerHTML = state.income.slice().reverse().map(i =>
    '<div class="tx-item">' +
      '<div class="tx-icon" style="background:rgba(0,212,170,.12)">' + (ICONS[i.src] || '💳') + '</div>' +
      '<div class="tx-info">' +
        '<div class="tx-name">' + (i.desc || i.src) + '</div>' +
        '<div class="tx-meta">' + i.src + ' · ' + i.date + '</div>' +
      '</div>' +
      '<div class="tx-amount inc">+' + fmt(i.amt) + '</div>' +
      '<button class="tx-del" onclick="delIncome(' + i.id + ')">🗑</button>' +
    '</div>'
  ).join('');
}

function delIncome(id) {
  state.income = state.income.filter(i => i.id !== id);
  renderIncome();
  renderHome();
  checkAlert();
}

/* ════════════════════════════════════════
   EXPENSE
════════════════════════════════════════ */
function addExpense() {
  const amt  = parseFloat(document.getElementById('eAmt').value);
  const cat  = document.getElementById('eCat').value;
  const desc = document.getElementById('eDesc').value.trim();
  const date = document.getElementById('eDate').value || today();

  if (!amt || amt <= 0) return shake('eAmt');

  state.expenses.push({ id: Date.now(), amt, cat, desc, date });
  document.getElementById('eAmt').value  = '';
  document.getElementById('eDesc').value = '';
  renderExpense();
  renderHome();
  checkAlert();
}

function renderExpense() {
  const el = document.getElementById('expenseList');
  if (!state.expenses.length) {
    el.innerHTML = '<div class="empty"><div class="empty-icon">💸</div>No expenses recorded yet.</div>';
    return;
  }
  el.innerHTML = state.expenses.slice().reverse().map(e =>
    '<div class="tx-item">' +
      '<div class="tx-icon" style="background:rgba(255,107,107,.12)">' + (ICONS[e.cat] || '📦') + '</div>' +
      '<div class="tx-info">' +
        '<div class="tx-name">' + (e.desc || e.cat) + '</div>' +
        '<div class="tx-meta">' + e.cat + ' · ' + e.date + '</div>' +
      '</div>' +
      '<div class="tx-amount exp">-' + fmt(e.amt) + '</div>' +
      '<button class="tx-del" onclick="delExpense(' + e.id + ')">🗑</button>' +
    '</div>'
  ).join('');
}

function delExpense(id) {
  state.expenses = state.expenses.filter(e => e.id !== id);
  renderExpense();
  renderHome();
  checkAlert();
}

/* ════════════════════════════════════════
   BUDGET
════════════════════════════════════════ */
function setBudget() {
  const v = parseFloat(document.getElementById('budgetInput').value);
  if (!v || v <= 0) return shake('budgetInput');
  state.budget = v;
  renderBudget();
  checkAlert();
}

function renderBudget() {
  const spent = totalExp();
  const rem   = Math.max(0, state.budget - spent);
  const pct   = state.budget > 0 ? Math.min(100, (spent / state.budget) * 100) : 0;
  const col   = pct > 90 ? 'var(--accent3)' : pct > 70 ? 'var(--accent4)' : 'var(--accent)';

  document.getElementById('rBudget').textContent = state.budget > 0 ? fmt(state.budget) : '—';
  document.getElementById('rSpent').textContent  = state.budget > 0 ? fmt(spent) : '—';
  document.getElementById('rRem').textContent    = state.budget > 0 ? fmt(rem) : '—';
  document.getElementById('budgMax').textContent = fmt(state.budget);

  const pb = document.getElementById('budgProg');
  pb.style.width      = pct + '%';
  pb.style.background = col;

  const offset = 339.3 - (pct / 100) * 339.3;
  const ring   = document.getElementById('ringCircle');
  ring.style.strokeDashoffset = offset;
  ring.style.stroke           = col;
  document.getElementById('ringPct').textContent = Math.round(pct) + '%';

  // Category grid
  const cats = {};
  state.expenses.forEach(e => { cats[e.cat] = (cats[e.cat] || 0) + e.amt; });
  const grid = document.getElementById('catGrid');

  if (!Object.keys(cats).length) {
    grid.innerHTML = '<div class="muted-note">No expenses recorded yet.</div>';
  } else {
    grid.innerHTML = Object.entries(cats).map(([c, a]) =>
      '<div class="cat-card">' +
        '<div class="cat-emoji">' + (ICONS[c] || '📦') + '</div>' +
        '<div class="cat-label">' + c + '</div>' +
        '<div class="cat-amt">' + fmt(a) + '</div>' +
      '</div>'
    ).join('');
  }
  renderHome();
}

/* ════════════════════════════════════════
   SAVINGS
════════════════════════════════════════ */
function addGoal() {
  const name   = document.getElementById('gName').value.trim();
  const target = parseFloat(document.getElementById('gTarget').value);
  const saved  = parseFloat(document.getElementById('gSaved').value) || 0;

  if (!name)               return shake('gName');
  if (!target || target <= 0) return shake('gTarget');

  state.goals.push({ id: Date.now(), name, target, saved: Math.min(saved, target) });
  document.getElementById('gName').value   = '';
  document.getElementById('gTarget').value = '';
  document.getElementById('gSaved').value  = '';
  renderGoals();
}

function renderGoals() {
  document.getElementById('availBal').textContent = fmt(Math.max(0, bal()));

  const sel = document.getElementById('allocGoal');
  sel.innerHTML = state.goals.map(g =>
    '<option value="' + g.id + '">' + g.name + '</option>'
  ).join('');

  const el = document.getElementById('goalsList');
  if (!state.goals.length) {
    el.innerHTML = '<div class="empty"><div class="empty-icon">🎯</div>No goals set yet. Add one above!</div>';
    return;
  }

  el.innerHTML = state.goals.map(g => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    const col = pct >= 100 ? 'var(--accent)' : pct > 60 ? 'var(--accent2)' : 'var(--accent4)';
    return '<div class="goal-card">' +
      '<div class="goal-head">' +
        '<div>' +
          '<div class="goal-name">' + g.name + '</div>' +
          '<div style="color:var(--text-muted);font-size:.78rem;margin-top:3px;">' +
            fmt(g.saved) + ' of ' + fmt(g.target) +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<div style="font-family:\'Syne\',sans-serif;font-size:1.3rem;font-weight:700;color:' + col + '">' + pct + '%</div>' +
          '<button class="btn btn-danger" style="padding:5px 10px;font-size:.75rem" onclick="delGoal(' + g.id + ')">Remove</button>' +
        '</div>' +
      '</div>' +
      '<div class="prog-wrap"><div class="prog-bar" style="width:' + pct + '%;background:' + col + '"></div></div>' +
      '<div class="goal-meta">' +
        '<span>' + (pct >= 100 ? '🎉 Goal Achieved!' : 'Need ' + fmt(g.target - g.saved) + ' more') + '</span>' +
        '<span>' + pct + '% complete</span>' +
      '</div>' +
    '</div>';
  }).join('');
}

function delGoal(id) {
  state.goals = state.goals.filter(g => g.id !== id);
  renderGoals();
}

function allocate() {
  const id  = parseInt(document.getElementById('allocGoal').value);
  const amt = parseFloat(document.getElementById('allocAmt').value);

  if (!amt || amt <= 0) return shake('allocAmt');
  if (amt > bal())      { alert('Insufficient balance!'); return; }

  const g = state.goals.find(g => g.id === id);
  if (g) {
    g.saved = Math.min(g.target, g.saved + amt);
    state.expenses.push({ id: Date.now(), amt, cat: 'Other', desc: 'Saved → ' + g.name, date: today() });
    document.getElementById('allocAmt').value = '';
    renderGoals();
    renderExpense();
  }
}

/* ════════════════════════════════════════
   SUGGESTIONS
════════════════════════════════════════ */
function getSuggestions() {
  const q   = document.getElementById('suggQ').value.toLowerCase();
  const amt = parseFloat(document.getElementById('suggAmt').value) || 0;
  const el  = document.getElementById('suggResults');

  if (!q) { shake('suggQ'); return; }

  let found = null;
  for (const key of Object.keys(SUGG)) {
    if (q.includes(key)) { found = SUGG[key]; break; }
  }

  let html = '';

  if (amt > 50000) {
    html += '<div class="sugg-item">' +
      '<h4>💡 High-Spend Alert</h4>' +
      '<p>You\'re planning to spend ' + fmt(amt) + '. Before buying, ask yourself: Is this a want or a need? Could you delay 30 days to see if you still want it?</p>' +
    '</div>';
  }

  if (amt > 0 && state.budget > 0) {
    const remaining = state.budget - totalExp();
    if (amt > remaining) {
      html += '<div class="sugg-item">' +
        '<h4>⚠️ Budget Warning</h4>' +
        '<p>This purchase of ' + fmt(amt) + ' exceeds your remaining monthly budget of ' + fmt(remaining) + '. Consider saving up or adjusting your budget first.</p>' +
      '</div>';
    }
  }

  if (found) {
    html += '<div class="sugg-item"><h4>🔄 Smarter Alternative</h4><p>' + found.alt + '</p></div>';
    found.tips.forEach(t => {
      html += '<div class="sugg-item"><h4>💰 Money-Saving Tip</h4><p>' + t + '</p></div>';
    });
  } else {
    html += '<div class="sugg-item">' +
      '<h4>📝 General Advice</h4>' +
      '<p>For "' + document.getElementById('suggQ').value + '": Compare at least 3 options, read reviews on trusted sites, check for upcoming sale events, and verify if a refurbished/pre-owned option meets your needs at 30–50% lower cost.</p>' +
    '</div>';
  }

  el.innerHTML = html;
}

function renderGeneralTips() {
  const tips = [
    { h: '50 / 30 / 20 Rule',           p: 'Allocate 50% of income to needs, 30% to wants, and save 20% every month. This single rule can transform your financial health.' },
    { h: 'Automate Your Savings',        p: 'Set up an auto-transfer to a separate savings account on payday. You can only spend what you see — make savings invisible.' },
    { h: 'Track Every Small Expense',    p: 'Daily chai, impulse snacks, and unused subscriptions can silently drain ₹5,000–10,000/month. Log every transaction here.' },
    { h: 'Emergency Fund First',         p: 'Before investing in stocks or mutual funds, build 3–6 months of expenses as an emergency fund in a liquid account.' },
    { h: 'Avoid Lifestyle Inflation',    p: "Got a raise? Resist spending proportionally more. Invest the extra income instead — that's how wealth compounds over time." },
    { h: 'Use Credit Cards Wisely',      p: 'A credit card with rewards (cashback, air miles) earns you 1–5% back if you pay the full bill every month. Never pay just the minimum.' },
    { h: 'Compare Before You Buy',       p: 'For any purchase above ₹2,000, spend 5 minutes comparing on Amazon, Flipkart, and Google Shopping. You\'ll often save 10–20%.' },
    { h: 'Invest Early & Consistently',  p: '₹5,000/month invested at 12% annual return from age 25 grows to ₹1.7 Cr by age 55. Start today, not tomorrow.' }
  ];

  document.getElementById('generalTips').innerHTML = tips.map(t =>
    '<div class="sugg-item"><h4>✅ ' + t.h + '</h4><p>' + t.p + '</p></div>'
  ).join('');
}

/* ════════════════════════════════════════
   REPORTS
════════════════════════════════════════ */
function renderReports() {
  const inc  = totalInc();
  const exp  = totalExp();
  const sav  = Math.max(0, inc - exp);
  const maxV = Math.max(inc, exp, state.budget, 1);
  const barH = v => Math.max(4, Math.round((v / maxV) * 150));

  let chartHTML =
    '<div class="bar-col">' +
      '<div class="bar-val2" style="color:var(--accent)">'  + fmt(inc) + '</div>' +
      '<div class="bar" style="height:' + barH(inc) + 'px;background:var(--accent)"></div>' +
      '<div class="bar-lbl">Income</div>' +
    '</div>' +
    '<div class="bar-col">' +
      '<div class="bar-val2" style="color:var(--accent3)">' + fmt(exp) + '</div>' +
      '<div class="bar" style="height:' + barH(exp) + 'px;background:var(--accent3)"></div>' +
      '<div class="bar-lbl">Expenses</div>' +
    '</div>' +
    '<div class="bar-col">' +
      '<div class="bar-val2" style="color:var(--accent2)">' + fmt(sav) + '</div>' +
      '<div class="bar" style="height:' + barH(sav) + 'px;background:var(--accent2)"></div>' +
      '<div class="bar-lbl">Savings</div>' +
    '</div>';

  if (state.budget > 0) {
    chartHTML +=
      '<div class="bar-col">' +
        '<div class="bar-val2" style="color:var(--accent4)">' + fmt(state.budget) + '</div>' +
        '<div class="bar" style="height:' + barH(state.budget) + 'px;background:var(--accent4)"></div>' +
        '<div class="bar-lbl">Budget</div>' +
      '</div>';
  }

  document.getElementById('mainChart').innerHTML = chartHTML;

  // Category breakdown
  const cats  = {};
  state.expenses.forEach(e => { cats[e.cat] = (cats[e.cat] || 0) + e.amt; });
  const catEl = document.getElementById('catBreakdown');

  if (!Object.keys(cats).length) {
    catEl.innerHTML = '<div class="muted-note" style="margin-top:1rem;">No expense data yet.</div>';
  } else {
    const total = Object.values(cats).reduce((a, b) => a + b, 0);
    catEl.innerHTML = Object.entries(cats)
      .sort((a, b) => b[1] - a[1])
      .map(([c, a]) => {
        const pct = Math.round((a / total) * 100);
        const col = COLORS[c] || '#adb5bd';
        return '<div style="margin-bottom:12px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">' +
            '<span style="font-size:.82rem;">' + (ICONS[c] || '📦') + ' ' + c + '</span>' +
            '<span style="font-size:.78rem;font-weight:600;color:' + col + '">' + fmt(a) + ' (' + pct + '%)</span>' +
          '</div>' +
          '<div class="prog-wrap"><div class="prog-bar" style="width:' + pct + '%;background:' + col + '"></div></div>' +
        '</div>';
      }).join('');
  }

  // Summary
  const sumEl = document.getElementById('summaryGrid');
  if (!state.income.length && !state.expenses.length) {
    sumEl.innerHTML = '<span class="muted-note">Add transactions to see your financial summary.</span>';
    return;
  }

  const sr     = inc > 0 ? Math.round(((inc - exp) / inc) * 100) : 0;
  const health = sr >= 20 ? '🟢 Excellent' : sr >= 10 ? '🟡 Fair' : sr >= 0 ? '🟠 Needs Improvement' : '🔴 Over Budget';

  sumEl.innerHTML =
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1rem;">' +
      '<div><div class="stat-label">Total Income</div>'   +
        '<div style="font-family:\'Syne\',sans-serif;font-size:1.2rem;font-weight:700;color:var(--accent)">'  + fmt(inc) + '</div></div>' +
      '<div><div class="stat-label">Total Expenses</div>' +
        '<div style="font-family:\'Syne\',sans-serif;font-size:1.2rem;font-weight:700;color:var(--accent3)">' + fmt(exp) + '</div></div>' +
      '<div><div class="stat-label">Net Savings</div>'    +
        '<div style="font-family:\'Syne\',sans-serif;font-size:1.2rem;font-weight:700;color:var(--accent2)">' + fmt(Math.max(0, inc - exp)) + '</div></div>' +
      '<div><div class="stat-label">Savings Rate</div>'   +
        '<div style="font-family:\'Syne\',sans-serif;font-size:1.2rem;font-weight:700;color:var(--accent4)">' + sr + '%</div></div>' +
      '<div><div class="stat-label">Financial Health</div>' +
        '<div style="font-size:.95rem;margin-top:4px">' + health + '</div></div>' +
      (state.budget > 0
        ? '<div><div class="stat-label">Budget Used</div>' +
          '<div style="font-family:\'Syne\',sans-serif;font-size:1.2rem;font-weight:700">' + Math.round((exp / state.budget) * 100) + '%</div></div>'
        : '') +
    '</div>';
}

/* ════════════════════════════════════════
   REVIEWS
════════════════════════════════════════ */
function setRating(n) {
  state.rating = n;
  document.querySelectorAll('.star-btn').forEach((b, i) => b.classList.toggle('lit', i < n));
}

function submitReview() {
  const name = document.getElementById('rName').value.trim();
  const text = document.getElementById('rText').value.trim();

  if (!name)          return shake('rName');
  if (!text)          return shake('rText');
  if (!state.rating)  { alert('Please select a star rating.'); return; }

  state.reviews.unshift({
    id: Date.now(), name, text,
    rating: state.rating,
    date: new Date().toLocaleDateString('en-IN')
  });

  document.getElementById('rName').value = '';
  document.getElementById('rText').value = '';
  state.rating = 0;
  document.querySelectorAll('.star-btn').forEach(b => b.classList.remove('lit'));
  renderReviews();
}

function renderReviews() {
  document.getElementById('revCount').textContent = state.reviews.length;
  const el = document.getElementById('reviewsList');

  if (!state.reviews.length) {
    el.innerHTML = '<div class="empty"><div class="empty-icon">⭐</div>No reviews yet. Be the first!</div>';
    return;
  }

  el.innerHTML = state.reviews.map(r =>
    '<div class="rev-card">' +
      '<div class="rev-head">' +
        '<div class="rev-name">' + r.name + '</div>' +
        '<div class="stars">' + '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating) + '</div>' +
      '</div>' +
      '<div class="rev-text">' + r.text + '</div>' +
      '<div class="rev-date">' + r.date + '</div>' +
    '</div>'
  ).join('');
}

/* ════════════════════════════════════════
   INIT
════════════════════════════════════════ */
document.getElementById('iDate').value = today();
document.getElementById('eDate').value = today();

// Enter key support
document.getElementById('loginEmail').addEventListener('keydown',    e => { if (e.key === 'Enter') handleLogin(); });
document.getElementById('loginPassword').addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
document.getElementById('regConfirm').addEventListener('keydown',    e => { if (e.key === 'Enter') handleRegister(); });
```

---

**Folder structure — save all three files together:**
```