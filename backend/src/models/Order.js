const { pool } = require('../config/database');

class Order {
  static async create({ user_id, product_id, game_username, total_amount, items }) {
    const connection = await pool.getConnection();
    
    try {
      await connection.beginTransaction();
      
      // Create order
      const orderQuery = `
        INSERT INTO orders (user_id, product_id, game_username, total_amount, midtrans_order_id)
        VALUES (?, ?, ?, ?, ?)
      `;
      
      const orderId = `DFN-${Date.now()}-${user_id}`;
      const [orderResult] = await connection.execute(orderQuery, [
        user_id, product_id, game_username, total_amount, orderId
      ]);
      
      const order_id = orderResult.insertId;
      
      // Create order items
      for (const item of items) {
        const orderItemQuery = `
          INSERT INTO order_items (order_id, item_id, quantity, price)
          VALUES (?, ?, ?, ?)
        `;
        
        await connection.execute(orderItemQuery, [
          order_id, item.item_id, item.quantity, item.price
        ]);
      }
      
      await connection.commit();
      
      // Get the created order
      const [order] = await pool.execute(
        'SELECT * FROM orders WHERE id = ?',
        [order_id]
      );
      
      return order[0];
      
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    // Get order with basic info
    const [orderResult] = await pool.execute(`
      SELECT o.*, p.name as product_name, u.username
      FROM orders o
      LEFT JOIN products p ON o.product_id = p.id
      LEFT JOIN users u ON o.user_id = u.id
      WHERE o.id = ?
    `, [id]);
    
    if (!orderResult[0]) {
      return null;
    }
    
    const order = orderResult[0];
    
    // Get order items
    const [itemsResult] = await pool.execute(`
      SELECT oi.id, oi.item_id, oi.quantity, oi.price, i.name as item_name
      FROM order_items oi
      LEFT JOIN items i ON oi.item_id = i.id
      WHERE oi.order_id = ?
    `, [id]);
    
    order.items = itemsResult;
    return order;
  }

  static async findByUserId(userId) {
    const query = `
      SELECT o.*, p.name as product_name
      FROM orders o
      LEFT JOIN products p ON o.product_id = p.id
      WHERE o.user_id = ?
      ORDER BY o.created_at DESC
    `;
    
    const [result] = await pool.execute(query, [userId]);
    return result;
  }

  static async findAll() {
    const query = `
      SELECT o.*, p.name as product_name, u.username
      FROM orders o
      LEFT JOIN products p ON o.product_id = p.id
      LEFT JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
    `;
    
    const [result] = await pool.execute(query);
    return result;
  }

  static async updateStatus(id, status, midtrans_transaction_id = null, payment_method = null) {
    const query = `
      UPDATE orders 
      SET status = ?, midtrans_transaction_id = ?, payment_method = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    await pool.execute(query, [status, midtrans_transaction_id, payment_method, id]);
    
    // Get updated order
    const [result] = await pool.execute(
      'SELECT * FROM orders WHERE id = ?',
      [id]
    );
    
    return result[0];
  }

  static async findByMidtransOrderId(midtrans_order_id) {
    const query = 'SELECT * FROM orders WHERE midtrans_order_id = ?';
    const [result] = await pool.execute(query, [midtrans_order_id]);
    return result[0];
  }

  static async getTotalRevenue() {
    const query = `
      SELECT COALESCE(SUM(total_amount), 0) as total_revenue 
      FROM orders 
      WHERE status = 'success'
    `;
    const [result] = await pool.execute(query);
    return parseFloat(result[0].total_revenue);
  }

  static async count() {
    const query = 'SELECT COUNT(*) as total FROM orders';
    const [result] = await pool.execute(query);
    return parseInt(result[0].total);
  }

  static async getRevenueByMonth() {
    const query = `
      SELECT 
        DATE_FORMAT(created_at, '%Y-%m') as month,
        SUM(total_amount) as revenue
      FROM orders 
      WHERE status = 'success' AND created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
      GROUP BY month
      ORDER BY month
    `;
    const [result] = await pool.execute(query);
    return result;
  }

  static async getRecent(limit = 10) {
    const query = `
      SELECT o.*, p.name as product_name, u.username
      FROM orders o
      LEFT JOIN products p ON o.product_id = p.id
      LEFT JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
      LIMIT ?
    `;
    const [result] = await pool.execute(query, [limit]);
    return result.map(order => ({
      ...order,
      user: { username: order.username },
      product: { name: order.product_name }
    }));
  }
}

module.exports = Order;