// localStorage-backed data layer for FoodBridge.
// Keys are namespaced under "foodbridge:".

const K = {
  users: 'foodbridge:users',
  donations: 'foodbridge:donations',
  requests: 'foodbridge:requests',
  session: 'foodbridge:session',
  seeded: 'foodbridge:seeded',
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

// ---------------- Users ----------------
export function getUsers() { return read(K.users, []); }
export function saveUsers(u) { write(K.users, u); }
export function findUserByEmail(email) {
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}
export function addUser(user) {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
  return user;
}
export function updateUser(id, patch) {
  const users = getUsers().map((u) => (u.id === id ? { ...u, ...patch } : u));
  saveUsers(users);
  return users.find((u) => u.id === id);
}

// ---------------- Session ----------------
export function getSession() { return read(K.session, null); }
export function setSession(user) { write(K.session, user); }
export function clearSession() { localStorage.removeItem(K.session); }

// ---------------- Donations ----------------
export function getDonations() { return read(K.donations, []); }
export function saveDonations(d) { write(K.donations, d); }
export function addDonation(d) {
  const list = getDonations();
  list.unshift(d);
  saveDonations(list);
  return d;
}
export function updateDonation(id, patch) {
  const list = getDonations().map((d) => (d.id === id ? { ...d, ...patch } : d));
  saveDonations(list);
  return list.find((d) => d.id === id);
}
export function deleteDonation(id) {
  saveDonations(getDonations().filter((d) => d.id !== id));
  // also remove related requests
  saveRequests(getRequests().filter((r) => r.donationId !== id));
}

// ---------------- Requests ----------------
export function getRequests() { return read(K.requests, []); }
export function saveRequests(r) { write(K.requests, r); }
export function addRequest(r) {
  const list = getRequests();
  list.unshift(r);
  saveRequests(list);
  return r;
}
export function updateRequest(id, patch) {
  const list = getRequests().map((r) => (r.id === id ? { ...r, ...patch } : r));
  saveRequests(list);
  return list.find((r) => r.id === id);
}

// ---------------- Seeding ----------------
const SEED_USERS = [
  { id: 'u_admin', name: 'Platform Admin', email: 'admin@foodbridge.org', password: 'admin123', role: 'admin', org: 'FoodBridge', phone: '+1 555 0100', location: 'Central', joined: '2025-01-04' },
  { id: 'u_donor1', name: 'Maria Chen', email: 'donor@foodbridge.org', password: 'donor123', role: 'donor', org: 'The Green Spoon Bistro', phone: '+1 555 0142', location: 'Downtown', joined: '2025-02-12' },
  { id: 'u_donor2', name: 'Sunrise Hostel', email: 'sunrise@foodbridge.org', password: 'donor123', role: 'donor', org: 'Sunrise Hostel Kitchen', phone: '+1 555 0188', location: 'Eastside', joined: '2025-03-02' },
  { id: 'u_recv1', name: 'Hope Shelter', email: 'receiver@foodbridge.org', password: 'receiver123', role: 'receiver', org: 'Hope Community Shelter', phone: '+1 555 0210', location: 'Westside', joined: '2025-02-20' },
  { id: 'u_recv2', name: 'City Food Bank', email: 'foodbank@foodbridge.org', password: 'receiver123', role: 'receiver', org: 'City Food Bank Network', phone: '+1 555 0233', location: 'Northside', joined: '2025-03-15' },
];

function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

const SEED_DONATIONS = [
  { id: 'd_1', donorId: 'u_donor1', donorName: 'The Green Spoon Bistro', foodName: 'Vegetable Curry Trays', description: 'Freshly cooked mixed vegetable curry in large catering trays. Prepared this morning, unserved from lunch service.', quantity: 40, category: 'Prepared', location: 'Downtown', address: '24 Market Street', expiry: daysFromNow(2), image: '', status: 'available', createdAt: daysFromNow(0) },
  { id: 'd_2', donorId: 'u_donor1', donorName: 'The Green Spoon Bistro', foodName: 'Assorted Bread Loaves', description: 'Sourdough and whole wheat loaves baked today, end-of-day surplus.', quantity: 25, category: 'Bakery', location: 'Downtown', address: '24 Market Street', expiry: daysFromNow(3), image: '', status: 'available', createdAt: daysFromNow(0) },
  { id: 'd_3', donorId: 'u_donor2', donorName: 'Sunrise Hostel Kitchen', foodName: 'Cooked Rice & Dal', description: 'Bulk cooked basmati rice and yellow dal from breakfast service. Stored in food-safe containers.', quantity: 60, category: 'Prepared', location: 'Eastside', address: '8 River Road', expiry: daysFromNow(1), image: '', status: 'available', createdAt: daysFromNow(0) },
  { id: 'd_4', donorId: 'u_donor2', donorName: 'Sunrise Hostel Kitchen', foodName: 'Fresh Fruit Boxes', description: 'Apples, bananas and oranges. Surplus from morning breakfast service.', quantity: 35, category: 'Produce', location: 'Eastside', address: '8 River Road', expiry: daysFromNow(4), image: '', status: 'available', createdAt: daysFromNow(0) },
  { id: 'd_5', donorId: 'u_donor1', donorName: 'The Green Spoon Bistro', foodName: 'Pasta with Marinara', description: '12 trays of penne pasta with marinara sauce from a cancelled catering order.', quantity: 30, category: 'Prepared', location: 'Downtown', address: '24 Market Street', expiry: daysFromNow(2), image: '', status: 'available', createdAt: daysFromNow(-1) },
  { id: 'd_6', donorId: 'u_donor1', donorName: 'The Green Spoon Bistro', foodName: 'Yogurt Cups', description: 'Sealed individual yogurt cups, refrigerated. Best before this week.', quantity: 50, category: 'Dairy', location: 'Downtown', address: '24 Market Street', expiry: daysFromNow(5), image: '', status: 'available', createdAt: daysFromNow(-1) },
  { id: 'd_7', donorId: 'u_donor2', donorName: 'Sunrise Hostel Kitchen', foodName: 'Sandwich Platter', description: 'Veggie and cheese sandwich platters, unserved from event catering.', quantity: 20, category: 'Prepared', location: 'Eastside', address: '8 River Road', expiry: daysFromNow(1), image: '', status: 'collected', createdAt: daysFromNow(-3), collectedAt: daysFromNow(-1) },
];

const SEED_REQUESTS = [
  { id: 'r_1', donationId: 'd_1', donorId: 'u_donor1', receiverId: 'u_recv1', receiverName: 'Hope Community Shelter', receiverOrg: 'Hope Community Shelter', quantity: 20, message: 'We can pick up this evening to serve dinner at the shelter.', status: 'pending', createdAt: daysFromNow(0) },
  { id: 'r_2', donationId: 'd_3', donorId: 'u_donor2', receiverId: 'u_recv2', receiverName: 'City Food Bank Network', receiverOrg: 'City Food Bank Network', quantity: 40, message: 'Needed for our noon community meal program.', status: 'pending', createdAt: daysFromNow(0) },
  { id: 'r_3', donationId: 'd_2', donorId: 'u_donor1', receiverId: 'u_recv1', receiverName: 'Hope Community Shelter', receiverOrg: 'Hope Community Shelter', quantity: 15, message: 'For our morning breakfast distribution.', status: 'approved', createdAt: daysFromNow(-1), approvedAt: daysFromNow(0) },
];

export function seedIfNeeded() {
  if (read(K.seeded, false)) return;
  saveUsers(SEED_USERS);
  saveDonations(SEED_DONATIONS);
  saveRequests(SEED_REQUESTS);
  write(K.seeded, true);
}

export function resetData() {
  [K.users, K.donations, K.requests, K.session, K.seeded].forEach((k) => localStorage.removeItem(k));
  seedIfNeeded();
}

export const CATEGORIES = ['Produce', 'Bakery', 'Dairy', 'Prepared', 'Grains', 'Beverages', 'Frozen', 'Other'];

export const CATEGORY_ICONS = {
  Produce: 'Apple',
  Bakery: 'Croissant',
  Dairy: 'Milk',
  Prepared: 'ChefHat',
  Grains: 'Wheat',
  Beverages: 'Coffee',
  Frozen: 'Snowflake',
  Other: 'Package',
};
