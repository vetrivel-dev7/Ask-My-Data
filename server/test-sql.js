
import { validateSQL } from './services/sqlSafetyService.js'

const testQueries = [
    // Valid SELECT queries
    'SELECT * FROM customers',
    'SELECT COUNT(*) FROM orders',
    'SELECT * FROM products WHERE price > 1000',

    // Valid JOIN
    'SELECT c.name, o.id FROM customers c JOIN orders o ON c.id = o.customer_id',

    // Valid nested query
    'SELECT * FROM customers WHERE id IN (SELECT customer_id FROM orders)',

    // Valid CTE
    'WITH recent_orders AS (SELECT * FROM orders) SELECT * FROM recent_orders',

    // Invalid operations
    'DELETE FROM customers',
    'UPDATE products SET price = 100',
    'DROP TABLE customers',

    // Multiple statements
    'SELECT * FROM customers; SELECT * FROM orders',

    // Unauthorized tables
    'SELECT * FROM users',
    'SELECT * FROM admin',

    // Unauthorized table inside JOIN
    'SELECT * FROM customers c JOIN users u ON c.id = u.id',

    // Unauthorized table inside nested query
    'SELECT * FROM customers WHERE id IN (SELECT id FROM users)',

    // Dangerous operations
    'SELECT SLEEP(10) FROM customers',
    "SELECT LOAD_FILE('/etc/passwd')",

    // Invalid SQL
    'INVALID SQL QUERY',

    // SQL security edge cases
    'WITH recent_orders AS (SELECT * FROM orders) SELECT * FROM recent_orders',

    'WITH RECURSIVE order_data AS (SELECT * FROM orders) SELECT * FROM order_data',

    'SELECT * FROM askmydata_ai.customers',

    'SELECT * FROM customers WHERE id IN (SELECT customer_id FROM orders WHERE customer_id IN (SELECT id FROM customers))',

    'SELECT * FROM customers c JOIN products p ON c.id = p.id',
]

let passed = 0
let failed = 0

testQueries.forEach((sql, index) => {
    const result = validateSQL(sql)

    const expectedValid = (
        index <= 5 ||
        [17, 18, 20, 21].includes(index)
    )
    const testPassed = result.valid === expectedValid

    if (testPassed) {
        passed++
    } else {
        failed++
    }

    console.log(`\nTest ${index + 1}: ${sql}`)
    console.log('Result:', result.valid ? 'ALLOWED' : 'BLOCKED')
    console.log('Expected:', expectedValid ? 'ALLOWED' : 'BLOCKED')
    console.log('Status:', testPassed ? 'PASSED' : 'FAILED')
    console.log('Reason:', result.reason)
})

console.log('\n------------------------')
console.log(`Total: ${testQueries.length}`)
console.log(`Passed: ${passed}`)
console.log(`Failed: ${failed}`)
console.log('------------------------')
