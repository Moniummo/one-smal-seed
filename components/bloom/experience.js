/* Portable educational content catalogue. Review internally before publishing. */
const GUIDES = [
  {
    id: "financial-foundation",
    title: "Financial Foundations Workbook",
    tag: "Free worksheet",
    desc: "Organize the moving pieces of your financial life and identify questions worth exploring.",
    assessment: "#assessments",
    sections: [
      [
        "Income and commitments",
        "List income sources, regular essentials and optional spending. What changes from month to month?",
      ],
      [
        "Cash access and obligations",
        "Identify which resources are accessible, which have restrictions, and which obligations continue if income changes.",
      ],
      [
        "Goals and trade-offs",
        "Write down the goals you care about, the timeframes and the trade-offs you need to understand.",
      ],
      [
        "Protection and continuity",
        "Identify people who depend on you, documents to locate privately, and questions for qualified professionals.",
      ],
      [
        "Your next conversation",
        "Choose one question to research, discuss or verify.",
      ],
    ],
  },
  {
    id: "income-resilience",
    title: "Income Resilience Worksheet",
    tag: "Free worksheet",
    desc: "Think through income disruption, compensation, skill value and alternative sources of income.",
    assessment: "#quiz/income-resilience",
    sections: [
      [
        "Income inventory",
        "List household income sources and whether each is stable, seasonal or variable.",
      ],
      [
        "Interruption scenario",
        "Choose a hypothetical income interruption. Consider essential costs, access to resources and commitments.",
      ],
      [
        "Compensation inventory",
        "Consider salary, bonuses, vesting, benefits and time. What information is missing?",
      ],
      [
        "Skills and options",
        "List skills you could demonstrate, market evidence to investigate and employment or contractual restrictions to review.",
      ],
      [
        "A conversation to have",
        "Identify one person, employer resource or qualified professional who could help clarify an unanswered question.",
      ],
    ],
  },
  {
    id: "opportunity-navigator",
    title: "Opportunity Discovery Canvas",
    tag: "Free worksheet",
    desc: "Translate professional experience into a customer problem and a small, reversible test.",
    assessment: "#quiz/opportunity-navigator",
    sections: [
      [
        "Experience and constraints",
        "List work you know well, available time, obligations and any restrictions.",
      ],
      [
        "Potential customer",
        "Describe a specific customer group and one practical problem they face.",
      ],
      [
        "Demand evidence",
        "Record existing alternatives, what buyers already pay for, and evidence you still need.",
      ],
      [
        "Testable offer",
        "Describe a small deliverable, its cost assumptions and how a buyer might evaluate it.",
      ],
      [
        "Customer discovery",
        "Write three interview questions about prior behavior, current alternatives and decision criteria.",
      ],
      [
        "Stop or revise condition",
        "Decide which observation would cause you to change or abandon the hypothesis.",
      ],
    ],
  },
  {
    id: "retirement-readiness",
    title: "Rethinking Retirement Worksheet",
    tag: "Free worksheet",
    desc: "Explore lifestyle, income, health, family responsibilities and uncertainty beyond a balance.",
    assessment: "#quiz/retirement-readiness",
    sections: [
      [
        "Life beyond work",
        "Describe a typical week you would like to live, including purpose, family, health and relationships.",
      ],
      [
        "Future expenses",
        "List broad essential and discretionary categories; note assumptions about housing, healthcare and caregiving.",
      ],
      [
        "Income sources and timing",
        "Record types of income and questions about access, eligibility, timing and taxes.",
      ],
      [
        "Uncertainty scenarios",
        "Imagine different inflation, longevity, health or family circumstances. What assumptions need checking?",
      ],
      [
        "Family conversations",
        "List who may provide care, how responsibilities might be shared, and what financial impact needs discussion.",
      ],
      [
        "Questions for professionals",
        "List the topics you would want an appropriately qualified professional to review.",
      ],
    ],
  },
  {
    id: "business-ownership",
    title: "Business Validation Worksheet",
    tag: "Free worksheet",
    desc: "Explore customers, delivery capacity, pricing assumptions and break-even questions before committing.",
    assessment: "#quiz/business-ownership",
    sections: [
      [
        "Problem and buyer",
        "Describe the problem, buyer, current alternatives, decision-maker and evidence of prior spending.",
      ],
      [
        "Offer",
        "Write a specific deliverable, a definition of success and a testable pricing assumption.",
      ],
      [
        "Simple economics",
        "List estimated unit revenue, direct costs, fixed costs, delivery hours and assumptions. Keep tax and legal questions separate.",
      ],
      [
        "Constraints",
        "Check time, employment terms, licensing, insurance and operational requirements with appropriate professionals.",
      ],
      [
        "Pilot design",
        "Define a small experiment, evidence to collect and a criterion for continuing or stopping.",
      ],
    ],
  },
  {
    id: "protection-legacy",
    title: "Family Preparedness & Legacy Checklist",
    tag: "Free worksheet",
    desc: "Identify responsibilities, document locations and conversations to have with family and professionals.",
    assessment: "#quiz/protection-legacy",
    sections: [
      [
        "People and responsibilities",
        "Identify who depends on you and responsibilities that would need continuity if circumstances changed.",
      ],
      [
        "Documentation",
        "List categories of documents to locate privately. Do not put account numbers, passwords or sensitive documents in this worksheet.",
      ],
      [
        "Protection questions",
        "List questions about existing coverage, exclusions, costs, access and alternatives for an appropriately licensed professional.",
      ],
      [
        "Care and continuity",
        "Discuss caregiving expectations, continuity of work or business, and how responsibilities could be shared.",
      ],
      [
        "Legacy and teaching",
        "Write down the knowledge, values and practical skills you would like to pass on.",
      ],
    ],
  },
  {
    id: "tax-literacy",
    title: "Tax Literacy Conversation Checklist",
    tag: "Free worksheet",
    desc: "Prepare better questions about how compensation, accounts, expenses and business activity connect to taxes.",
    assessment: "#assessments",
    sections: [
      [
        "Income types",
        "List the types of compensation or income you encounter, such as salary, bonus, equity compensation or business income.",
      ],
      [
        "Withholding and timing",
        "Identify what is withheld, what events might change your tax situation, and where you need clarification.",
      ],
      [
        "Accounts and benefits",
        "List retirement accounts or benefits you want to understand, including eligibility, access, restrictions and reporting questions.",
      ],
      [
        "Business expenses",
        "If relevant, identify records you keep and questions about legitimate qualifying expenses. Do not assume an expense is deductible.",
      ],
      [
        "Qualified support",
        "Bring these questions to a qualified tax professional; rules depend on jurisdiction, circumstances and tax year.",
      ],
    ],
  },
];
const TOPICS = [
  {
    id: "income-ownership",
    title: "Income & ownership",
    desc: "How people earn, create and own value.",
    question: "Is higher income turning into lasting financial flexibility?",
    summary:
      "Explore the difference between earning more, retaining more and creating value that is not entirely dependent on your time.",
    guide: "financial-foundation",
    next: "#quiz/income-resilience",
  },
  {
    id: "career",
    title: "Careers & compensation",
    desc: "The changing economics of work and earning.",
    question: "What is your total compensation actually worth?",
    summary:
      "A compensation conversation includes salary, benefits, bonus timing, vesting and the market value of your skills.",
    guide: "income-resilience",
    next: "#quiz/income-resilience",
  },
  {
    id: "investing",
    title: "Investing & markets",
    desc: "How markets, companies, risk and capital interact.",
    question: "Do you know what influences the value of what you own?",
    summary:
      "Explore investment terminology, how an index works, risk, fees and questions about the purpose of different asset types.",
    guide: "financial-foundation",
    next: "#assessments",
  },
  {
    id: "business",
    title: "Business & entrepreneurship",
    desc: "How business models work and opportunities emerge.",
    question: "What problem would somebody pay you to solve?",
    summary:
      "Separate an interesting idea from customer evidence, delivery economics and a small, reversible test.",
    guide: "opportunity-navigator",
    next: "#opportunities",
  },
  {
    id: "family",
    title: "Family finance & retirement",
    desc: "Financial preparedness, protection and legacy.",
    question:
      "What might caring for an aging parent mean for your own retirement?",
    summary:
      "Caregiving, time away from work, health and family responsibilities belong in conversations about retirement.",
    guide: "retirement-readiness",
    next: "#quiz/retirement-readiness",
  },
  {
    id: "macro",
    title: "Macro & affordability",
    desc: "How economic changes affect practical decisions.",
    question: "Why can a higher salary still feel like less?",
    summary:
      "Inflation, interest rates and recurring expenses affect spending power, borrowing costs and the choices households face.",
    guide: "income-resilience",
    next: "#quiz/income-resilience",
  },
  {
    id: "technology",
    title: "Technology & AI",
    desc: "Technology through the lens of business and economics.",
    question:
      "Could changing technology alter how your expertise creates value?",
    summary:
      "Explore changes in work, business investment and the companies you may encounter through broad-market funds. Distinguish evidence from a forecast.",
    guide: "opportunity-navigator",
    next: "#opportunities",
  },
  {
    id: "tax",
    title: "Tax literacy",
    desc: "Understand the tax questions that accompany income, ownership and retirement.",
    question: "What is the difference between what you earn and what you keep?",
    summary:
      "Compensation, retirement accounts, business activities and timing raise different tax questions. Education helps you prepare for a qualified tax conversation.",
    guide: "tax-literacy",
    next: "#assessments",
  },
];
const JOURNEY = [
  [
    "Clarify",
    "Recognize your goals, assumptions, confidence and constraints. A foundation that can be revisited at every stage.",
  ],
  [
    "Stabilize",
    "Understand income, essential commitments, liquidity and financial vulnerabilities.",
  ],
  [
    "Structure",
    "Understand ownership, records, benefits, obligations and questions about taxes and beneficiaries.",
  ],
  [
    "Build",
    "Explore sustainable income, savings, growth, access and risk without assuming a particular product.",
  ],
  [
    "Protect",
    "Identify responsibilities, changing needs and questions involving continuity and appropriate protection.",
  ],
  [
    "Expand",
    "Consider economic opportunities, longer-term goals, and the systems that help you create value.",
  ],
  [
    "Continue",
    "Prepare for continuity, family conversations, transfer questions and passing on knowledge.",
  ],
];
const PILOTS = [
  [
    "Researched Opportunity Map",
    "Opportunity discovery",
    "Human-reviewed market research on potential customer problems, evidence of demand, competitors, constraints and testable next steps.",
    "opportunity-navigator",
  ],
  [
    "Career & Income Resilience Playbook",
    "Career and compensation",
    "A proposed structured guide for exploring compensation, skills, income dependencies and career scenarios.",
    "income-resilience",
  ],
  [
    "Rethinking Retirement Workbook",
    "Retirement education",
    "A proposed in-depth educational workbook bringing lifestyle, income timing, family care and uncertainty together.",
    "retirement-readiness",
  ],
];
const PILOT_CONTACT = "/contact";

