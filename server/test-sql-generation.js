import { generateSQL } from './services/sqlGenerationService.js'
import { validateSQL } from './services/sqlSafetyService.js'

try {
    const sql = await generateSQL('How many customers are there?')

    console.log('Generated SQL:', sql)

    const validation = validateSQL(sql)
    console.log('Validation:', validation)
} catch (error) {
    console.error('SQL generation error:', error.message)
}