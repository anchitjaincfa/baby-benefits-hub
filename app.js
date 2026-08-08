const BENEFIT_PROGRAMS = [
  {
    id: 'trump-account',
    title: 'Federal Baby Bonus Program',
    category: 'federal',
    description:
      'A one-time help payment for eligible babies born in the launch windows. Set up early and confirm filing steps before deadline.',
    details: 'Potential value can include multiple disbursement methods depending on income and filing status.',
    base: 1000,
    unit: '$',
    deadline: ({ dueDate }) => {
      const year = dueDate.getFullYear();
      const eligible = year >= 2025 && year <= 2028;
      if (!eligible) return null;
      return addDays(dueDate, 45);
    },
    canClaim: ({ dueDate }) => {
      const year = dueDate.getFullYear();
      return year >= 2025 && year <= 2028;
    },
    action: 'Start application',
    actionUrl: 'https://www.babybonus.gov',
  },
  {
    id: 'child-tax-credit',
    title: 'Child Tax Credit Setup',
    category: 'federal',
    description: 'Open child tax benefit path early, and preserve 529+IRA clock planning from birth.',
    details: 'If eligible, can meaningfully reduce lifetime tax burden and save for education later.',
    base: 2200,
    unit: '$',
    deadline: ({ dueDate }) => addDays(dueDate, 90),
    canClaim: () => true,
    action: 'Add dependent details',
    actionUrl: 'https://www.irs.gov/credits-deductions/individuals/children-and-dependent-care',
  },
  {
    id: '529-boot',
    title: '529 Plan at Birth',
    category: 'federal',
    description: 'Open a child 529 plan immediately; early contributions gain 15-year growth runway.',
    details: 'Clock-based savings grows better with earlier contributions; no strict income cap for this section of plan.',
    base: 2500,
    unit: '$',
    deadline: ({ dueDate }) => addDays(dueDate, 180),
    canClaim: () => true,
    action: 'Compare providers',
    actionUrl: 'https://www.savingforcollege.com',
  },
  {
    id: 'wic',
    title: 'WIC Nutrition Support',
    category: 'state',
    description: 'State nutrition benefits often activate quickly with proof of pregnancy/newborn status.',
    details: 'Supports monthly food and nutrition benefits with simple document requirements.',
    base: 500,
    unit: '$',
    deadline: ({ dueDate }) => addDays(dueDate, 7),
    canClaim: ({ income }) => income <= 120000,
    action: 'Find local clinic',
    actionUrl: 'https://www.fns.usda.gov/wic',
  },
  {
    id: 'medicaid',
    title: 'Medicaid / CHIP Eligibility Check',
    category: 'state',
    description: 'Re-check once newborn is in-house to confirm family member coverage paths.',
    details: 'Eligibility can change by plan year and household size; lock this in with latest state portal status.',
    base: 0,
    unit: '$',
    deadline: ({ dueDate }) => addDays(dueDate, 10),
    canClaim: ({ income }) => income <= 150000,
    action: 'Start state screen',
    actionUrl: 'https://www.healthcare.gov/snap-snap-eligibility-checker/',
  },
  {
    id: 'diaper-bank',
    title: 'Local Diaper Banks / Bundles',
    category: 'deals',
    description: 'Many counties and nonprofits offer starter bundles, often near delivery dates.',
    details: 'Combine with reusable gear to reduce recurring monthly spend.',
    base: 120,
    unit: '$',
    deadline: ({ dueDate }) => addDays(dueDate, 14),
    canClaim: ({ zipCode }) => hasCityServices(zipCode, 'diaperBank'),
    action: 'Find nearest provider',
    actionUrl: 'https://www.diaperbankfinder.org',
  },
  {
    id: 'hospital-kit',
    title: 'Hospital Newborn Starter Bundle',
    category: 'deals',
    description: 'Hospital and clinic programs often provide swaddles, newborn kits, and sample packs.',
    details: 'Ask at discharge; ask for every eligible support and local outreach card.',
    base: 80,
    unit: '$',
    deadline: ({ dueDate }) => addDays(dueDate, 21),
    canClaim: ({ zipCode }) => hasCityServices(zipCode, 'hospitalKit'),
    action: 'Add discharge checklist',
    actionUrl: 'https://www.marchofdimes.org/peristats/birth-support.cfm',
  },
  {
    id: 'sleep-coach',
    title: '6-Week Sleep & Recovery Concierge',
    category: 'concierge',
    description: 'A practical first support call at 6 weeks when parent fatigue risk peaks.',
    details: 'This is where trust compounds: immediate, compassionate guidance and next-step triage.',
    base: 40,
    unit: '$',
    deadline: ({ dueDate }) => addDays(dueDate, 42),
    canClaim: () => true,
    action: 'Add reminder',
    actionUrl: null,
  },
];

