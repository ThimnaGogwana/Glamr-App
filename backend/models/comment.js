const db = require('../config/db');

const Comment = {
  // Get all comments for a post
  getByPostId: async (postId) => {
    const [rows] = await db.execute(`
      SELECT comments.*, users.name as user_name, users.avatar as user_avatar
      FROM comments
      JOIN users ON comments.user_id = users.id
      WHERE comments.post_id = ?
      ORDER BY comments.created_at DESC
    `, [postId]);
    return rows.map(row => ({
      id: row.id,
      text: row.text,
      created_at: row.created_at,
      user: {
        name: row.user_name,
        avatar: row.user_avatar
      }
    }));
  },

  // Add a comment
  create: async (userId, postId, text) => {
    const [result] = await db.execute(
      'INSERT INTO comments (user_id, post_id, text) VALUES (?, ?, ?)',
      [userId, postId, text]
    );
    return result.insertId;
  },

  // Get comment count for a post
  getCount: async (postId) => {
    const [rows] = await db.execute(
      'SELECT COUNT(*) as count FROM comments WHERE post_id = ?',
      [postId]
    );
    return rows[0].count;
  }
};

module.exports = Comment;