/* 1SS monthly snapshot: educational arithmetic only; no storage or transmission. */
const SNAPSHOT_ROWS = [
  {
    id: "takehome",
    label: "Take-home pay",
    group: "income",
    help: "After payroll taxes, benefits and contributions withheld from your paycheck.",
  },
  {
    id: "otherIncome",
    label: "Other income you receive",
    group: "income",
    help: "Use net amounts received; avoid counting your take-home pay twice.",
  },
  {
    id: "housing",
    label: "Housing & utilities",
    group: "essential",
    help: "Rent or mortgage payments, utilities and necessary housing costs.",
  },
  {
    id: "food",
    label: "Groceries & household",
    group: "essential",
    help: "Food, household essentials and similar recurring costs.",
  },
  {
    id: "transport",
    label: "Transportation",
    group: "essential",
    help: "Fuel, public transport and necessary vehicle expenses.",
  },
  {
    id: "care",
    label: "Health & family care",
    group: "essential",
    help: "Out-of-pocket medical, childcare or family support expenses.",
  },
  {
    id: "otherEssential",
    label: "Insurance & other essentials",
    group: "essential",
    help: "Costs not already counted or withheld from take-home pay.",
  },
  {
    id: "debtMinimum",
    label: "Minimum debt payments",
    group: "essential",
    help: "Minimums not already included above. Do not double-count mortgage or vehicle payments.",
  },
  {
    id: "lifestyle",
    label: "Flexible & lifestyle spending",
    group: "flex",
    help: "Dining out, subscriptions, hobbies and other nonessential spending.",
  },
  {
    id: "extraDebt",
    label: "Extra debt payments",
    group: "flex",
    help: "Additional payments beyond the minimum already included above.",
  },
  {
    id: "saving",
    label: "Savings & investing transfers",
    group: "future",
    help: "Money moved out of take-home income. Exclude payroll deductions already taken out.",
  },
];
const SNAPSHOT_GROUPS = [
  ["income", "Income received"],
  ["essential", "Essential commitments"],
  ["flex", "Flexible spending & extra debt"],
  ["future", "Money set aside"],
];
const SNAPSHOT_EXTRAS = [
  {
    id: "cash",
    label: "Accessible cash",
    help: "Optional broad amount available for essential costs. Exclude restricted retirement assets or credit limits.",
  },
  {
    id: "debt",
    label: "Outstanding non-housing debt",
    help: "Optional approximate balance; exclude a mortgage. Not a monthly payment.",
  },
  {
    id: "payroll",
    label: "Retirement contributions withheld from pay",
    help: "Optional monthly amount reported separately. Do not subtract it from take-home income again.",
  },
];
const snapshotMoney = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(n);
const parseSnapshotAmount = (v) => {
  if (v === null || v === undefined || String(v).trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 && n <= 1e9
    ? Math.round(n * 100) / 100
    : null;
};
function calculateSnapshot(values) {
  const normalize = (map = {}) =>
    Object.fromEntries(
      SNAPSHOT_ROWS.map((r) => [r.id, parseSnapshotAmount(map[r.id])]),
    );
  const plan = normalize(values.plan),
    actual = normalize(values.actual);
  const calc = (map) => {
    const add = (group) =>
      SNAPSHOT_ROWS.filter((r) => r.group === group).reduce(
        (t, r) => t + Math.round((map[r.id] ?? 0) * 100),
        0,
      ) / 100;
    const income = add("income"),
      essential = add("essential"),
      flex = add("flex"),
      future = add("future");
    const outflow = Math.round((essential + flex + future) * 100) / 100;
    const remaining = Math.round((income - outflow) * 100) / 100;
    const given = SNAPSHOT_ROWS.filter((r) => map[r.id] !== null).length;
    const incomeGiven = SNAPSHOT_ROWS.some(
      (r) => r.group === "income" && map[r.id] !== null,
    );
    const allCommitments = SNAPSHOT_ROWS.filter(
      (r) => r.group === "essential",
    ).every((r) => map[r.id] !== null);
    return {
      income,
      essential,
      flex,
      future,
      outflow,
      remaining,
      given,
      incomeGiven,
      allCommitments,
      complete: given === SNAPSHOT_ROWS.length,
    };
  };
  const p = calc(plan),
    a = calc(actual),
    extra = Object.fromEntries(
      SNAPSHOT_EXTRAS.map((r) => [
        r.id,
        parseSnapshotAmount(values.extra?.[r.id]),
      ]),
    );
  const coverage =
    extra.cash !== null && a.allCommitments && a.essential > 0
      ? extra.cash / a.essential
      : null;
  return {
    p,
    a,
    plan,
    actual,
    extra,
    coverage,
    month: /^\d{4}-\d{2}$/.test(values.month || "") ? values.month : "",
  };
}
function financialSnapshotPage() {
  const month = new Date(),
    def =
      month.getFullYear() + "-" + String(month.getMonth() + 1).padStart(2, "0");
  const rows = SNAPSHOT_GROUPS.map(
    ([id, label]) =>
      '<tbody><tr class="tracker-group"><th colspan="4" scope="rowgroup">' +
      e(label) +
      "</th></tr>" +
      SNAPSHOT_ROWS.filter((r) => r.group === id)
        .map(
          (r) =>
            '<tr><th scope="row"><label for="actual-' +
            r.id +
            '">' +
            e(r.label) +
            '</label><span class="tracker-help" id="help-' +
            r.id +
            '">' +
            e(r.help) +
            '</span></th><td><label class="mobile-input-label" for="plan-' +
            r.id +
            '">Planned ($)</label><input type="number" inputmode="decimal" min="0" max="1000000000" step="0.01" id="plan-' +
            r.id +
            '" data-side="plan" data-key="' +
            r.id +
            '" aria-label="' +
            e(r.label) +
            ' planned amount in dollars" aria-describedby="help-' +
            r.id +
            '" placeholder="—"></td><td><label class="mobile-input-label" for="actual-' +
            r.id +
            '">Actual ($)</label><input type="number" inputmode="decimal" min="0" max="1000000000" step="0.01" id="actual-' +
            r.id +
            '" data-side="actual" data-key="' +
            r.id +
            '" aria-label="' +
            e(r.label) +
            ' actual amount in dollars" aria-describedby="help-' +
            r.id +
            '" placeholder="—"></td><td class="variance" id="variance-' +
            r.id +
            '" aria-label="Actual minus planned">—</td></tr>',
        )
        .join("") +
      "</tbody>",
  ).join("");
  return (
    '<section class="wrap snapshot"><a class="small" href="#resources">All free tools</a><p class="eyebrow">Free monthly tool</p><h1 class="section-title">Your Financial Snapshot</h1><p class="lead">Know what comes in, what goes out and what remains. Compare your planned and actual numbers month by month.</p><div class="snapshot-toolbar"><div class="month-control"><label for="snapshot-month">Month</label><input id="snapshot-month" type="month" value="' +
    def +
    '" aria-label="Month for financial snapshot"></div><div class="actions"><button class="btn secondary" type="button" id="snapshot-example">Try an example</button><button class="btn secondary" type="button" id="snapshot-reset">Clear all</button></div></div><p class="notice">Use rounded or hypothetical USD amounts. All calculations run in your browser: no account, email, saved profile or transmitted numbers. The tool starts fresh when you leave this page. Download a copy to keep your work privately, then load it again whenever you return.</p><section class="snapshot-file-panel"><h2>Keep your monthly tracker</h2><p class="small-note">Download a blank tracker or your current entries. Edit the Planned and Actual columns in Excel or Google Sheets without changing the category labels. Save or export as CSV UTF-8, then load the saved file here to recalculate your snapshot.</p><div class="actions"><button class="btn secondary" id="snapshot-blank" type="button">Download blank CSV</button><button class="btn" id="snapshot-load" type="button">Load saved CSV</button><input type="file" id="snapshot-file" accept=".csv,text/csv" hidden></div><p class="small-note">Loading replaces the current entries. Your file is read on this device; it is never sent to us.</p><p id="snapshot-file-status" class="status-line" role="status" aria-live="polite"></p></section><div id="snapshot-results" class="snapshot-results" aria-live="polite"></div><section class="snapshot-panel"><h2 class="section-title" style="font-size:30px">Monthly spending tracker</h2><p class="small-note">Enter your actual amounts. Planned amounts are optional. Leave a category blank if you have not recorded it; enter 0 if it does not apply. Totals reflect only the amounts entered. Avoid counting the same payment twice.</p><div class="tracker-scroll"><table class="tracker-table"><thead><tr><th scope="col">Category</th><th scope="col">Planned ($)</th><th scope="col">Actual ($)</th><th scope="col">Actual − plan</th></tr></thead>' +
    rows +
    '</table></div><p class="small-note">For spending categories, a positive difference means actual outflow exceeded the planned amount. For income, it means actual income exceeded the plan.</p><p id="snapshot-errors" class="status-line" role="status" aria-live="polite"></p></section><section class="snapshot-panel"><h2 class="section-title" style="font-size:30px">Additional context (optional)</h2><p class="small-note">These amounts do not change monthly cash flow. They help you ask better questions about access, obligations and retirement contributions.</p><div class="snapshot-extra-grid">' +
    SNAPSHOT_EXTRAS.map(
      (r) =>
        '<div class="extra-field"><label for="extra-' +
        r.id +
        '">' +
        e(r.label) +
        '</label><input type="number" inputmode="decimal" min="0" max="1000000000" step="0.01" id="extra-' +
        r.id +
        '" data-side="extra" data-key="' +
        r.id +
        '" aria-describedby="extra-help-' +
        r.id +
        '" placeholder="Optional"><p class="small-note" id="extra-help-' +
        r.id +
        '">' +
        e(r.help) +
        "</p></div>",
    ).join("") +
    '</div></section><div class="actions snapshot-download"><button class="btn" type="button" id="snapshot-save">Download my tracker (CSV)</button><button class="btn secondary" type="button" id="snapshot-print">Print snapshot</button></div><p class="small-note">CSV opens in Excel or Google Sheets. It contains your entered values and a summary as of export, not live spreadsheet formulas or a continuously synced account. Load the edited CSV to recalculate. Review the figures before saving; keep the file private.</p><section class="result-next"><h2>Go beyond the numbers.</h2><p>Your monthly cash flow is one piece of your financial picture. Explore your goals, income stability, family responsibilities and questions about retirement.</p><div class="actions">' +
    link("/sow-pow-quiz", "Take the Financial Foundation assessment", "") +
    link("#guide/financial-foundation", "Open free foundations worksheet") +
    '</div><p class="small-note">The Financial Foundation quiz opens separately. Your snapshot figures are not sent to it.</p></section><p class="notice">Educational arithmetic only, not a financial health score or individualized financial, investment, insurance, legal or tax advice. Accessible-cash coverage uses only entered essential commitments; it does not determine how much anyone should save.</p></section>'
  );
}
function snapshotMetric(title, amount, note, kind = "") {
  return (
    '<article class="snapshot-metric ' +
    kind +
    '"><p>' +
    e(title) +
    "</p><strong>" +
    e(amount) +
    "</strong><span>" +
    e(note) +
    "</span></article>"
  );
}
function snapshotBar(label, total, max, kind) {
  return (
    '<div class="snapshot-bar-row"><div><strong>' +
    e(label) +
    "</strong><span>" +
    e(snapshotMoney(total)) +
    '</span></div><div class="snapshot-bar" role="img" aria-label="' +
    e(label + " " + snapshotMoney(total)) +
    '"><span class="' +
    kind +
    '" style="width:' +
    Math.min(100, Math.max(0, max > 0 ? (total / max) * 100 : 0)) +
    '%"></span></div></div>'
  );
}
function renderSnapshotResults(r) {
  const a = r.a,
    p = r.p,
    max = Math.max(a.income, a.outflow, 1),
    hasActual = a.given > 0;
  const remaining = a.incomeGiven ? a.remaining : null;
  const note = a.complete
    ? "All " + SNAPSHOT_ROWS.length + " categories entered."
    : "Entered " +
      a.given +
      " of " +
      SNAPSHOT_ROWS.length +
      " actual categories. Totals are provisional.";
  const metricList =
    snapshotMetric(
      "Actual income",
      a.incomeGiven ? snapshotMoney(a.income) : "—",
      "Entered take-home and other income",
    ) +
    snapshotMetric(
      "Actual outflows",
      hasActual ? snapshotMoney(a.outflow) : "—",
      "Spending, debt payments and savings transfers",
    ) +
    snapshotMetric(
      "Difference",
      remaining === null ? "—" : snapshotMoney(remaining),
      remaining === null
        ? "Enter actual income to calculate"
        : remaining < 0
          ? "Outflows exceed income"
          : remaining === 0
            ? "Entered amounts balance"
            : "Income less entered outflows",
      remaining !== null && remaining < 0 ? "gap" : "",
    ) +
    snapshotMetric(
      "Money set aside",
      r.actual.saving === null ? "—" : snapshotMoney(a.future),
      "After-paycheck savings and investing transfers",
    ) +
    snapshotMetric(
      "Accessible cash coverage",
      r.coverage === null ? "—" : r.coverage.toFixed(1) + " months",
      r.coverage === null
        ? "Enter accessible cash and all essential commitments; commitments must be greater than zero."
        : "Accessible cash ÷ entered essential monthly commitments",
    ) +
    snapshotMetric(
      "Planned difference",
      p.incomeGiven ? snapshotMoney(p.remaining) : "—",
      p.given
        ? "Based on " + p.given + " planned entries"
        : "Add planned amounts to compare",
    );
  return (
    '<div class="snapshot-result-head"><div><h2 class="section-title" style="font-size:32px">Your monthly picture</h2><p class="small-note">' +
    e(note) +
    '</p></div><span class="snapshot-state">' +
    (a.complete ? "All categories entered" : "Inputs incomplete") +
    '</span></div><div class="snapshot-metric-grid">' +
    metricList +
    '</div><div class="snapshot-bars">' +
    snapshotBar("Income received", a.income, max, "income") +
    snapshotBar("Total outflows", a.outflow, max, "spending") +
    '</div><p class="small-note">' +
    (a.given
      ? "Minimum debt and essentials: " +
        e(snapshotMoney(a.essential)) +
        " · Flexible and extra debt: " +
        e(snapshotMoney(a.flex))
      : "Add actual amounts to see your monthly picture.") +
    (r.extra.payroll !== null
      ? " · Payroll retirement contribution reported separately: " +
        e(snapshotMoney(r.extra.payroll))
      : "") +
    "</p>"
  );
}
function snapshotCSV(values, { blank = false } = {}) {
  const r = calculateSnapshot(
    blank ? { month: values.month, plan: {}, actual: {}, extra: {} } : values,
  );
  const f = (n) => (n === null || n === undefined ? "" : Number(n).toFixed(2));
  const lines = [
    ["1 Small Seed | Financial Snapshot", "Month", r.month],
    ["USD monthly amounts; blank means not recorded"],
    ["Category", "Planned", "Actual", "Actual minus planned"],
  ];
  for (const row of SNAPSHOT_ROWS)
    lines.push([
      row.label,
      f(r.plan[row.id]),
      f(r.actual[row.id]),
      r.plan[row.id] === null || r.actual[row.id] === null
        ? ""
        : f(r.actual[row.id] - r.plan[row.id]),
    ]);
  lines.push(
    [],
    ["Summary", "Planned", "Actual"],
    [
      "Income",
      r.p.incomeGiven ? f(r.p.income) : "",
      r.a.incomeGiven ? f(r.a.income) : "",
    ],
    [
      "Outflows",
      r.p.given ? f(r.p.outflow) : "",
      r.a.given ? f(r.a.outflow) : "",
    ],
    [
      "Income less outflows",
      r.p.incomeGiven ? f(r.p.remaining) : "",
      r.a.incomeGiven ? f(r.a.remaining) : "",
    ],
    [
      "Essential commitments",
      r.p.given ? f(r.p.essential) : "",
      r.a.given ? f(r.a.essential) : "",
    ],
    ["Savings transfers", f(r.plan.saving), f(r.actual.saving)],
    [
      "Accessible cash coverage (months)",
      "",
      r.coverage === null ? "" : r.coverage.toFixed(2),
    ],
    [
      "Actual categories provided",
      "",
      r.a.given + " of " + SNAPSHOT_ROWS.length,
    ],
    [],
    ["Optional context", "Entered value"],
  );
  for (const row of SNAPSHOT_EXTRAS)
    lines.push([row.label, f(r.extra[row.id])]);
  lines.push(
    [],
    [
      "Totals reflect entered numbers only. Fill missing categories and avoid double counting.",
    ],
    [
      "Educational arithmetic only; not individualized advice. Keep this file private.",
    ],
  );
  return (
    "\uFEFF" +
    lines
      .map((row) =>
        row
          .map((v) => '"' + String(v ?? "").replace(/"/g, '""') + '"')
          .join(","),
      )
      .join("\r\n")
  );
}
// Parse CSV locally, including spreadsheet quoting, CRLF, BOM and embedded commas.
function snapshotCSVRows(source) {
  const text = String(source).replace(/^\uFEFF/, "");
  if (text.length > 1000000) throw new Error("Choose a CSV smaller than 1 MB.");
  const rows = [];
  let row = [],
    field = "",
    state = "start";
  const finishField = () => {
    row.push(field);
    field = "";
    state = "start";
  };
  const finishRow = () => {
    finishField();
    rows.push(row);
    row = [];
  };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (state === "quoted") {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else state = "closed";
      } else field += c;
      continue;
    }
    if (c === ",") {
      finishField();
      continue;
    }
    if (c === "\r" || c === "\n") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      finishRow();
      continue;
    }
    if (state === "closed")
      throw new Error(
        "The CSV has invalid quoting. Save it again as CSV UTF-8.",
      );
    if (c === '"') {
      if (state !== "start")
        throw new Error(
          "The CSV has invalid quoting. Save it again as CSV UTF-8.",
        );
      state = "quoted";
      continue;
    }
    field += c;
    state = "plain";
  }
  if (state === "quoted")
    throw new Error("The CSV contains an unfinished quoted field.");
  if (row.length || field || state !== "start") finishRow();
  return rows;
}
function importSnapshotCSV(source) {
  const rows = snapshotCSVRows(source),
    v = { month: "", plan: {}, actual: {}, extra: {}, warning: "" };
  const header = rows[0] || [];
  if (
    header[0]?.trim() !== "1 Small Seed | Financial Snapshot" ||
    header[1]?.trim() !== "Month"
  )
    throw new Error(
      "Choose a CSV exported from the 1 Small Seed Financial Snapshot.",
    );
  const month = (header[2] || "").trim();
  const monthNames = [
    "jan",
    "feb",
    "mar",
    "apr",
    "may",
    "jun",
    "jul",
    "aug",
    "sep",
    "oct",
    "nov",
    "dec",
  ];
  let match = month.match(/^(\d{4})-(0[1-9]|1[0-2])(?:-\d{1,2})?$/);
  if (match) v.month = match[1] + "-" + match[2];
  else if (
    (match = month.match(/^(\d{1,2})\/\d{1,2}\/(\d{4})$/)) &&
    +match[1] >= 1 &&
    +match[1] <= 12
  )
    v.month = match[2] + "-" + match[1].padStart(2, "0");
  else if (
    (match = month.match(/^([a-zA-Z]{3})[- ](\d{2}|\d{4})$/)) &&
    monthNames.includes(match[1].toLowerCase())
  )
    v.month =
      (match[2].length === 2 ? "20" + match[2] : match[2]) +
      "-" +
      String(monthNames.indexOf(match[1].toLowerCase()) + 1).padStart(2, "0");
  else if (month)
    v.warning =
      "The month format was not recognized; check the selected month.";
  const table = rows.findIndex(
    (r) =>
      r[0]?.trim() === "Category" &&
      r[1]?.trim() === "Planned" &&
      r[2]?.trim() === "Actual",
  );
  if (table < 0)
    throw new Error(
      "Keep the original Category, Planned and Actual column headings.",
    );
  const amount = (raw, label) => {
    const t = String(raw ?? "").trim();
    if (!t) return null;
    if (!/^\$?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(t))
      throw new Error(
        "Check " +
          label +
          ": enter a nonnegative dollar amount with up to two decimal places, or leave it blank.",
      );
    const n = Number(t.replace(/[$,]/g, ""));
    if (n > 1e9)
      throw new Error("Check " + label + ": the maximum is $1 billion.");
    return n;
  };
  const found = new Set();
  let i = table + 1;
  for (; i < rows.length; i++) {
    const r = rows[i],
      label = r[0]?.trim();
    if (!label || label === "Summary" || label === "Optional context") break;
    const item = SNAPSHOT_ROWS.find((x) => x.label === label);
    if (!item || found.has(item.id))
      throw new Error("Keep each original category label exactly once.");
    found.add(item.id);
    v.plan[item.id] = amount(r[1], label + " planned");
    v.actual[item.id] = amount(r[2], label + " actual");
  }
  if (found.size !== SNAPSHOT_ROWS.length)
    throw new Error(
      "Keep all eleven category rows, even if their amounts are blank.",
    );
  const extraIndex = rows.findIndex(
    (r) =>
      r[0]?.trim() === "Optional context" && r[1]?.trim() === "Entered value",
  );
  if (extraIndex >= 0) {
    const seen = new Set();
    for (let j = extraIndex + 1; j < rows.length; j++) {
      const r = rows[j],
        label = r[0]?.trim();
      if (!label) break;
      const item = SNAPSHOT_EXTRAS.find((x) => x.label === label);
      if (!item || seen.has(item.id))
        throw new Error("Keep the original optional context labels.");
      seen.add(item.id);
      v.extra[item.id] = amount(r[1], label);
    }
  }
  // Previously exported summary and variance cells are deliberately ignored.
  return v;
}
function bindFinancialSnapshot(root) {
  const els = Array.from(root.querySelectorAll("input[data-side]"));
  const month = document.querySelector("#snapshot-month"),
    result = document.querySelector("#snapshot-results"),
    errors = document.querySelector("#snapshot-errors");
  const read = () => {
    const out = { month: month.value, plan: {}, actual: {}, extra: {} };
    for (const el of els)
      out[el.dataset.side][el.dataset.key] = el.checkValidity() ? el.value : "";
    return out;
  };
  const update = () => {
    const invalid = els.filter((el) => el.value !== "" && !el.checkValidity());
    errors.textContent = invalid.length
      ? "Correct or clear amounts outside the accepted range (0 to $1 billion, up to two decimals). Invalid entries are excluded."
      : "";
    for (const el of els)
      el.setAttribute("aria-invalid", invalid.includes(el) ? "true" : "false");
    const r = calculateSnapshot(read());
    result.innerHTML = renderSnapshotResults(r);
    for (const row of SNAPSHOT_ROWS) {
      const p = r.plan[row.id],
        a = r.actual[row.id],
        cell = document.querySelector("#variance-" + row.id);
      cell.textContent =
        p === null || a === null
          ? "—"
          : (a - p > 0 ? "+" : "") + snapshotMoney(a - p);
    }
  };
  els.forEach((el) => el.addEventListener("input", update));
  month.addEventListener("input", update);
  const m = {
    takehome: 6500,
    otherIncome: 300,
    housing: 2100,
    food: 650,
    transport: 400,
    care: 350,
    otherEssential: 250,
    debtMinimum: 350,
    lifestyle: 600,
    extraDebt: 100,
    saving: 900,
  };
  const p = {
    takehome: 6500,
    otherIncome: 200,
    housing: 2100,
    food: 600,
    transport: 400,
    care: 300,
    otherEssential: 250,
    debtMinimum: 350,
    lifestyle: 450,
    extraDebt: 100,
    saving: 900,
  };
  document.querySelector("#snapshot-example").onclick = () => {
    for (const el of els) {
      const data =
        el.dataset.side === "actual"
          ? m
          : el.dataset.side === "plan"
            ? p
            : { cash: 16000, debt: 12500, payroll: 500 };
      el.value = data[el.dataset.key] ?? "";
    }
    update();
    errors.textContent =
      "Example amounts loaded. Replace them with your own estimates or clear them.";
  };
  document.querySelector("#snapshot-reset").onclick = () => {
    for (const el of els) el.value = "";
    update();
    errors.textContent = "Amounts cleared.";
  };
  const save = (blank) => {
    if (!blank && els.some((el) => el.value !== "" && !el.checkValidity())) {
      errors.textContent =
        "Correct or clear invalid amounts before downloading.";
      return;
    }
    const v = read(),
      r = calculateSnapshot(v),
      blob = new Blob([snapshotCSV(v, { blank })], {
        type: "text/csv;charset=utf-8",
      }),
      url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.download =
      "1SS-" +
      (blank
        ? "Blank-Tracker"
        : (r.month || "Monthly") + "-Financial-Snapshot") +
      ".csv";
    a.href = url;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (blank)
      document.querySelector("#snapshot-file-status").textContent =
        "Blank tracker download requested.";
    else errors.textContent = "Your CSV download was requested.";
  };
  document.querySelector("#snapshot-save").onclick = () => save(false);
  document.querySelector("#snapshot-blank").onclick = () => save(true);
  const fileInput = document.querySelector("#snapshot-file"),
    fileStatus = document.querySelector("#snapshot-file-status");
  document.querySelector("#snapshot-load").onclick = () => fileInput.click();
  fileInput.onchange = async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      if (file.size > 1000000)
        throw new Error("Choose a CSV file smaller than 1 MB.");
      const loaded = importSnapshotCSV(await file.text());
      if (!fileInput.isConnected) return;
      for (const el of els)
        el.value = loaded[el.dataset.side][el.dataset.key] ?? "";
      if (loaded.month) month.value = loaded.month;
      update();
      fileStatus.textContent =
        "Tracker loaded. Totals recalculated from your entries. " +
        loaded.warning;
    } catch (err) {
      if (fileInput.isConnected)
        fileStatus.textContent =
          (err instanceof Error ? err.message : "Unable to read this file.") +
          " Existing entries were not changed.";
    } finally {
      fileInput.value = "";
    }
  };
  document.querySelector("#snapshot-print").onclick = () => window.print();
  update();
}

