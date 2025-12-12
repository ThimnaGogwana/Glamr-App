const db = require('../config/db');

const Like = {
  // Check if user has liked the post
  hasLiked: async (userId, postId) => {
    const [rows] = await db.execute(
      'SELECT id FROM post_likes WHERE user_id = ? AND post_id = ?',
      [userId, postId]
    );
    return rows.length > 0;
  },

  // Add a like
  like: async (userId, postId) => {
    await db.execute(
      'INSERT INTO post_likes (user_id, post_id) VALUES (?, ?)',
      [userId, postId]
    );
  },

  // Remove a like
  unlike: async (userId, postId) => {
    await db.execute(
      'DELETE FROM post_likes WHERE user_id = ? AND post_id = ?',
      [userId, postId]
    );
  },

  // Get like count for a post
  getCount: async (postId) => {
    const [rows] = await db.execute(
      'SELECT COUNT(*) as count FROM post_likes WHERE post_id = ?',
      [postId]
    );
    return rows[0].count;
  }
};

module.exports = Like;
