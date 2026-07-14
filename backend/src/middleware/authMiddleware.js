import jwt from 'jsonwebtoken';
import { prisma } from '../config/db.js';

export const routeProtection = async (req, res, next) => {
  try {
    //Grab token from the cookies
    const token = req.cookies.token;
    //Check if token is there
    if (!token) {
      return res
        .status(401)
        .json({ message: 'Not authorized, try login first' });
    }
    //Verify token
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    // const user = await pool.query(
    //   'SELECT id user_name, email FROM users WHERE id = $1',
    //   [decodedToken.id],
    // );

    const user = await prisma.user.findUnique({
      where: { id: decodedToken.id },
      select: {
        id: true,
        username: true,
        email: true,
      },
    });
    //Is the user available?
    if (!user) {
      return res.status(401).json({ message: 'No user found, register' });
    }

    //create req.user to call user from.
    req.user = user;

    //Next logic to run
    next();
  } catch (e) {
    console.error(e);
    return res
      .status(401)
      .json({ status: 'rejected', message: 'Not authorized, invalid token' });
  }
};
