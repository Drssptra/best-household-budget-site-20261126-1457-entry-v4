// app.js — renders every section of HearthLedger and wires up the interactions:
// hash routing, the budget planner (add / edit / delete), goal contributions,
// bill payment, and transaction filtering. All state lives in memory.
import { MONTH_LABEL, incomeSources, categories, goals, bills, transactions, tips, totalIncome, totalSpent, totalBudget, money, money0 } from './data.js';
import { donutSVG, legendHTML, trendSVG } from './charts.js';

const $ = (s) => document.querySelector(s);
const state = {
  cats: categories.map((c) => ({ ...c })),
  goals: goals.map((g) => ({ ...g })),
  bills: bills.map((b) => ({ ...b })),
  txs: transactions.map((t) => ({ ...t })),
  txFilter: 'all',
};

function catName(id) {
  if (id === 'income') return 'Income';
  const c = state.cats.find((x) => x.id === id);
  return c ? c.name : id;
}

function renderDashboard() {
  $('#monthPill').textContent = MONTH_LABEL;
  const spent = totalSpentState(), income = totalIncome(), saved = income - spent;
  $('#statIncome').textContent = money0(income);
  $('#statSpent').textContent = money0(spent);
  $('#statSaved').textContent = money0(saved);
  const over = state.cats.filter((c) => c.spent > c.budget);
  $('#statOver').textContent = over.length + (over.length === 1 ? ' category' : ' categories');
  $('#donutChart').innerHTML = donutSVG(state.cats);
  $('#donutLegend').innerHTML = legendHTML(state.cats);
  $('#trendChart').innerHTML = trendSVG();
  $('#incomeTable tbody').innerHTML = incomeSources.map((s) =>
    `<tr><td>${s.label}</td><td class="num">${money(s.amount)}</td></tr>`).join('')
    + `<tr><td><b>Total income</b></td><td class="num"><b>${money(income)}</b></td></tr>`;
  const sorted = [...state.cats].sort((a, b) => b.spent - a.spent).slice(0, 6);
  $('#topCats tbody').innerHTML = sorted.map((c) =>
    `<tr><td><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${c.color};margin-right:6px"></span>${c.name}</td><td class="num">${money(c.spent)}</td><td class="num">${Math.round(c.spent / spent * 100)}%</td></tr>`).join('');
}

function totalSpentState() {
  return state.cats.reduce((s, c) => s + c.spent, 0);
}

function renderPlanner() {
  const spent = totalSpentState(), budget = totalBudget();
  $('#plannerSummary').textContent = `Total budget ${money0(budget)} · spent ${money0(spent)} · ${money0(budget - spent)} left across ${state.cats.length} categories.`;
  $('#plannerTable tbody').innerHTML = state.cats.map((c) => {
    const pct = Math.min(100, Math.round(c.spent / c.budget * 100));
    const over = c.spent > c.budget;
    const cls = over ? 'over' : pct >= 85 ? 'near' : '';
    return `<tr><td><b>${c.name}</b><br><span style="font-size:12px;color:#64748b">${c.note}</span></td>`
      + `<td class="num"><input type="number" min="0" step="10" value="${c.budget}" data-budget="${c.id}" style="width:90px;text-align:right" aria-label="Budget for ${c.name}"></td>`
      + `<td class="num">${money(c.spent)}</td>`
      + `<td><div class="bar ${cls}"><i style="width:${pct}%"></i></div><span style="font-size:12px;color:#64748b">${pct}% of budget</span></td>`
      + `<td>${over ? `<span class="pill over">Over by ${money0(c.spent - c.budget)}</span>` : `<span class="pill ok">${money0(c.budget - c.spent)} left</span>`}</td>`
      + `<td><button class="btn small danger" data-remove="${c.id}">Remove</button></td></tr>`;
  }).join('');
  document.querySelectorAll('[data-budget]').forEach((inp) => {
    inp.addEventListener('change', () => {
      const c = state.cats.find((x) => x.id === inp.dataset.budget);
      const v = Number(inp.value);
      if (c && v >= 0) { c.budget = v; renderPlanner(); renderDashboard(); }
    });
  });
  document.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cats = state.cats.filter((x) => x.id !== btn.dataset.remove);
      renderPlanner(); renderDashboard();
    });
  });
}

