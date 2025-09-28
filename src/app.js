import express from 'express';
import dotenv from 'dotenv';
import blogRoutes from './routes/blogRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import mongoose from 'mongoose';

dotenv.config();

const app = express();
app.use(express.json()); // for json bodies

// connect to mongodb
mongoose.set('strictQuery', true);
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB conn error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/blogs', blogRoutes);

// fallback
app.use((req,res,next) => {
  res.status(404).json({ message: 'Route not found' });
});

// error handler
app.use(errorHandler);

export default app;
