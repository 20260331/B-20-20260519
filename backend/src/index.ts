import express, { Request, Response } from 'express';
import cors from 'cors';
import chatRouter from './routes/chat';
import sessionsRouter from './routes/sessions';

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/chat', chatRouter);
app.use('/api/sessions', sessionsRouter);

// Health check
app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root endpoint
app.get('/', (req: Request, res: Response) => {
    res.json({
        name: 'AI Interaction Backend',
        version: '1.0.0',
        endpoints: {
            health: '/health',
            chat: '/api/chat',
        },
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
