const fs = require('fs');
const path = require('path');

function logger(req, res, next) {
  const start = Date.now();
  const { method, originalUrl } = req;
  const timestamp = new Date().toISOString();
  
  const logDir = path.join(__dirname, '..', 'logs');
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }

  res.on('finish', () => {
    const duration = Date.now() - start;
    const logEntry = `[${timestamp}] ${method} ${originalUrl} ${res.statusCode} ${duration}ms\n`;
    const logFile = path.join(logDir, `access-${new Date().toISOString().split('T')[0]}.log`);
    fs.appendFileSync(logFile, logEntry);
  });

  next();
}

module.exports = logger;
