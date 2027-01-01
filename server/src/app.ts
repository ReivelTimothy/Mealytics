import 'dotenv/config';
import express from 'express';
import { checkDatabase } from './config/database.js';
import cors from 'cors';

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

app.use(express.json());

app.get('/api/health', (_req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Mealytics API is running'
    });
});

app.get('/api/health/db', async (_req, res) => {
    try {
        await checkDatabase();
        res.json({ status: 'ok' });
    } catch {
        res.status(503).json({ status: 'unavailable' });
    }
});

export default app;