/* BLOOM by 1 Small Seed — private, educational planning. */
const BLOOM = [
  {
    id: "Build",
    title: "Build",
    color: "#315D43",
    desc: "Build your financial foundation.",
    detail: "Income, essentials, housing, debt commitments and cash flow.",
    href: "#financial-snapshot",
  },
  {
    id: "Live",
    title: "Live",
    color: "#A17C43",
    desc: "Enjoy life, travel and create memories.",
    detail:
      "Experiences, travel, hobbies, time with family and meaningful spending.",
    href: "#experiences",
  },
  {
    id: "Overcome",
    title: "Overcome",
    color: "#426B91",
    desc: "Protect yourself against life's uncertainties.",
    detail:
      "Emergency reserves, protection, healthcare, caregiving and resilience.",
    href: "#guide/protection-legacy",
  },
  {
    id: "Opportunity",
    title: "Opportunity",
    color: "#36734C",
    desc: "Grow your income, investments and potential.",
    detail: "Careers, entrepreneurship, education, investing and retirement.",
    href: "#opportunities",
  },
  {
    id: "Make a Difference",
    title: "Make a Difference",
    color: "#806297",
    desc: "Give back and create a lasting legacy.",
    detail:
      "Family support, generosity, philanthropy and intergenerational wealth.",
    href: "#guide/protection-legacy",
  },
];
const BLOOM_CATS = [
  ["Take-home pay", "Income"],
  ["Other net income", "Income"],
  ["Housing and utilities", "Build"],
  ["Groceries and household", "Build"],
  ["Transportation", "Build"],
  ["Essential health and care", "Build"],
  ["Minimum debt payments", "Build"],
  ["Dining and lifestyle", "Live"],
  ["Travel and experiences", "Live"],
  ["Insurance not withheld", "Overcome"],
  ["Emergency savings", "Overcome"],
  ["Extra debt repayment", "Overcome"],
  ["Investing and retirement transfers", "Opportunity"],
  ["Education and business development", "Opportunity"],
  ["Family support and gifts", "Make a Difference"],
  ["Charitable giving", "Make a Difference"],
];
const BLOOM_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const BLOOM_HEADER = ["Month", "Category", "Bucket", "Planned", "Actual"];
const BLOOM_ASSESS = {
  "financial-foundation": "Build",
  "income-resilience": "Overcome / Opportunity",
  "opportunity-navigator": "Opportunity",
  "retirement-readiness": "Live / Overcome / Opportunity",
  "business-ownership": "Opportunity",
  "protection-legacy": "Overcome / Make a Difference",
};
const BLOOM_TOPICS = {
  "income-ownership": "Build / Opportunity",
  career: "Opportunity",
  investing: "Opportunity",
  business: "Opportunity",
  family: "Live / Overcome / Make a Difference",
  macro: "Build",
  technology: "Opportunity",
  tax: "Build / Opportunity",
};
function bloomPillars() {
  return (
    '<div class="bloom-pillars">' +
    BLOOM.map(
      (b, i) =>
        '<article class="bloom-pillar" style="--pillar:' +
        b.color +
        '"><span class="bloom-letter">' +
        ["B", "L", "O", "O", "M"][i] +
        "</span><h3>" +
        e(b.title) +
        "</h3><p>" +
        e(b.desc) +
        '</p><p class="small-note">' +
        e(b.detail) +
        '</p><a class="link" href="' +
        b.href +
        '">Explore ' +
        e(b.title) +
        "</a></article>",
    ).join("") +
    "</div>"
  );
}
function bloomIntro() {
  return (
    '<section class="wrap bloom-intro"><p class="eyebrow">BLOOM by 1 Small Seed</p><h2 class="section-title">Five ways to make your money meaningful.</h2><p class="lead">Your priorities change throughout your life. All five pillars can coexist; they are not a ranking or a rigid path.</p>' +
    bloomPillars() +
    '<div class="actions">' +
    link("#financial-snapshot", "Plan your five money buckets", "") +
    link("#assessments", "Find your starting point") +
    "</div></section>"
  );
}
function bloomPage() {
  return page(
    "The BLOOM Framework",
    "Five ways to make your money meaningful.",
    bloomPillars() +
      '<p class="notice">Educational framework, not individualized advice or prescribed allocation percentages. BLOOM is a proposed name pending trademark clearance.</p><div class="actions">' +
      link("#financial-snapshot", "Open the BLOOM tracker", "") +
      link("#assessments", "Explore assessments") +
      "</div>",
  );
}
function experiences() {
  return page(
    "Live: travel and experiences",
    "Make room for the life you want while understanding the money behind it.",
    '<div class="grid">' +
      [
        [
          "Plan an experience",
          "Set a travel or experience goal, estimate the full cost and compare it with your other priorities.",
        ],
        [
          "Understand the business",
          "Explore how travel, hospitality and loyalty programs work.",
        ],
        [
          "Create memories",
          "Consider what meaningful experiences cost in time and money, including family commitments.",
        ],
      ]
        .map(
          (x) =>
            '<article class="card"><h3>' +
            x[0] +
            "</h3><p>" +
            x[1] +
            "</p></article>",
        )
        .join("") +
      '</div><p class="notice">Educational content only. Travel partnerships and curated experiences are research concepts, not currently available for booking.</p>' +
      link("#financial-snapshot", "Plan your experience budget", ""),
  );
}
function resourceSignupCTA(kind) {
  const isPlanner = kind === "planner",
    title = isPlanner
      ? "FREE BLOOM Financial Planner"
      : "FREE Financial Foundation Guide",
    href = isPlanner ? "planner-signup.html" : "assessment-signup.html",
    desc = isPlanner
      ? "Prefer an email reminder with the free planner? Join The Weekly Seed. Your entries stay here."
      : "Receive the free general foundation guide and The Weekly Seed. Signing up is optional.";
  return (
    '<section class="weekly-callout"><div><h2>' +
    title +
    "</h2><p>" +
    desc +
    '</p></div><a class="btn" href="' +
    href +
    '" target="_blank" rel="noopener noreferrer">' +
    (isPlanner ? "Get the planner by email" : "Get the free guide by email") +
    "</a></section>"
  );
}
function newsletterCTA() {
  return (
    '<section class="weekly-callout"><div><h2>The Weekly Seed</h2><p>Weekly insights on money, markets, careers and business opportunities. Your financial entries stay private.</p></div>' +
    link("#newsletter", "Join The Weekly Seed", "") +
    "</section>"
  );
}
function newsletterPage() {
  return page(
    "The Weekly Seed",
    "Understand how the world makes money. Make better decisions with yours.",
    '<section class="editorial-panel"><h2>Join our weekly newsletter</h2><p>Optional email subscription through Kit. This is separate from all financial tools and assessments. Confirm your subscription in your inbox; unsubscribe at any time.</p><iframe title="The Weekly Seed email signup through Kit" class="kit-frame" referrerpolicy="no-referrer" src="/newsletter.html?embed=1"></iframe><p class="small-note">If the embedded signup does not work, <a href="newsletter.html" target="_blank" rel="noopener noreferrer">open the standalone signup page</a>. A signup is not complete until Kit confirms it. No financial data is shared with Kit.</p></section>',
  );
}
function bloomEmpty() {
  return BLOOM_MONTHS.flatMap((m) =>
    BLOOM_CATS.map(([c, b]) => ({
      month: m,
      category: c,
      bucket: b,
      planned: null,
      actual: null,
    })),
  );
}
function bloomAmount(v) {
  if (v === null || v === undefined || String(v).trim() === "") return null;
  let t = String(v).trim();
  if (!/^\$?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(t))
    throw Error("Enter a nonnegative amount with up to two decimals.");
  const n = Number(t.replace(/[$,]/g, ""));
  if (n > 1e9) throw Error("Amount exceeds $1 billion.");
  return n;
}
function bloomTotals(rows, side) {
  let a = {
    income: 0,
    outflow: 0,
    remaining: null,
    buckets: Object.fromEntries(BLOOM.map((b) => [b.id, 0])),
    given: 0,
    incomeGiven: false,
  };
  for (const r of rows) {
    const n = r[side];
    if (n === null || n === undefined) continue;
    a.given++;
    if (r.bucket === "Income") {
      a.income += Math.round(n * 100);
      a.incomeGiven = true;
    } else {
      a.buckets[r.bucket] += Math.round(n * 100);
      a.outflow += Math.round(n * 100);
    }
  }
  for (const b of BLOOM) a.buckets[b.id] /= 100;
  a.income /= 100;
  a.outflow /= 100;
  a.remaining = a.incomeGiven
    ? Math.round((a.income - a.outflow) * 100) / 100
    : null;
  return a;
}
function bloomCSV(rows) {
  return (
    "\uFEFF" +
    [
      BLOOM_HEADER,
      ...rows.map((r) => [
        r.month,
        r.category,
        r.bucket,
        r.planned ?? "",
        r.actual ?? "",
      ]),
    ]
      .map((r) =>
        r.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(","),
      )
      .join("\r\n")
  );
}
function bloomParse(source) {
  const rows = snapshotCSVRows(source);
  if (BLOOM_HEADER.some((v, i) => rows[0]?.[i] !== v))
    throw Error(
      "Use the BLOOM Inputs sheet exported as CSV, or the annual tracker CSV.",
    );
  const template = bloomEmpty(),
    lookup = new Map(template.map((r) => [r.month + "|" + r.category, r])),
    seen = new Set();
  for (const r of rows.slice(1)) {
    if (r.every((x) => !x.trim())) continue;
    const key = r[0] + "|" + r[1],
      row = lookup.get(key);
    if (!row || seen.has(key))
      throw Error("Keep every original month/category row exactly once.");
    if (
      row.bucket === "Income"
        ? r[2] !== "Income"
        : !BLOOM.some((b) => b.id === r[2])
    )
      throw Error("Invalid bucket on " + r[1]);
    seen.add(key);
    row.bucket = r[2];
    row.planned = bloomAmount(r[3]);
    row.actual = bloomAmount(r[4]);
  }
  if (seen.size !== template.length)
    throw Error("Keep all 12 months and category rows.");
  return template;
}
function bloomPageTracker() {
  return (
    '<section class="wrap snapshot"><p class="eyebrow">BLOOM by 1 Small Seed</p><h1 class="section-title">Your Financial Snapshot</h1><p class="lead">Give every dollar a purpose. Track planned and actual amounts across your five money buckets, month by month.</p><p class="notice">Save the annual CSV before refreshing or leaving this page. No prescribed percentages, account or email required. Enter take-home income; do not count payroll deductions, transfers between accounts or debt payments twice.</p><div class="snapshot-file-panel"><h2>Keep your plan</h2><p class="small-note">Download the Excel planner with live formulas. Edit the Inputs sheet and save that sheet as CSV UTF-8 to load here. Or save and reload your web tracker as annual CSV. Goals and target percentages are separate session-only fields.</p><div class="actions"><a href="/1SS_BLOOM_2027_Planner.xlsx" download class="btn">Download Excel planner</a><button id="bloom-save" class="btn secondary">Download annual CSV</button><button id="bloom-load" class="btn secondary">Load annual CSV</button><input id="bloom-file" type="file" accept=".csv,text/csv" hidden>' +
    link("#legacy-snapshot", "Open previous monthly CSV tracker") +
    '</div><p id="bloom-file-status" role="status" class="status-line"></p></div><div class="snapshot-toolbar"><div class="month-control"><label for="bloom-month">Month (2027)</label><select id="bloom-month">' +
    BLOOM_MONTHS.map((m) => "<option>" + m + "</option>").join("") +
    '</select></div><div class="actions"><button id="bloom-example" class="btn secondary">Try example</button><button id="bloom-clear" class="btn secondary">Clear annual entries</button></div></div><div id="bloom-dashboard" aria-live="polite"></div><section class="snapshot-panel"><h2>Monthly spending tracker</h2><p class="small-note">Choose the bucket that fits your circumstances. Blank means not entered; zero means none. All totals are based on entered amounts only.</p><div class="tracker-scroll"><table class="bloom-table"><thead><tr><th>Category</th><th>Bucket</th><th>Planned ($)</th><th>Actual ($)</th></tr></thead><tbody id="bloom-inputs"></tbody></table></div></section><section class="snapshot-panel"><h2>Annual summary</h2><div id="bloom-year"></div></section><section class="snapshot-panel"><h2>Savings goal</h2><p class="small-note">Enter a target and current savings for one goal. These are balances and are not added to your spending totals.</p><div class="snapshot-extra-grid"><label>Goal target ($)<input id="bloom-goal" type="number" min="0" max="1000000000" step="0.01"></label><label>Saved so far ($)<input id="bloom-saved" type="number" min="0" max="1000000000" step="0.01"></label></div><p id="bloom-goal-result" role="status"></p></section>' +
    resourceSignupCTA("planner") +
    '<p class="notice">Educational arithmetic only. No financial health score or individualized advice. For accessible cash coverage, payroll contribution context and old CSV files, use the previous monthly tracker.</p></section>'
  );
}
function bindBloomTracker() {
  let rows = bloomEmpty(),
    month = "Jan",
    targets = {};
  const el = (id) => document.getElementById(id);
  const money = (v) => (v === null ? "—" : snapshotMoney(v));
  const draw = () => {
    let monthRows = rows.filter((r) => r.month === month),
      a = bloomTotals(monthRows, "actual"),
      p = bloomTotals(monthRows, "planned"),
      yr = bloomTotals(rows, "actual"),
      yp = bloomTotals(rows, "planned");
    el("bloom-dashboard").innerHTML =
      '<div class="snapshot-metric-grid">' +
      snapshotMetric(
        "Actual income",
        a.incomeGiven ? money(a.income) : "—",
        "Entered amounts",
      ) +
      snapshotMetric(
        "Actual allocations",
        a.given ? money(a.outflow) : "—",
        "Five buckets",
      ) +
      snapshotMetric(
        "Unallocated cash / shortfall",
        money(a.remaining),
        "Income less allocations",
      ) +
      '</div><div class="snapshot-panel"><h2>Where your money goes</h2><p class="small-note">' +
      a.given +
      " of " +
      monthRows.length +
      " actual entries. Blank entries are not assumed to be zero. Optional targets are your own, not recommendations.</p>" +
      BLOOM.map((b) => {
        let pct =
          a.incomeGiven && a.income > 0
            ? (a.buckets[b.id] / a.income) * 100
            : null;
        return (
          '<div class="bloom-allocation"><div><strong>' +
          e(b.title) +
          '</strong><p class="small-note">Plan ' +
          money(p.buckets[b.id]) +
          " · Actual " +
          money(a.buckets[b.id]) +
          (pct === null ? "" : " · " + pct.toFixed(1) + "% of entered income") +
          '</p><div class="snapshot-bar"><span style="width:' +
          Math.min(100, Math.max(0, pct ?? 0)) +
          "%;background:" +
          b.color +
          '"></span></div></div><label>Target %<input type="number" min="0" max="100" step="0.1" data-target="' +
          e(b.id) +
          '" value="' +
          e(targets[b.id] ?? "") +
          '"></label></div>'
        );
      }).join("") +
      '<p id="bloom-target-total" class="small-note"></p></div>';
    const targetTotal = () => {
      let sum = Object.values(targets).reduce((s, v) => s + Number(v || 0), 0);
      el("bloom-target-total").textContent =
        "Entered targets total " +
        sum.toFixed(1) +
        "%. " +
        (sum > 100
          ? "Targets exceed 100%."
          : "Remaining percentage is unassigned.");
    };
    targetTotal();
    el("bloom-dashboard")
      .querySelectorAll("[data-target]")
      .forEach(
        (x) =>
          (x.oninput = () => {
            if (x.checkValidity()) {
              targets[x.dataset.target] = x.value;
              targetTotal();
            }
          }),
      );
    el("bloom-year").innerHTML =
      "<p>Entered actual rows: " +
      yr.given +
      " of " +
      rows.length +
      '. Totals are provisional until complete.</p><div class="tracker-scroll"><table class="bloom-table"><thead><tr><th>Month</th><th>Plan income</th><th>Actual income</th><th>Actual allocations</th><th>Actual difference</th></tr></thead><tbody>' +
      BLOOM_MONTHS.map((m) => {
        const subset = rows.filter((r) => r.month === m),
          p = bloomTotals(subset, "planned"),
          a = bloomTotals(subset, "actual");
        return (
          "<tr><td>" +
          m +
          "</td><td>" +
          money(p.incomeGiven ? p.income : null) +
          "</td><td>" +
          money(a.incomeGiven ? a.income : null) +
          "</td><td>" +
          money(a.given ? a.outflow : null) +
          "</td><td>" +
          money(a.remaining) +
          "</td></tr>"
        );
      }).join("") +
      "<tr><th>Year (entered)</th><td>" +
      money(yp.incomeGiven ? yp.income : null) +
      "</td><td>" +
      money(yr.incomeGiven ? yr.income : null) +
      "</td><td>" +
      money(yr.given ? yr.outflow : null) +
      "</td><td>" +
      money(yr.remaining) +
      "</td></tr></tbody></table></div><h3>Annual allocation by bucket</h3>" +
      BLOOM.map(
        (b) =>
          "<p>" +
          e(b.title) +
          ": planned " +
          money(yp.buckets[b.id]) +
          ", actual " +
          money(yr.buckets[b.id]) +
          "</p>",
      ).join("");
  };
  const renderRows = () => {
    el("bloom-inputs").innerHTML = rows
      .filter((r) => r.month === month)
      .map(
        (r, i) =>
          '<tr><th scope="row">' +
          e(r.category) +
          "</th><td>" +
          (r.bucket === "Income"
            ? "Income"
            : '<select data-i="' +
              i +
              '" data-k="bucket" aria-label="' +
              e(r.category) +
              ' bucket">' +
              BLOOM.map(
                (b) =>
                  "<option " +
                  (r.bucket === b.id ? "selected" : "") +
                  ">" +
                  e(b.id) +
                  "</option>",
              ).join("") +
              "</select>") +
          "</td>" +
          ["planned", "actual"]
            .map(
              (k) =>
                '<td><input type="number" min="0" max="1000000000" step="0.01" inputmode="decimal" aria-label="' +
                e(r.category) +
                " " +
                k +
                '" data-i="' +
                i +
                '" data-k="' +
                k +
                '" value="' +
                e(r[k] ?? "") +
                '"></td>',
            )
            .join("") +
          "</tr>",
      )
      .join("");
    el("bloom-inputs")
      .querySelectorAll("[data-i]")
      .forEach(
        (x) =>
          (x.onchange = () => {
            try {
              let row = rows.filter((r) => r.month === month)[
                  Number(x.dataset.i)
                ],
                k = x.dataset.k;
              if (k !== "bucket" && x.validity.badInput)
                throw Error("Enter a valid number.");
              row[k] = k === "bucket" ? x.value : bloomAmount(x.value);
              x.setCustomValidity("");
              draw();
            } catch (err) {
              x.setCustomValidity(err.message);
              x.reportValidity();
            }
          }),
      );
    draw();
  };
  el("bloom-month").onchange = () => {
    month = el("bloom-month").value;
    renderRows();
  };
  el("bloom-example").onclick = () => {
    const ex = [
      6500, 300, 2100, 650, 400, 350, 350, 450, 150, 250, 300, 100, 600, 0, 100,
      50,
    ];
    rows
      .filter((r) => r.month === month)
      .forEach((r, i) => {
        r.planned = ex[i];
        r.actual = ex[i];
      });
    renderRows();
  };
  el("bloom-clear").onclick = () => {
    if (window.confirm("Clear all 12 months? Save your CSV first if needed.")) {
      rows = bloomEmpty();
      renderRows();
    }
  };
  el("bloom-save").onclick = () => {
    const invalid = el("bloom-inputs").querySelector("input:invalid");
    if (invalid) {
      invalid.reportValidity();
      return;
    }
    downloadText("1SS-BLOOM-2027.csv", bloomCSV(rows));
  };
  el("bloom-load").onclick = () => el("bloom-file").click();
  el("bloom-file").onchange = async () => {
    let f = el("bloom-file").files[0];
    if (!f) return;
    try {
      if (f.size > 1000000) throw Error("CSV must be smaller than 1 MB.");
      const next = bloomParse(await f.text());
      if (!el("bloom-inputs")) return;
      rows = next;
      renderRows();
      el("bloom-file-status").textContent =
        "Annual tracker loaded. All totals recalculated.";
    } catch (err) {
      if (el("bloom-file-status"))
        el("bloom-file-status").textContent =
          err.message + " Existing entries unchanged.";
    } finally {
      if (el("bloom-file")) el("bloom-file").value = "";
    }
  };
  const goal = () => {
    try {
      let t = bloomAmount(el("bloom-goal").value),
        s = bloomAmount(el("bloom-saved").value);
      el("bloom-goal-result").textContent =
        t > 0 && s !== null
          ? money(Math.max(0, t - s)) +
            " remaining · " +
            ((100 * s) / t).toFixed(1) +
            "% of target"
          : "Enter a positive target and current savings.";
    } catch {
      el("bloom-goal-result").textContent = "Check the entered amounts.";
    }
  };
  el("bloom-goal").oninput = goal;
  el("bloom-saved").oninput = goal;
  renderRows();
}

