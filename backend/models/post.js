const db = require('../config/db');
const Like = require('./like');
const Comment = require('./comment');
const SavedPost = require('./savedPost');

const Post = {
  getAll: async (userId = null) => {
    const [rows] = await db.execute(`
      SELECT posts.*, users.name as user_name, GROUP_CONCAT(CONCAT(tags.name, '|', COALESCE(tags.link, ''))) as tag_info
      FROM posts
      JOIN users ON posts.user_id = users.id
      LEFT JOIN post_tags ON posts.id = post_tags.post_id
      LEFT JOIN tags ON post_tags.tag_id = tags.id
      GROUP BY posts.id
      ORDER BY posts.created_at DESC
    `);
    const posts = await Promise.all(rows.map(async (row) => {
      const likes = await Like.getCount(row.id);
      const comments = await Comment.getCount(row.id);
      let liked = false;
      let saved = false;
      if (userId) {
        liked = await Like.hasLiked(userId, row.id);
        saved = await SavedPost.isSaved(userId, row.id);
      }
      // Parse tag_info into tags and productLinks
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
        user: {
          name: row.user_name,

        },
        likes,
        comments,
        liked,
        saved,
        shares: 0, // For now, no shares
        tags,
        productLinks,
        hashtags: row.hashtags ? (function() { try { return JSON.parse(row.hashtags); } catch { return typeof row.hashtags === 'string' ? row.hashtags.split(',') : []; } })() : []
      };
    }));
    return posts;
  },

  getByUser: async (userId) => {
    const [rows] = await db.execute(`
      SELECT posts.*, users.name as user_name, GROUP_CONCAT(CONCAT(tags.name, '|', COALESCE(tags.link, ''))) as tag_info
      FROM posts
      JOIN users ON posts.user_id = users.id
      LEFT JOIN post_tags ON posts.id = post_tags.post_id
      LEFT JOIN tags ON post_tags.tag_id = tags.id
      WHERE posts.user_id = ?
      GROUP BY posts.id
      ORDER BY posts.created_at DESC
    `, [userId]);
    const posts = await Promise.all(rows.map(async (row) => {
      const likes = await Like.getCount(row.id);
      const comments = await Comment.getCount(row.id);
      const liked = await Like.hasLiked(userId, row.id);
      const saved = await SavedPost.isSaved(userId, row.id);
      // Parse tag_info into tags and productLinks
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
        user: {
          name: row.user_name,
        },
        likes,
        comments,
        liked,
        saved,
        shares: 0, // For now, no shares
        tags,
        productLinks,
        hashtags: row.hashtags ? (function() { try { return JSON.parse(row.hashtags); } catch { return typeof row.hashtags === 'string' ? row.hashtags.split(',') : []; } })() : []
      };
    }));
    return posts;
  },

  create: async (userId, title, description, imageUrl, tags = [], productLinks = {}, hashtags = []) => {
    const [result] = await db.execute(
      'INSERT INTO posts (user_id, title, description, image_url, hashtags) VALUES (?, ?, ?, ?, ?)',
      [userId, title, description, imageUrl, JSON.stringify(hashtags)]
    );
    const postId = result.insertId;

    // Insert tags into tags table if not exist, set link, and link in post_tags
    for (const tagName of tags) {
      const link = productLinks[tagName] || null;
      let [rows] = await db.execute('SELECT id FROM tags WHERE name = ?', [tagName]);
      let tagId;
      if (rows.length === 0) {
        const [insertResult] = await db.execute('INSERT INTO tags (name, link) VALUES (?, ?)', [tagName, link]);
        tagId = insertResult.insertId;
      } else {
        tagId = rows[0].id;
        // Update link if provided
        if (link) {
          await db.execute('UPDATE tags SET link = ? WHERE id = ?', [link, tagId]);
        }
      }
      await db.execute('INSERT INTO post_tags (post_id, tag_id) VALUES (?, ?)', [postId, tagId]);
    }

    return postId;
  }
};

module.exports = Post;
