const pool = require('../config/db');

// GET all notes
exports.getAllNotes = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM notes ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET a single note by id
exports.getNoteById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM notes WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Note not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST create a new note
exports.createNote = async (req, res) => {
  const { title, content } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });
  try {
    const [result] = await pool.query(
      'INSERT INTO notes (title, content) VALUES (?, ?)',
      [title, content || '']
    );
    res.status(201).json({ id: result.insertId, title, content: content || '' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT update an existing note
exports.updateNote = async (req, res) => {
  const { title, content } = req.body;
  try {
    const [result] = await pool.query(
      'UPDATE notes SET title = ?, content = ? WHERE id = ?',
      [title, content, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Note not found' });
    res.json({ id: req.params.id, title, content });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE a note
exports.deleteNote = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM notes WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Note not found' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