const DEALS = [
  {
    id: 'd1',
    title: 'Diaper Club Bundle',
    category: 'diapers',
    cta: 'Activate code',
    value: 50,
    location: 'National',
    description: 'Starter pack for first 2 months with subscription lock-in discounts.',
    url: 'https://www.huggies.com/en-us/coupons',
  },
  {
    id: 'd2',
    title: 'Baby Registry Swap Market',
    category: 'services',
    cta: 'See options',
    value: 120,
    location: 'National',
    description: 'Resell and trade registry extras to reduce duplicate spending.',
    url: 'https://www.facebook.com/marketplace/',
  },
  {
    id: 'd3',
    title: 'Pediatric Copay Saver',
    category: 'health',
    cta: 'Claim offer',
    value: 40,
    location: 'California',
    description: 'Reduced co-pay for pediatric checkups when paired with insurance validation.',
    url: 'https://www.healthcare.gov/medicaid-chip/',
  },
  {
    id: 'd4',
    title: 'Crib + Essentials Exchange',
    category: 'gear',
    cta: 'Find code',
    value: 180,
    location: 'Massachusetts',
    description: 'Certified used gear with return option and extended manufacturer support.',
    url: 'https://www.cpsc.gov/Recalls',
  },
  {
    id: 'd5',
    title: 'Tax-Smart Family Banking',
    category: 'finance',
    cta: 'Open account',
    value: 75,
    location: 'Nationwide',
    description: 'Family-first account with no-hidden-fee benefits and auto-saving buckets.',
    url: 'https://www.consumerfinance.gov/consumer-tools/bank-accounts/',
  },
  {
    id: 'd6',
    title: 'Premium Formula Starter Plan',
    category: 'services',
    cta: 'Compare',
    value: 30,
    location: 'Nationwide',
    description: 'Stack with recurring purchase coupons in first 90 days.',
    url: 'https://www.enfamil.com/',
  },
  {
    id: 'd7',
    title: 'Car Seat Fit Audit',
    category: 'services',
    cta: 'Book check',
    value: 60,
    location: 'Texas',
    description: 'Prevent costly recalls and ensure safe fit in one appointment.',
    url: 'https://www.nhtsa.gov/vehicle-safety/car-seats-and-booster-seats',
  },
];

const stateZipPrefixes = {
  'California': ['90', '91', '92', '93', '94', '95'],
  'Texas': ['75', '76', '77', '78'],
  'Florida': ['32', '33', '34'],
  'New York': ['10', '11', '12', '13'],
  'Massachusetts': ['01', '02', '03', '04', '05'],
  'Colorado': ['80', '81'],
  'Connecticut': ['06'],
};

const stateSpecificServices = {
  diaperBank: {
    California: true,
    Texas: true,
    Florida: true,
    'New York': false,
    Massachusetts: false,
    Colorado: false,
    Connecticut: false,
  },
  hospitalKit: {
    California: true,
    Texas: true,
    Massachusetts: true,
    'New York': true,
    Connecticut: true,
    Colorado: false,
  },
};

const form = document.getElementById('onboardingForm');
const zipStateLabel = document.getElementById('zipStateLabel');
const saveStatus = document.getElementById('saveStatus');
const resultSection = document.getElementById('resultSection');
const welcomeTitle = document.getElementById('welcomeTitle');
const totalPotentialEl = document.getElementById('totalPotential');
const totalClaimedEl = document.getElementById('totalClaimed');
const activeCountEl = document.getElementById('activeCount');
const benefitList = document.getElementById('benefitList');
const timelineEl = document.getElementById('timeline');
const filterText = document.getElementById('filterText');
const filterCategory = document.getElementById('filterCategory');
const dealSearch = document.getElementById('dealSearch');
const dealCategory = document.getElementById('dealCategory');
const dealsList = document.getElementById('dealsList');

