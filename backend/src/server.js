import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

//PATH IMPORTS
import authRoutes from './routes/auth.js';

// App instance and dotenv config
const app = express();

//set up cors
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true, //this will allow us to pass cookies between client and server in local.
    methods: ['GET', 'POST'],
  }),
);

// //Some data middleware
app.use(express.json());
app.use(cookieParser());

//Routes
app.get('/', (req, res) => {
  res.status(200).json({ message: 'AUTH PERN STACK' });
});

app.use('/api/auth', authRoutes);

//Server listening
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});

//Diconnecy on errors.
