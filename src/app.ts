import express from 'express';
import bodyParser from 'body-parser';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import productRoutes from './routes/productRoutes';
import authMiddleware from './middleware/authMiddleware';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware for authentication
app.use(authMiddleware);

// Define routes
app.use('/', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// Login route
app.get('/login', (req, res) => res.send('Login page (use POST to login)'));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});