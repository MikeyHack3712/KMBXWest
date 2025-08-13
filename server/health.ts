import { Request, Response } from 'express';
import { checkDatabaseHealth } from './db';

interface HealthStatus {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  services: {
    database: 'up' | 'down';
    server: 'up' | 'down';
  };
  uptime: number;
  memory: {
    used: number;
    total: number;
    percentage: number;
  };
}

export const healthCheck = async (req: Request, res: Response): Promise<void> => {
  try {
    const startTime = Date.now();
    
    // Check database connectivity
    const isDatabaseHealthy = await checkDatabaseHealth();
    
    // Get system memory information
    const memUsed = process.memoryUsage();
    const totalMem = memUsed.heapTotal + memUsed.external;
    
    const healthStatus: HealthStatus = {
      status: isDatabaseHealthy ? 'healthy' : 'unhealthy',
      timestamp: new Date().toISOString(),
      services: {
        database: isDatabaseHealthy ? 'up' : 'down',
        server: 'up'
      },
      uptime: process.uptime(),
      memory: {
        used: memUsed.heapUsed,
        total: totalMem,
        percentage: Math.round((memUsed.heapUsed / totalMem) * 100)
      }
    };

    const responseTime = Date.now() - startTime;
    res.set('X-Response-Time', `${responseTime}ms`);
    
    if (healthStatus.status === 'healthy') {
      res.status(200).json(healthStatus);
    } else {
      res.status(503).json(healthStatus);
    }
  } catch (error) {
    console.error('Health check failed:', error);
    res.status(503).json({
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      error: 'Health check failed',
      services: {
        database: 'unknown',
        server: 'up'
      }
    });
  }
};

export const readinessCheck = async (req: Request, res: Response): Promise<void> => {
  try {
    // More comprehensive readiness check
    const isDatabaseHealthy = await checkDatabaseHealth();
    
    if (isDatabaseHealthy) {
      res.status(200).json({
        status: 'ready',
        timestamp: new Date().toISOString()
      });
    } else {
      res.status(503).json({
        status: 'not ready',
        timestamp: new Date().toISOString(),
        reason: 'Database connection failed'
      });
    }
  } catch (error) {
    console.error('Readiness check failed:', error);
    res.status(503).json({
      status: 'not ready',
      timestamp: new Date().toISOString(),
      reason: 'System not ready'
    });
  }
};