const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create({ username, email, password, role = 'user' }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const query = `
      INSERT INTO users (username, email, password, role)
      VALUES (?, ?, ?, ?)
    `;
    
    const [result] = await pool.execute(query, [username, email, hashedPassword, role]);
    
    // Get the created user
    const [user] = await pool.execute(
      'SELECT id, username, email, role, created_at FROM users WHERE id = ?',
      [result.insertId]
    );
    
    return user[0];
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [result] = await pool.execute(query, [email]);
    return result[0];
  }

  static async findByUsername(username) {
    const query = 'SELECT * FROM users WHERE username = ?';
    const [result] = await pool.execute(query, [username]);
    return result[0];
  }

  static async findById(id) {
    const query = 'SELECT id, username, email, role, profile_image, created_at FROM users WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return result[0];
  }

  static async update(id, { username, email, profile_image }) {
    const query = `
      UPDATE users 
      SET username = ?, email = ?, profile_image = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    await pool.execute(query, [username, email, profile_image, id]);
    
    // Get updated user
    const [result] = await pool.execute(
      'SELECT id, username, email, role, profile_image, updated_at FROM users WHERE id = ?',
      [id]
    );
    
    return result[0];
  }

  static async updatePassword(id, newPassword) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const query = `
      UPDATE users 
      SET password = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    await pool.execute(query, [hashedPassword, id]);
  }

  static async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async getAll() {
    const query = 'SELECT id, username, email, role, profile_image, created_at FROM users ORDER BY created_at DESC';
    const [result] = await pool.execute(query);
    return result;
  }

  static async count() {
    const query = 'SELECT COUNT(*) as total FROM users';
    const [result] = await pool.execute(query);
    return parseInt(result[0].total);
  }
}

module.exports = User;