const CONFIG = {
  schemaVersion: "1.0",
  status: "draft_educational_unvalidated",
  responseOptions: [
    {
      label: "Yes, I have considered this",
      value: 2,
    },
    {
      label: "Partly / still exploring",
      value: 1,
    },
    {
      label: "Not yet",
      value: 0,
    },
    {
      label: "Unsure / prefer not to answer",
      value: null,
    },
  ],
  assessments: [
    {
      id: "income-resilience",
      title: "Income Resilience",
      tag: "Income & stability",
      description:
        "Explore how prepared you are for an interruption in income and which questions are worth examining.",
      duration: "3\u20134 min",
      domains: [
        {
          name: "Income visibility",
          questions: [
            "I understand which sources support my household\u2019s essential expenses.",
            "I have considered how those sources could change if work or business conditions change.",
          ],
          next: "Make a simple inventory of income sources and essential expenses; consider which sources could change.",
        },
        {
          name: "Liquidity awareness",
          questions: [
            "I know approximately how long accessible resources could cover essential expenses.",
            "I understand which resources are accessible and which have restrictions or costs.",
          ],
          next: "Review access conditions and time horizons; use a hypothetical interruption scenario without assuming all assets are liquid.",
        },
        {
          name: "Financial commitments",
          questions: [
            "I understand the recurring obligations that would continue during an income interruption.",
            "I know which commitments could be adjusted and which would require a conversation with a provider.",
          ],
          next: "List fixed and flexible commitments and identify questions for providers or qualified professionals.",
        },
        {
          name: "Options and continuity",
          questions: [
            "I have identified people or resources that I could consult if my income changed.",
            "I have considered alternative work or income options that comply with my obligations.",
          ],
          next: "Record potential support and work options, including employment, contract and practical constraints.",
        },
      ],
    },
    {
      id: "opportunity-navigator",
      title: "Economic Opportunity Navigator",
      tag: "Opportunity & ownership",
      description:
        "Explore ways your experience could help solve problems people may pay to address.",
      duration: "5 min",
      kind: "navigator",
      questions: [
        {
          label: "What are you exploring?",
          options: [
            "Additional income alongside current work",
            "Independent consulting or freelancing",
            "Starting a business",
            "Exploring without a defined goal",
          ],
        },
        {
          label: "Which area best reflects your experience?",
          options: [
            "Technology, engineering or data",
            "Finance, accounting or operations",
            "Healthcare, education or professional services",
            "Sales, marketing or customer service",
            "Other / cross-functional",
          ],
        },
        {
          label: "Which type of problem are you most comfortable solving?",
          options: [
            "Diagnosing problems and advising",
            "Building or delivering a solution",
            "Teaching and explaining",
            "Organizing or improving operations",
            "Not sure yet",
          ],
        },
        {
          label: "How much time could you realistically devote each week?",
          options: [
            "Under 2 hours",
            "2\u20135 hours",
            "5\u201310 hours",
            "10+ hours",
            "Not sure",
          ],
        },
        {
          label: "Which delivery model interests you most?",
          options: [
            "One-to-one services",
            "A repeatable service or process",
            "Educational resources or workshops",
            "A product or software solution",
            "Not sure",
          ],
        },
        {
          label:
            "Have you spoken with potential customers about a specific problem?",
          options: [
            "No",
            "Informal conversations",
            "Several problem interviews",
            "People have paid for related work",
            "Not sure",
          ],
        },
        {
          label: "What is your primary constraint?",
          options: [
            "Time or caregiving",
            "Employment or contractual restrictions",
            "Limited capital",
            "Customer access",
            "Unclear direction",
            "Other / prefer not to say",
          ],
        },
        {
          label: "What is your preferred next step?",
          options: [
            "Explore possible problems",
            "Speak with potential buyers",
            "Test a small paid pilot",
            "Learn more before acting",
          ],
        },
      ],
    },
    {
      id: "retirement-readiness",
      title: "Retirement Readiness",
      tag: "Retirement & freedom",
      description:
        "Look beyond the account balance: income, spending, uncertainty and the life you are preparing for.",
      duration: "4 min",
      domains: [
        {
          name: "Lifestyle and spending",
          questions: [
            "I have considered what daily life in retirement could look like.",
            "I have estimated essential and discretionary expenses in broad categories.",
          ],
          next: "Create a rough retirement lifestyle and expense scenario, with room for changes over time.",
        },
        {
          name: "Income and access",
          questions: [
            "I understand the types and timing of potential retirement income sources.",
            "I know which assets may have access restrictions, taxes or other conditions.",
          ],
          next: "List income sources and access questions; verify plan-specific rules with qualified professionals.",
        },
        {
          name: "Health and uncertainty",
          questions: [
            "I have considered the impact of healthcare, caregiving or changing family needs.",
            "I have explored how inflation or a longer retirement could affect my assumptions.",
          ],
          next: "Identify uncertain expenses and test more than one hypothetical scenario.",
        },
        {
          name: "Transition and support",
          questions: [
            "I have considered nonfinancial aspects such as purpose, relationships and daily routine.",
            "I know whom I would consult to review the financial, tax and legal aspects of retirement.",
          ],
          next: "List activities, support networks and questions for relevant qualified professionals.",
        },
      ],
    },
    {
      id: "business-ownership",
      title: "Business Ownership Readiness",
      tag: "Business & entrepreneurship",
      description:
        "Examine whether you have investigated a customer problem, practical constraints and how a business might operate.",
      duration: "4 min",
      domains: [
        {
          name: "Customer evidence",
          questions: [
            "I can describe a specific customer and a problem they face.",
            "I have gathered evidence through buyer conversations or actual purchasing behavior.",
          ],
          next: "Interview potential buyers about current alternatives and prior spending; distinguish interest from payment.",
        },
        {
          name: "Offer and economics",
          questions: [
            "I can describe an offer and why a customer might choose it.",
            "I have considered delivery costs, time, pricing assumptions and how revenue might be collected.",
          ],
          next: "Write an illustrative unit-economics scenario and identify assumptions to test.",
        },
        {
          name: "Operational capacity",
          questions: [
            "I have considered the time, skills and resources needed to deliver reliably.",
            "I have identified potential employment, contractual, licensing or regulatory constraints.",
          ],
          next: "Map delivery effort and check restrictions before taking on commitments.",
        },
        {
          name: "Risk and validation",
          questions: [
            "I have defined a small experiment that could test demand before a major commitment.",
            "I have considered what outcome would make me pause, revise or stop.",
          ],
          next: "Define an inexpensive, reversible validation experiment and a clear stop condition.",
        },
      ],
    },
    {
      id: "protection-legacy",
      title: "Financial Protection & Legacy",
      tag: "Family & continuity",
      description:
        "Identify topics to discuss about responsibilities, continuity, documentation and intergenerational learning.",
      duration: "4 min",
      domains: [
        {
          name: "Responsibilities",
          questions: [
            "I have considered who depends on my income, care or business involvement.",
            "I know the major responsibilities that could need attention if circumstances changed.",
          ],
          next: "List responsibilities and who might need access to information in an unexpected event.",
        },
        {
          name: "Protection awareness",
          questions: [
            "I understand the general purpose and limitations of my existing protection arrangements.",
            "I know which questions I would ask an appropriately licensed professional about my circumstances.",
          ],
          next: "Review existing documents and identify questions about coverage, exclusions, costs and alternatives.",
        },
        {
          name: "Documentation and coordination",
          questions: [
            "I know where important household or business documents are safely kept.",
            "I have considered whether relevant designations and legal documents need professional review.",
          ],
          next: "Create a secure document inventory; arrange appropriate legal or tax review where needed.",
        },
        {
          name: "Continuity and teaching",
          questions: [
            "I have discussed relevant responsibilities and intentions with trusted people, where appropriate.",
            "I have considered what knowledge and values I want to pass to the next generation.",
          ],
          next: "Identify a suitable family or trusted-person conversation; avoid sharing sensitive documents through this site.",
        },
      ],
    },
  ],
};
const A = CONFIG.assessments;

