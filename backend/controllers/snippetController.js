const Snippet = require('../models/Snippet');

// @desc    Create a snippet
// @route   POST /api/snippets
// @access  Private
const createSnippet = async (req, res, next) => {
  try {
    const { title, description, language, code, tags } = req.body;

    const snippet = new Snippet({
      title,
      description,
      language,
      code,
      tags,
      user: req.user._id,
    });

    const createdSnippet = await snippet.save();
    res.status(201).json(createdSnippet);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all snippets
// @route   GET /api/snippets
// @access  Public
const getSnippets = async (req, res, next) => {
  try {
    const { search, language, tag } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    if (language) {
      query.language = language;
    }
    if (tag) {
      query.tags = { $in: [tag] };
    }

    const snippets = await Snippet.find(query).populate('user', 'name').sort({ createdAt: -1 });
    res.json(snippets);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single snippet
// @route   GET /api/snippets/:id
// @access  Public
const getSnippetById = async (req, res, next) => {
  try {
    const snippet = await Snippet.findById(req.params.id).populate('user', 'name');
    if (snippet) {
      res.json(snippet);
    } else {
      res.status(404);
      throw new Error('Snippet not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update a snippet
// @route   PUT /api/snippets/:id
// @access  Private
const updateSnippet = async (req, res, next) => {
  try {
    const { title, description, language, code, tags } = req.body;
    const snippet = await Snippet.findById(req.params.id);

    if (snippet) {
      if (snippet.user.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('User not authorized to update this snippet');
      }

      snippet.title = title || snippet.title;
      snippet.description = description || snippet.description;
      snippet.language = language || snippet.language;
      snippet.code = code || snippet.code;
      snippet.tags = tags || snippet.tags;

      const updatedSnippet = await snippet.save();
      res.json(updatedSnippet);
    } else {
      res.status(404);
      throw new Error('Snippet not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a snippet
// @route   DELETE /api/snippets/:id
// @access  Private
const deleteSnippet = async (req, res, next) => {
  try {
    const snippet = await Snippet.findById(req.params.id);

    if (snippet) {
      if (snippet.user.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('User not authorized to delete this snippet');
      }
      await snippet.deleteOne();
      res.json({ message: 'Snippet removed' });
    } else {
      res.status(404);
      throw new Error('Snippet not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Like / Unlike snippet
// @route   POST /api/snippets/:id/like
// @access  Private
const toggleLikeSnippet = async (req, res, next) => {
  try {
    const snippet = await Snippet.findById(req.params.id);

    if (snippet) {
      const isLiked = snippet.likes.includes(req.user._id);

      if (isLiked) {
        snippet.likes = snippet.likes.filter((id) => id.toString() !== req.user._id.toString());
      } else {
        snippet.likes.push(req.user._id);
      }

      await snippet.save();
      res.json({ likes: snippet.likes });
    } else {
      res.status(404);
      throw new Error('Snippet not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Save / Unsave snippet
// @route   POST /api/snippets/:id/save
// @access  Private
const toggleSaveSnippet = async (req, res, next) => {
  try {
    const snippet = await Snippet.findById(req.params.id);

    if (snippet) {
      const isSaved = snippet.saves.includes(req.user._id);

      if (isSaved) {
        snippet.saves = snippet.saves.filter((id) => id.toString() !== req.user._id.toString());
      } else {
        snippet.saves.push(req.user._id);
      }

      await snippet.save();
      res.json({ saves: snippet.saves });
    } else {
      res.status(404);
      throw new Error('Snippet not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSnippet,
  getSnippets,
  getSnippetById,
  updateSnippet,
  deleteSnippet,
  toggleLikeSnippet,
  toggleSaveSnippet,
};
