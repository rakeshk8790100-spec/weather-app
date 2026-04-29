import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import weatherRoutes from './routes/weatherRoutes.js';
const app = express();

app.use(express.json());

app.use('/api/weather', weatherRoutes);


dotenv.config();

const PORT = process.env.PORT || 5000;  

app.use(cors());

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});