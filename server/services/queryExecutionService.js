
import pool from '../config/db.js'
import sqlParser from 'node-sql-parser'
import { validateSQL } from './sqlSafetyService.js'

const parser = new sqlParser.Parser()

const MAX_ROWS = 100
const QUERY_TIMEOUT = 10000

// Apply row limit to the final SELECT in a UNION query
const applyRowLimit = (node) => {
    if (!node || typeof node !== 'object') {
        throw new Error('Invalid SQL query structure')
    }

    if (node._next) {
        applyRowLimit(node._next)
        return
    }

    if (!node.limit) {
        node.limit = {
            seperator: '',
            value: [
                {
                    type: 'number',
                    value: MAX_ROWS,
                },
            ],
        }
    } else {
        const existingLimit = Number(node.limit.value?.[0]?.value)

        if (!Number.isFinite(existingLimit) || existingLimit < 0) {
            throw new Error('Invalid SQL row limit')
        }

        if (existingLimit > MAX_ROWS) {
            node.limit.value[0].value = MAX_ROWS
        }
    }
}

export const executeSQL = async (sql) => {
    const validation = validateSQL(sql)

    if (!validation.valid) {
        throw new Error(validation.reason)
    }

    try {
        const ast = parser.astify(sql.trim(), {
            database: 'MySQL',
        })

        if (Array.isArray(ast) || ast.type !== 'select') {
            throw new Error('Invalid SQL query structure')
        }

        applyRowLimit(ast)

        const limitedSQL = parser.sqlify(ast, {
            database: 'MySQL',
        })

        const [rows] = await pool.query({
            sql: limitedSQL,
            timeout: QUERY_TIMEOUT,
        })

        return {
            success: true,
            rowCount: rows.length,
            rows,
        }
    } catch (error) {
        console.error('SQL execution error:', error.message)

        if (
            error.message === 'Invalid SQL row limit' ||
            error.message === 'Invalid SQL query structure'
        ) {
            throw error
        }

        if (error.code === 'PROTOCOL_SEQUENCE_TIMEOUT') {
            const timeoutError = new Error(
                'Query took too long. Please try a simpler question.'
            )
            timeoutError.statusCode = 504
            throw timeoutError
        }

        if (error.code === 'ER_NO_SUCH_TABLE') {
            const tableError = new Error(
                'Requested table does not exist.'
            )
            tableError.statusCode = 400
            throw tableError
        }

        if (error.code === 'ER_BAD_FIELD_ERROR') {
            const columnError = new Error(
                'Invalid column referenced in the query.'
            )
            columnError.statusCode = 400
            throw columnError
        }

        const databaseError = new Error(
            'Unable to execute the query. Please try again.'
        )
        databaseError.statusCode = 500
        throw databaseError
    }
}
