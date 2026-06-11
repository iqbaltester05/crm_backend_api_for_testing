const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const JWT_SECRET = process.env.JWT_SECRET || 'crm-mock-backend-secret-key-2024';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'crm-mock-refresh-secret-key-2024';
const JWT_EXPIRY = '1h';
const JWT_REFRESH_EXPIRY = '7d';

const tokens = {};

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

function authenticate(req, res, next) {
  const publicPaths = [
    '/', '/api/health', '/api/login', '/api/logout', '/api/refresh-token',
    '/api/forgot-password', '/api/reset-password',
    '/login', '/logout', '/refresh-token', '/forgot-password', '/reset-password',
    '/api-docs', '/api-docs/', '/swagger', '/swagger.json'
  ];
  if (publicPaths.includes(req.path) || req.path.startsWith('/api-docs') || req.path === '/swagger.json') {
    return next();
  }
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      timestamp: new Date().toISOString(),
      status: 401,
      error: 'Unauthorized',
      message: 'Missing or invalid authorization header',
      path: req.originalUrl,
      traceId: uuidv4()
    });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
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

module.exports = { authenticate, requireRole, generateTokens, tokens, JWT_SECRET, JWT_REFRESH_SECRET };