function renderGoals() {
  $('#goalList').innerHTML = state.goals.map((g) => {
    const pct = Math.min(100, Math.round(g.saved / g.target * 100));
    return `<div class="goal"><div class="row"><span class="name">${g.name}</span><span class="amt">${money0(g.saved)} of ${money0(g.target)} · ${pct}%</span></div>`
      + `<p class="note">${g.note}</p><div class="bar"><i style="width:${pct}%"></i></div>`
      + `<div style="margin-top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">`
      + `<input type="number" min="1" step="5" placeholder="Add $" data-goal-amt="${g.id}" style="width:110px" aria-label="Amount to add to ${g.name}">`
      + `<button class="btn small" data-goal-add="${g.id}">Add to goal</button>`
      + `<span style="font-size:13px;color:#64748b">${money0(g.target - g.saved)} to go</span></div></div>`;
  }).join('');
  document.querySelectorAll('[data-goal-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.goalAdd;
      const inp = document.querySelector(`[data-goal-amt="${id}"]`);
      const v = Number(inp.value);
      const g = state.goals.find((x) => x.id === id);
      if (g && v > 0) { g.saved += v; renderGoals(); }
    });
  });
}

function renderBills() {
  const label = { paid: ['paid', 'Paid'], due: ['due', 'Due soon'], upcoming: ['soon', 'Upcoming'] };
  $('#billTable tbody').innerHTML = state.bills.map((b) => {
    const [cls, txt] = label[b.status];
    return `<tr><td><b>${b.name}</b></td><td class="num">${money(b.amount)}</td><td>${b.due}</td>`
      + `<td>${b.autopay ? 'Yes' : 'No'}</td><td><span class="pill ${cls}">${txt}</span></td>`
      + `<td>${b.status === 'paid' ? '—' : `<button class="btn small" data-pay="${b.id}">Mark paid</button>`}</td></tr>`;
  }).join('');
  document.querySelectorAll('[data-pay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const b = state.bills.find((x) => x.id === btn.dataset.pay);
      if (b) { b.status = 'paid'; renderBills(); }
    });
  });
}

function renderTransactions() {
  const cats = ['all', 'income', ...state.cats.map((c) => c.id)];
  $('#txFilters').innerHTML = cats.map((id) =>
    `<button class="${state.txFilter === id ? 'on' : ''}" data-tx="${id}">${id === 'all' ? 'All' : catName(id)}</button>`).join('');
  document.querySelectorAll('[data-tx]').forEach((btn) => {
    btn.addEventListener('click', () => { state.txFilter = btn.dataset.tx; renderTransactions(); });
  });
  const rows = state.txs.filter((t) => state.txFilter === 'all' || t.cat === state.txFilter);
  $('#txTable tbody').innerHTML = rows.map((t) =>
    `<tr><td>${t.date}</td><td>${t.desc}</td><td>${catName(t.cat)}</td>`
    + `<td class="num" style="color:${t.income ? '#16a34a' : '#1e293b'}">${t.income ? '+' : '−'}${money(t.amount)}</td></tr>`).join('')
    || '<tr><td colspan="4">No transactions in this category yet.</td></tr>';
}

function renderTips() {
  $('#tipGrid').innerHTML = tips.map((t) => `<div class="tip"><h3>${t.title}</h3><p>${t.body}</p></div>`).join('');
}

function route() {
  const view = (location.hash || '#/dashboard').replace('#/', '') || 'dashboard';
  document.querySelectorAll('section.view').forEach((s) => s.classList.toggle('active', s.id === 'view-' + view));
  document.querySelectorAll('nav.tabs a').forEach((a) => a.classList.toggle('active', a.dataset.view === view));
  if (view === 'planner') renderPlanner();
  if (view === 'goals') renderGoals();
  if (view === 'bills') renderBills();
  if (view === 'transactions') renderTransactions();
}

function init() {
  const sel = $('#expCat');
  sel.innerHTML = state.cats.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  $('#expenseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = $('#expDesc').value.trim();
    const cat = $('#expCat').value;
    const amt = Number($('#expAmt').value);
    const c = state.cats.find((x) => x.id === cat);
    if (!desc || !c || !(amt > 0)) return;
    c.spent = Math.round((c.spent + amt) * 100) / 100;
    state.txs.unshift({ date: 'Nov 28', desc, cat, amount: amt });
    $('#expenseForm').reset();
    renderPlanner(); renderDashboard();
    alert(`Added ${money(amt)} to ${c.name}. New total spent: ${money(totalSpentState())}.`);
  });
  renderDashboard(); renderPlanner(); renderGoals(); renderBills(); renderTransactions(); renderTips();
  window.addEventListener('hashchange', route);
  route();
}

init();
