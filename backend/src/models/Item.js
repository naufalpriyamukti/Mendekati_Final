const { pool } = require('../config/database');

class Item {
  static async create({ product_id, name, description, price, image }) {
    const query = `
      INSERT INTO items (product_id, name, description, price, image)
      VALUES (?, ?, ?, ?, ?)
    `;
    
    const [result] = await pool.execute(query, [product_id, name, description, price, image]);
    
    // Get the created item
    const [item] = await pool.execute(
      'SELECT * FROM items WHERE id = ?',
      [result.insertId]
    );
    
    return item[0];
  }

  static async findAll(isActive = true) {
    const query = isActive 
      ? `SELECT i.*, p.name as product_name 
         FROM items i 
         JOIN products p ON i.product_id = p.id 
         WHERE i.is_active = true 
         ORDER BY i.created_at DESC`
      : `SELECT i.*, p.name as product_name 
         FROM items i 
         JOIN products p ON i.product_id = p.id 
         ORDER BY i.created_at DESC`;
    
    const [result] = await pool.execute(query);
    return result;
  }

  static async findByProductId(productId, isActive = true) {
    const query = isActive
      ? 'SELECT * FROM items WHERE product_id = ? AND is_active = true ORDER BY price ASC'
      : 'SELECT * FROM items WHERE product_id = ? ORDER BY price ASC';
    
    const [result] = await pool.execute(query, [productId]);
    return result;
  }

  static async findById(id) {
    const query = `
      SELECT i.*, p.name as product_name 
      FROM items i 
      JOIN products p ON i.product_id = p.id 
      WHERE i.id = ?
    `;
    const [result] = await pool.execute(query, [id]);
    return result[0];
  }

  static async update(id, { product_id, name, description, price, image, is_active }) {
    const query = `
      UPDATE items 
      SET product_id = ?, name = ?, description = ?, price = ?, image = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    await pool.execute(query, [product_id, name, description, price, image, is_active, id]);
    
    // Get updated item
    const [result] = await pool.execute(
      'SELECT * FROM items WHERE id = ?',
      [id]
    );
    
    return result[0];
  }

  static async delete(id) {
    // Get item before deletion
    const [item] = await pool.execute(
      'SELECT * FROM items WHERE id = ?',
      [id]
    );
    
    const query = 'DELETE FROM items WHERE id = ?';
    await pool.execute(query, [id]);
    
    return item[0];
  }

  static async count() {
    const query = 'SELECT COUNT(*) as total FROM items WHERE is_active = true';
    const [result] = await pool.execute(query);
    return parseInt(result[0].total);
  }
}

module.exports = Item;