const e = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const link = (url, text, variant = "secondary") =>
  '<a class="btn ' + variant + '" href="' + e(url) + '">' + e(text) + "</a>";
const guideById = (id) => GUIDES.find((g) => g.id === id);
const existing = {
  tag: "Financial education",
  title: "FREE Financial Foundation Assessment",
  description:
    "Our existing 10-question educational assessment helps you find a starting point for your financial questions.",
  href: "#financial-foundation",
  cta: "Take My Free Assessment",
};
const cards = (data) =>
  '<div class="grid">' +
  data
    .map(
      (d) =>
        '<article class="card">' +
        (d.tag ? '<span class="label">' + e(d.tag) + "</span>" : "") +
        "<h3>" +
        e(d.title) +
        "</h3><p>" +
        e(d.description) +
        '</p><a class="link" href="' +
        e(d.href || "#quiz/" + d.id) +
        '">' +
        e(d.cta || "Explore assessment · " + d.duration) +
        "</a></article>",
    )
    .join("") +
  "</div>";
const guideCards = (items) =>
  '<div class="grid resource-grid">' +
  items
    .map(
      (g) =>
        '<article class="card"><p class="label">' +
        e(g.tag) +
        "</p><h3>" +
        e(g.title) +
        "</h3><p>" +
        e(g.desc) +
        '</p><div class="actions">' +
        link("#guide/" + g.id, "Open worksheet") +
        "</div></article>",
    )
    .join("") +
  "</div>";
