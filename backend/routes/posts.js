const express = require('express');
const multer = require('multer');
const Post = require('../models/post');
const Like = require('../models/like');
const Comment = require('../models/comment');
const SavedPost = require('../models/savedPost');
const { authenticateToken, optionalAuthenticateToken } = require('../middleware/auth');

const upload = multer({ dest: 'uploads/' });

const router = express.Router();

// GET /api/posts
router.get('/', optionalAuthenticateToken, async (req, res) => {
  try {
    const userId = req.user ? req.user.id : null;
    const posts = await Post.getAll(userId);
    res.json(posts);
  } catch (err) {
    console.error('Error fetching posts:', err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

// POST /api/posts
router.post('/', authenticateToken, upload.single('image'), async (req, res) => {
  const { title, description, productLinks } = req.body;
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
  let productLinksObj;
  try {
    productLinksObj = JSON.parse(productLinks || '{}');
  } catch (parseErr) {
    console.error('Error parsing productLinks:', parseErr);
    return res.status(400).json({ message: 'Invalid productLinks format' });
  }
  const tags = Object.keys(productLinksObj);
  try {
    const postId = await Post.create(req.user.id, title, description, imageUrl, tags, productLinksObj, []);
    res.status(201).json({ id: postId });
  } catch (err) {
    console.error('Error creating post:', err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

// POST /api/posts/:id/like
router.post('/:id/like', authenticateToken, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;
  try {
    const hasLiked = await Like.hasLiked(userId, postId);
    if (hasLiked) {
      return res.status(400).json({ message: 'Already liked' });
    }
    await Like.like(userId, postId);
    const likesCount = await Like.getCount(postId);
    res.json({ message: 'Liked', likes: likesCount });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/posts/:id/like
router.delete('/:id/like', authenticateToken, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;
  try {
    await Like.unlike(userId, postId);
    const likesCount = await Like.getCount(postId);
    res.json({ message: 'Unliked', likes: likesCount });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/posts/:id/comments
router.get('/:id/comments', async (req, res) => {
  const postId = req.params.id;
  try {
    const comments = await Comment.getByPostId(postId);
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/posts/:id/comments
router.post('/:id/comments', authenticateToken, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;
  const { text } = req.body;
  try {
    const commentId = await Comment.create(userId, postId, text);
    res.status(201).json({ id: commentId });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/posts/:id/save
router.post('/:id/save', authenticateToken, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;
  try {
    await SavedPost.save(userId, postId);
    res.json({ message: 'Saved' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/posts/:id/save
router.delete('/:id/save', authenticateToken, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;
  try {
    await SavedPost.unsave(userId, postId);
    res.json({ message: 'Unsaved' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/saved-posts
router.get('/saved-posts', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  console.log('Fetching saved posts for userId:', userId);
  try {
    const posts = await SavedPost.getSavedPosts(userId);
    console.log('Fetched saved posts successfully:', posts.length, 'posts');
    res.json(posts);
  } catch (err) {
    console.error('Error fetching saved posts:', err.message, err.stack);
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

// GET /api/my-posts
router.get('/my-posts', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  try {
    const posts = await Post.getByUser(userId);
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
