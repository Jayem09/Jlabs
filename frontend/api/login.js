import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Hardcoded users (in production, use a real database)
const USERS = [
  {
    id: 1,
    email: 'admin@example.com',
    password: '$2a$10$M3RLbM/eZDOcZcFarXkj7uXf3J.EzPG.4NQCC7TeFWZxGLqLGI5hu' // bcrypt of 'password123'
  },
  {
    id: 2,
    email: 'user@example.com',
    password: '$2a$10$M3RLbM/eZDOcZcFarXkj7uXf3J.EzPG.4NQCC7TeFWZxGLqLGI5hu' // bcrypt of 'password123'
  }
];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const user = USERS.find(u => u.email === email);

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email
      }
    });
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}
