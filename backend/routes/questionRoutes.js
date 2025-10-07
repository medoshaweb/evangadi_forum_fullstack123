const express = require('express');
const router = express.Router();
const { getAllQuestions, getQuestionById, createQuestion } = require('../controllers/questionController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getAllQuestions);
router.post('/', protect, createQuestion);
router.get('/:id', protect, getQuestionById);

module.exports = router;
