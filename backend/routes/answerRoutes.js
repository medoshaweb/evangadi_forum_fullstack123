const express = require('express');
const router = express.Router();
const { getAnswersForQuestion, postAnswer } = require('../controllers/answerController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:question_id', protect, getAnswersForQuestion);
router.post('/', protect, postAnswer);

module.exports = router;
