exports.getAnswersForQuestion = async (req, res) => {
  const db = req.app.locals.db;
  const { question_id } = req.params;
  try {
    const [rows] = await db.query('SELECT a.answer_id, a.question_id, a.user_id, u.username, a.answer, a.created_at FROM answer a LEFT JOIN users u ON a.user_id = u.id WHERE a.question_id = ? ORDER BY a.created_at ASC', [question_id]);
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.postAnswer = async (req, res) => {
  const db = req.app.locals.db;
  const { question_id, answer } = req.body;
  const userId = req.user && req.user.id;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });
  if (!question_id || !answer) return res.status(400).json({ message: 'Missing fields' });

  try {
    const [result] = await db.query('INSERT INTO answer (question_id, user_id, answer) VALUES (?, ?, ?)', [question_id, userId, answer]);
    return res.status(201).json({ answer_id: result.insertId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
