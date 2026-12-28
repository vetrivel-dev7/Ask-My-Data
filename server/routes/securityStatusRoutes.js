import express from 'express'
import { getSecurityStatus } from '../services/sqlSafetyService.js'

const router = express.Router()

router.get('/status', (req, res) => {
    const security = getSecurityStatus()

    return res.status(200).json({
        success: true,
        security,
    })
})

export default router