let profile = null;
let activeBenefits = [];
let checkedBenefits = new Set(readStoredIds());

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const dueDateValue = document.getElementById('dueDate').value;
  const zipValue = document.getElementById('zip').value.trim();
  const dueDate = parseDateValue(dueDateValue);
  const zipCode = zipValue.replace(/\D/g, '').slice(0, 5);

  if (!dueDate || zipCode.length !== 5) {
    zipStateLabel.textContent = 'Enter a valid due date and 5-digit ZIP code to build your map.';
    return;
  }

  profile = {
    dueDate,
    zipCode,
    income: parseInt(document.getElementById('income').value, 10),
    household: parseInt(document.getElementById('household').value, 10),
    language: document.getElementById('language').value,
    state: resolveState(zipValue),
  };

  generateResult(profile);
});

filterText.addEventListener('input', renderBenefits);
filterCategory.addEventListener('change', renderBenefits);

dealSearch.addEventListener('input', renderDeals);
dealCategory.addEventListener('change', renderDeals);

document.getElementById('reset').addEventListener('click', () => {
  form.reset();
  resultSection.classList.add('hidden');
  zipStateLabel.textContent = '';
  welcomeTitle.textContent = 'Your first-pass map';
  benefitList.innerHTML = '';
  timelineEl.innerHTML = '';
  dealsList.innerHTML = '';
  filterText.value = '';
  filterCategory.value = 'all';
  dealSearch.value = '';
  dealCategory.value = 'all';
  saveStatus.textContent = '';
  activeBenefits = [];
  checkedBenefits = new Set();
  localStorage.removeItem('checkedBenefits');
  localStorage.removeItem('parentProfile');
  localStorage.removeItem('parentBenefits');
});

document.getElementById('saveChecklist').addEventListener('click', () => {
  const saved = persistChecklist();
  saveStatus.textContent = saved ? 'Checklist saved in this browser for next visit.' : 'Could not save in this browser. Check storage permissions.';
});

document.getElementById('printReport').addEventListener('click', () => {
  if (!profile) return;

  const printable = activeBenefits.map((item) => `- ${item.title} | ${item.deadlineText} | ${item.valueLabel}`);
  const txt = [`Baby Benefits Plan`, `Due date: ${formatDate(profile.dueDate)}`, `ZIP: ${profile.zipCode}`, `State: ${profile.state || 'Unknown'}`, '', 'Items:', ...printable].join('\n');
  const blob = new Blob([txt], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'baby-benefits-plan.txt';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 0);
});

function generateResult(nextProfile) {
  const normalizedProfile = normalizeProfile(nextProfile);
  if (!normalizedProfile) return;

  profile = normalizedProfile;
  const stateText = profile.state ? `Mapped to ${profile.state}.` : 'Could not map ZIP to a supported state; using national list only.';
  zipStateLabel.textContent = `State hint: ${stateText}`;

  welcomeTitle.textContent = `Map for ${formatDate(profile.dueDate)} baby and ${profile.zipCode}`;

  activeBenefits = BENEFIT_PROGRAMS
    .map((program) => evaluateProgram(program, profile))
    .filter(Boolean)
    .sort((a, b) => a.deadlineAt - b.deadlineAt);

  checkedBenefits = new Set(activeBenefits.map((item) => item.id).filter((id) => checkedBenefits.has(id)));

  resultSection.classList.remove('hidden');
  renderBenefits();
  renderTimeline(profile);
  renderDeals();
}

