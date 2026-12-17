const API_BASE = '/notes';

const form = document.getElementById('note-form');
const idField = document.getElementById('note-id');
const titleField = document.getElementById('title');
const contentField = document.getElementById('content');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const statusEl = document.getElementById('status');
const notesList = document.getElementById('notes-list');

async function fetchNotes() {
  statusEl.textContent = '';
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Failed to load notes');
    const notes = await res.json();
    renderNotes(notes);
  } catch (err) {
    statusEl.textContent = err.message;
  }
}

function renderNotes(notes) {
  notesList.innerHTML = '';

  if (notes.length === 0) {
    notesList.innerHTML = '<p class="empty-state">No notes yet. Add one above.</p>';
    return;
  }

  notes.forEach((note) => {
    const card = document.createElement('div');
    card.className = 'note-card';
    card.innerHTML = `
      <h3>${escapeHtml(note.title)}</h3>
      <p>${escapeHtml(note.content || '')}</p>
      <div class="note-actions">
        <button class="edit-btn" data-id="${note.id}">Edit</button>
        <button class="delete-btn" data-id="${note.id}">Delete</button>
      </div>
    `;
    notesList.appendChild(card);
  });

  document.querySelectorAll('.edit-btn').forEach((btn) => {
    btn.addEventListener('click', () => startEdit(btn.dataset.id, notes));
  });
  document.querySelectorAll('.delete-btn').forEach((btn) => {
    btn.addEventListener('click', () => deleteNote(btn.dataset.id));
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function startEdit(id, notes) {
  const note = notes.find((n) => String(n.id) === String(id));
  if (!note) return;
  idField.value = note.id;
  titleField.value = note.title;
  contentField.value = note.content || '';
  submitBtn.textContent = 'Update Note';
  cancelBtn.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
  idField.value = '';
  form.reset();
  submitBtn.textContent = 'Add Note';
  cancelBtn.classList.add('hidden');
}

cancelBtn.addEventListener('click', resetForm);

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = '';

  const id = idField.value;
  const payload = {
    title: titleField.value.trim(),
    content: contentField.value.trim()
  };

  try {
    const res = await fetch(id ? `${API_BASE}/${id}` : API_BASE, {
      method: id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Request failed');
    }
    resetForm();
    fetchNotes();
  } catch (err) {
    statusEl.textContent = err.message;
  }
});

async function deleteNote(id) {
  if (!confirm('Delete this note?')) return;
  try {
    const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (!res.ok && res.status !== 204) throw new Error('Delete failed');
    fetchNotes();
  } catch (err) {
    statusEl.textContent = err.message;
  }
}

fetchNotes();
