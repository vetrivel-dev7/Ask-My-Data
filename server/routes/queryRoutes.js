import express from 'express'
import { querySchema } from '../validators/queryValidator.js'
import { executeSQL } from '../services/queryExecutionService.js'
import { generateSQL } from '../services/sqlGenerationService.js'
import { generateExplanation } from '../services/aiExplanationService.js'
const router = express.Router()
// Generate SQL, execute it and explain the results
router.post('/', async (req, res) => {
    const result = querySchema.safeParse(req.body)
    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: 'Invalid question',
            errors: result.error.issues.map(issue => issue.message),
        })
    }
    try {
        const question = result.data.question
        // Generate SQL using Gemini
        const sql = await generateSQL(question)
        // Validate and execute SQL
        const data = await executeSQL(sql)
        // Generate explanation without failing the query result
        let explanation = 'Your query was successful, but the AI explanation is temporarily unavailable.'
        try {
            explanation = await generateExplanation(
                question,
                sql,
                data.rows
            )
        } catch (error) {
            console.error('AI explanation error:', error.message)
        }
        return res.status(200).json({
            success: true,
            message: 'AI query completed successfully',
            question,
            sql,
            data,
            explanation,
        })
    } catch (error) {
        console.error('AI query error:', error.message)
        return res.status(error.statusCode || 500).json({
            success: false,
            message: 'Unable to complete the AI query. Please try again.',
        })
    }
})
export default router
