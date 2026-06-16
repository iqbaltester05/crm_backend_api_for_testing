const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const multer = require('multer');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yaml');

const { authenticate, requireRole, generateTokens, tokens, JWT_SECRET,
  generateOAuthAccessToken,
  oauthClients, CONSUMER_KEY, CONSUMER_SECRET } = require('./middleware/auth');
const logger = require('./middleware/logger');
const { validate, schemas } = require('./middleware/validation');
const { paginate, paginatedResponse } = require('./middleware/pagination');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'db.json');

let db = {};

function loadDatabase() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      db = JSON.parse(raw);
      console.log(`📂 Database loaded: ${Object.values(db).reduce((s, a) => s + a.length, 0).toLocaleString()} records`);
    } else {
      db = getDefaultDb();
      saveDatabase();
      console.log('📂 New database created');
    }
  } catch (err) {
    console.error('Error loading database:', err.message);
    db = getDefaultDb();
  }
}

function getDefaultDb() {
  return {
    users: [], customers: [], contacts: [], addresses: [], leads: [], products: [],
    orders: [], invoices: [], payments: [], tasks: [], tickets: [], opportunities: [],
    campaigns: [], emailTemplates: [], notifications: [], quotes: [], activities: [],
    notes: [], shipments: [], meetings: [], calendarEvents: [], comments: [],
    auditLogs: [], loginHistory: [], roles: [], permissions: [], departments: [], teams: []
  };
}

function saveDatabase() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
  } catch (err) {
    console.error('Error saving database:', err.message);
  }
}

loadDatabase();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  req.app.locals.db = db;
  next();
});
app.use(logger);
app.use(authenticate);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'uploads')),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

function generateId() { return uuidv4(); }
function now() { return new Date().toISOString(); }
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function filterData(data, query, fields = []) {
  let filtered = [...data];
  const { search, status, department, role, city, country, assignedTo, ownerId, priority, stage, category, source, type, startDate, endDate, createdDate, modifiedDate } = query;

  if (search && fields.length > 0) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(item =>
      fields.some(f => String(item[f] || '').toLowerCase().includes(searchLower))
    );
  }
  if (status) filtered = filtered.filter(item => item.status === status);
  if (department) filtered = filtered.filter(item => item.department === department);
  if (role) filtered = filtered.filter(item => item.role === role);
  if (city) filtered = filtered.filter(item => (item.city || '').toLowerCase() === city.toLowerCase());
  if (country) filtered = filtered.filter(item => (item.country || '').toLowerCase() === country.toLowerCase());
  if (assignedTo) filtered = filtered.filter(item => item.assignee === assignedTo || item.assignedTo === assignedTo);
  if (ownerId) filtered = filtered.filter(item => item.owner === ownerId || item.ownerId === ownerId);
  if (priority) filtered = filtered.filter(item => item.priority === priority);
  if (stage) filtered = filtered.filter(item => item.stage === stage);
  if (category) filtered = filtered.filter(item => item.category === category);
  if (source) filtered = filtered.filter(item => item.source === source);
  if (type) filtered = filtered.filter(item => item.type === type);
  if (startDate) filtered = filtered.filter(item => new Date(item.createdDate) >= new Date(startDate));
  if (endDate) filtered = filtered.filter(item => new Date(item.createdDate) <= new Date(endDate));
  if (createdDate) filtered = filtered.filter(item => item.createdDate && item.createdDate.startsWith(createdDate));
  if (modifiedDate) filtered = filtered.filter(item => item.modifiedDate && item.modifiedDate.startsWith(modifiedDate));

  return filtered;
}

function sortData(data, sortField, order) {
  const sorted = [...data].sort((a, b) => {
    const aVal = a[sortField] || '';
    const bVal = b[sortField] || '';
    if (typeof aVal === 'number' && typeof bVal === 'number') return order === 'asc' ? aVal - bVal : bVal - aVal;
    return order === 'asc' ? String(aVal).localeCompare(String(bVal)) : String(bVal).localeCompare(String(aVal));
  });
  return sorted;
}

