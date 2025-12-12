const db = require('../config/db');
const Like = require('./like');
const Comment = require('./comment');

const SavedPost = {
  save: async (userId, postId) => {
    // Check if already saved
    const [existing] = await db.execute('SELECT id FROM saved_posts WHERE user_id = ? AND post_id = ?', [userId, postId]);
    if (existing.length > 0) return; // Already saved

    await db.execute('INSERT INTO saved_posts (user_id, post_id) VALUES (?, ?)', [userId, postId]);
  },

  unsave: async (userId, postId) => {
    await db.execute('DELETE FROM saved_posts WHERE user_id = ? AND post_id = ?', [userId, postId]);
  },

  isSaved: async (userId, postId) => {
    const [rows] = await db.execute('SELECT id FROM saved_posts WHERE user_id = ? AND post_id = ?', [userId, postId]);
    return rows.length > 0;
  },

  getSavedPosts: async (userId) => {
    const [rows] = await db.execute(`
      SELECT posts.*, users.name as user_name, GROUP_CONCAT(CONCAT(tags.name, '|', COALESCE(tags.link, ''))) as tag_info
      FROM saved_posts
      JOIN posts ON saved_posts.post_id = posts.id
      JOIN users ON posts.user_id = users.id
      LEFT JOIN post_tags ON posts.id = post_tags.post_id
      LEFT JOIN tags ON post_tags.tag_id = tags.id
      WHERE saved_posts.user_id = ?
      GROUP BY posts.id
      ORDER BY ANY_VALUE(saved_posts.created_at) DESC
    `, [userId]);

    const posts = await Promise.all(rows.map(async (row) => {
      const likes = await Like.getCount(row.id);
      const comments = await Comment.getCount(row.id);
      const liked = await Like.hasLiked(userId, row.id);
      const saved = true; // Since it's in saved_posts

      // Parse tag_info
      let tagInfo = row.tag_info ? row.tag_info.split(',') : [];
      let tags = [];
      let productLinks = {};
      for (let info of tagInfo) {
        if (info) {
          let parts = info.split('|');
          let name = parts[0];
          let link = parts[1] || '';
          tags.push(name);
          if (link) productLinks[name] = link;
        }
      }

      return {
        id: row.id,
        title: row.title,
        description: row.description,
        imageUrl: row.image_url,
        user: { name: row.user_name },
        likes,
        comments,
        liked,
        saved,
        shares: 0,
        tags,
        productLinks,
        hashtags: row.hashtags ? (function() { try { return JSON.parse(row.hashtags); } catch { return typeof row.hashtags === 'string' ? row.hashtags.split(',') : []; } })() : []
      };
    }));

    return posts;
  }
};

module.exports = SavedPost;
