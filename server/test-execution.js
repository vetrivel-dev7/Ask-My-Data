
import { executeSQL } from './services/queryExecutionService.js'

const testQueries = [
    'SELECT * FROM customers',
    'SELECT COUNT(*) AS total_customers FROM customers',
    'SELECT * FROM products',
    'DELETE FROM customers',
]

for (const sql of testQueries) {
    console.log('\nTesting:', sql)

    try {
        const result = await executeSQL(sql)

        console.log('SUCCESS:', result.success)
        console.log('Rows:', result.rowCount)
        console.log('Data:', result.rows)
    } catch (error) {
        console.log('BLOCKED:', error.message)
    }
}

process.exit(0)
