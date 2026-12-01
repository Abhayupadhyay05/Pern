import dotenv from 'dotenv';
dotenv.config();

//Import routes
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';

import express from 'express';
import cors from 'cors';

const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Test route
app.get('/', (req, res) => {
    res.json({ message: 'AI recipe generator backend is running' });
});

//Api routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);


//Port
const PORT = process.env.PORT || 8000;

//Start server 
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);

});