function crudRoutes(resource, options = {}) {
  const r = `/api/${resource}`;
  const searchFields = options.searchFields || ['name', 'email', 'id'];

  app.get(r, paginate, (req, res) => {
    try {
      let data = db[resource] || [];
      data = filterData(data, req.query, searchFields);
      if (req.query.status) data = data.filter(d => d.status === req.query.status);

      const totalBeforeSort = data.length;
      if (req.pagination.sort) {
        data = sortData(data, req.pagination.sort, req.pagination.order);
      }

      const { page, size, offset } = req.pagination;
      const paginated = data.slice(offset, offset + size);

      res.json(paginatedResponse(paginated, totalBeforeSort, req.pagination));
    } catch (err) {
      res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
    }
  });

  app.get(`${r}/:id`, (req, res) => {
    try {
      const item = (db[resource] || []).find(d => d.id === req.params.id);
      if (!item) return res.status(404).json(errorResponse(404, `${resource} not found`, `No ${resource} found with id ${req.params.id}`, req));
      res.json({ data: item, timestamp: now() });
    } catch (err) {
      res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
    }
  });

  app.post(r, (req, res) => {
    try {
      const newItem = {
        id: generateId(),
        ...req.body,
        createdBy: req.user?.id || 'anonymous',
        modifiedBy: req.user?.id || 'anonymous',
        createdDate: now(),
        modifiedDate: now(),
        version: 1
      };
      if (!db[resource]) db[resource] = [];
      db[resource].push(newItem);
      saveDatabase();
      res.status(201).json({ data: newItem, message: `${resource} created successfully`, timestamp: now() });
    } catch (err) {
      res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
    }
  });

  app.put(`${r}/:id`, (req, res) => {
    try {
      const index = (db[resource] || []).findIndex(d => d.id === req.params.id);
      if (index === -1) return res.status(404).json(errorResponse(404, `${resource} not found`, `No ${resource} found with id ${req.params.id}`, req));
      db[resource][index] = {
        ...db[resource][index],
        ...req.body,
        id: req.params.id,
        modifiedBy: req.user?.id || 'anonymous',
        modifiedDate: now(),
        version: (db[resource][index].version || 0) + 1
      };
      saveDatabase();
      res.json({ data: db[resource][index], message: `${resource} updated successfully`, timestamp: now() });
    } catch (err) {
      res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
    }
  });

  app.patch(`${r}/:id`, (req, res) => {
    try {
      const index = (db[resource] || []).findIndex(d => d.id === req.params.id);
      if (index === -1) return res.status(404).json(errorResponse(404, `${resource} not found`, `No ${resource} found with id ${req.params.id}`, req));
      db[resource][index] = {
        ...db[resource][index],
        ...req.body,
        id: req.params.id,
        modifiedBy: req.user?.id || 'anonymous',
        modifiedDate: now(),
        version: (db[resource][index].version || 0) + 1
      };
      saveDatabase();
      res.json({ data: db[resource][index], message: `${resource} patched successfully`, timestamp: now() });
    } catch (err) {
      res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
    }
  });

  app.delete(`${r}/:id`, (req, res) => {
    try {
      const index = (db[resource] || []).findIndex(d => d.id === req.params.id);
      if (index === -1) return res.status(404).json(errorResponse(404, `${resource} not found`, `No ${resource} found with id ${req.params.id}`, req));
      db[resource].splice(index, 1);
      saveDatabase();
      res.json({ message: `${resource} deleted successfully`, timestamp: now() });
    } catch (err) {
      res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
    }
  });
}

function errorResponse(status, error, message, req) {
  return {
    timestamp: now(),
    status,
    error,
    message,
    path: req?.originalUrl || '/',
    traceId: generateId()
  };
}

app.get('/', (req, res) => {
  res.json({
    name: 'CRM Mock Backend',
    version: '1.0.0',
    description: 'Production-grade mock CRM backend for API automation testing',
    endpoints: '/api-docs',
    status: 'running',
    timestamp: now()
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: now(),
    database: Object.keys(db).reduce((acc, key) => ({ ...acc, [key]: db[key].length }), {}),
    memory: process.memoryUsage()
  });
});

// ─── AUTH ────────────────────────────────────────────────────────────────────

