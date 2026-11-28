// HearthLedger data — November 2026, the Alvarez household (2 adults, 2 kids).
// Every figure below is internally consistent: category spending sums to
// totalSpent, income sources sum to totalIncome, and savings is the difference.
export const MONTH_LABEL = 'November 2026';

export const incomeSources = [
  { label: 'Salary — Maya (teacher)', amount: 2650 },
  { label: 'Salary — Daniel (electrician)', amount: 1650 },
  { label: 'Freelance weekends — Daniel', amount: 820 },
  { label: 'Garage rental — neighbour', amount: 470 },
  { label: 'Dividends & interest', amount: 250 },
];

export const categories = [
  { id: 'housing', name: 'Housing', color: '#0f766e', budget: 1500, spent: 1480, note: 'Rent $1,150 · utilities $185 · internet $65 · insurance $80' },
  { id: 'groceries', name: 'Groceries', color: '#16a34a', budget: 750, spent: 720, note: 'Weekly shop $165 avg · market $60' },
  { id: 'transport', name: 'Transport', color: '#2563eb', budget: 420, spent: 385, note: 'Fuel $180 · bus passes $95 · car insurance $110' },
  { id: 'dining', name: 'Dining out', color: '#dc2626', budget: 280, spent: 310, note: 'Takeaway $142 · restaurants $168' },
  { id: 'entertainment', name: 'Entertainment', color: '#9333ea', budget: 200, spent: 210, note: 'Cinema $48 · games $62 · family day out $100' },
  { id: 'health', name: 'Health', color: '#0891b2', budget: 300, spent: 265, note: 'Health cover $180 · pharmacy $85' },
  { id: 'clothing', name: 'Clothing', color: '#ca8a04', budget: 150, spent: 140, note: 'Winter coats for the kids $96 · shoes $44' },
  { id: 'kids', name: 'Kids & school', color: '#db2777', budget: 350, spent: 320, note: 'After-school club $180 · supplies $74 · lunches $66' },
  { id: 'subscriptions', name: 'Subscriptions', color: '#4f46e5', budget: 100, spent: 96, note: 'Streaming $32 · music $11 · cloud $9 · gym $44' },
  { id: 'personal', name: 'Personal', color: '#ea580c', budget: 200, spent: 180, note: 'Haircuts $64 · gifts $58 · odds $58' },
  { id: 'household', name: 'Household', color: '#65a30d', budget: 220, spent: 210, note: 'Cleaning $74 · repairs $88 · laundry $48' },
  { id: 'misc', name: 'Miscellaneous', color: '#64748b', budget: 150, spent: 118, note: 'Pet food $52 · stationery $28 · other $38' },
];

export const trend = [
  { month: 'Jun', income: 5420, spent: 4180 },
  { month: 'Jul', income: 5680, spent: 4390 },
  { month: 'Aug', income: 5590, spent: 4250 },
  { month: 'Sep', income: 5840, spent: 4520 },
  { month: 'Oct', income: 5710, spent: 4380 },
  { month: 'Nov', income: 5840, spent: 4434 },
];

export const goals = [
  { id: 'emergency', name: 'Emergency fund', saved: 8000, target: 10000, note: '6 months of essentials — nearly there' },
  { id: 'holiday', name: 'Family holiday — coast trip', saved: 1850, target: 3000, note: '$150 a month, due June 2027' },
  { id: 'car', name: 'New car down payment', saved: 4200, target: 9000, note: 'Replace the 2012 hatchback' },
  { id: 'renovation', name: 'Kitchen renovation', saved: 950, target: 5000, note: 'New worktops and oven' },
  { id: 'college', name: 'Kids’ college fund', saved: 2300, target: 15000, note: '$100 a month since 2023' },
];

export const bills = [
  { id: 'rent', name: 'Rent', amount: 1150, due: 'Dec 1', status: 'paid', autopay: true },
  { id: 'electric', name: 'Electric bill', amount: 132, due: 'Dec 5', status: 'due', autopay: true },
  { id: 'internet', name: 'Internet', amount: 65, due: 'Dec 8', status: 'due', autopay: true },
  { id: 'water', name: 'Water bill', amount: 48, due: 'Dec 10', status: 'due', autopay: false },
  { id: 'carins', name: 'Car insurance', amount: 110, due: 'Dec 12', status: 'due', autopay: true },
  { id: 'phone', name: 'Mobile phones (2)', amount: 89, due: 'Dec 15', status: 'due', autopay: true },
  { id: 'gym', name: 'Gym membership', amount: 44, due: 'Dec 18', status: 'upcoming', autopay: true },
  { id: 'streaming', name: 'Streaming bundle', amount: 32, due: 'Dec 20', status: 'upcoming', autopay: true },
  { id: 'credit', name: 'Credit card — minimum', amount: 412, due: 'Dec 22', status: 'upcoming', autopay: false },
  { id: 'school', name: 'After-school club', amount: 180, due: 'Dec 28', status: 'upcoming', autopay: false },
];

