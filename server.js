require('dotenv').config();
const crypto = require('node:crypto');
const { promisify } = require('node:util');
const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const { MongoClient, ObjectId } = require('mongodb');
const { foods: defaultFoods } = require('./food-guide-data.js');

const app = express();
const production = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 3000);
const mongoUri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'aahar_concierge';
const sessionSecret = process.env.SESSION_SECRET || '';
const scrypt = promisify(crypto.scrypt);
const passwordParams = { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };
const defaultCopy = {
  heroKicker: 'THE CITY OF JOY, ONE BITE AT A TIME',
  heroTitle: 'Every flavour\nhas a story.',
  heroDescription: "Wander through Kolkata's kitchens, corners and centuries. Discover the city through the food that made it.",
  storiesTitle: 'Recipes are\nliving history.',
  storiesIntro: "A city's food remembers what its streets sometimes forget: migration, trade, celebration, resilience and the people who made a place feel like home."
};
const allowedKinds = new Set(['street', 'bengali', 'sweets', 'heritage', 'chinese']);
const mongoClient = new MongoClient(mongoUri, { serverSelectionTimeoutMS: 10000 });
const mongoClientPromise = mongoClient.connect();
app.locals.mongoClient = mongoClient;

if (!mongoUri) throw new Error('MONGODB_URI is required. Copy .env.example to .env and add your MongoDB server URI.');
if (sessionSecret.length < 32 || sessionSecret.includes('replace-with')) throw new Error('Set SESSION_SECRET to a random secret of at least 32 characters.');

app.disable('x-powered-by');
if (production) app.set('trust proxy', 1);
app.use(helmet({
  contentSecurityPolicy: { directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", 'https://unpkg.com'],
    styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://unpkg.com'],
    fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
    imgSrc: ["'self'", 'data:', 'https:'],
    connectSrc: ["'self'", 'https://tiles.openfreemap.org', 'https://photon.komoot.io'],
    workerSrc: ["'self'", 'blob:'],
    objectSrc: ["'none'"],
    baseUri: ["'self'"],
    frameAncestors: ["'self'"]
  } }
}));
app.use(express.json({ limit: '1mb' }));
app.use((req, res, next) => {
  const origin = req.get('origin');
  if (origin && new URL(origin).host !== req.get('host')) return res.status(403).json({ error: 'Cross-origin request blocked.' });
  next();
});

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false });
const userCollection = () => app.locals.db.collection('users');
const contentCollection = () => app.locals.db.collection('siteContent');

async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const derived = await scrypt(password, salt, 64, passwordParams);
  return `scrypt$${salt.toString('hex')}$${derived.toString('hex')}`;
}
async function verifyPassword(password, encoded) {
  const [scheme, saltHex, hashHex] = String(encoded || '').split('$');
  if (scheme !== 'scrypt' || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, 'hex');
  const actual = await scrypt(password, Buffer.from(saltHex, 'hex'), expected.length, passwordParams);
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}
function publicUser(user) {
  return { id: String(user._id), name: user.name, email: user.email, role: user.role };
}
function requireAuth(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ error: 'Please sign in to continue.' });
  next();
}
function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ error: 'Admin access is required.' });
  next();
}
async function loadSessionUser(req, res, next) {
  if (!req.session.userId) return next();
  try {
    req.user = await userCollection().findOne({ _id: new ObjectId(req.session.userId) }, { projection: { passwordHash: 0 } });
    if (!req.user) req.session.userId = null;
    next();
  } catch (error) { next(error); }
}
app.use(session({
  name: 'aahar.sid',
  secret: sessionSecret,
  store: MongoStore.create({ clientPromise: mongoClientPromise, dbName, collectionName: 'sessions', ttl: 60 * 60 * 24 * 7 }),
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: production, maxAge: 7 * 24 * 60 * 60 * 1000 }
}));
app.use(loadSessionUser);

function validateFoods(foods) {
  if (!Array.isArray(foods) || foods.length > 80) return null;
  const output = [];
  for (const item of foods) {
    if (!item || typeof item !== 'object') return null;
    const food = {};
    for (const key of ['dish', 'place', 'area', 'about', 'search']) {
      if (typeof item[key] !== 'string' || !item[key].trim() || item[key].length > (key === 'about' ? 600 : 180)) return null;
      food[key] = item[key].trim();
    }
    if (!allowedKinds.has(item.kind)) return null;
    food.kind = item.kind;
    food.photo = typeof item.photo === 'string' ? item.photo.trim() : '';
    if (food.photo && (!food.photo.startsWith('https://') || food.photo.length > 1000)) return null;
    output.push(food);
  }
  return output;
}
function validateCopy(copy) {
  const limits = { heroKicker: 100, heroTitle: 120, heroDescription: 300, storiesTitle: 120, storiesIntro: 400 };
  if (!copy || typeof copy !== 'object') return null;
  const result = {};
  for (const [key, limit] of Object.entries(limits)) {
    if (typeof copy[key] !== 'string' || copy[key].length > limit) return null;
    result[key] = copy[key].trim();
  }
  return result;
}
async function getSiteContent() {
  const stored = await contentCollection().findOne({ _id: 'main' });
  return {
    foods: stored?.foods || defaultFoods,
    copy: { ...defaultCopy, ...(stored?.copy || {}) }
  };
}

