
import sqlParser from 'node-sql-parser'

const parser = new sqlParser.Parser()

const ALLOWED_TABLES = new Set([
    'customers',
    'categories',
    'products',
    'orders',
    'order_items',
])

const FORBIDDEN_PATTERNS = [
    /\bINTO\s+OUTFILE\b/i,
    /\bINTO\s+DUMPFILE\b/i,
    /\bLOAD_FILE\s*\(/i,
    /\bSLEEP\s*\(/i,
    /\bBENCHMARK\s*\(/i,
    /\bGET_LOCK\s*\(/i,
    /\bRELEASE_LOCK\s*\(/i,
    /\bFOR\s+UPDATE\b/i,
    /\bLOCK\s+IN\s+SHARE\s+MODE\b/i,
    /\bPROCEDURE\b/i,
]

const collectCTENames = (node, names = new Set()) => {
    if (!node || typeof node !== 'object') return names

    if (Array.isArray(node)) {
        node.forEach(item => collectCTENames(item, names))
        return names
    }

    if (Array.isArray(node.with)) {
        for (const cte of node.with) {
            const name = cte.name?.value

            if (typeof name === 'string') {
                names.add(name.toLowerCase())
            }
        }
    }

    Object.values(node).forEach(value => {
        collectCTENames(value, names)
    })

    return names
}

const checkTables = (node, cteNames) => {
    if (!node || typeof node !== 'object') return true

    if (Array.isArray(node)) {
        return node.every(item => checkTables(item, cteNames))
    }

    if (Array.isArray(node.from)) {
        for (const tableRef of node.from) {
            if (
                !tableRef ||
                typeof tableRef.table !== 'string' ||
                tableRef.db
            ) {
                return false
            }

            const tableName = tableRef.table.toLowerCase()

            if (
                !ALLOWED_TABLES.has(tableName) &&
                !cteNames.has(tableName)
            ) {
                return false
            }
        }
    }

    return Object.values(node).every(value =>
        checkTables(value, cteNames)
    )
}

export const validateSQL = (sql) => {
    if (!sql || typeof sql !== 'string') {
        return {
            valid: false,
            reason: 'SQL query is required',
        }
    }

    const trimmedSQL = sql.trim()

    try {
        const ast = parser.astify(trimmedSQL, {
            database: 'MySQL',
        })

        if (Array.isArray(ast)) {
            return {
                valid: false,
                reason: 'Multiple SQL statements are not allowed',
            }
        }

        if (ast.type !== 'select') {
            return {
                valid: false,
                reason: 'Only SELECT queries are allowed',
            }
        }

        if (FORBIDDEN_PATTERNS.some(pattern =>
            pattern.test(trimmedSQL)
        )) {
            return {
                valid: false,
                reason: 'Unsafe SQL operation detected',
            }
        }

        const cteNames = collectCTENames(ast)

        if (!checkTables(ast, cteNames)) {
            return {
                valid: false,
                reason: 'Access to this database table is not allowed',
            }
        }

        return {
            valid: true,
            reason: 'SQL query passed security validation',
        }
    } catch (error) {
        return {
            valid: false,
            reason: 'Invalid SQL syntax',
        }
    }
}

export const getSecurityStatus = () => {
    return {
        mode: 'Read-only',
        allowedTables: [...ALLOWED_TABLES],
        sqlValidationEnabled: true,
    }
}