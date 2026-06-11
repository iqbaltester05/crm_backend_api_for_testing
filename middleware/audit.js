const fs = require('fs');
const path = require('path');

function audit(action, resourceType, resourceId, details = {}) {
  return (req, res, next) => {
    const originalJson = res.json.bind(res);
    res.json = function (body) {
      const auditEntry = {
        id: require('uuid').v4(),
        timestamp: new Date().toISOString(),
        action,
        resourceType,
        resourceId: resourceId || req.params.id || body?.id || 'unknown',
        performedBy: req.user?.id || 'anonymous',
        performedByEmail: req.user?.email || 'anonymous',
        ip: req.ip || req.connection?.remoteAddress,
        userAgent: req.headers['user-agent'],
        method: req.method,
        path: req.originalUrl,
        statusCode: res.statusCode,
        details: {
          ...details,
          requestBody: req.method !== 'GET' ? sanitizeBody(req.body) : undefined
        }
      };
      
      const logDir = path.join(__dirname, '..', 'logs');
      if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
      }
      const auditFile = path.join(logDir, `audit-${new Date().toISOString().split('T')[0]}.log`);
      fs.appendFileSync(auditFile, JSON.stringify(auditEntry) + '\n');
      
      return originalJson(body);
    };
    next();
  };
}

function sanitizeBody(body) {
  if (!body) return undefined;
  const sanitized = { ...body };
  delete sanitized.password;
  delete sanitized.token;
  delete sanitized.secret;
  return sanitized;
}

module.exports = audit;