function page(title, desc, body) {
  return (
    '<section class="wrap"><h1 class="section-title">' +
    e(title) +
    '</h1><p class="lead">' +
    e(desc) +
    "</p>" +
    body +
    "</section>"
  );
}
function snapshotFeature() {
  return (
    '<section class="snapshot-feature"><h2>See where your money goes.</h2><p>Use the free Financial Snapshot and monthly spending tracker to compare planned and actual cash flow, then explore your broader financial questions. No account required.</p><div class="actions">' +
    link("#financial-snapshot", "Open the free tracker", "") +
    link("#assessments", "Explore the assessments") +
    "</div></section>"
  );
}
function home() {
  return (
    '<section class="wrap hero"><div><h1>Understand how the world makes money.<br>Make better decisions with yours.</h1><p>Money, business, careers, markets and economic opportunity, explained through research and real-world stories.</p><div class="actions">' +
    link("#financial-foundation", "Take My Free Assessment", "") +
    link("#insights", "Explore our insights") +
    '</div></div><aside class="hero-aside"><h2 style="font:500 30px Georgia;margin:0 0 15px">What are you working toward?</h2><a href="#quiz/income-resilience"><strong>Earn with greater resilience</strong><span>Understand income exposure and options.</span></a><a href="#opportunities"><strong>Build a new opportunity</strong><span>Explore ways to use your expertise.</span></a><a href="#quiz/retirement-readiness"><strong>Prepare for the life you want</strong><span>Explore retirement beyond the numbers.</span></a></aside></section>' +
    bloomIntro() +
    '<section class="section-white"><div class="wrap"><div class="section-heading"><div><h2 class="section-title">Understand the world around your money.</h2><p class="lead">Explore the people, businesses and economic forces shaping your choices.</p></div>' +
    link("#insights", "View all insights") +
    "</div>" +
    cards(
      [TOPICS[0], TOPICS[1], TOPICS[2], TOPICS[3], TOPICS[4], TOPICS[7]].map(
        (t) => ({
          tag: BLOOM_TOPICS[t.id],
          title: t.title,
          description: t.desc,
          href: "#insights/" + t.id,
          cta: "Explore topic",
        }),
      ),
    ) +
    '</div></section><section class="wrap"><div class="section-heading"><div><h2 class="section-title">Start with a question about your own life.</h2><p class="lead">Short educational reflections, without asking for account numbers or exact balances.</p></div>' +
    link("#assessments", "View all six assessments") +
    "</div>" +
    cards([existing, A[0], A[1]]) +
    '</section><section class="section-white"><div class="wrap"><div class="section-heading"><div><h2 class="section-title">Turn insight into action.</h2><p class="lead">Download practical worksheets to explore your questions privately, at your own pace.</p></div>' +
    link("#resources", "View all free tools") +
    "</div>" +
    snapshotFeature() +
    guideCards([GUIDES[0], GUIDES[2], GUIDES[3]]) +
    '</div></section><section class="band"><div class="wrap"><div><h2 class="section-title">Your expertise may have value beyond your current role.</h2><p>Explore potential customer problems, practical constraints and ways to test demand before a major commitment.</p></div>' +
    link("#opportunities", "Explore the Navigator", "") +
    '</div></section><section class="wrap"><div class="editorial-panel"><h2>Explore BLOOM by 1 Small Seed.</h2><p>Explore Build, Live, Overcome, Opportunity and Make a Difference. All five pillars contribute to your legacy.</p><div class="actions">' +
    link("#wealth-journey", "Explore the framework") +
    link("#interest/updates", "Ask about future resources") +
    "</div></div></section>"
  );
}
function assess() {
  return page(
    "Find your starting point",
    "Choose the question that matters most to you today. The five BLOOM reflections work without an account or email.",
    cards(
      [existing, ...A].map((a) => ({
        ...a,
        tag: BLOOM_ASSESS[a.id || "financial-foundation"],
      })),
    ) +
      resourceSignupCTA("assessment") +
      snapshotFeature() +
      '<p class="notice">New assessments are proposed educational reflection tools, not scientifically validated scores, diagnoses or recommendations. The FREE Financial Foundation Assessment opens the ten-question SOW POW quiz.</p><div class="result-next"><h2>Prefer to work offline?</h2><p>Download a free worksheet without taking an assessment.</p>' +
      link("#resources", "Explore free worksheets") +
      "</div>",
  );
}
function foundation() {
  return page(
    "FREE Financial Foundation Assessment",
    "Understand where you stand financially and discover what deserves your attention next.",
    '<section class="editorial-panel"><h2>Start with the free assessment</h2><p>Explore ten questions on your financial foundations. No email is required to access our free guide or planner. The assessment opens in a new tab.</p><div class="actions"><a class="btn" target="_blank" rel="noopener noreferrer" href="' +
      e("/sow-pow-quiz") +
      '">Take My Free Assessment</a>' +
      link("#guide/financial-foundation", "Open the free foundation guide") +
      "</div></section>" +
      resourceSignupCTA("assessment") +
      '<p class="notice">The SOW POW assessment has its own submission form. Newsletter signup is optional and separate from the quiz.</p>',
  );
}
function insights(id) {
  const active = TOPICS.find((t) => t.id === id);
  const tabs =
    '<nav class="topic-tabs" aria-label="Filter educational topics"><a href="#insights" ' +
    (!active ? 'aria-current="page"' : "") +
    ">All topics</a>" +
    TOPICS.map(
      (t) =>
        '<a href="#insights/' +
        e(t.id) +
        '" ' +
        (active?.id === t.id ? 'aria-current="page"' : "") +
        ">" +
        e(t.title) +
        "</a>",
    ).join("") +
    "</nav>";
  if (!active)
    return page(
      "Insights",
      "Understand how money works through the lens of business, economics, careers and markets.",
      tabs +
        cards(
          TOPICS.map((t) => ({
            tag: BLOOM_TOPICS[t.id],
            title: t.title,
            description: t.desc,
            href: "#insights/" + t.id,
            cta: "Explore topic",
          })),
        ) +
        '<div class="actions">' +
        link("/resources", "Browse published video library") +
        "</div>",
    );
  let g = guideById(active.guide);
  return page(
    active.title,
    active.desc,
    tabs +
      '<p class="label">' +
      e(BLOOM_TOPICS[active.id] || "Live") +
      '</p><article class="editorial-panel"><h2>' +
      e(active.question) +
      "</h2><p>" +
      e(active.summary) +
      '</p><div class="actions">' +
      link(active.next, "Explore a related assessment", "") +
      link("#guide/" + g.id, "Open related worksheet") +
      '</div></article><p class="small-note">Browse the existing 1 Small Seed video library for published conversations. This topic page is an educational starting point, not a list of independently verified new articles.</p>' +
      link("/resources", "Browse published videos"),
  );
}
function opportunities() {
  return page(
    "Economic Opportunity Navigator",
    "Explore ways to turn your experience into a testable economic opportunity without assuming you need to leave your current job.",
    cards([
      {
        title: "Understand your potential",
        description:
          "Reflect on your experience, available time and interests.",
        href: "#quiz/opportunity-navigator",
        cta: "Take the free assessment",
      },
      {
        title: "Research the market",
        description:
          "Define a customer, investigate existing alternatives and look for credible evidence of demand.",
        href: "#guide/opportunity-navigator",
        cta: "Open discovery canvas",
      },
      {
        title: "Test before committing",
        description:
          "Explore a small customer discovery experiment and define what you need to learn.",
        href: "#quiz/business-ownership",
        cta: "Explore business readiness",
      },
    ]) +
      '<section class="pilot-note"><p class="eyebrow">Proposed research pilot</p><h2>Researched Opportunity Map</h2><p>A future human-reviewed research brief could examine potential customers, demand evidence, competing alternatives, entry barriers and practical ways to test an opportunity.</p><ul><li>Customer problem statements and evidence sources</li><li>Prospective markets and competing alternatives</li><li>Time, contractual and operational constraints</li><li>Small tests and evidence that would change the hypothesis</li></ul><div class="actions">' +
      link("#interest/opportunity-navigator", "Express interest", "") +
      link("#guide/opportunity-navigator", "Try the free canvas") +
      '</div><p class="small-note">Proposed pilot only. No purchase, reservation or income outcome is promised. Use the contact page to express interest.</p></section>',
  );
}
function resources() {
  return page(
    "Tools & resources",
    "Practical worksheets, educational frameworks and video conversations to explore your own questions. The free tools require no account.",
    '<div class="section-heading"><div><h2 class="section-title">Free worksheets</h2><p class="lead">Open, print or download a template. Work through it offline.</p></div></div>' +
      snapshotFeature() +
      guideCards(GUIDES) +
      '<section class="editorial-panel"><h2>Explore the framework and published content</h2>' +
      cards([
        {
          title: "BLOOM Framework",
          description: "Five ways to make your money meaningful.",
          href: "#wealth-journey",
          cta: "Explore the journey",
        },
        {
          title: "Ideas worth understanding",
          description:
            "Browse the existing 1 Small Seed educational video library.",
          href: "/resources",
          cta: "Browse published videos",
        },
        {
          title: "Educational assessments",
          description: "Choose a starting point and save a private reflection.",
          href: "#assessments",
          cta: "View assessments",
        },
      ]) +
      '</section><section class="pilot-note"><h2>Help shape what comes next.</h2><p>We are exploring a limited set of more in-depth educational tools and human-reviewed research.</p>' +
      cards(
        PILOTS.map((p) => ({
          tag: "Proposed pilot",
          title: p[0],
          description: p[2],
          href: "#interest/" + p[3],
          cta: "Express interest",
        })),
      ) +
      '<p class="small-note">These are concepts for validation, not products available for sale.</p></section>',
  );
}
function guidePage(id) {
  const g = guideById(id);
  if (!g) return resources();
  return (
    '<section class="wrap quiz guide-page"><a class="small" href="#resources">All free tools</a><h1 class="section-title">' +
    e(g.title) +
    '</h1><p class="lead">' +
    e(g.desc) +
    '</p><div class="actions"><button class="btn" id="guide-download">Download worksheet (TXT)</button><button class="btn secondary" id="guide-print">Print worksheet</button>' +
    link(g.assessment, "Take related assessment") +
    (g.id === "financial-foundation" || g.id === "income-resilience"
      ? link("#financial-snapshot", "Open monthly spending tracker")
      : "") +
    '</div><p class="notice">Use the prompts offline. This site does not ask you to enter financial balances or sensitive personal information. Educational only; not individualized financial, tax, investment, legal or insurance advice.</p><div class="quizbox"><ol class="guide-list">' +
    g.sections
      .map(
        (sec) =>
          "<li><h3>" +
          e(sec[0]) +
          "</h3><p>" +
          e(sec[1]) +
          '</p><div class="write-line" aria-hidden="true"></div><div class="write-line" aria-hidden="true"></div></li>',
      )
      .join("") +
    "</ol></div></section>"
  );
}
function guideText(g) {
  return (
    "1 SMALL SEED\n" +
    g.title +
    "\n\n" +
    g.desc +
    "\n\n" +
    g.sections
      .map(
        (s, i) =>
          i +
          1 +
          ". " +
          s[0] +
          "\n" +
          s[1] +
          "\n\nNotes: __________________________________________\n\n",
      )
      .join("") +
    "Keep this worksheet private. Educational prompts only; not a validated assessment or individualized financial, investment, insurance, legal or tax advice.\nThis is your 1 Small Seed. Plant it. Grow it. Leave a legacy.\n"
  );
}
function downloadText(name, txt) {
  const blob = new Blob([txt], { type: "text/plain;charset=utf-8" }),
    url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function interest(id) {
  const pilot = PILOTS.find((p) => p[3] === id),
    subject = pilot ? pilot[0] : "Future 1 Small Seed educational resources";
  const message =
    "I am interested in learning more about " +
    subject +
    ". Please let me know if and when updates or a pilot are available.";
  return page(
    "Express interest",
    pilot
      ? "Share your interest in the proposed " + pilot[0] + "."
      : "Ask to learn about future educational resources and workshops.",
    '<div class="quizbox"><h2 class="section-title" style="font-size:30px">Tell us what interests you.</h2><p>Copy the note below and use the existing 1 Small Seed contact page if you choose. You can edit the note before sending.</p><div id="interest-message" class="interest-copy">' +
      e(message) +
      '</div><div class="actions"><button id="copy-interest" class="btn">Copy note</button>' +
      link(PILOT_CONTACT, "Open existing contact page") +
      '</div><p class="status-line" id="copy-status" role="status"></p><p class="notice">This interest page does not collect an email address, submit a request, subscribe you to updates, or reserve a place. Only the existing contact page can receive a message you explicitly send. No payment is required.</p></div><div class="actions">' +
      link("#resources", "Explore free resources") +
      "</div>",
  );
}
function services() {
  return page(
    "Licensed services",
    "Some questions may benefit from a conversation with an appropriately licensed professional. This is separate from our educational content and proposed commercial research tools.",
    cards([
      {
        tag: "Protection",
        title: "Family and personal protection",
        description:
          "Explore questions about existing coverage, responsibilities and alternatives.",
        href: "/licensed-services",
        cta: "View existing services page",
      },
      {
        tag: "Continuity",
        title: "Business continuity and legacy",
        description:
          "Discuss general concerns about continuity, succession and preparedness.",
        href: "/licensed-services",
        cta: "View existing services page",
      },
      {
        tag: "Retirement",
        title: "Retirement considerations",
        description:
          "Discuss questions about income protection and financial flexibility where authorized.",
        href: "/licensed-services",
        cta: "View existing services page",
      },
    ]) +
      '<p class="notice">Availability is subject to verified licensing and provider approvals. Assessment responses never automatically generate product or service recommendations.</p>' +
      link("/contact", "Visit existing contact page"),
  );
}
function about() {
  return page(
    "About 1 Small Seed",
    "Turn knowledge into opportunity, income into wealth, and wealth into the freedom to live life on your terms.",
    '<div class="quizbox"><h2>Evidence-led education</h2><p>We explore how money is earned, invested and allocated through business, economics, careers and technology. We aim to help financially curious adults think more clearly about the choices ahead of them.</p><h2>What we believe</h2><p>Questions before products. Evidence before claims. Opportunity without promises. Education and licensed services have distinct roles.</p><div class="actions">' +
      link("#insights", "Explore our insights") +
      link("#wealth-journey", "Our educational framework") +
      "</div></div>",
  );
}
export function mountBloom(root) {
  let state = null;
  let tracker;
  function start(id) {
    const a = A.find((x) => x.id === id);
    if (!a) {
      location.hash = "assessments";
      return;
    }
    state = {
      a,
      i: 0,
      answers: [],
      questions:
        a.kind === "navigator"
          ? a.questions
          : a.domains.flatMap((d, j) =>
              d.questions.map((label) => ({
                label,
                domain: j,
                options: CONFIG.responseOptions.map((o) => o.label),
              })),
            ),
    };
    renderQ();
  }
  function renderQ() {
    const { a, i, questions, answers } = state,
      q = questions[i];
    root.innerHTML =
      '<section class="wrap quiz"><a href="#assessments" class="small">All assessments</a><h1 class="section-title">' +
      e(a.title) +
      '</h1><p class="small">Question ' +
      (i + 1) +
      " of " +
      questions.length +
      '</p><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' +
      questions.length +
      '" aria-valuenow="' +
      (i + 1) +
      '"><div style="width:' +
      ((i + 1) / questions.length) * 100 +
      '%"></div></div><div class="quizbox"><fieldset><legend>' +
      e(q.label) +
      "</legend>" +
      q.options
        .map(
          (o, j) =>
            '<label class="choice"><input type="radio" name="answer" value="' +
            j +
            '" ' +
            (answers[i] === j ? "checked" : "") +
            "><span>" +
            e(o) +
            "</span></label>",
        )
        .join("") +
      '</fieldset><div class="quiz-controls"><button class="btn secondary" id="back" ' +
      (i === 0 ? "disabled" : "") +
      '>Back</button><button class="btn" id="next" ' +
      (answers[i] === undefined ? "disabled" : "") +
      ">" +
      (i === questions.length - 1 ? "See reflection" : "Continue") +
      '</button></div></div><p class="notice">Educational only. Your responses stay in this page and are cleared when you leave the assessment. Do not enter sensitive information.</p></section>';
    root.querySelectorAll("input").forEach((inp) =>
      inp.addEventListener("change", () => {
        state.answers[i] = Number(inp.value);
        root.querySelector("#next").disabled = false;
      }),
    );
    root.querySelector("#back").onclick = () => {
      if (state.i > 0) {
        state.i--;
        renderQ();
      }
    };
    root.querySelector("#next").onclick = () => {
      if (state.answers[state.i] === undefined) return;
      if (state.i === questions.length - 1) result();
      else {
        state.i++;
        renderQ();
      }
    };
    root.querySelector("legend").setAttribute("tabindex", "-1");
    root.querySelector("legend").focus({ preventScroll: true });
  }
  function result() {
    const { a, answers, questions } = state;
    let rows = [],
      lead =
        "Your responses provide a starting point for further reflection, not a professional evaluation or a financial score.";
    if (a.kind === "navigator") {
      const chosen = questions.map((q, i) => q.options[answers[i]]);
      const models = [
        "Problem-diagnosis conversation",
        "Small delivery experiment",
        "Educational explainer or workshop concept",
        "Process-improvement discussion",
        "Skill inventory and problem exploration",
      ];
      const constraint = chosen[6];
      rows = [
        ["Your goal", "Self-reported", chosen[0]],
        [
          "Expertise and interest",
          "Self-reported",
          chosen[1] + " · " + chosen[2] + " · " + chosen[4],
        ],
        [
          "A hypothesis to investigate",
          "Not market-validated",
          models[answers[2]] +
            ". Ask a potential buyer about a specific problem, their current alternatives and what evidence would justify paying for help.",
        ],
        [
          "Practical constraints",
          "Review before testing",
          chosen[3] +
            " per week (as selected); " +
            constraint +
            ". " +
            (answers[6] === 1
              ? "Review employment terms and relevant requirements before any outreach or paid work."
              : "Consider an experiment that fits your time and obligations."),
        ],
        [
          "Demand evidence",
          "Not verified",
          chosen[5] + ". Buyer statements are not proof of demand or revenue.",
        ],
        [
          "Next exploration",
          "Self-selected",
          chosen[7] +
            ". Define one reversible experiment and a condition to stop or revise.",
        ],
      ];
    } else {
      rows = a.domains.map((d, j) => {
        const vals = answers
          .slice(j * 2, j * 2 + 2)
          .map((i) => CONFIG.responseOptions[i].value);
        let status = vals.includes(null)
          ? "More context needed"
          : vals.includes(0)
            ? "Explore first"
            : vals.every((v) => v === 2)
              ? "Already considered"
              : "Explore further";
        return [d.name, status, d.next];
      });
    }
    const guide = guideById(a.id);
    const guideCTA = guide
      ? '<section class="result-next"><h2>Put your reflection to work.</h2><p>Use the free ' +
        e(guide.title) +
        ' to explore the questions you identified. Your reflection and download remain on this device.</p><div class="actions">' +
        link("#guide/" + a.id, "Open free worksheet", "") +
        (["income-resilience", "retirement-readiness"].includes(a.id)
          ? link("#financial-snapshot", "Explore your monthly numbers")
          : "") +
        (a.id === "opportunity-navigator"
          ? link(
              "#interest/opportunity-navigator",
              "Express interest in future research",
            )
          : "") +
        "</div></section>"
      : "";
    root.innerHTML =
      '<section class="wrap quiz"><a href="#assessments" class="small">All assessments</a><h1 class="section-title">Your ' +
      e(a.title) +
      ' reflection</h1><p class="lead">' +
      lead +
      '</p><div class="quizbox">' +
      rows
        .map(
          (r) =>
            '<div class="result-row"><h3>' +
            e(r[0]) +
            '</h3><span class="status ' +
            (/Explore|context|verified|validated/.test(r[1])
              ? "attention"
              : "") +
            '">' +
            e(r[1]) +
            "</span><p>" +
            e(r[2]) +
            "</p></div>",
        )
        .join("") +
      '</div><div class="actions"><button class="btn" id="download">Download my reflection &amp; action guide</button><button class="btn secondary" id="print-reflection">Print reflection</button><button class="btn secondary" id="restart">Start again</button><a class="btn secondary" href="#assessments">Explore another assessment</a></div>' +
      guideCTA +
      '<p class="label">BLOOM: ' +
      e(BLOOM_ASSESS[a.id]) +
      "</p>" +
      newsletterCTA() +
      '<p class="notice">This is a draft educational tool, not a validated assessment or individualized financial, investment, legal, tax or insurance advice. No product or service recommendation is generated. No answers are sent.</p></section>';
    document.querySelector("#download").onclick = () => {
      const txt =
        "1 SMALL SEED\n" +
        a.title +
        " — Educational reflection\n\n" +
        rows.map((r) => r.join("\n")).join("\n\n") +
        "\n\n" +
        (guide ? "ACTION WORKSHEET\n\n" + guideText(guide) : "") +
        "\nDraft educational tool; not a validated assessment or individualized advice.";
      downloadText("1SS-" + a.id + "-action-guide.txt", txt);
    };
    document.querySelector("#print-reflection").onclick = () => window.print();
    document.querySelector("#restart").onclick = () => start(a.id);
    root.scrollIntoView({ block: "start" });
    root.querySelector("h1").setAttribute("tabindex", "-1");
    root.querySelector("h1").focus({ preventScroll: true });
  }
  function route() {
    const key = location.hash.slice(1) || "home";
    if (key === "main-content") return;
    state = null;
    const [base, id] = key.split("/");
    if (base === "quiz") {
      start(id);
    } else {
      const pages = {
        home,
        insights,
        assessments: assess,
        "financial-foundation": foundation,
        opportunities,
        resources,
        services,
        about,
        "wealth-journey": bloomPage,
        bloom: bloomPage,
        experiences,
        newsletter: newsletterPage,
        guide: guidePage,
        interest,
        "financial-snapshot": bloomPageTracker,
        "legacy-snapshot": financialSnapshotPage,
      };
      if (base === "financial-snapshot" && tracker) {
        root.replaceChildren(tracker);
      } else {
        const render = Object.hasOwn(pages, base) ? pages[base] : home;
        root.innerHTML = render(id);
      }
      if (location.hash) root.focus({ preventScroll: true });
      if (base === "legacy-snapshot") {
        bindFinancialSnapshot(root);
      }
      if (base === "financial-snapshot" && !tracker) {
        tracker = root.firstElementChild;
        bindBloomTracker();
      }
      if (
        [
          "home",
          "insights",
          "assessments",
          "resources",
          "bloom",
          "wealth-journey",
          "experiences",
        ].includes(base)
      ) {
        root.insertAdjacentHTML("beforeend", newsletterCTA());
      }
      if (base === "guide" && guideById(id)) {
        const g = guideById(id);
        document.querySelector("#guide-download").onclick = () =>
          downloadText("1SS-" + g.id + "-worksheet.txt", guideText(g));
        document.querySelector("#guide-print").onclick = () => window.print();
      }
      if (base === "interest") {
        document.querySelector("#copy-interest").onclick = async () => {
          const msg = document.querySelector("#interest-message").textContent,
            status = document.querySelector("#copy-status");
          try {
            await navigator.clipboard.writeText(msg);
            status.textContent =
              "Note copied. Open the contact page when you are ready to send it.";
          } catch {
            status.textContent = "Please select and copy the note manually.";
          }
        };
      }
    }
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
  return () => window.removeEventListener("hashchange", route);
}
export function renderHome() {
  return home() + newsletterCTA();
}
