const { pool } = require('../config/database');

class Product {
  static async create({ name, description, image }) {
    const query = `
      INSERT INTO products (name, description, image)
      VALUES (?, ?, ?)
    `;
    
    const [result] = await pool.execute(query, [name, description, image]);
    
    // Get the created product
    const [product] = await pool.execute(
      'SELECT * FROM products WHERE id = ?',
      [result.insertId]
    );
    
    return product[0];
  }

  static async findAll(isActive = true) {
    const query = isActive 
      ? 'SELECT * FROM products WHERE is_active = true ORDER BY created_at DESC'
      : 'SELECT * FROM products ORDER BY created_at DESC';
    
    const [result] = await pool.execute(query);
    return result;
  }

  static async findById(id) {
    const query = 'SELECT * FROM products WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return result[0];
  }

  static async update(id, { name, description, image, is_active }) {
    const query = `
      UPDATE products 
      SET name = ?, description = ?, image = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    await pool.execute(query, [name, description, image, is_active, id]);
    
    // Get updated product
    const [result] = await pool.execute(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );
    
    return result[0];
  }

  static async delete(id) {
    // Get product before deletion
    const [product] = await pool.execute(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );
    
    const query = 'DELETE FROM products WHERE id = ?';
    await pool.execute(query, [id]);
    
    return product[0];
  }

  static async count() {
    const query = 'SELECT COUNT(*) as total FROM products WHERE is_active = true';
    const [result] = await pool.execute(query);
    return parseInt(result[0].total);
  }

  static async getWithItems(id) {
    // Get product first
    const [productResult] = await pool.execute(
      'SELECT * FROM products WHERE id = ? AND is_active = true',
      [id]
    );
    
    if (!productResult[0]) {
      return null;
    }
    
    const product = productResult[0];
    
    // Get items for this product
    const [itemsResult] = await pool.execute(
      'SELECT id, name, description, price, image FROM items WHERE product_id = ? AND is_active = true ORDER BY price ASC',
      [id]
    );
    
    product.items = itemsResult;
    return product;
  }
}

module.exports = Product;