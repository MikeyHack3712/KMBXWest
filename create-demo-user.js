import { Pool } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';

async function createDemoUser() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  
  try {
    // Hash the password
    const hashedPassword = await bcrypt.hash('demo123', 10);
    
    // Insert demo user
    const result = await pool.query(`
      INSERT INTO users (username, password, email, first_name, last_name, role, is_active)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      ON CONFLICT (username) DO UPDATE SET
        password = EXCLUDED.password,
        email = EXCLUDED.email,
        first_name = EXCLUDED.first_name,
        last_name = EXCLUDED.last_name,
        role = EXCLUDED.role,
        is_active = EXCLUDED.is_active,
        updated_at = NOW()
      RETURNING *
    `, ['demo', hashedPassword, 'demo@clientdemoapp.com', 'Demo', 'User', 'client', true]);
    
    console.log('Demo user created/updated successfully:');
    console.log('Username: demo');
    console.log('Password: demo123');
    console.log('Email: demo@clientdemoapp.com');
    console.log('Role: client');
    
    await pool.end();
  } catch (error) {
    console.error('Error creating demo user:', error);
    await pool.end();
    process.exit(1);
  }
}

createDemoUser();