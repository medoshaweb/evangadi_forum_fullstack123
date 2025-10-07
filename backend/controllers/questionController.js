exports.getAllQuestions = async (req, res) => {
  const db = req.app.locals.db;
  try {
    const [rows] = await db.query('SELECT q.question_id, q.user_id, u.username, q.question, q.question_description, q.created_at FROM question q LEFT JOIN users u ON q.user_id = u.id ORDER BY q.created_at DESC');
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getQuestionById = async (req, res) => {
  const db = req.app.locals.db;
  const { id } = req.params;
  try {
    const [rows] = await db.query('SELECT q.question_id, q.user_id, u.username, q.question, q.question_description, q.created_at FROM question q LEFT JOIN users u ON q.user_id = u.id WHERE q.question_id = ?', [id]);
    if (!rows.length) return res.status(404).json({ message: 'Question not found' });
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.createQuestion = async (req, res) => {
  const db = req.app.locals.db;
  const { question, question_description } = req.body;
  const userId = req.user && req.user.id;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });
  if (!question) return res.status(400).json({ message: 'Question is required' });

  try {
    const [result] = await db.query('INSERT INTO question (user_id, question, question_description) VALUES (?, ?, ?)', [userId, question, question_description || null]);
    return res.status(201).json({ question_id: result.insertId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
