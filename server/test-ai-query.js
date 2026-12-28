import { generateSQL } from './services/sqlGenerationService.js'
import { executeSQL } from './services/queryExecutionService.js'

try {
    const question = 'How many customers are there?'

    const sql = await generateSQL(question)

    console.log('Question:', question)
    console.log('Generated SQL:', sql)

    const result = await executeSQL(sql)

    console.log('Query Result:', result.rows)
} catch (error) {
    console.error('AI Query Error:', error.message)
}