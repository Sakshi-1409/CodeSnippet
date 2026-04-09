const express = require('express');
const router = express.Router();
const {
  createSnippet,
  getSnippets,
  getSnippetById,
  updateSnippet,
  deleteSnippet,
  toggleLikeSnippet,
  toggleSaveSnippet,
} = require('../controllers/snippetController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getSnippets).post(protect, createSnippet);
router.route('/:id').get(getSnippetById).put(protect, updateSnippet).delete(protect, deleteSnippet);
router.post('/:id/like', protect, toggleLikeSnippet);
router.post('/:id/save', protect, toggleSaveSnippet);

module.exports = router;