function evaluateProgram(program, prof) {
  if (!program.canClaim(prof)) return null;

  const deadline = program.deadline(prof);
  const item = {
    id: program.id,
    category: program.category,
    title: program.title,
    description: program.description,
    details: program.details,
    valueLabel: `${program.unit === '$' ? '$' : ''}${program.base.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
    action: program.action,
    actionUrl: program.actionUrl,
    deadlineAt: deadline ? deadline.getTime() : Date.now(),
    deadlineText: deadline ? formatDate(deadline) : 'Variable',
    canAuto: deadline ? deadline > new Date() : true,
    base: program.base,
  };

  return item;
}

function renderBenefits() {
  if (!activeBenefits.length) {
    benefitList.innerHTML = '<p class="muted">No matching items yet. Adjust filters or try a different zip/date.</p>';
    updateMetrics();
    return;
  }

  const query = filterText.value.trim().toLowerCase();
  const category = filterCategory.value;

  const filtered = activeBenefits.filter((item) => {
    const matchText = `${item.title} ${item.description} ${item.details}`.toLowerCase();
    const matchCategory = category === 'all' || item.category === category;
    const matchSearch = !query || matchText.includes(query);
    return matchCategory && matchSearch;
  });

  if (!filtered.length) {
    benefitList.innerHTML = '<p class="muted">No items in this filter. Try a looser search.</p>';
  } else {
    benefitList.innerHTML = filtered
      .map((item) => {
        const checked = checkedBenefits.has(item.id);
        return `
          <article class="item ${item.category}">
            <h3>${item.title}</h3>
            <p class="meta">${item.description}</p>
            <p class="meta">Deadline: ${item.deadlineText}</p>
            <p class="value">${item.valueLabel}</p>
            <p>${item.details}</p>
            <label class="done-row">
              <input type="checkbox" ${checked ? 'checked' : ''} data-id="${item.id}" class="mark" />
              Mark as claimed/started
            </label>
            ${item.actionUrl
              ? `<a class="cta" href="${item.actionUrl}" target="_blank" rel="noopener noreferrer">${item.action} →</a>`
              : `<button type="button" class="cta action-button" data-reminder="${item.id}">${item.action} →</button>`}
          </article>
        `;
      })
      .join('');

    benefitList.querySelectorAll('.mark').forEach((el) => {
      el.addEventListener('change', (e) => {
        const id = e.target.getAttribute('data-id');
        if (e.target.checked) checkedBenefits.add(id);
        else checkedBenefits.delete(id);
        persistChecklist();
        updateMetrics();
      });
    });

    benefitList.querySelectorAll('[data-reminder]').forEach((el) => {
      el.addEventListener('click', () => {
        checkedBenefits.add(el.getAttribute('data-reminder'));
        persistChecklist();
        renderBenefits();
        saveStatus.textContent = 'Reminder added to your tracked checklist.';
      });
    });
  }

  updateMetrics();
}

function updateMetrics() {
  const potential = activeBenefits.reduce((acc, item) => acc + item.base, 0);
  const claimed = activeBenefits
    .filter((item) => checkedBenefits.has(item.id))
    .reduce((acc, item) => acc + item.base, 0);

  totalPotentialEl.textContent = formatCurrency(potential);
  totalClaimedEl.textContent = formatCurrency(claimed);
  activeCountEl.textContent = `${checkedBenefits.size}/${activeBenefits.length}`;
}

function renderTimeline(prof) {
  const milestones = [
    {
      key: 'd0',
      label: 'Before due date',
      title: 'Collect birth documents list',
      day: addDays(prof.dueDate, -14),
      detail: 'Hospital insurance cards, ID, and previous return forms ready before check-in.',
    },
    {
      key: 'd1',
      label: 'Within first 2 weeks',
      title: 'File newborn and newborn bonus claims',
      day: addDays(prof.dueDate, 14),
      detail: 'Submit the first claims where eligible, then pin status reminders.',
    },
    {
      key: 'd2',
      label: '6 weeks',
      title: 'Sleep recovery concierge',
      day: addDays(prof.dueDate, 42),
      detail: 'Coaching session to stabilize routines and simplify costs.',
    },
    {
      key: 'd3',
      label: '6 months',
      title: 'Child tax planning check',
      day: addDays(prof.dueDate, 180),
      detail: 'Quarterly review of expenses, tax timing, and 529 top-up',
    },
    {
      key: 'd4',
      label: '12 months',
      title: 'Year one value review',
      day: addDays(prof.dueDate, 365),
      detail: 'Prune unused subscriptions and stack recurring discounts.',
    },
  ];

  timelineEl.innerHTML = milestones
    .map((step) => {
      return `
      <div class="step">
        <h4>${step.label}: ${step.title}</h4>
        <p>${formatDate(step.day)} • ${step.detail}</p>
      </div>
    `;
    })
    .join('');
}

function renderDeals() {
  const query = (dealSearch.value || '').trim().toLowerCase();
  const category = dealCategory.value;

  const filtered = DEALS.filter((deal) => {
    const matchCategory = category === 'all' || deal.category === category;
    const hay = `${deal.title} ${deal.description} ${deal.location}`.toLowerCase();
    const matchQuery = !query || hay.includes(query);
    return matchCategory && matchQuery;
  });

  dealsList.innerHTML = filtered.length
    ? filtered.map(
      (deal) => `
      <article class="deal item">
        <span class="kind">${deal.category.toUpperCase()} · ${deal.location}</span>
        <h3>${deal.title}</h3>
        <p class="meta">Savings: ${formatCurrency(deal.value)}</p>
        <p>${deal.description}</p>
        <a class="cta" href="${deal.url}" target="_blank" rel="noopener noreferrer">${deal.cta} →</a>
      </article>
    `
    ).join('')
    : '<p class="muted">No deals match this search. Try another category or search term.</p>';
}

function resolveState(zip = '') {
  const trimmed = zip.replace(/\D/g, '').slice(0, 2);
  if (trimmed.length < 2) return '';

  for (const [state, prefixes] of Object.entries(stateZipPrefixes)) {
    if (prefixes.includes(trimmed)) return state;
  }

  return '';
}

function hasCityServices(zip = '', service) {
  const st = resolveState(zip);
  if (!st) return false;

  return Boolean(stateSpecificServices[service][st]);
}

function addDays(date, days) {
  const result = new Date(date.getTime());
  result.setDate(result.getDate() + days);
  return result;
}

function formatDate(value) {
  const dt = parseDateValue(value);
  if (!dt) return 'Date unavailable';
  return dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function parseDateValue(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : new Date(value.getFullYear(), value.getMonth(), value.getDate());
  }

  if (typeof value === 'string') {
    const dateOnly = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (dateOnly) return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]));
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

function normalizeProfile(raw) {
  if (!raw) return null;
  const dueDate = parseDateValue(raw.dueDate);
  const zipCode = String(raw.zipCode || '').replace(/\D/g, '').slice(0, 5);
  if (!dueDate || zipCode.length !== 5) return null;

  return {
    dueDate,
    zipCode,
    income: Number(raw.income) || 65000,
    household: Number(raw.household) || 2,
    language: raw.language || 'en',
    state: resolveState(zipCode),
  };
}

function readStorageJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function readStoredIds() {
  const stored = readStorageJson('checkedBenefits', []);
  return Array.isArray(stored) ? stored.filter((id) => typeof id === 'string') : [];
}

function persistChecklist() {
  try {
    localStorage.setItem('checkedBenefits', JSON.stringify([...checkedBenefits]));
    if (profile) localStorage.setItem('parentProfile', JSON.stringify(profile));
    return true;
  } catch {
    return false;
  }
}

function formatCurrency(value) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

window.addEventListener('DOMContentLoaded', () => {
  const persistedProfile = readStorageJson('parentProfile', null);

  if (persistedProfile) {
    try {
      const parsed = normalizeProfile(persistedProfile);
      if (!parsed) throw new Error('Saved profile is incomplete.');
      document.getElementById('dueDate').value = `${parsed.dueDate.getFullYear()}-${String(parsed.dueDate.getMonth() + 1).padStart(2, '0')}-${String(parsed.dueDate.getDate()).padStart(2, '0')}`;
      document.getElementById('zip').value = parsed.zipCode;
      document.getElementById('income').value = parsed.income;
      document.getElementById('household').value = parsed.household;
      document.getElementById('language').value = parsed.language;
      checkedBenefits = new Set(readStoredIds());
      generateResult(parsed);
    } catch {
      localStorage.removeItem('parentProfile');
    }
  }
});
