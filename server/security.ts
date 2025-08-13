import { Request, Response, NextFunction } from 'express';
import { body, validationResult, ValidationChain } from 'express-validator';
import crypto from 'crypto';
import rateLimit from 'express-rate-limit';

// Input sanitization middleware
export const sanitizeInput = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Run validations
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Invalid input data',
        errors: errors.array()
      });
    }

    next();
  };
};

// Common validation rules
export const emailValidation = () =>
  body('email')
    .isEmail()
    .normalizeEmail()
    .isLength({ max: 255 })
    .withMessage('Please provide a valid email address');

export const nameValidation = () =>
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .matches(/^[a-zA-Z\s\-'\.]+$/)
    .withMessage('Name must be 2-100 characters and contain only letters, spaces, hyphens, apostrophes, and periods');

export const phoneValidation = () =>
  body('phone')
    .optional()
    .trim()
    .isMobilePhone('any')
    .withMessage('Please provide a valid phone number');

export const messageValidation = () =>
  body('message')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Message must be between 10 and 1000 characters');

export const inquiryTypeValidation = () =>
  body('inquiryType')
    .isIn(['general', 'consultation', 'pricing', 'support'])
    .withMessage('Invalid inquiry type');

// Environment validation
export const validateEnvironment = () => {
  const requiredEnvVars = ['DATABASE_URL'];
  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    throw new Error(`Missing required environment variables: ${missingVars.join(', ')}`);
  }

  // Validate production environment settings
  if (process.env.NODE_ENV === 'production') {
    const productionVars = ['SESSION_SECRET'];
    const missingProdVars = productionVars.filter(varName => 
      !process.env[varName] || process.env[varName] === 'demo-secret-key-change-in-production'
    );
    
    if (missingProdVars.length > 0) {
      console.warn(`⚠️  Production security warning: Set proper values for: ${missingProdVars.join(', ')}`);
    }
  }
};

// Security headers middleware
export const securityHeaders = (req: Request, res: Response, next: NextFunction) => {
  // Remove server information
  res.removeHeader('X-Powered-By');
  
  // Security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  
  // HSTS header for HTTPS
  if (req.secure || req.headers['x-forwarded-proto'] === 'https') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  }
  
  next();
};

// Request logging for security monitoring
export const securityLogger = (req: Request, res: Response, next: NextFunction) => {
  const timestamp = new Date().toISOString();
  const ip = req.ip || req.connection.remoteAddress;
  const userAgent = req.get('User-Agent') || 'Unknown';
  
  // Log suspicious activity
  if (req.path.includes('../') || req.path.includes('..\\') || 
      req.headers['user-agent']?.includes('bot') || 
      req.method === 'OPTIONS' && req.path !== '/') {
    console.warn(`[SECURITY] ${timestamp} - Suspicious request from ${ip}: ${req.method} ${req.path} - UA: ${userAgent}`);
  }
  
  next();
};

// SQL injection prevention middleware
export const preventSQLInjection = (req: Request, res: Response, next: NextFunction) => {
  const suspiciousPatterns = [
    /(\b(ALTER|CREATE|DELETE|DROP|EXEC(UTE)?|INSERT|MERGE|SELECT|UNION|UPDATE)\b)/i,
    /((\%27)|(\')|(--)|(\%23)|(\#))/i,
    /(((\%3D)|(=))[^\n]*((\%27)|(\')|(--)|(\%23)|(#)))/i,
    /(\/\*(.|\n)*\*\/)/i
  ];

  const checkForInjection = (value: string): boolean => {
    return suspiciousPatterns.some(pattern => pattern.test(value));
  };

  const checkObject = (obj: any): boolean => {
    for (const key in obj) {
      if (typeof obj[key] === 'string' && checkForInjection(obj[key])) {
        return true;
      } else if (typeof obj[key] === 'object' && obj[key] !== null) {
        if (checkObject(obj[key])) return true;
      }
    }
    return false;
  };

  if (req.body && checkObject(req.body)) {
    console.warn(`[SECURITY] SQL injection attempt blocked from ${req.ip}: ${JSON.stringify(req.body)}`);
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid input detected' 
    });
  }

  next();
};

// CSRF protection middleware
export const csrfProtection = (req: Request, res: Response, next: NextFunction) => {
  // Skip CSRF for GET, HEAD, OPTIONS
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }

  const origin = req.get('origin');
  const host = req.get('host');

  // In production, validate origin
  if (process.env.NODE_ENV === 'production') {
    const allowedOrigins = [
      `https://${host}`,
      `https://www.${host}`
    ];

    if (origin && !allowedOrigins.includes(origin)) {
      console.warn(`[SECURITY] CSRF attempt blocked - Invalid origin: ${origin} for host: ${host}`);
      return res.status(403).json({ 
        success: false, 
        message: 'Request origin not allowed' 
      });
    }
  }

  next();
};

// Data encryption utilities
export const hashSensitiveData = (data: string): string => {
  return crypto.createHash('sha256').update(data).digest('hex');
};

// Rate limiting for sensitive endpoints
export const sensitiveEndpointLimiter = (windowMs: number = 5 * 60 * 1000, max: number = 5) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      error: "Too many attempts from this IP. Please try again later."
    },
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req: Request) => {
      return req.ip || 'unknown';
    }
  });
};