app.get('/api/health', (req, res) => res.json({ ok: true, database: app.locals.db.databaseName }));
app.post('/api/auth/signup', authLimiter, async (req, res, next) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (name.length < 2 || name.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || password.length < 10 || Buffer.byteLength(password, 'utf8') > 1024) {
      return res.status(400).json({ error: 'Enter a name, valid email, and password with at least 10 characters.' });
    }
    const user = { name, email, passwordHash: await hashPassword(password), role: 'tourist', createdAt: new Date() };
    try { await userCollection().insertOne(user); }
    catch (error) { if (error.code === 11000) return res.status(409).json({ error: 'An account with that email already exists.' }); throw error; }
    await new Promise((resolve, reject) => req.session.regenerate(error => error ? reject(error) : resolve()));
    req.session.userId = String(user._id);
    res.status(201).json({ user: publicUser(user), redirect: '/tourist.html' });
  } catch (error) { next(error); }
});
app.post('/api/auth/login', authLimiter, async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const requestedRole = req.body?.role === 'admin' ? 'admin' : 'tourist';
    const user = await userCollection().findOne({ email });
    const valid = await verifyPassword(password, user?.passwordHash);
    if (!user || !valid || user.role !== requestedRole) return res.status(401).json({ error: 'Email, password, or account type is incorrect.' });
    await new Promise((resolve, reject) => req.session.regenerate(error => error ? reject(error) : resolve()));
    req.session.userId = String(user._id);
    res.json({ user: publicUser(user), redirect: user.role === 'admin' ? '/admin.html' : '/tourist.html' });
  } catch (error) { next(error); }
});
app.post('/api/auth/logout', requireAuth, (req, res, next) => {
  req.session.destroy(error => {
    if (error) return next(error);
    res.clearCookie('aahar.sid', { httpOnly: true, sameSite: 'lax', secure: production });
    res.json({ ok: true });
  });
});
app.get('/api/auth/me', requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));
app.get('/api/site-content', async (req, res, next) => {
  try { res.json(await getSiteContent()); } catch (error) { next(error); }
});
app.get('/api/admin/content', requireAuth, requireAdmin, async (req, res, next) => {
  try { res.json(await getSiteContent()); } catch (error) { next(error); }
});
app.put('/api/admin/content', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const foods = validateFoods(req.body?.foods);
    const copy = validateCopy(req.body?.copy);
    if (!foods || !copy) return res.status(400).json({ error: 'Check the food listing and homepage fields, then try again.' });
    await contentCollection().updateOne({ _id: 'main' }, { $set: { foods, copy, updatedAt: new Date(), updatedBy: req.user.email } }, { upsert: true });
    res.json({ ok: true, updatedAt: new Date() });
  } catch (error) { next(error); }
});

const blockedStatic = new Set(['/server.js', '/package.json', '/package-lock.json', '/.env.example', '/food-historian.test.js', '/README.md']);
app.use((req, res, next) => blockedStatic.has(req.path) ? res.sendStatus(404) : next());
app.use(express.static(__dirname, { dotfiles: 'deny', extensions: ['html'] }));
app.use((error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);
  res.status(500).json({ error: 'The server could not complete that request.' });
});

async function start() {
  await mongoClientPromise;
  app.locals.db = mongoClient.db(dbName);
  await userCollection().createIndex({ email: 1 }, { unique: true });
  await contentCollection().createIndex({ _id: 1 }, { unique: true });
  const adminEmail = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = String(process.env.ADMIN_PASSWORD || '');
  if (adminEmail || adminPassword) {
    if (!adminEmail || adminPassword.length < 12) throw new Error('Set both ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters, or leave both blank.');
    const passwordHash = await hashPassword(adminPassword);
    await userCollection().updateOne({ email: adminEmail }, {
      $set: { name: 'Aahar Admin', email: adminEmail, passwordHash, role: 'admin', updatedAt: new Date() },
      $setOnInsert: { createdAt: new Date() }
    }, { upsert: true });
    console.log(`Admin account ready for ${adminEmail}`);
  }
  app.listen(port, () => console.log(`Aahar is running at http://localhost:${port}`));
}
start().catch(error => { console.error('Aahar could not start:', error.message); process.exitCode = 1; });
