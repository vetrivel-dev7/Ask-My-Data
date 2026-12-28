
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import pool from './config/db.js'
import rateLimit from 'express-rate-limit'
import queryRoutes from './routes/queryRoutes.js'
import dashboardRoutes from './routes/dashboardRoutes.js'
import aiStatusRoutes from './routes/aiStatusRoutes.js'
import securityStatusRoutes from './routes/securityStatusRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(helmet())

const allowedOrigins = [
    'http://localhost:5173',
    process.env.CLIENT_URL,
].filter(Boolean)

app.use(cors({
    origin: allowedOrigins,
}))

app.use(express.json({ limit: '10kb' }))

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests. Please try again later.',
    },
})

const aiQueryLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many AI queries. Please try again later.',
    },
})

app.use('/api', apiLimiter)

app.use('/api/query', aiQueryLimiter, queryRoutes)

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'AskMyData AI Backend is running!',
    })
})

app.use('/api/dashboard', dashboardRoutes)

app.use('/api/ai', aiStatusRoutes)

app.use('/api/security', securityStatusRoutes)

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        status: 'Healthy',
        project: 'AskMyData AI',
    })
})


app.get('/api/db-test', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT 1 AS database_connected')

        res.json({
            success: true,
            message: 'MySQL database connected successfully!',
            database: rows[0],
        })
    } catch (error) {
        console.error('Database connection error:', error.message)

        res.status(500).json({
            success: false,
            message: 'Database connection failed',
        })
    }
})

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
    })
})

// Global error handler
app.use((err, req, res, next) => {
    console.error('Global error:', err.message)

    if (res.headersSent) {
        return next(err)
    }

    res.status(err.statusCode || 500).json({
        success: false,
        message: 'Internal server error. Please try again later.',
    })
})

app.listen(PORT, () => {
    console.log(`AskMyData AI server running on port ${PORT}`)
})
