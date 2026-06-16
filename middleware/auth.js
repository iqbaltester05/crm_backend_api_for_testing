const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');

const JWT_SECRET = process.env.JWT_SECRET || 'crm-mock-backend-secret-key-2024';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'crm-mock-refresh-secret-key-2024';
const JWT_EXPIRY = '1h';
const JWT_REFRESH_EXPIRY = '7d';

const tokens = {};

// OAuth 1.0 stores
const oauthClients = {};
const oauthAccessTokens = {};

const CONSUMER_KEY = process.env.OAUTH_CONSUMER_KEY || 'crm-mock-consumer';
const CONSUMER_SECRET = process.env.OAUTH_CONSUMER_SECRET || 'crm-mock-consumer-secret';

if (!oauthClients[CONSUMER_KEY]) {
  oauthClients[CONSUMER_KEY] = {
    name: 'CRM Mock Client',
    consumerKey: CONSUMER_KEY,
    consumerSecret: CONSUMER_SECRET,
    createdAt: new Date().toISOString()
  };
}

function generateTokens(user) {
  const accessToken = jwt.sign(
    { id: user.id, email: user.email, role: user.role, username: user.username },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRY }
  );
  const refreshToken = uuidv4();
  tokens[refreshToken] = { userId: user.id, expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000 };
  return { accessToken, refreshToken, expiresIn: 3600 };
}

function generateOAuthAccessToken(user) {
  const accessToken = uuidv4();
  const accessTokenSecret = crypto.randomBytes(20).toString('hex');
  oauthAccessTokens[accessToken] = {
    userId: user.id,
    accessTokenSecret,
    createdAt: Date.now(),
    expiresAt: Date.now() + 24 * 60 * 60 * 1000
  };
  return { oauthToken: accessToken, oauthTokenSecret: accessTokenSecret };
}

function parseOAuthHeader(header) {
  if (!header || !header.startsWith('OAuth ')) return null;
  const params = {};
  header.slice(6).split(',').forEach(pair => {
    const eqIdx = pair.indexOf('=');
    if (eqIdx === -1) return;
    const key = pair.slice(0, eqIdx).trim();
    let value = pair.slice(eqIdx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    }
    params[key] = value;
  });
  return params;
}

function computeOAuthSignature(method, url, params, consumerSecret, tokenSecret) {
  const sortedKeys = Object.keys(params).filter(k => k !== 'oauth_signature').sort();
  const paramString = sortedKeys.map(k => `${encodeURIComponent(k)}=${encodeURIComponent(params[k])}`).join('&');
  const signatureBase = `${method.toUpperCase()}&${encodeURIComponent(url)}&${encodeURIComponent(paramString)}`;
  const signingKey = `${encodeURIComponent(consumerSecret)}&${tokenSecret ? encodeURIComponent(tokenSecret) : ''}`;
  return crypto.createHmac('sha1', signingKey).update(signatureBase).digest('base64');
}

function authenticate(req, res, next) {
  const publicPaths = [
    '/', '/api/health', '/api/login', '/api/logout', '/api/refresh-token',
    '/api/forgot-password', '/api/reset-password',
    '/api/oauth/token',
    '/login', '/logout', '/refresh-token', '/forgot-password', '/reset-password',
    '/api-docs', '/api-docs/', '/swagger', '/swagger.json'
  ];
  if (publicPaths.includes(req.path) || req.path.startsWith('/api-docs') || req.path === '/swagger.json') {
    return next();
  }
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({
      timestamp: new Date().toISOString(),
      status: 401,
      error: 'Unauthorized',
      message: 'Missing authorization header',
      path: req.originalUrl,
      traceId: uuidv4()
    });
  }

  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      return next();
    } catch (err) {
      return res.status(401).json({
        timestamp: new Date().toISOString(),
        status: 401,
        error: 'Unauthorized',
        message: 'Token expired or invalid',
        path: req.originalUrl,
        traceId: uuidv4()
      });
    }
  }

  if (authHeader.startsWith('OAuth ')) {
    const oauthParams = parseOAuthHeader(authHeader);
    if (!oauthParams || !oauthParams.oauth_token) {
      return res.status(401).json({
        timestamp: new Date().toISOString(),
        status: 401,
        error: 'Unauthorized',
        message: 'Invalid OAuth authorization header',
        path: req.originalUrl,
        traceId: uuidv4()
      });
    }

    const accessTokenData = oauthAccessTokens[oauthParams.oauth_token];
    if (!accessTokenData) {
      return res.status(401).json({
        timestamp: new Date().toISOString(),
        status: 401,
        error: 'Unauthorized',
        message: 'Invalid or expired OAuth access token',
        path: req.originalUrl,
        traceId: uuidv4()
      });
    }
    if (accessTokenData.expiresAt < Date.now()) {
      delete oauthAccessTokens[oauthParams.oauth_token];
      return res.status(401).json({
        timestamp: new Date().toISOString(),
        status: 401,
        error: 'Unauthorized',
        message: 'OAuth access token expired',
        path: req.originalUrl,
        traceId: uuidv4()
      });
    }

    const resolvedUser = accessTokenData.userId;
    if (typeof resolvedUser === 'object') {
      req.user = resolvedUser;
    } else {
      req.user = { id: resolvedUser };
    }

    const db = req.app ? req.app.locals.db : null;
    if (db && db.users) {
      const fullUser = db.users.find(u => u.id === req.user.id);
      if (fullUser) {
        req.user = {
          id: fullUser.id,
          email: fullUser.email,
          role: fullUser.role,
          username: fullUser.username,
          firstName: fullUser.firstName,
          lastName: fullUser.lastName
        };
      }
    }
    return next();
  }

  return res.status(401).json({
    timestamp: new Date().toISOString(),
    status: 401,
    error: 'Unauthorized',
    message: 'Unsupported authorization type',
    path: req.originalUrl,
    traceId: uuidv4()
  });
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        timestamp: new Date().toISOString(), status: 401, error: 'Unauthorized',
        message: 'Authentication required', path: req.originalUrl, traceId: uuidv4()
      });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        timestamp: new Date().toISOString(), status: 403, error: 'Forbidden',
        message: `Required role: ${roles.join(' or ')}`, path: req.originalUrl, traceId: uuidv4()
      });
    }
    next();
  };
}

module.exports = {
  authenticate, requireRole, generateTokens, tokens, JWT_SECRET, JWT_REFRESH_SECRET,
  generateOAuthAccessToken,
  oauthClients, oauthAccessTokens, CONSUMER_KEY, CONSUMER_SECRET,
  computeOAuthSignature, parseOAuthHeader
};
