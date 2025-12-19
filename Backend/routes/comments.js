const express = require('express')
const Comment = require('../models/comments.js');


const router = express.Router();

// Ajouter un commentaire
router.post('/:articleId', async (req, res) => {
  try {
    const newComment = new Comment({
      articleId: req.params.articleId,
      userId: req.user.id,
      content: req.body.content
    });
    await newComment.save();
    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Obtenir les commentaires d’un article
router.get('/:articleId', async (req, res) => {
  try {
    const comments = await Comment.find({ articleId: req.params.articleId })
      .populate('userId', 'name lastname')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router
