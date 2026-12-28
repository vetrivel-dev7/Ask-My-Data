
import pool from '../config/db.js'

export const getDashboardStats = async (req, res) => {
    try {
        const [customerResult] = await pool.query(
            'SELECT COUNT(*) AS totalCustomers FROM customers'
        )

        const [productResult] = await pool.query(
            'SELECT COUNT(*) AS totalProducts FROM products'
        )

        const [orderResult] = await pool.query(
            'SELECT COUNT(*) AS totalOrders FROM orders'
        )

        const [salesResult] = await pool.query(
            `SELECT COALESCE(SUM(total_amount), 0) AS totalSales
             FROM orders
             WHERE LOWER(status) = 'completed'`
        )

        res.status(200).json({
            success: true,
            stats: {
                totalCustomers: Number(customerResult[0].totalCustomers),
                totalProducts: Number(productResult[0].totalProducts),
                totalOrders: Number(orderResult[0].totalOrders),
                totalSales: Number(salesResult[0].totalSales),
            },
        })
    } catch (error) {
        console.error('Dashboard stats error:', error.message)

        res.status(500).json({
            success: false,
            message: 'Unable to load dashboard statistics.',
        })
    }
}
