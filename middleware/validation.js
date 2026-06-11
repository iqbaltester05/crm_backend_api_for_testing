const { v4: uuidv4 } = require('uuid');

function validate(schema) {
  return (req, res, next) => {
    if (!schema) return next();
    const errors = [];
    const data = req.body || {};
    
    if (schema.required) {
      for (const field of schema.required) {
        if (data[field] === undefined || data[field] === null || data[field] === '') {
          errors.push({ field, message: `${field} is required` });
        }
      }
    }
    
    if (schema.properties) {
      for (const [field, rules] of Object.entries(schema.properties)) {
        if (data[field] !== undefined && data[field] !== null) {
          if (rules.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data[field])) {
            errors.push({ field, message: `${field} must be a valid email` });
          }
          if (rules.minLength && String(data[field]).length < rules.minLength) {
            errors.push({ field, message: `${field} must be at least ${rules.minLength} characters` });
          }
          if (rules.maxLength && String(data[field]).length > rules.maxLength) {
            errors.push({ field, message: `${field} must not exceed ${rules.maxLength} characters` });
          }
          if (rules.enum && !rules.enum.includes(data[field])) {
            errors.push({ field, message: `${field} must be one of: ${rules.enum.join(', ')}` });
          }
          if (rules.type === 'number' && isNaN(Number(data[field]))) {
            errors.push({ field, message: `${field} must be a number` });
          }
          if (rules.type === 'array' && !Array.isArray(data[field])) {
            errors.push({ field, message: `${field} must be an array` });
          }
          if (rules.type === 'object' && (typeof data[field] !== 'object' || Array.isArray(data[field]))) {
            errors.push({ field, message: `${field} must be an object` });
          }
        }
      }
    }
    
    if (errors.length > 0) {
      return res.status(422).json({
        timestamp: new Date().toISOString(),
        status: 422,
        error: 'Unprocessable Entity',
        message: 'Validation failed',
        errors,
        path: req.originalUrl,
        traceId: uuidv4()
      });
    }
    next();
  };
}

const schemas = {
  userCreate: {
    required: ['username', 'email', 'password', 'firstName', 'lastName'],
    properties: {
      email: { type: 'email' },
      password: { minLength: 6 },
      username: { minLength: 3 }
    }
  },
  userUpdate: {
    properties: {
      email: { type: 'email' }
    }
  },
  customerCreate: {
    required: ['name', 'email'],
    properties: {
      email: { type: 'email' },
      name: { minLength: 1 }
    }
  },
  leadCreate: {
    required: ['firstName', 'lastName', 'email'],
    properties: { email: { type: 'email' } }
  },
  productCreate: {
    required: ['name', 'price'],
    properties: {
      price: { type: 'number' },
      name: { minLength: 1 }
    }
  },
  orderCreate: {
    required: ['customerId', 'items'],
    properties: {
      items: { type: 'array' }
    }
  }
};

module.exports = { validate, schemas };