export const transactions = [
  { date: 'Nov 28', desc: 'Weekly shop — GreenMart', cat: 'groceries', amount: 164.20 },
  { date: 'Nov 27', desc: 'Fuel — Shell Station Rd', cat: 'transport', amount: 52.40 },
  { date: 'Nov 27', desc: 'Takeaway — Noodle House', cat: 'dining', amount: 38.50 },
  { date: 'Nov 26', desc: 'Salary — Maya', cat: 'income', amount: 2650.00, income: true },
  { date: 'Nov 25', desc: 'Cinema — family tickets', cat: 'entertainment', amount: 48.00 },
  { date: 'Nov 25', desc: 'Pharmacy — antibiotics', cat: 'health', amount: 42.30 },
  { date: 'Nov 24', desc: 'Kids’ winter coats', cat: 'clothing', amount: 96.00 },
  { date: 'Nov 23', desc: 'Electric bill — Nov', cat: 'housing', amount: 128.40 },
  { date: 'Nov 22', desc: 'Weekly shop — GreenMart', cat: 'groceries', amount: 171.85 },
  { date: 'Nov 21', desc: 'Restaurant — anniversary dinner', cat: 'dining', amount: 96.00 },
  { date: 'Nov 20', desc: 'After-school club — Nov', cat: 'kids', amount: 180.00 },
  { date: 'Nov 19', desc: 'Freelance — Daniel, wiring job', cat: 'income', amount: 410.00, income: true },
  { date: 'Nov 18', desc: 'Bus passes — monthly', cat: 'transport', amount: 95.00 },
  { date: 'Nov 17', desc: 'Plumber — leaking tap', cat: 'household', amount: 88.00 },
  { date: 'Nov 16', desc: 'Weekly shop — GreenMart', cat: 'groceries', amount: 158.60 },
  { date: 'Nov 15', desc: 'Video game — birthday gift', cat: 'entertainment', amount: 62.00 },
  { date: 'Nov 14', desc: 'Haircuts — whole family', cat: 'personal', amount: 64.00 },
  { date: 'Nov 13', desc: 'Salary — Daniel', cat: 'income', amount: 1650.00, income: true },
  { date: 'Nov 12', desc: 'Internet — Nov', cat: 'housing', amount: 65.00 },
  { date: 'Nov 11', desc: 'School supplies', cat: 'kids', amount: 74.20 },
  { date: 'Nov 10', desc: 'Streaming bundle', cat: 'subscriptions', amount: 32.00 },
  { date: 'Nov 09', desc: 'Weekly shop — GreenMart', cat: 'groceries', amount: 149.90 },
  { date: 'Nov 08', desc: 'Pet food & vet check', cat: 'misc', amount: 52.00 },
  { date: 'Nov 07', desc: 'Fuel — Shell Station Rd', cat: 'transport', amount: 48.60 },
  { date: 'Nov 05', desc: 'Gym — monthly', cat: 'subscriptions', amount: 44.00 },
  { date: 'Nov 03', desc: 'Rent — November', cat: 'housing', amount: 1150.00 },
  { date: 'Nov 01', desc: 'Dividends — index fund', cat: 'income', amount: 250.00, income: true },
];

export const tips = [
  { title: 'Pay yourself first', body: 'Move savings out on payday, before spending starts. The Alvarez household auto-transfers $1,200 to savings on the 1st — what is left is what gets spent, not the other way round.' },
  { title: 'The 50 / 30 / 20 rule', body: 'Aim for 50% needs, 30% wants, 20% savings. This month: needs 60%, wants 16%, savings 24% — wants are under control, needs are the lever.' },
  { title: 'Audit subscriptions quarterly', body: 'Four streaming and music services cost $96 a month here. Cancel one unused service and that is $384 a year back in the holiday fund.' },
  { title: 'Meal-plan before you shop', body: 'Groceries are the biggest flexible cost at $720. A weekly plan and one big shop cut this household’s grocery spend by $60 a month.' },
  { title: 'The 48-hour rule', body: 'Any non-essential purchase over $50 waits 48 hours. Most of them never happen — and the ones that do are the ones that matter.' },
  { title: 'One account per job', body: 'Bills, spending and savings each get their own account. When the bills account is empty, nothing else can be raided by accident.' },
];

export function totalIncome() {
  return incomeSources.reduce((s, x) => s + x.amount, 0);
}
export function totalSpent() {
  return categories.reduce((s, c) => s + c.spent, 0);
}
export function totalBudget() {
  return categories.reduce((s, c) => s + c.budget, 0);
}
export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
export function money0(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}
