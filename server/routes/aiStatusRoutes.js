import express from 'express'
import gemini from '../services/geminiService.js'

const router = express.Router()

router.get('/status', async (req, res) => {
    try {
        await gemini.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: 'Reply with OK.',
            config: {
                maxOutputTokens: 16,
            },
        })

        return res.status(200).json({
            success: true,
            status: 'Connected',
        })
    } catch (error) {
        console.error('AI status check failed:', error.message)

        return res.status(503).json({
            success: false,
            status: 'Unavailable',
        })
    }
})

export default router