app.post('/api/login', (req, res) => {
  try {
    const { email, username, password } = req.body;
    if ((!email && !username) || !password) {
      return res.status(400).json(errorResponse(400, 'Bad Request', 'Email/username and password are required', req));
    }
    const user = (db.users || []).find(u =>
      (email && u.email === email) || (username && u.username === username)
    );
    if (!user) {
      return res.status(401).json(errorResponse(401, 'Unauthorized', 'Invalid credentials', req));
    }
    if (user.status === 'SUSPENDED' || user.status === 'LOCKED') {
      return res.status(403).json(errorResponse(403, 'Forbidden', 'Account is suspended or locked', req));
    }
    if (!bcrypt.compareSync(password, user.password)) {
      return res.status(401).json(errorResponse(401, 'Unauthorized', 'Invalid credentials', req));
    }
    const tokenResult = generateTokens(user);
    db.loginHistory = db.loginHistory || [];
    db.loginHistory.push({
      id: generateId(), userId: user.id, email: user.email,
      ip: req.ip, userAgent: req.headers['user-agent'],
      browser: 'Chrome', os: 'Linux', location: 'Unknown',
      status: 'SUCCESS', loginTime: now(), logoutTime: null
    });
    saveDatabase();
    res.json({
      data: {
        accessToken: tokenResult.accessToken,
        refreshToken: tokenResult.refreshToken,
        expiresIn: tokenResult.expiresIn,
        tokenType: 'Bearer',
        user: { id: user.id, username: user.username, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role, department: user.department }
      },
      message: 'Login successful',
      timestamp: now()
    });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.post('/api/logout', (req, res) => {
  const { refreshToken } = req.body;
  if (refreshToken && tokens[refreshToken]) {
    delete tokens[refreshToken];
  }
  res.json({ data: null, message: 'Logout successful', timestamp: now() });
});

app.post('/api/refresh-token', (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken || !tokens[refreshToken]) {
      return res.status(401).json(errorResponse(401, 'Unauthorized', 'Invalid or expired refresh token', req));
    }
    const tokenData = tokens[refreshToken];
    if (tokenData.expiresAt < Date.now()) {
      delete tokens[refreshToken];
      return res.status(401).json(errorResponse(401, 'Unauthorized', 'Refresh token expired', req));
    }
    const user = (db.users || []).find(u => u.id === tokenData.userId);
    if (!user) {
      return res.status(401).json(errorResponse(401, 'Unauthorized', 'User not found', req));
    }
    delete tokens[refreshToken];
    const newTokens = generateTokens(user);
    res.json({
      data: { accessToken: newTokens.accessToken, refreshToken: newTokens.refreshToken, expiresIn: newTokens.expiresIn, tokenType: 'Bearer' },
      message: 'Token refreshed successfully', timestamp: now()
    });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.get('/api/me', (req, res) => {
  if (!req.user) return res.status(401).json(errorResponse(401, 'Unauthorized', 'Not authenticated', req));
  const user = (db.users || []).find(u => u.id === req.user.id);
  if (!user) return res.status(404).json(errorResponse(404, 'Not Found', 'User not found', req));
  const { password, ...userData } = user;
  res.json({ data: userData, timestamp: now() });
});

app.post('/api/change-password', (req, res) => {
  try {
    if (!req.user) return res.status(401).json(errorResponse(401, 'Unauthorized', 'Not authenticated', req));
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json(errorResponse(400, 'Bad Request', 'Current password and new password are required', req));
    }
    if (newPassword.length < 6) {
      return res.status(422).json(errorResponse(422, 'Unprocessable Entity', 'New password must be at least 6 characters', req));
    }
    const user = (db.users || []).find(u => u.id === req.user.id);
    if (!user) return res.status(404).json(errorResponse(404, 'Not Found', 'User not found', req));
    if (!bcrypt.compareSync(currentPassword, user.password)) {
      return res.status(400).json(errorResponse(400, 'Bad Request', 'Current password is incorrect', req));
    }
    user.password = bcrypt.hashSync(newPassword, 10);
    user.modifiedDate = now();
    saveDatabase();
    res.json({ data: null, message: 'Password changed successfully', timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.post('/api/forgot-password', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json(errorResponse(400, 'Bad Request', 'Email is required', req));
  const user = (db.users || []).find(u => u.email === email);
  res.json({
    data: { resetToken: user ? jwt.sign({ id: user.id, purpose: 'password-reset' }, JWT_SECRET, { expiresIn: '15m' }) : null },
    message: 'If email exists, password reset link has been sent',
    timestamp: now()
  });
});

app.post('/api/reset-password', (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) return res.status(400).json(errorResponse(400, 'Bad Request', 'Token and new password are required', req));
    if (newPassword.length < 6) return res.status(422).json(errorResponse(422, 'Unprocessable Entity', 'Password must be at least 6 characters', req));
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = (db.users || []).find(u => u.id === decoded.id);
    if (!user) return res.status(404).json(errorResponse(404, 'Not Found', 'User not found', req));
    user.password = bcrypt.hashSync(newPassword, 10);
    user.modifiedDate = now();
    saveDatabase();
    res.json({ data: null, message: 'Password reset successfully', timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

// ─── OAUTH 2.0 / KEYCLOAK-STYLE TOKEN ENDPOINT ──────────────────────────────

app.post('/api/oauth/token', (req, res) => {
  try {
    const contentType = req.headers['content-type'] || '';
    let grant_type, client_id, client_secret, username, password, refresh_token, scope;

    if (contentType.includes('application/x-www-form-urlencoded')) {
      grant_type = req.body.grant_type;
      client_id = req.body.client_id;
      client_secret = req.body.client_secret;
      username = req.body.username;
      password = req.body.password;
      refresh_token = req.body.refresh_token;
      scope = req.body.scope;
    } else {
      grant_type = req.body.grant_type || 'password';
      client_id = req.body.client_id || req.body.consumerKey;
      client_secret = req.body.client_secret || req.body.consumerSecret;
      username = req.body.username;
      password = req.body.password;
      refresh_token = req.body.refresh_token;
      scope = req.body.scope;
    }

    if (!grant_type) {
      return res.status(400).json({ error: 'invalid_request', error_description: 'Missing grant_type' });
    }

    // Validate client credentials if provided
    if (client_id || client_secret) {
      const cId = client_id || CONSUMER_KEY;
      const cSecret = client_secret || CONSUMER_SECRET;
      const client = oauthClients[cId];
      if (!client || client.consumerSecret !== cSecret) {
        return res.status(401).json({ error: 'unauthorized_client', error_description: 'Invalid client credentials' });
      }
    }

    if (grant_type === 'password') {
      if (!username || !password) {
        return res.status(400).json({ error: 'invalid_request', error_description: 'Missing username or password' });
      }
      const user = (db.users || []).find(u => u.username === username || u.email === username);
      if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ error: 'invalid_grant', error_description: 'Invalid username or password' });
      }
      if (user.status === 'SUSPENDED' || user.status === 'LOCKED') {
        return res.status(403).json({ error: 'invalid_grant', error_description: 'Account is suspended or locked' });
      }
      const oauthResult = generateOAuthAccessToken(user);
      const jwtResult = generateTokens(user);
      return res.json({
        access_token: jwtResult.accessToken,
        expires_in: jwtResult.expiresIn,
        refresh_expires_in: 0,
        refresh_token: jwtResult.refreshToken,
        token_type: 'Bearer',
        'not-before-policy': 0,
        session_state: uuidv4().slice(0, 8),
        scope: scope || 'openid profile email',
        oauth_token: oauthResult.oauthToken,
        oauth_token_secret: oauthResult.oauthTokenSecret
      });
    }

    if (grant_type === 'refresh_token') {
      if (!refresh_token) {
        return res.status(400).json({ error: 'invalid_request', error_description: 'Missing refresh_token' });
      }
      const stored = tokens[refresh_token];
      if (!stored || stored.expiresAt < Date.now()) {
        return res.status(401).json({ error: 'invalid_grant', error_description: 'Invalid or expired refresh token' });
      }
      const user = (db.users || []).find(u => u.id === stored.userId);
      if (!user) {
        return res.status(401).json({ error: 'invalid_grant', error_description: 'User not found' });
      }
      const jwtResult = generateTokens(user);
      return res.json({
        access_token: jwtResult.accessToken,
        expires_in: jwtResult.expiresIn,
        refresh_expires_in: 0,
        refresh_token: jwtResult.refreshToken,
        token_type: 'Bearer',
        'not-before-policy': 0,
        session_state: uuidv4().slice(0, 8),
        scope: scope || 'openid profile email'
      });
    }

    if (grant_type === 'client_credentials') {
      if (!client_id) {
        return res.status(400).json({ error: 'invalid_request', error_description: 'Missing client_id' });
      }
      const client = oauthClients[client_id];
      if (!client) {
        return res.status(401).json({ error: 'unauthorized_client', error_description: 'Unknown client' });
      }
      const adminUser = (db.users || []).find(u => u.role === 'ADMIN');
      const jwtResult = adminUser ? generateTokens(adminUser) : { accessToken: '', refreshToken: '', expiresIn: 0 };
      return res.json({
        access_token: jwtResult.accessToken,
        expires_in: jwtResult.expiresIn,
        refresh_expires_in: 0,
        refresh_token: jwtResult.refreshToken,
        token_type: 'Bearer',
        'not-before-policy': 0,
        session_state: uuidv4().slice(0, 8),
        scope: scope || 'openid profile email'
      });
    }

    return res.status(400).json({ error: 'unsupported_grant_type', error_description: `Grant type '${grant_type}' not supported` });
  } catch (err) {
    res.status(500).json({ error: 'server_error', error_description: err.message });
  }
});

// ─── USERS ───────────────────────────────────────────────────────────────────

crudRoutes('users', { searchFields: ['username', 'email', 'firstName', 'lastName', 'phone'] });

// ─── ROLES ───────────────────────────────────────────────────────────────────

crudRoutes('roles', { searchFields: ['name', 'description'] });

// ─── PERMISSIONS ─────────────────────────────────────────────────────────────

crudRoutes('permissions', { searchFields: ['name', 'description', 'resource'] });

// ─── DEPARTMENTS ─────────────────────────────────────────────────────────────

crudRoutes('departments', { searchFields: ['name', 'code'] });

// ─── TEAMS ───────────────────────────────────────────────────────────────────

crudRoutes('teams', { searchFields: ['name', 'department'] });

// ─── CUSTOMERS ───────────────────────────────────────────────────────────────

crudRoutes('customers', { searchFields: ['name', 'email', 'phone', 'company', 'industry'] });

app.get('/api/customers/:id/contacts', (req, res) => {
  try {
    const contacts = (db.contacts || []).filter(c => c.customerId === req.params.id);
    res.json({ data: contacts, count: contacts.length, timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.get('/api/customers/:id/addresses', (req, res) => {
  try {
    const addresses = (db.addresses || []).filter(a => a.customerId === req.params.id);
    res.json({ data: addresses, count: addresses.length, timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.get('/api/customers/:id/notes', (req, res) => {
  const notes = (db.notes || []).filter(n => n.customerId === req.params.id);
  res.json({ data: notes, count: notes.length, timestamp: now() });
});

app.get('/api/customers/:id/activities', (req, res) => {
  const activities = (db.activities || []).filter(a => a.customerId === req.params.id);
  res.json({ data: activities, count: activities.length, timestamp: now() });
});

app.get('/api/customers/:id/orders', (req, res) => {
  const orders = (db.orders || []).filter(o => o.customerId === req.params.id);
  res.json({ data: orders, count: orders.length, timestamp: now() });
});

app.get('/api/customers/:id/invoices', (req, res) => {
  const invoices = (db.invoices || []).filter(i => i.customerId === req.params.id);
  res.json({ data: invoices, count: invoices.length, timestamp: now() });
});

app.get('/api/customers/:id/payments', (req, res) => {
  const payments = (db.payments || []).filter(p => p.customerId === req.params.id);
  res.json({ data: payments, count: payments.length, timestamp: now() });
});

app.get('/api/customers/:id/tickets', (req, res) => {
  const tickets = (db.tickets || []).filter(t => t.customerId === req.params.id);
  res.json({ data: tickets, count: tickets.length, timestamp: now() });
});

app.get('/api/customers/:id/documents', (req, res) => {
  res.json({ data: [], message: 'Documents feature', timestamp: now() });
});

app.get('/api/customers/:id/timeline', (req, res) => {
  const customer = (db.customers || []).find(c => c.id === req.params.id);
  if (!customer) return res.status(404).json(errorResponse(404, 'Not Found', 'Customer not found', req));
  const timeline = [
    ...(db.activities || []).filter(a => a.customerId === req.params.id).map(a => ({ ...a, _type: 'activity' })),
    ...(db.notes || []).filter(n => n.customerId === req.params.id).map(n => ({ ...n, _type: 'note' })),
    ...(db.orders || []).filter(o => o.customerId === req.params.id).map(o => ({ ...o, _type: 'order' })),
    ...(db.invoices || []).filter(i => i.customerId === req.params.id).map(i => ({ ...i, _type: 'invoice' })),
    ...(db.payments || []).filter(p => p.customerId === req.params.id).map(p => ({ ...p, _type: 'payment' })),
    ...(db.tickets || []).filter(t => t.customerId === req.params.id).map(t => ({ ...t, _type: 'ticket' }))
  ].sort((a, b) => new Date(b.createdDate || b.createdAt) - new Date(a.createdDate || a.createdAt));
  res.json({ data: timeline, count: timeline.length, timestamp: now() });
});

app.get('/api/customers/:id/history', (req, res) => {
  const history = (db.auditLogs || []).filter(l => l.resourceId === req.params.id && l.resourceType === 'Customer');
  res.json({ data: history, count: history.length, timestamp: now() });
});

app.get('/api/customers/:id/full-profile', (req, res) => {
  const customer = (db.customers || []).find(c => c.id === req.params.id);
  if (!customer) return res.status(404).json(errorResponse(404, 'Not Found', 'Customer not found', req));
  res.json({
    data: {
      customer,
      contacts: (db.contacts || []).filter(c => c.customerId === req.params.id),
      addresses: (db.addresses || []).filter(a => a.customerId === req.params.id),
      notes: (db.notes || []).filter(n => n.customerId === req.params.id),
      activities: (db.activities || []).filter(a => a.customerId === req.params.id),
      orders: (db.orders || []).filter(o => o.customerId === req.params.id),
      invoices: (db.invoices || []).filter(i => i.customerId === req.params.id),
      payments: (db.payments || []).filter(p => p.customerId === req.params.id),
      tickets: (db.tickets || []).filter(t => t.customerId === req.params.id)
    },
    timestamp: now()
  });
});

// ─── CONTACTS ────────────────────────────────────────────────────────────────

crudRoutes('contacts', { searchFields: ['firstName', 'lastName', 'email', 'phone'] });

// ─── ADDRESSES ───────────────────────────────────────────────────────────────

crudRoutes('addresses', { searchFields: ['addressLine1', 'city', 'state', 'country', 'zipCode'] });

// ─── NOTES ───────────────────────────────────────────────────────────────────

crudRoutes('notes', { searchFields: ['title', 'content'] });

// ─── ACTIVITIES ──────────────────────────────────────────────────────────────

crudRoutes('activities', { searchFields: ['subject', 'description'] });

// ─── LEADS ───────────────────────────────────────────────────────────────────

crudRoutes('leads', { searchFields: ['firstName', 'lastName', 'email', 'phone', 'company'] });

app.post('/api/leads/:id/assign', (req, res) => {
  try {
    const lead = (db.leads || []).find(l => l.id === req.params.id);
    if (!lead) return res.status(404).json(errorResponse(404, 'Not Found', 'Lead not found', req));
    const { ownerId } = req.body;
    if (!ownerId) return res.status(400).json(errorResponse(400, 'Bad Request', 'ownerId is required', req));
    const newOwner = (db.users || []).find(u => u.id === ownerId);
    if (!newOwner) return res.status(404).json(errorResponse(404, 'Not Found', 'User not found', req));
    lead.owner = ownerId;
    lead.modifiedBy = req.user?.id;
    lead.modifiedDate = now();
    lead.version = (lead.version || 0) + 1;
    saveDatabase();
    res.json({ data: lead, message: `Lead assigned to ${newOwner.firstName} ${newOwner.lastName}`, timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.post('/api/leads/:id/convert', (req, res) => {
  try {
    const lead = (db.leads || []).find(l => l.id === req.params.id);
    if (!lead) return res.status(404).json(errorResponse(404, 'Not Found', 'Lead not found', req));
    if (lead.status === 'WON' || lead.status === 'LOST' || lead.status === 'DISQUALIFIED') {
      return res.status(400).json(errorResponse(400, 'Bad Request', `Cannot convert lead with status: ${lead.status}`, req));
    }
    const newCustomer = {
      id: generateId(), name: `${lead.firstName} ${lead.lastName}`, email: lead.email,
      phone: lead.phone, company: lead.company || '', industry: lead.industry || '',
      status: 'ACTIVE', source: lead.source, ownerId: lead.owner,
      createdBy: req.user?.id || 'system', modifiedBy: req.user?.id || 'system',
      createdDate: now(), modifiedDate: now(), version: 1
    };
    db.customers.push(newCustomer);
    lead.status = 'WON';
    lead.convertedToCustomerId = newCustomer.id;
    lead.convertedDate = now();
    lead.modifiedDate = now();
    saveDatabase();
    res.json({
      data: { lead, customer: newCustomer },
      message: 'Lead converted to customer successfully',
      timestamp: now()
    });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.post('/api/leads/:id/merge', (req, res) => {
  try {
    const { targetLeadId } = req.body;
    if (!targetLeadId) return res.status(400).json(errorResponse(400, 'Bad Request', 'targetLeadId is required', req));
    const source = (db.leads || []).find(l => l.id === req.params.id);
    const target = (db.leads || []).find(l => l.id === targetLeadId);
    if (!source || !target) return res.status(404).json(errorResponse(404, 'Not Found', 'One or both leads not found', req));
    const merged = { ...target, ...source, id: target.id, mergedFrom: [source.id], modifiedDate: now(), version: (target.version || 0) + 1 };
    const idx = db.leads.findIndex(l => l.id === target.id);
    db.leads[idx] = merged;
    const srcIdx = db.leads.findIndex(l => l.id === source.id);
    if (srcIdx !== -1) db.leads.splice(srcIdx, 1);
    saveDatabase();
    res.json({ data: merged, message: 'Leads merged successfully', timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.get('/api/leads/:id/duplicate-check', (req, res) => {
  const lead = (db.leads || []).find(l => l.id === req.params.id);
  if (!lead) return res.status(404).json(errorResponse(404, 'Not Found', 'Lead not found', req));
  const duplicates = (db.leads || []).filter(l =>
    l.id !== lead.id && (l.email === lead.email || l.phone === lead.phone)
  );
  res.json({ data: { isDuplicate: duplicates.length > 0, duplicates }, timestamp: now() });
});

app.get('/api/leads/:id/history', (req, res) => {
  const history = (db.auditLogs || []).filter(l => l.resourceId === req.params.id && l.resourceType === 'Lead');
  res.json({ data: history, count: history.length, timestamp: now() });
});

app.get('/api/leads/:id/timeline', (req, res) => {
  const lead = (db.leads || []).find(l => l.id === req.params.id);
  if (!lead) return res.status(404).json(errorResponse(404, 'Not Found', 'Lead not found', req));
  const timeline = [
    ...(db.activities || []).filter(a => a.customerId === lead.id).map(a => ({ ...a, _type: 'activity' })),
    ...(db.notes || []).filter(n => n.customerId === lead.id).map(n => ({ ...n, _type: 'note' }))
  ].sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
  res.json({ data: timeline, count: timeline.length, timestamp: now() });
});

// ─── OPPORTUNITIES ──────────────────────────────────────────────────────────

crudRoutes('opportunities', { searchFields: ['name', 'customerName'] });

// ─── PRODUCTS ────────────────────────────────────────────────────────────────

crudRoutes('products', { searchFields: ['name', 'sku', 'category'] });

// ─── QUOTES ──────────────────────────────────────────────────────────────────

crudRoutes('quotes', { searchFields: ['quoteNumber', 'customerName'] });

// ─── ORDERS ──────────────────────────────────────────────────────────────────

crudRoutes('orders', { searchFields: ['orderNumber', 'customerId'] });

// ─── SHIPMENTS ──────────────────────────────────────────────────────────────

crudRoutes('shipments', { searchFields: ['shipmentNumber', 'orderNumber', 'trackingNumber'] });

// ─── INVOICES ────────────────────────────────────────────────────────────────

crudRoutes('invoices', { searchFields: ['invoiceNumber', 'customerId'] });

// ─── PAYMENTS ────────────────────────────────────────────────────────────────

crudRoutes('payments', { searchFields: ['paymentNumber', 'transactionId'] });

// ─── CAMPAIGNS ───────────────────────────────────────────────────────────────

crudRoutes('campaigns', { searchFields: ['name', 'type'] });

// ─── EMAIL TEMPLATES ─────────────────────────────────────────────────────────

crudRoutes('emailTemplates', { searchFields: ['name', 'subject'] });

// ─── NOTIFICATIONS ───────────────────────────────────────────────────────────

crudRoutes('notifications', { searchFields: ['title', 'message'] });

// ─── TASKS ───────────────────────────────────────────────────────────────────

crudRoutes('tasks', { searchFields: ['title', 'description'] });

app.post('/api/tasks/:id/assign', (req, res) => {
  try {
    const task = (db.tasks || []).find(t => t.id === req.params.id);
    if (!task) return res.status(404).json(errorResponse(404, 'Not Found', 'Task not found', req));
    const { assignee } = req.body;
    if (!assignee) return res.status(400).json(errorResponse(400, 'Bad Request', 'assignee is required', req));
    const user = (db.users || []).find(u => u.id === assignee);
    task.assignee = assignee;
    task.assigneeName = user ? `${user.firstName} ${user.lastName}` : 'Unknown';
    task.modifiedDate = now();
    task.version = (task.version || 0) + 1;
    saveDatabase();
    res.json({ data: task, message: 'Task assigned successfully', timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.post('/api/tasks/:id/reassign', (req, res) => {
  return app.routes.find(r => r.path === '/api/tasks/:id/assign').handler(req, res);
});

app.post('/api/tasks/:id/close', (req, res) => {
  try {
    const task = (db.tasks || []).find(t => t.id === req.params.id);
    if (!task) return res.status(404).json(errorResponse(404, 'Not Found', 'Task not found', req));
    task.status = 'DONE';
    task.completedDate = now();
    task.modifiedDate = now();
    task.version = (task.version || 0) + 1;
    saveDatabase();
    res.json({ data: task, message: 'Task closed successfully', timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.get('/api/tasks/:id/comments', (req, res) => {
  const comments = (db.comments || []).filter(c => c.parentId === req.params.id && c.parentType === 'task');
  res.json({ data: comments, count: comments.length, timestamp: now() });
});

// ─── MEETINGS ───────────────────────────────────────────────────────────────

crudRoutes('meetings', { searchFields: ['title', 'description'] });

// ─── CALENDAR ───────────────────────────────────────────────────────────────

crudRoutes('calendarEvents', { searchFields: ['title', 'description'] });

// ─── SUPPORT TICKETS ─────────────────────────────────────────────────────────

crudRoutes('tickets', { searchFields: ['subject', 'ticketNumber', 'customerName', 'customerEmail'] });

app.post('/api/tickets/:id/escalate', (req, res) => {
  try {
    const ticket = (db.tickets || []).find(t => t.id === req.params.id);
    if (!ticket) return res.status(404).json(errorResponse(404, 'Not Found', 'Ticket not found', req));
    ticket.escalationLevel = (ticket.escalationLevel || 0) + 1;
    ticket.escalatedAt = now();
    ticket.status = 'ESCALATED';
    ticket.priority = 'CRITICAL';
    ticket.modifiedDate = now();
    ticket.version = (ticket.version || 0) + 1;
    saveDatabase();
    res.json({ data: ticket, message: 'Ticket escalated', timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

app.get('/api/tickets/:id/comments', (req, res) => {
  const comments = (db.comments || []).filter(c => c.parentId === req.params.id && c.parentType === 'ticket');
  res.json({ data: comments, count: comments.length, timestamp: now() });
});

app.get('/api/tickets/:id/timeline', (req, res) => {
  const ticket = (db.tickets || []).find(t => t.id === req.params.id);
  if (!ticket) return res.status(404).json(errorResponse(404, 'Not Found', 'Ticket not found', req));
  const timeline = [
    ...(db.comments || []).filter(c => c.parentId === req.params.id && c.parentType === 'ticket').map(c => ({ ...c, _type: 'comment' })),
    ...(db.auditLogs || []).filter(l => l.resourceId === req.params.id && l.resourceType === 'Ticket').map(l => ({ ...l, _type: 'audit' }))
  ].sort((a, b) => new Date(b.createdDate || b.timestamp) - new Date(a.createdDate || a.timestamp));
  res.json({ data: timeline, count: timeline.length, timestamp: now() });
});

// ─── COMMENTS ────────────────────────────────────────────────────────────────

crudRoutes('comments', { searchFields: ['content'] });

// ─── ATTACHMENTS ─────────────────────────────────────────────────────────────

app.post('/api/attachments/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json(errorResponse(400, 'Bad Request', 'No file uploaded', req));
  const attachment = {
    id: generateId(),
    originalName: req.file.originalname,
    filename: req.file.filename,
    mimetype: req.file.mimetype,
    size: req.file.size,
    path: `/uploads/${req.file.filename}`,
    uploadedBy: req.user?.id || 'anonymous',
    uploadedAt: now()
  };
  if (!db.attachments) db.attachments = [];
  db.attachments.push(attachment);
  saveDatabase();
  res.status(201).json({ data: attachment, message: 'File uploaded successfully', timestamp: now() });
});

app.post('/api/attachments/upload-multiple', upload.array('files', 10), (req, res) => {
  if (!req.files || req.files.length === 0) return res.status(400).json(errorResponse(400, 'Bad Request', 'No files uploaded', req));
  const attachments = req.files.map(file => ({
    id: generateId(),
    originalName: file.originalname,
    filename: file.filename,
    mimetype: file.mimetype,
    size: file.size,
    path: `/uploads/${file.filename}`,
    uploadedBy: req.user?.id || 'anonymous',
    uploadedAt: now()
  }));
  if (!db.attachments) db.attachments = [];
  db.attachments.push(...attachments);
  saveDatabase();
  res.status(201).json({ data: attachments, message: `${attachments.length} files uploaded`, timestamp: now() });
});

app.get('/api/attachments/:id/download', (req, res) => {
  const attachment = (db.attachments || []).find(a => a.id === req.params.id);
  if (!attachment) return res.status(404).json(errorResponse(404, 'Not Found', 'Attachment not found', req));
  const filePath = path.join(__dirname, 'uploads', attachment.filename);
  if (!fs.existsSync(filePath)) return res.status(404).json(errorResponse(404, 'Not Found', 'File not found on disk', req));
  res.download(filePath, attachment.originalName);
});

app.delete('/api/attachments/:id', (req, res) => {
  try {
    const idx = (db.attachments || []).findIndex(a => a.id === req.params.id);
    if (idx === -1) return res.status(404).json(errorResponse(404, 'Not Found', 'Attachment not found', req));
    const attachment = db.attachments[idx];
    const filePath = path.join(__dirname, 'uploads', attachment.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    db.attachments.splice(idx, 1);
    saveDatabase();
    res.json({ message: 'Attachment deleted', timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

// ─── AUDIT LOGS ──────────────────────────────────────────────────────────────

app.get('/api/audit-logs', paginate, (req, res) => {
  try {
    let logs = db.auditLogs || [];
    if (req.query.action) logs = logs.filter(l => l.action === req.query.action);
    if (req.query.resourceType) logs = logs.filter(l => l.resourceType === req.query.resourceType);
    if (req.query.performedBy) logs = logs.filter(l => l.performedBy === req.query.performedBy);
    if (req.query.startDate) logs = logs.filter(l => new Date(l.timestamp) >= new Date(req.query.startDate));
    if (req.query.endDate) logs = logs.filter(l => new Date(l.timestamp) <= new Date(req.query.endDate));
    if (req.pagination.sort) logs = sortData(logs, req.pagination.sort, req.pagination.order);
    const total = logs.length;
    const paginated = logs.slice(req.pagination.offset, req.pagination.offset + req.pagination.size);
    res.json(paginatedResponse(paginated, total, req.pagination));
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

// ─── LOGIN HISTORY ───────────────────────────────────────────────────────────

app.get('/api/login-history', paginate, (req, res) => {
  try {
    let history = db.loginHistory || [];
    if (req.query.userId) history = history.filter(h => h.userId === req.query.userId);
    if (req.query.status) history = history.filter(h => h.status === req.query.status);
    if (req.pagination.sort) history = sortData(history, req.pagination.sort, req.pagination.order);
    const total = history.length;
    const paginated = history.slice(req.pagination.offset, req.pagination.offset + req.pagination.size);
    res.json(paginatedResponse(paginated, total, req.pagination));
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

// ─── DASHBOARD ───────────────────────────────────────────────────────────────

app.get('/api/dashboard', (req, res) => {
  const nowDate = new Date();
  const currentYear = nowDate.getFullYear();
  const currentMonth = nowDate.getMonth();

  const monthlyRevenue = Array.from({ length: 12 }, (_, i) => {
    const monthInvoices = (db.invoices || []).filter(inv => {
      const d = new Date(inv.createdDate);
      return d.getFullYear() === currentYear && d.getMonth() === i && inv.status === 'PAID';
    });
    return { month: new Date(currentYear, i).toLocaleString('default', { month: 'short' }), revenue: monthInvoices.reduce((s, inv) => s + inv.total, 0) };
  });

  const quarterlyRevenue = [0, 1, 2, 3].map(q => {
    const qInvoices = (db.invoices || []).filter(inv => {
      const d = new Date(inv.createdDate);
      const quarter = Math.floor(d.getMonth() / 3);
      return d.getFullYear() === currentYear && quarter === q && inv.status === 'PAID';
    });
    return { quarter: `Q${q + 1}`, revenue: qInvoices.reduce((s, inv) => s + inv.total, 0) };
  });

  const yearlyRevenue = Array.from({ length: 5 }, (_, i) => {
    const year = currentYear - 4 + i;
    const yearInvoices = (db.invoices || []).filter(inv => {
      const d = new Date(inv.createdDate);
      return d.getFullYear() === year && inv.status === 'PAID';
    });
    return { year: String(year), revenue: yearInvoices.reduce((s, inv) => s + inv.total, 0) };
  });

  const salesByAssignee = {};
  (db.leads || []).filter(l => l.status === 'WON').forEach(l => {
    salesByAssignee[l.owner] = (salesByAssignee[l.owner] || 0) + (l.expectedRevenue || 0);
  });

  const topSales = Object.entries(salesByAssignee)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([userId, revenue]) => {
      const user = (db.users || []).find(u => u.id === userId);
      return { userId, name: user ? `${user.firstName} ${user.lastName}` : 'Unknown', revenue };
    });

  const productSales = {};
  (db.orders || []).forEach(order => {
    (order.items || []).forEach(item => {
      productSales[item.productName] = (productSales[item.productName] || 0) + item.quantity;
    });
  });
  const topProducts = Object.entries(productSales)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([name, quantity]) => ({ name, quantity }));

  const totalRevenue = (db.invoices || []).filter(i => i.status === 'PAID').reduce((s, i) => s + i.total, 0);
  const openTickets = (db.tickets || []).filter(t => t.status === 'OPEN' || t.status === 'IN_PROGRESS' || t.status === 'WAITING_ON_CUSTOMER').length;
  const totalLeads = (db.leads || []).length;
  const wonLeads = (db.leads || []).filter(l => l.status === 'WON').length;
  const conversionRate = totalLeads > 0 ? ((wonLeads / totalLeads) * 100).toFixed(1) : 0;
  const pendingTasks = (db.tasks || []).filter(t => t.status !== 'DONE' && t.status !== 'CANCELLED').length;

  res.json({
    data: {
      summary: {
        totalRevenue,
        totalCustomers: (db.customers || []).length,
        totalLeads,
        conversionRate: parseFloat(conversionRate),
        openTickets,
        pendingTasks,
        totalOrders: (db.orders || []).length,
        totalProducts: (db.products || []).length,
        activeUsers: (db.users || []).filter(u => u.status === 'ACTIVE').length
      },
      topSales,
      topProducts,
      monthlyRevenue,
      quarterlyRevenue,
      yearlyRevenue,
      recentActivities: (db.activities || []).sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate)).slice(0, 10),
      recentOrders: (db.orders || []).sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate)).slice(0, 5)
    },
    timestamp: now()
  });
});

// ─── BULK OPERATIONS ─────────────────────────────────────────────────────────

app.post('/api/bulk/:resource', (req, res) => {
  try {
    const { resource } = req.params;
    const { ids, action, data } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json(errorResponse(400, 'Bad Request', 'ids array is required', req));
    }
    const results = { success: [], failed: [] };
    ids.forEach(id => {
      const idx = (db[resource] || []).findIndex(item => item.id === id);
      if (idx === -1) {
        results.failed.push({ id, reason: 'Not found' });
        return;
      }
      if (action === 'delete') {
        db[resource].splice(idx, 1);
        results.success.push({ id, action: 'deleted' });
      } else if (action === 'update' && data) {
        db[resource][idx] = { ...db[resource][idx], ...data, modifiedDate: now(), version: (db[resource][idx].version || 0) + 1 };
        results.success.push({ id, action: 'updated' });
      }
    });
    saveDatabase();
    res.json({ data: results, totalRequested: ids.length, successCount: results.success.length, failedCount: results.failed.length, timestamp: now() });
  } catch (err) {
    res.status(500).json(errorResponse(500, 'Internal Server Error', err.message, req));
  }
});

// ─── SWAGGER ─────────────────────────────────────────────────────────────────

let swaggerDocument = null;
const swaggerPath = path.join(__dirname, 'swagger', 'openapi.yaml');
try {
  const swaggerContent = fs.readFileSync(swaggerPath, 'utf-8');
  swaggerDocument = YAML.parse(swaggerContent);
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, { explorer: true }));
  app.get('/swagger.json', (req, res) => res.json(swaggerDocument));
  console.log('📖 Swagger UI available at /api-docs');
} catch (err) {
  console.warn('⚠️  Swagger file not found at', swaggerPath);
  app.get('/api-docs', (req, res) => res.json({ message: 'Swagger not configured', timestamp: now() }));
}

// ─── 404 HANDLER ─────────────────────────────────────────────────────────────

app.use((req, res) => {
  res.status(404).json(errorResponse(404, 'Not Found', `Route ${req.method} ${req.originalUrl} not found`, req));
});

// ─── ERROR HANDLER ───────────────────────────────────────────────────────────

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json(errorResponse(err.status || 500, 'Internal Server Error', err.message || 'An unexpected error occurred', req));
});

// ─── START ───────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`\n🚀 CRM Mock Backend running on http://localhost:${PORT}`);
  console.log(`📖 API Docs: http://localhost:${PORT}/api-docs`);
  console.log(`🏥 Health: http://localhost:${PORT}/api/health`);
  console.log(`✅ ${Object.keys(db).reduce((s, k) => s + (db[k]?.length || 0), 0).toLocaleString()} records loaded\n`);
});
