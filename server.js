import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log('MongoDB Error:', err));

app.get('/', (req, res) => {
  res.send('Fresh-Mart Backend Running');
});

// THIS PART IS IMPORTANT
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});