const db = require('../config/db');
const bcrypt = require('bcryptjs');

const User = {
  create: async (name, surname, username, email, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.execute(
      'INSERT INTO users (name, surname, username, email, password) VALUES (?, ?, ?, ?, ?)',
      [name, surname, username, email, hashedPassword]
    );
    return result;
  },

  findByEmail: async (email) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  findById: async (id) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }
};

module.exports = User;
