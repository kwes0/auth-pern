import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { routeProtection } from '../middleware/authMiddleware.js';
import { prisma } from '../config/db.js';

const router = express.Router();

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'Strict',
  maxAge: 30 * 24 * 60 * 60 * 1000,
};

const generateUserToken = (id, email) => {
  return jwt.sign({ id, email }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Please provide all the fields' });
    }

    const userExists = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (userExists) {
      return res.status(400).json({ error: 'user already exists, try login.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        username: true,
        email: true,
      },
    });

    const token = generateUserToken(newUser.id, newUser.email);

    res.cookie('token', token, cookieOptions);

    return res.status(201).json({
      data: newUser,
    });
  } catch (e) {
    if (e.code === 'P2002') {
      return res.status(400).json({ error: 'user already exists, try login' });
    }

    console.error('Registration failed:', e);
    return res.status(500).json({ error: 'Registration failed, try again' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Please provide all the fields' });
    }

    const userExists = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!userExists) {
      return res.status(400).json({ error: 'No such user, try sign in.' });
    }

    const isMatch = await bcrypt.compare(password, userExists.password);

    if (!isMatch) {
      return res
        .status(400)
        .json({ message: 'Hapo kwa password umepima machine' });
    }

    const safeUserData = {
      id: userExists.id,
      username: userExists.username,
      email: userExists.email,
    };

    const token = generateUserToken(userExists.id, userExists.email);

    res.cookie('token', token, cookieOptions);

    return res.status(200).json({
      data: safeUserData,
    });
  } catch (e) {
    console.error('Login failed:', e);
    return res.status(500).json({ error: 'Login failed, try again' });
  }
});

// View logged in user data
router.get('/me', routeProtection, async (req, res) => {
  res.json(req.user);
});

// Logout
router.post('/logout', (req, res) => {
  res.cookie('token', '', { ...cookieOptions, maxAge: 1 });

  return res.status(200).json({ message: 'Logged out successfully' });
});

export default router;
